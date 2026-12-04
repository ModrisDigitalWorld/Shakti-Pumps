
// import Link from "next/link";
// import type { ProductRow } from "@/lib/queries";
// import { Img } from "./Img";
// import { CompareButton } from "./CompareButton";
// import { productHref } from "./links";

// export function ProductCard({ p, layout = "grid" }: { p: ProductRow; layout?: "grid" | "row" }) {
//   const row = layout === "row";
//   const href = productHref(p);
//   const quote = `/get-a-quote?${new URLSearchParams({ [p.kind === "spare" ? "spare" : "product"]: p.name }).toString()}`;
//   return (
//     <article className={row ? "card group flex flex-col overflow-hidden sm:flex-row" : "card group flex flex-col overflow-hidden"}>
//       <Link href={href} className={row ? "block sm:w-64 sm:shrink-0" : "block"} aria-label={p.name}>
//         <Img src={p.imageUrl} alt={p.name} fit="contain" className={row ? "border-b border-line sm:h-full sm:border-b-0 sm:border-r" : "border-b border-line"} />
//       </Link>
//       <div className="flex flex-1 flex-col p-5">
//         <div className="flex flex-wrap gap-x-3 text-xs font-semibold uppercase tracking-wider text-brand-600">
//           {p.brandName && <span>{p.brandName}</span>}
//           {p.kind === "spare" ? p.partType && <span className="text-muted">{p.partType}</span> : p.categoryName && <span className="text-muted">{p.categoryName}</span>}
//         </div>
//         <h3 className="mt-2 text-lg font-semibold leading-snug text-brand-950">
//           <Link href={href} className="hover:text-brand-700">{p.name}</Link>
//         </h3>
//         <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{p.shortDescription}</p>
//         {p.kind === "product" && <CompareButton slug={p.slug} name={p.name} />}
//         <div className="mt-auto flex gap-2 pt-5">
//           <Link href={href} className="btn btn-outline btn-sm flex-1">View Details</Link>
//           <Link href={quote} className="btn btn-primary btn-sm flex-1">Request Quote</Link>
//         </div>
//       </div>
//     </article>
//   );
// }





// import Link from "next/link";
// import type { ProductRow } from "@/lib/queries";
// import { Img } from "./Img";
// import { CompareButton } from "./CompareButton";
// import { productHref } from "./links";

// export function ProductCard({ p, layout = "grid" }: { p: ProductRow; layout?: "grid" | "row" }) {
//   const row = layout === "row";
//   const href = productHref(p);
//   const quote = `/get-a-quote?${new URLSearchParams({ [p.kind === "spare" ? "spare" : "product"]: p.name }).toString()}`;
//   return (
//     <article className={row ? "card group flex h-full flex-col overflow-hidden sm:flex-row" : "card group flex h-full flex-col overflow-hidden"}>
//       <Link href={href} className={row ? "block sm:w-64 sm:shrink-0" : "block"} aria-label={p.name}>
//         <Img
//           src={p.imageUrl}
//           alt={p.name}
//           fit="cover"
//           className={
//             row
//               ? "aspect-[4/3] w-full border-b border-line object-cover sm:h-full sm:w-64 sm:border-b-0 sm:border-r"
//               : "aspect-[4/3] w-full border-b border-line object-cover"
//           }
//         />
//       </Link>
//       <div className="flex flex-1 flex-col p-5">
//         <div className="flex flex-wrap gap-x-3 text-xs font-semibold uppercase tracking-wider text-brand-600">
//           {p.brandName && <span>{p.brandName}</span>}
//           {p.kind === "spare" ? p.partType && <span className="text-muted">{p.partType}</span> : p.categoryName && <span className="text-muted">{p.categoryName}</span>}
//         </div>
//         <h3 className="mt-2 text-lg font-semibold leading-snug text-brand-950">
//           <Link href={href} className="hover:text-brand-700">{p.name}</Link>
//         </h3>
//         <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{p.shortDescription}</p>
//         {p.kind === "product" && <CompareButton slug={p.slug} name={p.name} />}
//         <div className="mt-auto flex gap-2 pt-5">
//           <Link href={href} className="btn btn-outline btn-sm flex-1">View Details</Link>
//           <Link href={quote} className="btn btn-primary btn-sm flex-1">Request Quote</Link>
//         </div>
//       </div>
//     </article>
//   );
// }







import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProductRow } from "@/lib/queries";
import { Img } from "./Img";
import { CompareButton } from "./CompareButton";
import { productHref } from "./links";

export function ProductCard({ p, layout = "grid" }: { p: ProductRow; layout?: "grid" | "row" }) {
  const row = layout === "row";
  const href = productHref(p);
  const quote = `/get-a-quote?${new URLSearchParams({ [p.kind === "spare" ? "spare" : "product"]: p.name }).toString()}`;
  const tag = p.kind === "spare" ? p.partType : p.categoryName;

  return (
    <article
      className={
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-[0_24px_50px_-24px_rgb(15_23_42/0.35)]" +
        (row ? " sm:flex-row" : "")
      }
    >
      {/* image */}
      <Link
        href={href}
        aria-label={p.name}
        className={"relative block overflow-hidden bg-gradient-to-br from-brand-50 to-surface " + (row ? "sm:w-72 sm:shrink-0" : "")}
      >
        <Img
          src={p.imageUrl}
          alt={p.name}
          fit="cover"
          className={
            "aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 " + (row ? "sm:h-full sm:w-72" : "")
          }
        />
        {p.brandName && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-800 shadow-sm backdrop-blur">
            {p.brandName}
          </span>
        )}
        <span
          aria-hidden
          className="absolute bottom-3 right-3 grid h-9 w-9 translate-y-2 place-items-center rounded-full bg-brand-700 text-white opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight size={16} />
        </span>
      </Link>

      {/* content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {tag && (
          <span className="w-fit rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-700">{tag}</span>
        )}
        <h3 className="mt-3 text-lg font-semibold leading-snug text-brand-950">
          <Link href={href} className="transition-colors hover:text-brand-700">
            {p.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{p.shortDescription}</p>

        {p.kind === "product" && <CompareButton slug={p.slug} name={p.name} />}

        <div className="mt-auto grid grid-cols-2 gap-2 border-t border-line pt-5">
          <Link href={href} className="btn btn-outline btn-sm whitespace-nowrap !px-3">
            View Details
          </Link>
          <Link href={quote} className="btn btn-primary btn-sm whitespace-nowrap !px-3">
            Request Quote
          </Link>
        </div>
      </div>
    </article>
  );
}