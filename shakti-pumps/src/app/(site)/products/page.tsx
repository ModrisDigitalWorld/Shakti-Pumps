

// import type { Metadata } from "next";
// import Link from "next/link";
// import { LayoutGrid, List, X } from "lucide-react";
// import { PageHero } from "@/components/site/PageHero";
// import { ProductCard } from "@/components/site/ProductCard";
// import { ProductFilters } from "@/components/site/ProductFilters";
// import { SortSelect } from "@/components/site/SortSelect";
// import { getApplicationOptions, getBrands, getCategories, getFacetCounts, searchProducts } from "@/lib/queries";
// import { pageMeta } from "@/lib/seo";
// import { cn, first } from "@/lib/utils";

// type SP = Promise<Record<string, string | string[] | undefined>>;

// export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
//   const sp = await searchParams;
//   const filtered = Object.keys(sp).length > 0;
//   return pageMeta({
//     title: "Pumps, Motors & Valves Supplier in Haryana",
//     description: "Browse pumps, motors, valves, KSB products and industrial components from Shakti Pumps, Karnal, Haryana. Request a quote for any product.",
//     path: "/products",
//     noindex: filtered, // keep filtered/search URLs out of the index; the canonical list stays indexed
//   });
// }

// export default async function ProductsPage({ searchParams }: { searchParams: SP }) {
//   const sp = await searchParams;
//   const v = {
//     q: first(sp.q)?.slice(0, 100),
//     category: first(sp.category),
//     brand: first(sp.brand),
//     model: first(sp.model)?.slice(0, 80),
//     application: first(sp.application),
//   };
//   const sortRaw = first(sp.sort);
//   const sort = sortRaw === "newest" || sortRaw === "name" ? sortRaw : "featured";
//   const view = first(sp.view) === "list" ? "list" : "grid";
//   const page = Math.max(1, Number(first(sp.page)) || 1);

//   // A free-text search covers products and spare parts; category/brand browsing stays within the product catalogue.
//   const [categories, brands, apps, counts, result] = await Promise.all([
//     getCategories(true),
//     getBrands(),
//     getApplicationOptions("product"),
//     getFacetCounts("product"),
//     searchProducts({ ...v, sort, kind: v.q ? undefined : "product", page }),
//   ]);
//   const totalPages = Math.max(1, Math.ceil(result.total / result.pageSize));

//   // Build a link that keeps the current filters, with overrides.
//   const href = (over: Record<string, string | undefined>) => {
//     const u = new URLSearchParams();
//     const all: Record<string, string | undefined> = { ...v, sort: sort === "featured" ? undefined : sort, view: view === "list" ? "list" : undefined, ...over };
//     for (const [k, val] of Object.entries(all)) if (val) u.set(k, val);
//     return `/products${u.toString() ? `?${u.toString()}` : ""}`;
//   };

//   const activeCat = categories.find((c) => c.slug === v.category);
//   const activeBrand = brands.find((b) => b.slug === v.brand);
//   const chips = [
//     v.q && { label: `“${v.q}”`, remove: href({ q: undefined, page: undefined }) },
//     activeCat && { label: activeCat.name, remove: href({ category: undefined, page: undefined }) },
//     activeBrand && { label: activeBrand.name, remove: href({ brand: undefined, page: undefined }) },
//     v.application && { label: v.application, remove: href({ application: undefined, page: undefined }) },
//     v.model && { label: `Model: ${v.model}`, remove: href({ model: undefined, page: undefined }) },
//   ].filter(Boolean) as { label: string; remove: string }[];

//   return (
//     <>
//       <PageHero eyebrow="Products" title={activeCat ? activeCat.name + " Dealers in Karnal" : "Pumps, Motors, Valves & Industrial Components"}>
//         {activeCat?.description || "Products built around your requirement. Search by name, model or application, then request a quote."}
//       </PageHero>

//       <section className="section !pt-10">
//         <div className="container-x grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start">
//           <ProductFilters
//             values={v}
//             categories={categories}
//             brands={brands}
//             applications={apps}
//             counts={counts}
//             hidden={{ ...(sort !== "featured" ? { sort } : {}), ...(view === "list" ? { view } : {}) }}
//             activeCount={chips.length}
//           />

//           <div className="min-w-0">
//             {/* result bar */}
//             <div className="flex flex-wrap items-center justify-between gap-3">
//               <p className="text-sm text-muted" aria-live="polite">
//                 <strong className="text-base text-brand-950">{result.total}</strong> {result.total === 1 ? "result" : "results"}
//               </p>
//               <div className="flex items-center gap-3">
//                 <SortSelect value={sort} />
//                 <div className="hidden overflow-hidden rounded-md border border-line sm:flex" role="group" aria-label="Layout">
//                   {([["grid", LayoutGrid, "Grid view"], ["list", List, "List view"]] as const).map(([k, Icon, label]) => (
//                     <Link
//                       key={k}
//                       href={href({ view: k === "list" ? "list" : undefined, page: undefined })}
//                       aria-label={label}
//                       aria-current={view === k ? "true" : undefined}
//                       className={cn("grid h-9 w-10 place-items-center transition-colors", view === k ? "bg-brand-700 text-white" : "bg-white text-muted hover:text-brand-700")}
//                     >
//                       <Icon size={17} aria-hidden />
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* active filter chips */}
//             {chips.length > 0 && (
//               <ul className="mt-4 flex flex-wrap items-center gap-2" aria-label="Active filters">
//                 {chips.map((c) => (
//                   <li key={c.label}>
//                     <Link href={c.remove} className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 py-1 pl-3 pr-2 text-xs font-medium text-brand-900 transition-colors hover:border-brand-400" aria-label={`Remove filter ${c.label}`}>
//                       {c.label} <X size={13} aria-hidden />
//                     </Link>
//                   </li>
//                 ))}
//                 <li><Link href="/products" className="px-2 text-xs font-semibold text-brand-700 underline underline-offset-4">Clear all</Link></li>
//               </ul>
//             )}

//             {result.items.length ? (
//               <div className={cn("mt-6 grid gap-5", view === "list" ? "grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3")}>
//                 {result.items.map((p) => <ProductCard key={p.id} p={p} layout={view === "list" ? "row" : "grid"} />)}
//               </div>
//             ) : (
//               <div className="card mt-6 p-10 text-center">
//                 <h2 className="text-xl font-semibold text-brand-950">No matching products found</h2>
//                 <p className="mx-auto mt-2 max-w-md text-sm text-muted">The item may still be available. Send us the product name or model and we will confirm availability.</p>
//                 <Link href={`/get-a-quote${v.q ? `?product=${encodeURIComponent(v.q)}` : ""}`} className="btn btn-primary mt-6">Request Availability / Quote</Link>
//               </div>
//             )}

//             {totalPages > 1 && (
//               <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-4 text-sm">
//                 {page > 1 && <Link className="btn btn-outline btn-sm" href={href({ page: page - 1 > 1 ? String(page - 1) : undefined })}>← Previous</Link>}
//                 <span className="text-muted">Page {page} of {totalPages}</span>
//                 {page < totalPages && <Link className="btn btn-outline btn-sm" href={href({ page: String(page + 1) })}>Next →</Link>}
//               </nav>
//             )}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }




// import type { Metadata } from "next";
// import Link from "next/link";
// import { LayoutGrid, List, X } from "lucide-react";
// import { PageHero } from "@/components/site/PageHero";
// import { ProductCard } from "@/components/site/ProductCard";
// import { CategoryProducts } from "@/components/site/CategoryProducts";
// import { ProductFilters } from "@/components/site/ProductFilters";
// import { SortSelect } from "@/components/site/SortSelect";
// import { getApplicationOptions, getBrands, getCategories, getFacetCounts, searchProducts } from "@/lib/queries";
// import { pageMeta } from "@/lib/seo";
// import { cn, first } from "@/lib/utils";

// type SP = Promise<Record<string, string | string[] | undefined>>;

// export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
//   const sp = await searchParams;
//   const slug = first(sp.category);
//   const onlyCategory = !!slug && !sp.q && !sp.brand && !sp.model && !sp.application;
//   if (onlyCategory) {
//     const cat = (await getCategories(true)).find((c) => c.slug === slug);
//     if (cat) {
//       return pageMeta({
//         title: `${cat.name} Dealers in Karnal`,
//         description: cat.description || `${cat.name} from Shakti Pumps, Karnal, Haryana. View specifications and request a quote.`,
//         path: `/products?category=${encodeURIComponent(cat.slug)}`,
//       });
//     }
//   }
//   const filtered = Object.keys(sp).length > 0;
//   return pageMeta({
//     title: "Pumps, Motors & Valves Supplier in Haryana",
//     description: "Browse pumps, motors, valves, KSB products and industrial components from Shakti Pumps, Karnal, Haryana. Request a quote for any product.",
//     path: "/products",
//     noindex: filtered, // keep filtered/search URLs out of the index; the canonical list stays indexed
//   });
// }

// export default async function ProductsPage({ searchParams }: { searchParams: SP }) {
//   const sp = await searchParams;
//   const v = {
//     q: first(sp.q)?.slice(0, 100),
//     category: first(sp.category),
//     brand: first(sp.brand),
//     model: first(sp.model)?.slice(0, 80),
//     application: first(sp.application),
//   };
//   const sortRaw = first(sp.sort);
//   const sort = sortRaw === "newest" || sortRaw === "name" ? sortRaw : "featured";
//   const view = first(sp.view) === "list" ? "list" : "grid";
//   const page = Math.max(1, Number(first(sp.page)) || 1);

//   // Only a category chosen (e.g. from the header dropdown): show that category's own page.
//   const categoryOnly = !!v.category && !v.q && !v.brand && !v.model && !v.application;

//   // A free-text search covers products and spare parts; category/brand browsing stays within the product catalogue.
//   const [categories, brands, apps, counts, result] = await Promise.all([
//     getCategories(true),
//     getBrands(),
//     getApplicationOptions("product"),
//     getFacetCounts("product"),
//     searchProducts({ ...v, sort, kind: v.q ? undefined : "product", page, pageSize: categoryOnly ? 12 : undefined }),
//   ]);
//   const totalPages = Math.max(1, Math.ceil(result.total / result.pageSize));

//   // Build a link that keeps the current filters, with overrides.
//   const href = (over: Record<string, string | undefined>) => {
//     const u = new URLSearchParams();
//     const all: Record<string, string | undefined> = { ...v, sort: sort === "featured" ? undefined : sort, view: view === "list" ? "list" : undefined, ...over };
//     for (const [k, val] of Object.entries(all)) if (val) u.set(k, val);
//     return `/products${u.toString() ? `?${u.toString()}` : ""}`;
//   };

//   const activeCat = categories.find((c) => c.slug === v.category);
//   const activeBrand = brands.find((b) => b.slug === v.brand);
//   const chips = [
//     v.q && { label: `“${v.q}”`, remove: href({ q: undefined, page: undefined }) },
//     activeCat && { label: activeCat.name, remove: href({ category: undefined, page: undefined }) },
//     activeBrand && { label: activeBrand.name, remove: href({ brand: undefined, page: undefined }) },
//     v.application && { label: v.application, remove: href({ application: undefined, page: undefined }) },
//     v.model && { label: `Model: ${v.model}`, remove: href({ model: undefined, page: undefined }) },
//   ].filter(Boolean) as { label: string; remove: string }[];

//   if (categoryOnly && activeCat) {
//     return (
//       <>
//         <PageHero eyebrow="Products" title={`${activeCat.name} Dealers in Karnal`} />
//         <CategoryProducts
//           category={activeCat}
//           categories={categories}
//           items={result.items}
//           total={result.total}
//           page={page}
//           totalPages={totalPages}
//           pageHref={(n) => `/products?category=${encodeURIComponent(activeCat.slug)}${n > 1 ? `&page=${n}` : ""}`}
//         />
//       </>
//     );
//   }

//   return (
//     <>
//       <PageHero eyebrow="Products" title={activeCat ? activeCat.name + " Dealers in Karnal" : "Pumps, Motors, Valves & Industrial Components"}>
//         {activeCat?.description || "Products built around your requirement. Search by name, model or application, then request a quote."}
//       </PageHero>

//       <section className="section !pt-10">
//         <div className="container-x grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start">
//           <ProductFilters
//             values={v}
//             categories={categories}
//             brands={brands}
//             applications={apps}
//             counts={counts}
//             hidden={{ ...(sort !== "featured" ? { sort } : {}), ...(view === "list" ? { view } : {}) }}
//             activeCount={chips.length}
//           />

//           <div className="min-w-0">
//             {/* result bar */}
//             <div className="flex flex-wrap items-center justify-between gap-3">
//               <p className="text-sm text-muted" aria-live="polite">
//                 <strong className="text-base text-brand-950">{result.total}</strong> {result.total === 1 ? "result" : "results"}
//               </p>
//               <div className="flex items-center gap-3">
//                 <SortSelect value={sort} />
//                 <div className="hidden overflow-hidden rounded-md border border-line sm:flex" role="group" aria-label="Layout">
//                   {([["grid", LayoutGrid, "Grid view"], ["list", List, "List view"]] as const).map(([k, Icon, label]) => (
//                     <Link
//                       key={k}
//                       href={href({ view: k === "list" ? "list" : undefined, page: undefined })}
//                       aria-label={label}
//                       aria-current={view === k ? "true" : undefined}
//                       className={cn("grid h-9 w-10 place-items-center transition-colors", view === k ? "bg-brand-700 text-white" : "bg-white text-muted hover:text-brand-700")}
//                     >
//                       <Icon size={17} aria-hidden />
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* active filter chips */}
//             {chips.length > 0 && (
//               <ul className="mt-4 flex flex-wrap items-center gap-2" aria-label="Active filters">
//                 {chips.map((c) => (
//                   <li key={c.label}>
//                     <Link href={c.remove} className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 py-1 pl-3 pr-2 text-xs font-medium text-brand-900 transition-colors hover:border-brand-400" aria-label={`Remove filter ${c.label}`}>
//                       {c.label} <X size={13} aria-hidden />
//                     </Link>
//                   </li>
//                 ))}
//                 <li><Link href="/products" className="px-2 text-xs font-semibold text-brand-700 underline underline-offset-4">Clear all</Link></li>
//               </ul>
//             )}

//             {result.items.length ? (
//               <div className={cn("mt-6 grid gap-5", view === "list" ? "grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3")}>
//                 {result.items.map((p) => <ProductCard key={p.id} p={p} layout={view === "list" ? "row" : "grid"} />)}
//               </div>
//             ) : (
//               <div className="card mt-6 p-10 text-center">
//                 <h2 className="text-xl font-semibold text-brand-950">No matching products found</h2>
//                 <p className="mx-auto mt-2 max-w-md text-sm text-muted">The item may still be available. Send us the product name or model and we will confirm availability.</p>
//                 <Link href={`/get-a-quote${v.q ? `?product=${encodeURIComponent(v.q)}` : ""}`} className="btn btn-primary mt-6">Request Availability / Quote</Link>
//               </div>
//             )}

//             {totalPages > 1 && (
//               <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-4 text-sm">
//                 {page > 1 && <Link className="btn btn-outline btn-sm" href={href({ page: page - 1 > 1 ? String(page - 1) : undefined })}>← Previous</Link>}
//                 <span className="text-muted">Page {page} of {totalPages}</span>
//                 {page < totalPages && <Link className="btn btn-outline btn-sm" href={href({ page: String(page + 1) })}>Next →</Link>}
//               </nav>
//             )}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }



import type { Metadata } from "next";
import Link from "next/link";
import { LayoutGrid, List, X } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { ProductCard } from "@/components/site/ProductCard";
import { CategoryProducts } from "@/components/site/CategoryProducts";
import { ProductFilters } from "@/components/site/ProductFilters";
import { SortSelect } from "@/components/site/SortSelect";
import { getApplicationOptions, getBrands, getCategories, getFacetCounts, searchProducts } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { cn, first } from "@/lib/utils";

type SP = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const sp = await searchParams;
  const slug = first(sp.category);
  const onlyCategory = !!slug && !sp.q && !sp.brand && !sp.model && !sp.application;
  if (onlyCategory) {
    const cat = (await getCategories()).find((c) => c.slug === slug);
    if (cat) {
      return pageMeta({
        title: `${cat.name} Dealers in Karnal`,
        description: cat.description || `${cat.name} from Shakti Pumps, Karnal, Haryana. View specifications and request a quote.`,
        path: `/products?category=${encodeURIComponent(cat.slug)}`,
      });
    }
  }
  const filtered = Object.keys(sp).length > 0;
  return pageMeta({
    title: "Pumps, Motors & Valves Supplier in Haryana",
    description: "Browse pumps, motors, valves, KSB products and industrial components from Shakti Pumps, Karnal, Haryana. Request a quote for any product.",
    path: "/products",
    noindex: filtered, // keep filtered/search URLs out of the index; the canonical list stays indexed
  });
}

export default async function ProductsPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const v = {
    q: first(sp.q)?.slice(0, 100),
    category: first(sp.category),
    brand: first(sp.brand),
    model: first(sp.model)?.slice(0, 80),
    application: first(sp.application),
  };
  const sortRaw = first(sp.sort);
  const sort = sortRaw === "newest" || sortRaw === "name" ? sortRaw : "featured";
  const view = first(sp.view) === "list" ? "list" : "grid";
  const page = Math.max(1, Number(first(sp.page)) || 1);

  // Only a category chosen (e.g. from the header dropdown): show that category's own page.
  const categoryOnly = !!v.category && !v.q && !v.brand && !v.model && !v.application;
  const allCats = await getCategories();
  const cur = allCats.find((c) => c.slug === v.category);
  const kids = cur ? allCats.filter((c) => c.parentId === cur.id && c.id !== cur.id) : [];
  // A main category (e.g. Pumps) shows its own products plus those of its sub-categories.
  const scope = categoryOnly && cur && kids.length ? [cur.slug, ...kids.map((k) => k.slug)] : undefined;
  // Sidebar: sub-categories of a main category, the siblings of a sub-category, or the main categories.
  const sidebar = kids.length
    ? kids
    : cur?.parentId && cur.parentId !== cur.id
      ? allCats.filter((c) => c.parentId === cur.parentId)
      : allCats.filter((c) => !c.parentId);

  // A free-text search covers products and spare parts; category/brand browsing stays within the product catalogue.
  const [categories, brands, apps, counts, result] = await Promise.all([
    getCategories(true),
    getBrands(),
    getApplicationOptions("product"),
    getFacetCounts("product"),
    searchProducts({ ...v, category: scope ? undefined : v.category, categorySlugs: scope, sort, kind: v.q ? undefined : "product", page, pageSize: categoryOnly ? 12 : undefined }),
  ]);
  const totalPages = Math.max(1, Math.ceil(result.total / result.pageSize));

  // Build a link that keeps the current filters, with overrides.
  const href = (over: Record<string, string | undefined>) => {
    const u = new URLSearchParams();
    const all: Record<string, string | undefined> = { ...v, sort: sort === "featured" ? undefined : sort, view: view === "list" ? "list" : undefined, ...over };
    for (const [k, val] of Object.entries(all)) if (val) u.set(k, val);
    return `/products${u.toString() ? `?${u.toString()}` : ""}`;
  };

  const activeCat = categories.find((c) => c.slug === v.category);
  const activeBrand = brands.find((b) => b.slug === v.brand);
  const chips = [
    v.q && { label: `“${v.q}”`, remove: href({ q: undefined, page: undefined }) },
    activeCat && { label: activeCat.name, remove: href({ category: undefined, page: undefined }) },
    activeBrand && { label: activeBrand.name, remove: href({ brand: undefined, page: undefined }) },
    v.application && { label: v.application, remove: href({ application: undefined, page: undefined }) },
    v.model && { label: `Model: ${v.model}`, remove: href({ model: undefined, page: undefined }) },
  ].filter(Boolean) as { label: string; remove: string }[];

  if (categoryOnly && cur) {
    return (
      <>
        <PageHero eyebrow="Products" title={`${cur.name} Dealers in Karnal`} />
        <CategoryProducts
          category={cur}
          sidebar={sidebar}
          items={result.items}
          total={result.total}
          page={page}
          totalPages={totalPages}
          pageHref={(n) => `/products?category=${encodeURIComponent(cur.slug)}${n > 1 ? `&page=${n}` : ""}`}
        />
      </>
    );
  }

  return (
    <>
      <PageHero eyebrow="Products" title={activeCat ? activeCat.name + " Dealers in Karnal" : "Pumps, Motors, Valves & Industrial Components"}>
        {activeCat?.description || "Products built around your requirement. Search by name, model or application, then request a quote."}
      </PageHero>

      <section className="section !pt-10">
        <div className="container-x grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start">
          <ProductFilters
            values={v}
            categories={categories}
            brands={brands}
            applications={apps}
            counts={counts}
            hidden={{ ...(sort !== "featured" ? { sort } : {}), ...(view === "list" ? { view } : {}) }}
            activeCount={chips.length}
          />

          <div className="min-w-0">
            {/* result bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted" aria-live="polite">
                <strong className="text-base text-brand-950">{result.total}</strong> {result.total === 1 ? "result" : "results"}
              </p>
              <div className="flex items-center gap-3">
                <SortSelect value={sort} />
                <div className="hidden overflow-hidden rounded-md border border-line sm:flex" role="group" aria-label="Layout">
                  {([["grid", LayoutGrid, "Grid view"], ["list", List, "List view"]] as const).map(([k, Icon, label]) => (
                    <Link
                      key={k}
                      href={href({ view: k === "list" ? "list" : undefined, page: undefined })}
                      aria-label={label}
                      aria-current={view === k ? "true" : undefined}
                      className={cn("grid h-9 w-10 place-items-center transition-colors", view === k ? "bg-brand-700 text-white" : "bg-white text-muted hover:text-brand-700")}
                    >
                      <Icon size={17} aria-hidden />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* active filter chips */}
            {chips.length > 0 && (
              <ul className="mt-4 flex flex-wrap items-center gap-2" aria-label="Active filters">
                {chips.map((c) => (
                  <li key={c.label}>
                    <Link href={c.remove} className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 py-1 pl-3 pr-2 text-xs font-medium text-brand-900 transition-colors hover:border-brand-400" aria-label={`Remove filter ${c.label}`}>
                      {c.label} <X size={13} aria-hidden />
                    </Link>
                  </li>
                ))}
                <li><Link href="/products" className="px-2 text-xs font-semibold text-brand-700 underline underline-offset-4">Clear all</Link></li>
              </ul>
            )}

            {result.items.length ? (
              <div className={cn("mt-6 grid gap-5", view === "list" ? "grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3")}>
                {result.items.map((p) => <ProductCard key={p.id} p={p} layout={view === "list" ? "row" : "grid"} />)}
              </div>
            ) : (
              <div className="card mt-6 p-10 text-center">
                <h2 className="text-xl font-semibold text-brand-950">No matching products found</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted">The item may still be available. Send us the product name or model and we will confirm availability.</p>
                <Link href={`/get-a-quote${v.q ? `?product=${encodeURIComponent(v.q)}` : ""}`} className="btn btn-primary mt-6">Request Availability / Quote</Link>
              </div>
            )}

            {totalPages > 1 && (
              <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-4 text-sm">
                {page > 1 && <Link className="btn btn-outline btn-sm" href={href({ page: page - 1 > 1 ? String(page - 1) : undefined })}>← Previous</Link>}
                <span className="text-muted">Page {page} of {totalPages}</span>
                {page < totalPages && <Link className="btn btn-outline btn-sm" href={href({ page: String(page + 1) })}>Next →</Link>}
              </nav>
            )}
          </div>
        </div>
      </section>
    </>
  );
}