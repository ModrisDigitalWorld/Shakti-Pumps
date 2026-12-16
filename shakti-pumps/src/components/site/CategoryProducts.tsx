
// import Link from "next/link";
// import { Img } from "./Img";
// import { CompareButton } from "./CompareButton";
// import { categoryHref, productHref } from "./links";
// import { cn } from "@/lib/utils";
// import type { ProductRow, getCategories } from "@/lib/queries";

// type Cat = Awaited<ReturnType<typeof getCategories>>[number];

// /** Label / value table: striped rows, bold label on the left. */
// function SpecTable({ rows }: { rows: { label: string; value: string }[] }) {
//   return (
//     <div className="overflow-hidden rounded-lg border border-line">
//       <table className="w-full text-sm" aria-label="Specifications">
//         <tbody>
//           {rows.map((r, i) => (
//             <tr key={r.label} className={i % 2 === 0 ? "bg-surface" : "bg-white"}>
//               <th scope="row" className="w-[42%] px-4 py-3 text-left align-top font-semibold text-brand-950">{r.label}</th>
//               <td className="px-4 py-3 text-muted">{r.value}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// /**
//  * A category's own page: Categories list on the left; heading, intro box and one block per product on the right.
//  * Used by /products?category=slug.
//  */
// export function CategoryProducts({
//   category,
//   sidebar,
//   items,
//   total,
//   page,
//   totalPages,
//   pageHref,
// }: {
//   category: Cat;
//   sidebar: Cat[];
//   items: ProductRow[];
//   total: number;
//   page: number;
//   totalPages: number;
//   pageHref: (page: number) => string;
// }) {
//   const brandNames = Array.from(new Set(items.map((p) => p.brandName).filter((b): b is string => !!b))).slice(0, 3);
//   const intro =
//     category.description ||
//     `Browse ${category.name} from Shakti Pumps, Karnal. Open any product for full details, or send us the model or your requirement and we will confirm availability and send a quote.`;

//   return (
//     <section className="section !pt-12">
//       <div className="container-x grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
//         {/* Categories */}
//         <aside aria-label="Product categories" className="lg:sticky lg:top-28 lg:self-start">
//           <div className="flex items-center gap-4">
//             <h2 className="text-sm font-bold uppercase tracking-wide text-brand-950">Categories</h2>
//             <span aria-hidden className="h-px flex-1 bg-brand-600" />
//           </div>
//           <ul className="mt-4">
//             {sidebar.map((c) => {
//               const on = c.slug === category.slug;
//               return (
//                 <li key={c.id} className="border-b border-line last:border-0">
//                   <Link
//                     href={categoryHref(c)}
//                     aria-current={on ? "page" : undefined}
//                     className={cn("block py-3 text-[15px] transition-colors hover:text-brand-700", on ? "font-semibold text-brand-700" : "text-ink")}
//                   >
//                     {c.name}
//                   </Link>
//                 </li>
//               );
//             })}
//           </ul>
//         </aside>

//         {/* Heading, intro, products */}
//         <div className="min-w-0">
//           <div className="flex flex-wrap items-start justify-between gap-4">
//             <h2 className="text-2xl font-bold tracking-tight text-brand-800 sm:text-3xl">{category.name} Dealers in Karnal</h2>
//             {brandNames.length > 0 && (
//               <ul className="flex flex-wrap gap-2" aria-label="Brands">
//                 {brandNames.map((b) => (
//                   <li key={b} className="rounded-full border border-line bg-surface px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-900">{b}</li>
//                 ))}
//               </ul>
//             )}
//           </div>

//           <div className="mt-6 rounded-lg border border-line bg-white p-5 text-base leading-relaxed text-ink/90">{intro}</div>

//           {items.length === 0 ? (
//             <div className="card mt-8 p-10 text-center">
//               <h3 className="text-xl font-semibold text-brand-950">Products coming soon</h3>
//               <p className="mx-auto mt-2 max-w-md text-sm text-muted">The item may still be available. Send us the product name or model and we will confirm availability.</p>
//               <Link href={`/get-a-quote?product=${encodeURIComponent(category.name)}`} className="btn btn-primary mt-6">Request Availability / Quote</Link>
//             </div>
//           ) : (
//             <div className="mt-8 space-y-8">
//               {items.map((p) => {
//                 const href = productHref(p);
//                 const quote = `/get-a-quote?${new URLSearchParams({ product: p.name }).toString()}`;
//                 return (
//                   <article key={p.id} className="grid gap-6 rounded-lg border border-line bg-white p-5 sm:p-7 md:grid-cols-[13rem_minmax(0,1fr)]">
//                     <Link href={href} aria-label={p.name} className="block self-start">
//                       <div className="rounded-sm border-[6px] border-[#d1d5db] bg-white p-1">
//                         <Img src={p.imageUrl} alt={p.name} fit="cover" className="aspect-[5/4] w-full object-cover" />
//                       </div>
//                     </Link>
//                     <div className="min-w-0">
//                       <h3 className="text-xl font-bold uppercase tracking-tight text-brand-950">
//                         <Link href={href} className="transition-colors hover:text-brand-700">{p.name}</Link>
//                       </h3>
//                       {p.shortDescription && <p className="mt-2 text-base leading-relaxed text-ink/90">{p.shortDescription}</p>}
//                       {p.applications.length > 0 && (
//                         <p className="mt-3 text-base leading-relaxed text-ink/90">
//                           <span className="font-semibold text-brand-950">Applications:</span> {p.applications.join(", ")}
//                         </p>
//                       )}
//                       {p.specs.length > 0 && (
//                         <div className="mt-4">
//                           <SpecTable rows={p.specs} />
//                         </div>
//                       )}
//                       <CompareButton slug={p.slug} name={p.name} />
//                       <div className="mt-5 flex flex-wrap gap-3">
//                         <Link href={href} className="btn btn-outline btn-sm">View Details</Link>
//                         <Link href={quote} className="btn btn-primary btn-sm">Request Quote</Link>
//                       </div>
//                     </div>
//                   </article>
//                 );
//               })}
//             </div>
//           )}

//           {totalPages > 1 && (
//             <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-4 text-sm">
//               {page > 1 && <Link className="btn btn-outline btn-sm" href={pageHref(page - 1)}>← Previous</Link>}
//               <span className="text-muted">Page {page} of {totalPages}</span>
//               {page < totalPages && <Link className="btn btn-outline btn-sm" href={pageHref(page + 1)}>Next →</Link>}
//             </nav>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }




// import Link from "next/link";
// import { Img } from "./Img";
// import { CompareButton } from "./CompareButton";
// import { categoryHref, productHref } from "./links";
// import { cn } from "@/lib/utils";
// import type { ProductRow, getCategories } from "@/lib/queries";

// type Cat = Awaited<ReturnType<typeof getCategories>>[number];

// /** Label / value table: striped rows, bold label on the left. */
// function SpecTable({ rows }: { rows: { label: string; value: string }[] }) {
//   return (
//     <div className="overflow-hidden rounded-lg border border-line">
//       <table className="w-full text-sm" aria-label="Specifications">
//         <tbody>
//           {rows.map((r, i) => (
//             <tr key={r.label} className={i % 2 === 0 ? "bg-surface" : "bg-white"}>
//               <th scope="row" className="w-[42%] px-4 py-3 text-left align-top font-semibold text-brand-950">{r.label}</th>
//               <td className="px-4 py-3 text-muted">{r.value}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// /**
//  * A category's own page: Categories list on the left; heading, intro box and one block per product on the right.
//  * Used by /products?category=slug.
//  */
// export function CategoryProducts({
//   category,
//   sidebar,
//   items,
//   total,
//   page,
//   totalPages,
//   pageHref,
// }: {
//   category: Cat;
//   sidebar: Cat[];
//   items: ProductRow[];
//   total: number;
//   page: number;
//   totalPages: number;
//   pageHref: (page: number) => string;
// }) {
//   const brandNames = Array.from(new Set(items.map((p) => p.brandName).filter((b): b is string => !!b))).slice(0, 3);
//   const intro =
//     category.description ||
//     `Browse ${category.name} from Shakti Pumps, Karnal. Open any product for full details, or send us the model or your requirement and we will confirm availability and send a quote.`;

//   return (
//     <section className="section !pt-12">
//       <div className="container-x grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
//         {/* Categories */}
//         <aside aria-label="Product categories" className="lg:sticky lg:top-28 lg:self-start">
//           <div className="flex items-center gap-4">
//             <h2 className="text-sm font-bold uppercase tracking-wide text-brand-950">Categories</h2>
//             <span aria-hidden className="h-px flex-1 bg-brand-600" />
//           </div>
//           <ul className="mt-4">
//             {sidebar.map((c) => {
//               const on = c.slug === category.slug;
//               return (
//                 <li key={c.id} className="border-b border-line last:border-0">
//                   <Link
//                     href={categoryHref(c)}
//                     aria-current={on ? "page" : undefined}
//                     className={cn("block py-3 text-[15px] transition-colors hover:text-brand-700", on ? "font-semibold text-brand-700" : "text-ink")}
//                   >
//                     {c.name}
//                   </Link>
//                 </li>
//               );
//             })}
//           </ul>
//         </aside>

//         {/* Heading, intro, products */}
//         <div className="min-w-0">
//           <div className="flex flex-wrap items-start justify-between gap-4">
//             <h2 className="text-2xl font-bold tracking-tight text-brand-800 sm:text-3xl">{category.name} Dealers in Karnal</h2>
//             {brandNames.length > 0 && (
//               <ul className="flex flex-wrap gap-2" aria-label="Brands">
//                 {brandNames.map((b) => (
//                   <li key={b} className="rounded-full border border-line bg-surface px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-900">{b}</li>
//                 ))}
//               </ul>
//             )}
//           </div>

//           <div className="mt-6 rounded-lg border border-line bg-white p-5 text-base leading-relaxed text-ink/90">{intro}</div>

//           {items.length === 0 ? (
//             <div className="card mt-8 p-10 text-center">
//               <h3 className="text-xl font-semibold text-brand-950">Products coming soon</h3>
//               <p className="mx-auto mt-2 max-w-md text-sm text-muted">The item may still be available. Send us the product name or model and we will confirm availability.</p>
//               <Link href={`/get-a-quote?product=${encodeURIComponent(category.name)}`} className="btn btn-primary mt-6">Request Availability / Quote</Link>
//             </div>
//           ) : (
//             <div className="mt-8 space-y-8">
//               {items.map((p) => {
//                 const href = productHref(p);
//                 const quote = `/get-a-quote?${new URLSearchParams({ product: p.name }).toString()}`;
//                 return (
//                   <article key={p.id} className="grid gap-6 rounded-lg border border-line bg-white p-5 sm:p-7 md:grid-cols-[17rem_minmax(0,1fr)] lg:grid-cols-[22rem_minmax(0,1fr)]">
//                     <Link href={href} aria-label={p.name} className="block self-start">
//                       <div className="rounded-sm border-[6px] border-[#d1d5db] bg-white p-1">
//                         <Img src={p.imageUrl} alt={p.name} fit="cover" className="aspect-[5/4] w-full object-cover" />
//                       </div>
//                     </Link>
//                     <div className="min-w-0">
//                       <h3 className="text-xl font-bold uppercase tracking-tight text-brand-950">
//                         <Link href={href} className="transition-colors hover:text-brand-700">{p.name}</Link>
//                       </h3>
//                       {p.shortDescription && <p className="mt-2 text-base leading-relaxed text-ink/90">{p.shortDescription}</p>}
//                       {p.applications.length > 0 && (
//                         <p className="mt-3 text-base leading-relaxed text-ink/90">
//                           <span className="font-semibold text-brand-950">Applications:</span> {p.applications.join(", ")}
//                         </p>
//                       )}
//                       {p.specs.length > 0 && (
//                         <div className="mt-4">
//                           <SpecTable rows={p.specs} />
//                         </div>
//                       )}
//                       <CompareButton slug={p.slug} name={p.name} />
//                       <div className="mt-5 flex flex-wrap gap-3">
//                         <Link href={href} className="btn btn-outline btn-sm">View Details</Link>
//                         <Link href={quote} className="btn btn-primary btn-sm">Request Quote</Link>
//                       </div>
//                     </div>
//                   </article>
//                 );
//               })}
//             </div>
//           )}

//           {totalPages > 1 && (
//             <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-4 text-sm">
//               {page > 1 && <Link className="btn btn-outline btn-sm" href={pageHref(page - 1)}>← Previous</Link>}
//               <span className="text-muted">Page {page} of {totalPages}</span>
//               {page < totalPages && <Link className="btn btn-outline btn-sm" href={pageHref(page + 1)}>Next →</Link>}
//             </nav>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }



import Link from "next/link";
import { Img } from "./Img";
import { CompareButton } from "./CompareButton";
import { categoryHref, productHref } from "./links";
import { cn } from "@/lib/utils";
import type { ProductRow, getCategories } from "@/lib/queries";

type Cat = Awaited<ReturnType<typeof getCategories>>[number];

/** "Size DN 50 to 250 mm" (typed without a colon) becomes ["Size", "DN 50 to 250 mm"]. Proper "Label: Value" entries are kept as they are. */
function splitSpec(sp: { label: string; value: string }): [string, string] {
  const label = sp.label.trim();
  const value = (sp.value ?? "").trim();
  if (value) return [label, value];
  const colon = label.indexOf(":");
  if (colon > 0) return [label.slice(0, colon).trim(), label.slice(colon + 1).trim()];
  const space = label.search(/\s/);
  return space > 0 ? [label.slice(0, space), label.slice(space + 1).trim()] : [label, ""];
}

/** Label / value table: striped rows, bold label on the left. */
function SpecTable({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <table className="w-full text-sm" aria-label="Specifications">
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.label} className={i % 2 === 0 ? "bg-surface" : "bg-white"}>
              <th scope="row" className="w-[42%] px-4 py-3 text-left align-top font-semibold text-brand-950">{r.label}</th>
              <td className="px-4 py-3 text-muted">{r.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * A category's own page: Categories list on the left; heading, intro box and one block per product on the right.
 * Used by /products?category=slug.
 */
export function CategoryProducts({
  category,
  sidebar,
  items,
  total,
  page,
  totalPages,
  pageHref,
}: {
  category: Cat;
  sidebar: Cat[];
  items: ProductRow[];
  total: number;
  page: number;
  totalPages: number;
  pageHref: (page: number) => string;
}) {
  const brandNames = Array.from(new Set(items.map((p) => p.brandName).filter((b): b is string => !!b))).slice(0, 3);
  const intro =
    category.description ||
    `Browse ${category.name} from Shakti Pumps, Karnal. Open any product for full details, or send us the model or your requirement and we will confirm availability and send a quote.`;

  return (
    <section className="section !pt-12">
      <div className="container-x grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
        {/* Categories */}
        <aside aria-label="Product categories" className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-brand-950">Categories</h2>
            <span aria-hidden className="h-px flex-1 bg-brand-600" />
          </div>
          <ul className="mt-4">
            {sidebar.map((c) => {
              const on = c.slug === category.slug;
              return (
                <li key={c.id} className="border-b border-line last:border-0">
                  <Link
                    href={categoryHref(c)}
                    aria-current={on ? "page" : undefined}
                    className={cn("block py-3 text-[15px] transition-colors hover:text-brand-700", on ? "font-semibold text-brand-700" : "text-ink")}
                  >
                    {c.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Heading, intro, products */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-brand-800 sm:text-3xl">{category.name} Dealers in Karnal</h2>
            {brandNames.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label="Brands">
                {brandNames.map((b) => (
                  <li key={b} className="rounded-full border border-line bg-surface px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-900">{b}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 rounded-lg border border-line bg-white p-5 text-base leading-relaxed text-ink/90">{intro}</div>

          {items.length === 0 ? (
            <div className="card mt-8 p-10 text-center">
              <h3 className="text-xl font-semibold text-brand-950">Products coming soon</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">The item may still be available. Send us the product name or model and we will confirm availability.</p>
              <Link href={`/get-a-quote?product=${encodeURIComponent(category.name)}`} className="btn btn-primary mt-6">Request Availability / Quote</Link>
            </div>
          ) : (
            <div className="mt-8 space-y-8">
              {items.map((p) => {
                const href = productHref(p);
                const quote = `/get-a-quote?${new URLSearchParams({ product: p.name }).toString()}`;
                return (
                  <article key={p.id} className="grid gap-6 rounded-lg border border-line bg-white p-5 sm:p-7 md:grid-cols-[17rem_minmax(0,1fr)] lg:grid-cols-[22rem_minmax(0,1fr)]">
                    <Link href={href} aria-label={p.name} className="block self-start">
                      <div className="rounded-sm border-[6px] border-[#d1d5db] bg-white p-1">
                        <Img src={p.imageUrl} alt={p.name} fit="cover" className="aspect-[5/4] w-full object-cover" />
                      </div>
                    </Link>
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold uppercase tracking-tight text-brand-950">
                        <Link href={href} className="transition-colors hover:text-brand-700">{p.name}</Link>
                      </h3>
                      {p.shortDescription && <p className="mt-2 text-base leading-relaxed text-ink/90">{p.shortDescription}</p>}
                      {p.applications.length > 0 && (
                        <p className="mt-3 text-base leading-relaxed text-ink/90">
                          <span className="font-semibold text-brand-950">Applications:</span> {p.applications.join(", ")}
                        </p>
                      )}
                      {p.specs.length > 0 && (
                        <div className="mt-4">
                          <SpecTable rows={p.specs.map(splitSpec).map(([label, value]) => ({ label, value }))} />
                        </div>
                      )}
                      <CompareButton slug={p.slug} name={p.name} />
                      <div className="mt-5 flex flex-wrap gap-3">
                        <Link href={href} className="btn btn-outline btn-sm">View Details</Link>
                        <Link href={quote} className="btn btn-primary btn-sm">Request Quote</Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-4 text-sm">
              {page > 1 && <Link className="btn btn-outline btn-sm" href={pageHref(page - 1)}>← Previous</Link>}
              <span className="text-muted">Page {page} of {totalPages}</span>
              {page < totalPages && <Link className="btn btn-outline btn-sm" href={pageHref(page + 1)}>Next →</Link>}
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}