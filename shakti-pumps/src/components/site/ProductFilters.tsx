// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { SlidersHorizontal, X } from "lucide-react";
// import { cn } from "@/lib/utils";

// type Opt = { slug: string; name: string };
// export type FilterValues = { q?: string; category?: string; brand?: string; model?: string; application?: string };

// function Group({ title, name, items, current, cnt, onPick }: { title: string; name: string; items: Opt[]; current?: string; cnt: Record<string, number>; onPick: () => void }) {
//   return (
//     <div className="border-t border-line pt-5">
//       <fieldset className="min-w-0">
//       <legend className="mb-3 p-0 text-xs font-semibold uppercase tracking-[0.14em] text-brand-950">{title}</legend>
//       <ul className="space-y-1">
//         {[{ slug: "", name: `All ${title.toLowerCase()}` }, ...items].map((o) => (
//           <li key={o.slug || "all"}>
//             <label className="flex cursor-pointer items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-brand-50">
//               <span className="flex items-center gap-2.5">
//                 <input type="radio" name={name} value={o.slug} defaultChecked={(current ?? "") === o.slug} onChange={onPick} className="h-4 w-4 accent-[#123f8c]" />
//                 <span className={cn((current ?? "") === o.slug ? "font-semibold text-brand-800" : "text-ink")}>{o.name}</span>
//               </span>
//               {o.slug && cnt[o.slug] !== undefined && <span className="text-xs text-muted">{cnt[o.slug]}</span>}
//             </label>
//           </li>
//         ))}
//       </ul>
//       </fieldset>
//     </div>
//   );
// }

// /**
//  * Filter sidebar (desktop) / slide-in panel (phone). It is a normal GET form, so it also works without JavaScript.
//  * Choosing a category or brand applies immediately.
//  */
// export function ProductFilters({
//   values,
//   categories,
//   brands,
//   applications,
//   counts,
//   hidden,
//   activeCount,
// }: {
//   values: FilterValues;
//   categories: Opt[];
//   brands: Opt[];
//   applications: string[];
//   counts: { categories: Record<string, number>; brands: Record<string, number> };
//   hidden: Record<string, string>; // sort / view carried through
//   activeCount: number;
// }) {
//   const [open, setOpen] = useState(false);
//   const form = useRef<HTMLFormElement>(null);
//   const router = useRouter();

//   useEffect(() => {
//     document.body.style.overflow = open ? "hidden" : "";
//     const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
//     window.addEventListener("keydown", esc);
//     return () => {
//       document.body.style.overflow = "";
//       window.removeEventListener("keydown", esc);
//     };
//   }, [open]);

//   const submit = () => form.current?.requestSubmit();
//   // Soft navigation (no full page reload). Without JavaScript the form still works as a plain GET.
//   function onSubmit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     const u = new URLSearchParams();
//     for (const [k, v] of new FormData(e.currentTarget).entries()) if (typeof v === "string" && v.trim()) u.set(k, v.trim());
//     setOpen(false);
//     router.push(`/products${u.toString() ? `?${u.toString()}` : ""}`);
//   }

//   const panel = (
//     <form ref={form} action="/products" method="get" role="search" onSubmit={onSubmit} className="space-y-5">
//       {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
//       <div>
//         <label htmlFor="pf-q" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-brand-950">Search</label>
//         <input id="pf-q" type="search" name="q" defaultValue={values.q} placeholder="Name, model or part…" className="input" />
//       </div>
//       <Group title="Categories" name="category" items={categories} current={values.category} cnt={counts.categories} onPick={submit} />
//       <Group title="Brands" name="brand" items={brands} current={values.brand} cnt={counts.brands} onPick={submit} />
//       <div className="border-t border-line pt-5">
//         <label htmlFor="pf-app" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-brand-950">Application</label>
//         <select id="pf-app" name="application" defaultValue={values.application ?? ""} onChange={submit} className="input">
//           <option value="">All applications</option>
//           {applications.map((a) => <option key={a} value={a}>{a}</option>)}
//         </select>
//       </div>
//       <div>
//         <label htmlFor="pf-model" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-brand-950">Model</label>
//         <input id="pf-model" name="model" defaultValue={values.model} placeholder="e.g. model number" className="input" />
//       </div>
//       <div className="flex gap-2 pt-1">
//         <button type="submit" className="btn btn-primary flex-1">Apply</button>
//         {activeCount > 0 && <Link href="/products" className="btn btn-outline">Clear</Link>}
//       </div>
//     </form>
//   );

//   return (
//     <>
//       {/* phone: button + slide-in panel */}
//       <button type="button" onClick={() => setOpen(true)} className="btn btn-outline w-full lg:hidden" aria-haspopup="dialog">
//         <SlidersHorizontal size={16} aria-hidden /> Filters{activeCount > 0 && <span className="rounded-full bg-brand-700 px-2 py-0.5 text-xs text-white">{activeCount}</span>}
//       </button>
//       <div className={cn("fixed inset-0 z-[70] lg:hidden", open ? "" : "pointer-events-none")} inert={!open}>
//         <div onClick={() => setOpen(false)} className={cn("absolute inset-0 bg-black/50 transition-opacity duration-300", open ? "opacity-100" : "opacity-0")} />
//         <div
//           role="dialog"
//           aria-modal="true"
//           aria-label="Filters"
//           data-lenis-prevent
//           className={cn("absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto bg-white p-5 shadow-2xl transition-transform duration-300", open ? "translate-x-0" : "-translate-x-full")}
//         >
//           <div className="mb-5 flex items-center justify-between">
//             <p className="text-lg font-semibold text-brand-950">Filters</p>
//             <button type="button" onClick={() => setOpen(false)} aria-label="Close filters" className="grid h-9 w-9 place-items-center rounded-md border border-line"><X size={18} aria-hidden /></button>
//           </div>
//           {open && panel}
//         </div>
//       </div>

//       {/* desktop: sticky sidebar */}
//       <aside className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto rounded-xl border border-line bg-white p-5 lg:block" data-lenis-prevent aria-label="Filter products">
//         {!open && panel}
//       </aside>
//     </>
//   );
// }




"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { SPARE_TYPES } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Opt = { slug: string; name: string };
export type FilterValues = { q?: string; category?: string; brand?: string; model?: string; application?: string; type?: string };

function Group({ title, name, items, current, cnt, onPick }: { title: string; name: string; items: Opt[]; current?: string; cnt: Record<string, number>; onPick: () => void }) {
  return (
    <div className="border-t border-line pt-5">
      <fieldset className="min-w-0">
      <legend className="mb-3 p-0 text-xs font-semibold uppercase tracking-[0.14em] text-brand-950">{title}</legend>
      <ul className="space-y-1">
        {[{ slug: "", name: `All ${title.toLowerCase()}` }, ...items].map((o) => (
          <li key={o.slug || "all"}>
            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-brand-50">
              <span className="flex items-center gap-2.5">
                <input type="radio" name={name} value={o.slug} defaultChecked={(current ?? "") === o.slug} onChange={onPick} className="h-4 w-4 accent-[#123f8c]" />
                <span className={cn((current ?? "") === o.slug ? "font-semibold text-brand-800" : "text-ink")}>{o.name}</span>
              </span>
              {o.slug && cnt[o.slug] !== undefined && <span className="text-xs text-muted">{cnt[o.slug]}</span>}
            </label>
          </li>
        ))}
      </ul>
      </fieldset>
    </div>
  );
}

/**
 * Filter sidebar (desktop) / slide-in panel (phone). It is a normal GET form, so it also works without JavaScript.
 * Choosing a category or brand applies immediately.
 */
export function ProductFilters({
  values,
  categories,
  brands,
  applications,
  counts,
  hidden,
  activeCount,
  mode = "product",
}: {
  values: FilterValues;
  categories: Opt[];
  brands: Opt[];
  applications: string[];
  counts: { categories: Record<string, number>; brands: Record<string, number>; types?: Record<string, number> };
  hidden: Record<string, string>; // sort / view carried through
  activeCount: number;
  /** "spare" swaps Categories for Part type and hides Application. */
  mode?: "product" | "spare";
}) {
  const spare = mode === "spare";
  const action = spare ? "/spare-parts" : "/products";
  const [open, setOpen] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const router = useRouter();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  const submit = () => form.current?.requestSubmit();
  // Soft navigation (no full page reload). Without JavaScript the form still works as a plain GET.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const u = new URLSearchParams();
    for (const [k, v] of new FormData(e.currentTarget).entries()) if (typeof v === "string" && v.trim()) u.set(k, v.trim());
    setOpen(false);
    router.push(`${action}${u.toString() ? `?${u.toString()}` : ""}`);
  }

  const panel = (
    <form ref={form} action={action} method="get" role="search" onSubmit={onSubmit} className="space-y-5">
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <div>
        <label htmlFor="pf-q" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-brand-950">Search</label>
        <input id="pf-q" type="search" name="q" defaultValue={values.q} placeholder="Name, model or part…" className="input" />
      </div>
      {spare ? (
        <Group title="Part type" name="type" items={SPARE_TYPES.map((t) => ({ slug: t, name: t }))} current={values.type} cnt={counts.types ?? {}} onPick={submit} />
      ) : (
        <Group title="Categories" name="category" items={categories} current={values.category} cnt={counts.categories} onPick={submit} />
      )}
      <Group title="Brands" name="brand" items={brands} current={values.brand} cnt={counts.brands} onPick={submit} />
      {!spare && <div className="border-t border-line pt-5">
        <label htmlFor="pf-app" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-brand-950">Application</label>
        <select id="pf-app" name="application" defaultValue={values.application ?? ""} onChange={submit} className="input">
          <option value="">All applications</option>
          {applications.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
      </div>}
      <div>
        <label htmlFor="pf-model" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-brand-950">Model</label>
        <input id="pf-model" name="model" defaultValue={values.model} placeholder="e.g. model number" className="input" />
      </div>
      <div className="flex gap-2 pt-1">
        <button type="submit" className="btn btn-primary flex-1">Apply</button>
        {activeCount > 0 && <Link href={action} className="btn btn-outline">Clear</Link>}
      </div>
    </form>
  );

  return (
    <>
      {/* phone: button + slide-in panel */}
      <button type="button" onClick={() => setOpen(true)} className="btn btn-outline w-full lg:hidden" aria-haspopup="dialog">
        <SlidersHorizontal size={16} aria-hidden /> Filters{activeCount > 0 && <span className="rounded-full bg-brand-700 px-2 py-0.5 text-xs text-white">{activeCount}</span>}
      </button>
      <div className={cn("fixed inset-0 z-[70] lg:hidden", open ? "" : "pointer-events-none")} inert={!open}>
        <div onClick={() => setOpen(false)} className={cn("absolute inset-0 bg-black/50 transition-opacity duration-300", open ? "opacity-100" : "opacity-0")} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filters"
          data-lenis-prevent
          className={cn("absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto bg-white p-5 shadow-2xl transition-transform duration-300", open ? "translate-x-0" : "-translate-x-full")}
        >
          <div className="mb-5 flex items-center justify-between">
            <p className="text-lg font-semibold text-brand-950">Filters</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close filters" className="grid h-9 w-9 place-items-center rounded-md border border-line"><X size={18} aria-hidden /></button>
          </div>
          {open && panel}
        </div>
      </div>

      {/* desktop: sticky sidebar */}
      <aside className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto rounded-xl border border-line bg-white p-5 lg:block" data-lenis-prevent aria-label={spare ? "Filter spare parts" : "Filter products"}>
        {!open && panel}
      </aside>
    </>
  );
}