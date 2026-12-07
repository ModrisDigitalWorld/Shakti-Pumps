
// import "server-only";
// import { and, asc, count, desc, eq, ilike, inArray, ne, or, sql, type SQL } from "drizzle-orm";
// import { db } from "./db";
// import { brands, categories, documents, faqs, industries, products, reviews, type Product } from "./db/schema";
// import { safe } from "./safe";

// export type ProductRow = Product & {
//   brandName: string | null;
//   brandSlug: string | null;
//   categoryName: string | null;
//   categorySlug: string | null;
// };

// const esc = (s: string) => s.replace(/[\\%_]/g, "\\$&");
// // "pumps" → "pump", "spares" → "spare" so plural searches still match.
// const stem = (t: string) => (t.length > 3 && t.endsWith("s") ? t.slice(0, -1) : t);

// const productSelect = {
//   product: products,
//   brandName: brands.name,
//   brandSlug: brands.slug,
//   categoryName: categories.name,
//   categorySlug: categories.slug,
// };
// const flatten = (r: {
//   product: Product;
//   brandName: string | null;
//   brandSlug: string | null;
//   categoryName: string | null;
//   categorySlug: string | null;
// }): ProductRow => ({ ...r.product, brandName: r.brandName, brandSlug: r.brandSlug, categoryName: r.categoryName, categorySlug: r.categorySlug });

// export interface SearchParams {
//   q?: string;
//   kind?: "product" | "spare";
//   category?: string;
//   /** Several category slugs at once (a parent category plus its sub-categories). */
//   categorySlugs?: string[];
//   brand?: string;
//   application?: string;
//   model?: string;
//   type?: string;
//   featured?: boolean;
//   sort?: "featured" | "newest" | "name";
//   page?: number;
//   pageSize?: number;
// }

// export async function searchProducts(p: SearchParams) {
//   const pageSize = p.pageSize ?? 24;
//   const page = Math.max(1, p.page ?? 1);
//   return safe(
//     async () => {
//       const conds: (SQL | undefined)[] = [eq(products.published, true)];
//       if (p.kind) conds.push(eq(products.kind, p.kind));
//       if (p.category) conds.push(eq(categories.slug, p.category));
//       if (p.categorySlugs?.length) conds.push(inArray(categories.slug, p.categorySlugs));
//       if (p.brand) conds.push(eq(brands.slug, p.brand));
//       if (p.type) conds.push(eq(products.partType, p.type));
//       if (p.featured) conds.push(eq(products.featured, true));
//       if (p.application) conds.push(sql`${products.applications}::text ILIKE ${"%" + esc(p.application) + "%"}`);
//       if (p.model) conds.push(sql`${products.models}::text ILIKE ${"%" + esc(p.model) + "%"}`);
//       for (const raw of (p.q ?? "").trim().split(/\s+/).filter(Boolean).slice(0, 6)) {
//         const like = `%${esc(stem(raw.toLowerCase()))}%`;
//         conds.push(
//           or(
//             ilike(products.name, like),
//             ilike(products.shortDescription, like),
//             ilike(products.compatibleEquipment, like),
//             ilike(products.partType, like),
//             ilike(products.material, like),
//             ilike(brands.name, like),
//             ilike(categories.name, like),
//             sql`${products.models}::text ILIKE ${like}`,
//             sql`(CASE WHEN ${products.kind} = 'spare' THEN 'spare part spares' ELSE 'product' END) ILIKE ${like}`,
//           ),
//         );
//       }
//       const where = and(...conds);
//       const order =
//         p.sort === "name"
//           ? [asc(products.name)]
//           : p.sort === "newest"
//             ? [desc(products.createdAt), asc(products.name)]
//             : [desc(products.featured), asc(products.sortOrder), asc(products.name)];
//       const base = () =>
//         db()
//           .select(productSelect)
//           .from(products)
//           .leftJoin(brands, eq(products.brandId, brands.id))
//           .leftJoin(categories, eq(products.categoryId, categories.id))
//           .where(where);
//       const rows = await base()
//         .orderBy(...order)
//         .limit(pageSize)
//         .offset((page - 1) * pageSize);
//       const [{ total }] = await db()
//         .select({ total: count() })
//         .from(products)
//         .leftJoin(brands, eq(products.brandId, brands.id))
//         .leftJoin(categories, eq(products.categoryId, categories.id))
//         .where(where);
//       return { items: rows.map(flatten), total, page, pageSize };
//     },
//     { items: [] as ProductRow[], total: 0, page, pageSize },
//   );
// }

// /** How many published items each category / brand has (for the filter sidebar). */
// export async function getFacetCounts(kind: "product" | "spare" = "product") {
//   return safe(
//     async () => {
//       const live = and(eq(products.published, true), eq(products.kind, kind));
//       const cat = await db()
//         .select({ slug: categories.slug, n: count() })
//         .from(products)
//         .innerJoin(categories, eq(products.categoryId, categories.id))
//         .where(live)
//         .groupBy(categories.slug);
//       const br = await db()
//         .select({ slug: brands.slug, n: count() })
//         .from(products)
//         .innerJoin(brands, eq(products.brandId, brands.id))
//         .where(live)
//         .groupBy(brands.slug);
//       const ty = await db()
//         .select({ t: products.partType, n: count() })
//         .from(products)
//         .where(live)
//         .groupBy(products.partType);
//       return {
//         types: Object.fromEntries(ty.filter((r) => r.t).map((r) => [r.t, r.n])) as Record<string, number>,
//         categories: Object.fromEntries(cat.map((r) => [r.slug, r.n])) as Record<string, number>,
//         brands: Object.fromEntries(br.map((r) => [r.slug, r.n])) as Record<string, number>,
//       };
//     },
//     { types: {} as Record<string, number>, categories: {} as Record<string, number>, brands: {} as Record<string, number> },
//   );
// }

// export async function getProductBySlug(slug: string, kind: "product" | "spare") {
//   return safe(async () => {
//     const [row] = await db()
//       .select(productSelect)
//       .from(products)
//       .leftJoin(brands, eq(products.brandId, brands.id))
//       .leftJoin(categories, eq(products.categoryId, categories.id))
//       .where(and(eq(products.slug, slug), eq(products.kind, kind), eq(products.published, true)))
//       .limit(1);
//     return row ? flatten(row) : null;
//   }, null as ProductRow | null);
// }

// export async function getRelated(item: ProductRow, limit = 4) {
//   return safe(async () => {
//     const related: (SQL | undefined)[] = [];
//     if (item.categoryId) related.push(eq(products.categoryId, item.categoryId));
//     if (item.brandId) related.push(eq(products.brandId, item.brandId));
//     if (item.partType) related.push(eq(products.partType, item.partType));
//     const rows = await db()
//       .select(productSelect)
//       .from(products)
//       .leftJoin(brands, eq(products.brandId, brands.id))
//       .leftJoin(categories, eq(products.categoryId, categories.id))
//       .where(
//         and(
//           eq(products.published, true),
//           eq(products.kind, item.kind),
//           ne(products.id, item.id),
//           related.length ? or(...related) : undefined,
//         ),
//       )
//       .orderBy(asc(products.sortOrder), asc(products.name))
//       .limit(limit);
//     return rows.map(flatten);
//   }, [] as ProductRow[]);
// }

// export async function getApplicationOptions(kind?: "product" | "spare") {
//   return safe(async () => {
//     const r = await db().execute(
//       sql`select distinct jsonb_array_elements_text(applications) as a from products where published = true ${
//         kind ? sql`and kind = ${kind}` : sql``
//       } order by 1`,
//     );
//     return (r as unknown as { a: string }[]).map((x) => x.a);
//   }, [] as string[]);
// }

// export const getCategories = (selectableOnly = false) =>
//   safe(
//     () =>
//       db()
//         .select()
//         .from(categories)
//         .where(selectableOnly ? eq(categories.selectable, true) : undefined)
//         .orderBy(asc(categories.sortOrder), asc(categories.id)),
//     [] as (typeof categories.$inferSelect)[],
//   );

// export const getBrands = () =>
//   safe(
//     () => db().select().from(brands).where(eq(brands.published, true)).orderBy(asc(brands.sortOrder), asc(brands.name)),
//     [] as (typeof brands.$inferSelect)[],
//   );

// export const getIndustries = () =>
//   safe(
//     () => db().select().from(industries).where(eq(industries.published, true)).orderBy(asc(industries.sortOrder), asc(industries.id)),
//     [] as (typeof industries.$inferSelect)[],
//   );

// export const getFaqs = () =>
//   safe(
//     () => db().select().from(faqs).where(eq(faqs.published, true)).orderBy(asc(faqs.sortOrder), asc(faqs.id)),
//     [] as (typeof faqs.$inferSelect)[],
//   );

// export const getDocuments = (limit?: number) =>
//   safe(
//     async () => {
//       const q = db().select().from(documents).where(eq(documents.published, true)).orderBy(asc(documents.sortOrder), desc(documents.id));
//       return limit ? q.limit(limit) : q;
//     },
//     [] as (typeof documents.$inferSelect)[],
//   );

// export const getBrandBySlug = (slug: string) =>
//   safe(async () => (await db().select().from(brands).where(and(eq(brands.slug, slug), eq(brands.published, true))).limit(1))[0] ?? null, null as typeof brands.$inferSelect | null);

// export const getSitemapEntries = () =>
//   safe(
//     () =>
//       db()
//         .select({ slug: products.slug, kind: products.kind, updatedAt: products.updatedAt })
//         .from(products)
//         .where(eq(products.published, true)),
//     [] as { slug: string; kind: string; updatedAt: Date }[],
//   );

// export const getReviews = () =>
//   safe(
//     () => db().select().from(reviews).where(eq(reviews.published, true)).orderBy(asc(reviews.sortOrder), desc(reviews.id)).limit(40),
//     [] as (typeof reviews.$inferSelect)[],
//   );

// /** Spare parts that fit the same brand or category as a product ("You may also need"). */
// export async function getSparesFor(item: ProductRow, limit = 4) {
//   return safe(async () => {
//     const match: (SQL | undefined)[] = [];
//     if (item.brandId) match.push(eq(products.brandId, item.brandId));
//     if (item.categoryId) match.push(eq(products.categoryId, item.categoryId));
//     if (!match.length) return [] as ProductRow[];
//     const rows = await db()
//       .select(productSelect)
//       .from(products)
//       .leftJoin(brands, eq(products.brandId, brands.id))
//       .leftJoin(categories, eq(products.categoryId, categories.id))
//       .where(and(eq(products.published, true), eq(products.kind, "spare"), or(...match)))
//       .orderBy(desc(products.featured), asc(products.sortOrder), asc(products.name))
//       .limit(limit);
//     return rows.map(flatten);
//   }, [] as ProductRow[]);
// }

// /** For the compare page: published products by slug, in the order given. */
// export async function getProductsBySlugs(slugs: string[]) {
//   return safe(async () => {
//     if (!slugs.length) return [] as ProductRow[];
//     const rows = await db()
//       .select(productSelect)
//       .from(products)
//       .leftJoin(brands, eq(products.brandId, brands.id))
//       .leftJoin(categories, eq(products.categoryId, categories.id))
//       .where(and(eq(products.published, true), eq(products.kind, "product"), inArray(products.slug, slugs)));
//     const by = new Map(rows.map((r) => [r.product.slug, flatten(r)]));
//     return slugs.map((s) => by.get(s)).filter(Boolean) as ProductRow[];
//   }, [] as ProductRow[]);
// }






import "server-only";
import { and, asc, count, desc, eq, ilike, inArray, ne, or, sql, type SQL } from "drizzle-orm";
import { db } from "./db";
import { brands, categories, documents, faqs, industries, products, reviews, type Product } from "./db/schema";
import { safe } from "./safe";

export type ProductRow = Product & {
  brandName: string | null;
  brandSlug: string | null;
  categoryName: string | null;
  categorySlug: string | null;
};

const esc = (s: string) => s.replace(/[\\%_]/g, "\\$&");
// "pumps" → "pump", "spares" → "spare" so plural searches still match.
const stem = (t: string) => (t.length > 3 && t.endsWith("s") ? t.slice(0, -1) : t);

const productSelect = {
  product: products,
  brandName: brands.name,
  brandSlug: brands.slug,
  categoryName: categories.name,
  categorySlug: categories.slug,
};
const flatten = (r: {
  product: Product;
  brandName: string | null;
  brandSlug: string | null;
  categoryName: string | null;
  categorySlug: string | null;
}): ProductRow => ({ ...r.product, brandName: r.brandName, brandSlug: r.brandSlug, categoryName: r.categoryName, categorySlug: r.categorySlug });

export interface SearchParams {
  q?: string;
  kind?: "product" | "spare";
  category?: string;
  /** Several category slugs at once (a parent category plus its sub-categories). */
  categorySlugs?: string[];
  brand?: string;
  application?: string;
  model?: string;
  type?: string;
  featured?: boolean;
  sort?: "featured" | "newest" | "name";
  page?: number;
  pageSize?: number;
}

export async function searchProducts(p: SearchParams) {
  const pageSize = p.pageSize ?? 24;
  const page = Math.max(1, p.page ?? 1);
  return safe(
    async () => {
      const conds: (SQL | undefined)[] = [eq(products.published, true)];
      if (p.kind) conds.push(eq(products.kind, p.kind));
      if (p.category) conds.push(eq(categories.slug, p.category));
      if (p.categorySlugs?.length) conds.push(inArray(categories.slug, p.categorySlugs));
      if (p.brand) conds.push(eq(brands.slug, p.brand));
      if (p.type) conds.push(eq(products.partType, p.type));
      if (p.featured) conds.push(eq(products.featured, true));
      if (p.application) conds.push(sql`${products.applications}::text ILIKE ${"%" + esc(p.application) + "%"}`);
      if (p.model) conds.push(sql`${products.models}::text ILIKE ${"%" + esc(p.model) + "%"}`);
      for (const raw of (p.q ?? "").trim().split(/\s+/).filter(Boolean).slice(0, 6)) {
        const like = `%${esc(stem(raw.toLowerCase()))}%`;
        conds.push(
          or(
            ilike(products.name, like),
            ilike(products.shortDescription, like),
            ilike(products.compatibleEquipment, like),
            ilike(products.partType, like),
            ilike(products.material, like),
            ilike(brands.name, like),
            ilike(categories.name, like),
            sql`${products.models}::text ILIKE ${like}`,
            sql`(CASE WHEN ${products.kind} = 'spare' THEN 'spare part spares' ELSE 'product' END) ILIKE ${like}`,
          ),
        );
      }
      const where = and(...conds);
      const order =
        p.sort === "name"
          ? [asc(products.name)]
          : p.sort === "newest"
            ? [desc(products.createdAt), asc(products.name)]
            : [desc(products.featured), asc(products.sortOrder), asc(products.name)];
      const base = () =>
        db()
          .select(productSelect)
          .from(products)
          .leftJoin(brands, eq(products.brandId, brands.id))
          .leftJoin(categories, eq(products.categoryId, categories.id))
          .where(where);
      const rows = await base()
        .orderBy(...order)
        .limit(pageSize)
        .offset((page - 1) * pageSize);
      const [{ total }] = await db()
        .select({ total: count() })
        .from(products)
        .leftJoin(brands, eq(products.brandId, brands.id))
        .leftJoin(categories, eq(products.categoryId, categories.id))
        .where(where);
      return { items: rows.map(flatten), total, page, pageSize };
    },
    { items: [] as ProductRow[], total: 0, page, pageSize },
  );
}

/** How many published items each category / brand has (for the filter sidebar). */
export async function getFacetCounts(kind: "product" | "spare" = "product") {
  return safe(
    async () => {
      const live = and(eq(products.published, true), eq(products.kind, kind));
      const cat = await db()
        .select({ slug: categories.slug, n: count() })
        .from(products)
        .innerJoin(categories, eq(products.categoryId, categories.id))
        .where(live)
        .groupBy(categories.slug);
      const br = await db()
        .select({ slug: brands.slug, n: count() })
        .from(products)
        .innerJoin(brands, eq(products.brandId, brands.id))
        .where(live)
        .groupBy(brands.slug);
      const ty = await db()
        .select({ t: products.partType, n: count() })
        .from(products)
        .where(live)
        .groupBy(products.partType);
      return {
        types: Object.fromEntries(ty.filter((r) => r.t).map((r) => [r.t, r.n])) as Record<string, number>,
        categories: Object.fromEntries(cat.map((r) => [r.slug, r.n])) as Record<string, number>,
        brands: Object.fromEntries(br.map((r) => [r.slug, r.n])) as Record<string, number>,
      };
    },
    { types: {} as Record<string, number>, categories: {} as Record<string, number>, brands: {} as Record<string, number> },
  );
}

export async function getProductBySlug(slug: string, kind: "product" | "spare") {
  return safe(async () => {
    const [row] = await db()
      .select(productSelect)
      .from(products)
      .leftJoin(brands, eq(products.brandId, brands.id))
      .leftJoin(categories, eq(products.categoryId, categories.id))
      .where(and(eq(products.slug, slug), eq(products.kind, kind), eq(products.published, true)))
      .limit(1);
    return row ? flatten(row) : null;
  }, null as ProductRow | null);
}

export async function getRelated(item: ProductRow, limit = 4) {
  return safe(async () => {
    const related: (SQL | undefined)[] = [];
    if (item.categoryId) related.push(eq(products.categoryId, item.categoryId));
    if (item.brandId) related.push(eq(products.brandId, item.brandId));
    if (item.partType) related.push(eq(products.partType, item.partType));
    const rows = await db()
      .select(productSelect)
      .from(products)
      .leftJoin(brands, eq(products.brandId, brands.id))
      .leftJoin(categories, eq(products.categoryId, categories.id))
      .where(
        and(
          eq(products.published, true),
          eq(products.kind, item.kind),
          ne(products.id, item.id),
          related.length ? or(...related) : undefined,
        ),
      )
      .orderBy(asc(products.sortOrder), asc(products.name))
      .limit(limit);
    return rows.map(flatten);
  }, [] as ProductRow[]);
}

export async function getApplicationOptions(kind?: "product" | "spare") {
  return safe(async () => {
    const r = await db().execute(
      sql`select distinct jsonb_array_elements_text(applications) as a from products where published = true ${
        kind ? sql`and kind = ${kind}` : sql``
      } order by 1`,
    );
    return (r as unknown as { a: string }[]).map((x) => x.a);
  }, [] as string[]);
}

type CategoryRow = typeof categories.$inferSelect;

/**
 * Shown on the home page / menus only when the database cannot be reached AND nothing was loaded earlier
 * (for example the first visit after the free database went to sleep). Edit the names to match your categories.
 */
const FALLBACK_CATEGORIES = [
  "Industrial Pumps, System & Spares",
  "Electric Motors & Spares",
  "Valves",
  "KSB Products",
  "Spare Parts",
  "Couplings",
].map(
  (name, i) =>
    ({ id: -(i + 1), name, slug: `fallback-${i + 1}`, href: "/products", description: null, imageUrl: null, ctaLabel: "View Products", parentId: null, selectable: true, sortOrder: i }) as unknown as CategoryRow,
);

/** Last successful result per key, so a sleeping database does not blank the page. */
const lastGood = new Map<string, unknown>();

export const getCategories = async (selectableOnly = false): Promise<CategoryRow[]> => {
  const key = `categories:${selectableOnly}`;
  try {
    const rows = await db()
      .select()
      .from(categories)
      .where(selectableOnly ? eq(categories.selectable, true) : undefined)
      .orderBy(asc(categories.sortOrder), asc(categories.id));
    lastGood.set(key, rows);
    return rows;
  } catch (e) {
    console.error("[getCategories] database unreachable, using last known list", e);
    return (lastGood.get(key) as CategoryRow[] | undefined) ?? FALLBACK_CATEGORIES;
  }
};

export const getBrands = () =>
  safe(
    () => db().select().from(brands).where(eq(brands.published, true)).orderBy(asc(brands.sortOrder), asc(brands.name)),
    [] as (typeof brands.$inferSelect)[],
  );

export const getIndustries = () =>
  safe(
    () => db().select().from(industries).where(eq(industries.published, true)).orderBy(asc(industries.sortOrder), asc(industries.id)),
    [] as (typeof industries.$inferSelect)[],
  );

export const getFaqs = () =>
  safe(
    () => db().select().from(faqs).where(eq(faqs.published, true)).orderBy(asc(faqs.sortOrder), asc(faqs.id)),
    [] as (typeof faqs.$inferSelect)[],
  );

export const getDocuments = (limit?: number) =>
  safe(
    async () => {
      const q = db().select().from(documents).where(eq(documents.published, true)).orderBy(asc(documents.sortOrder), desc(documents.id));
      return limit ? q.limit(limit) : q;
    },
    [] as (typeof documents.$inferSelect)[],
  );

export const getBrandBySlug = (slug: string) =>
  safe(async () => (await db().select().from(brands).where(and(eq(brands.slug, slug), eq(brands.published, true))).limit(1))[0] ?? null, null as typeof brands.$inferSelect | null);

export const getSitemapEntries = () =>
  safe(
    () =>
      db()
        .select({ slug: products.slug, kind: products.kind, updatedAt: products.updatedAt })
        .from(products)
        .where(eq(products.published, true)),
    [] as { slug: string; kind: string; updatedAt: Date }[],
  );

export const getReviews = () =>
  safe(
    () => db().select().from(reviews).where(eq(reviews.published, true)).orderBy(asc(reviews.sortOrder), desc(reviews.id)).limit(40),
    [] as (typeof reviews.$inferSelect)[],
  );

/** Spare parts that fit the same brand or category as a product ("You may also need"). */
export async function getSparesFor(item: ProductRow, limit = 4) {
  return safe(async () => {
    const match: (SQL | undefined)[] = [];
    if (item.brandId) match.push(eq(products.brandId, item.brandId));
    if (item.categoryId) match.push(eq(products.categoryId, item.categoryId));
    if (!match.length) return [] as ProductRow[];
    const rows = await db()
      .select(productSelect)
      .from(products)
      .leftJoin(brands, eq(products.brandId, brands.id))
      .leftJoin(categories, eq(products.categoryId, categories.id))
      .where(and(eq(products.published, true), eq(products.kind, "spare"), or(...match)))
      .orderBy(desc(products.featured), asc(products.sortOrder), asc(products.name))
      .limit(limit);
    return rows.map(flatten);
  }, [] as ProductRow[]);
}

/** For the compare page: published products by slug, in the order given. */
export async function getProductsBySlugs(slugs: string[]) {
  return safe(async () => {
    if (!slugs.length) return [] as ProductRow[];
    const rows = await db()
      .select(productSelect)
      .from(products)
      .leftJoin(brands, eq(products.brandId, brands.id))
      .leftJoin(categories, eq(products.categoryId, categories.id))
      .where(and(eq(products.published, true), eq(products.kind, "product"), inArray(products.slug, slugs)));
    const by = new Map(rows.map((r) => [r.product.slug, flatten(r)]));
    return slugs.map((s) => by.get(s)).filter(Boolean) as ProductRow[];
  }, [] as ProductRow[]);
}