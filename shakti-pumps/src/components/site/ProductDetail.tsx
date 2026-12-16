
// import Link from "next/link";
// import { Check } from "lucide-react";
// import { notFound } from "next/navigation";
// import { EnquiryForm } from "@/components/site/EnquiryForm";
// import { Breadcrumbs } from "@/components/site/Breadcrumbs";
// import { ProductGallery } from "@/components/site/ProductGallery";
// import { ProductTabs, type Tab } from "@/components/site/ProductTabs";
// import { StickyQuoteBar } from "@/components/site/StickyQuoteBar";
// import { JsonLd } from "@/components/site/JsonLd";
// import { ProductCard } from "@/components/site/ProductCard";
// import { getProductBySlug, getRelated } from "@/lib/queries";
// import { getSettings } from "@/lib/settings";
// import { siteUrl } from "@/lib/seo";
// import { telHref, waHref } from "@/lib/utils";

// export async function ProductDetail({ slug, kind }: { slug: string; kind: "product" | "spare" }) {
//   const p = await getProductBySlug(slug, kind);
//   if (!p) notFound();
//   const [s, related] = await Promise.all([getSettings(), getRelated(p)]);
//   const spare = kind === "spare";
//   const base = siteUrl();
//   const listHref = spare ? "/spare-parts" : "/products";
//   const call = telHref(s.phone);
//   const wa = waHref(s.whatsapp, `Hello, I would like to enquire about: ${p.name}`);

//   const info: [string, string][] = spare
//     ? [
//         ["Part name", p.name],
//         ["Part type", p.partType],
//         ["Brand", p.brandName ?? ""],
//         ["Compatible equipment", p.compatibleEquipment],
//         ["Model", p.models.join(", ")],
//         ["Application", p.applications.join(", ")],
//         ["Material / specification", p.material],
//         ["Availability", p.availability],
//       ]
//     : [];
//   const infoRows = info.filter(([, v]) => v);

//   const tabs: Tab[] = [];
//   if (p.overview || p.features.length > 0) {
//     tabs.push({
//       id: "overview",
//       label: spare ? "Notes" : "Overview",
//       content: (
//         <div className="max-w-4xl space-y-8">
//           {p.overview && <p className="whitespace-pre-line text-base leading-relaxed text-muted">{p.overview}</p>}
//           {p.features.length > 0 && (
//             <div>
//               <h2 className="text-lg font-semibold text-brand-950">Key features</h2>
//               <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
//                 {p.features.map((f) => (
//                   <li key={f} className="flex gap-3 text-muted">
//                     <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"><Check size={13} strokeWidth={3} aria-hidden /></span>
//                     {f}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>
//       ),
//     });
//   }
//   if (p.specs.length > 0) {
//     tabs.push({
//       id: "specs",
//       label: "Specifications",
//       content: (
//         <table className="w-full max-w-4xl overflow-hidden rounded-lg border border-line text-sm">
//           <tbody>
//             {p.specs.map((sp, i) => (
//               <tr key={sp.label} className={i % 2 ? "bg-white" : "bg-surface"}>
//                 <th scope="row" className="w-2/5 px-4 py-3 text-left font-semibold text-brand-950">{sp.label}</th>
//                 <td className="px-4 py-3 text-muted">{sp.value}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       ),
//     });
//   }
//   if (!spare && (p.applications.length > 0 || p.models.length > 0)) {
//     tabs.push({
//       id: "applications",
//       label: "Applications & models",
//       content: (
//         <div className="grid max-w-4xl gap-10 sm:grid-cols-2">
//           {p.applications.length > 0 && (
//             <div>
//               <h2 className="text-lg font-semibold text-brand-950">Applications</h2>
//               <ul className="mt-4 space-y-2.5">
//                 {p.applications.map((a) => (
//                   <li key={a} className="flex gap-3 text-muted">
//                     <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"><Check size={13} strokeWidth={3} aria-hidden /></span>
//                     {a}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//           {p.models.length > 0 && (
//             <div>
//               <h2 className="text-lg font-semibold text-brand-950">Available models</h2>
//               <ul className="mt-4 flex flex-wrap gap-2">
//                 {p.models.map((m) => <li key={m} className="rounded-md border border-line bg-white px-3 py-1.5 text-sm text-ink">{m}</li>)}
//               </ul>
//             </div>
//           )}
//         </div>
//       ),
//     });
//   }

//   return (
//     <>
//       <StickyQuoteBar name={p.name} waHref={wa} label={spare ? "Send Enquiry" : "Request a Quote"} />
//       <div className="border-b border-line bg-surface">
//         <div className="container-x py-4">
//           <Breadcrumbs
//             items={[
//               { label: "Home", href: "/" },
//               { label: spare ? "Spare Parts" : "Products", href: listHref },
//               { label: p.name },
//             ]}
//           />
//         </div>
//       </div>

//       <section className="section !py-10 lg:!py-14">
//         <div className="container-x grid gap-10 lg:grid-cols-2">
//           <ProductGallery images={[p.imageUrl, ...p.gallery].filter((x): x is string => !!x)} name={p.name} />

//           <div>
//             <div className="flex flex-wrap gap-x-4 text-xs font-semibold uppercase tracking-wider text-brand-600">
//               {p.brandName && <span>{p.brandName}</span>}
//               {spare ? p.partType && <span className="text-muted">{p.partType}</span> : p.categoryName && <span className="text-muted">{p.categoryName}</span>}
//             </div>
//             <h1 className="mt-3 text-3xl font-semibold tracking-tight text-brand-950 sm:text-4xl">{p.name}</h1>
//             <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{p.shortDescription}</p>
//             {!spare && p.specs.length > 0 && (
//               <ul className="mt-5 flex flex-wrap gap-2" aria-label="Key specifications">
//                 {p.specs.slice(0, 3).map((sp) => (
//                   <li key={sp.label} className="rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs text-brand-900">
//                     <span className="font-semibold">{sp.label}:</span> {sp.value}
//                   </li>
//                 ))}
//               </ul>
//             )}
//             {p.availability && <p className="mt-5 text-sm"><span className="font-semibold text-brand-950">Availability:</span> <span className="text-muted">{p.availability}</span></p>}

//             <div className="mt-8 flex flex-col gap-3 sm:flex-row">
//               <a href="#quote" className="btn btn-primary py-3.5">{spare ? "Send Spare Parts Enquiry" : "Request a Quote"}</a>
//               <a href={call} className="btn btn-outline py-3.5">Call Now</a>
//               <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa py-3.5">WhatsApp</a>
//             </div>

//             {spare && infoRows.length > 0 && (
//               <dl className="mt-10 divide-y divide-line border-y border-line text-sm">
//                 {infoRows.map(([k, v]) => (
//                   <div key={k} className="grid grid-cols-[10rem_1fr] gap-4 py-3">
//                     <dt className="font-semibold text-brand-950">{k}</dt>
//                     <dd className="text-muted">{v}</dd>
//                   </div>
//                 ))}
//               </dl>
//             )}
//           </div>
//         </div>
//       </section>

//       {tabs.length > 0 && (
//         <section className="border-t border-line bg-white py-12 lg:py-16">
//           <div className="container-x">
//             <ProductTabs tabs={tabs} />
//           </div>
//         </section>
//       )}

//       <section className="bg-brand-900 py-14 text-white lg:py-20" id="quote">
//         <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
//           <div>
//             <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">{spare ? "Spare Parts Enquiry" : "Get a Quote"}</p>
//             <h2 className="mt-3 text-3xl font-semibold tracking-tight">{spare ? "Need this spare part?" : "Need This Product?"}</h2>
//             <p className="mt-4 max-w-md text-white/70">Share your details and requirement. We will confirm availability and respond quickly.</p>
//           </div>
//           <div className="text-ink">
//             <EnquiryForm
//               kind={spare ? "spare" : "quote"}
//               id="detail-enquiry"
//               productId={p.id}
//               defaults={spare ? { spare: p.name, product: p.compatibleEquipment || p.models[0] } : { product: p.name }}
//               callHref={call}
//               waHref={wa}
//             />
//           </div>
//         </div>
//       </section>

//       {related.length > 0 && (
//         <section className="section">
//           <div className="container-x">
//             <h2 className="text-2xl font-semibold tracking-tight text-brand-950">Related {spare ? "spare parts" : "products"}</h2>
//             <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//               {related.map((r) => <ProductCard key={r.id} p={r} />)}
//             </div>
//             <Link href={listHref} className="mt-8 inline-block text-sm font-semibold text-brand-700">← Back to {spare ? "spare parts" : "products"}</Link>
//           </div>
//         </section>
//       )}

//       <JsonLd
//         data={{
//           "@context": "https://schema.org",
//           "@type": "Product",
//           name: p.name,
//           description: p.shortDescription || p.overview,
//           url: `${base}${listHref}/${p.slug}`,
//           ...(p.imageUrl ? { image: p.imageUrl } : {}),
//           ...(p.brandName ? { brand: { "@type": "Brand", name: p.brandName } } : {}),
//           ...(p.categoryName ? { category: p.categoryName } : {}),
//         }}
//       />
//     </>
//   );
// }






// import Link from "next/link";
// import { Check } from "lucide-react";
// import { notFound } from "next/navigation";
// import { EnquiryForm } from "@/components/site/EnquiryForm";
// import { Breadcrumbs } from "@/components/site/Breadcrumbs";
// import { ProductGallery } from "@/components/site/ProductGallery";
// import { ProductTabs, type Tab } from "@/components/site/ProductTabs";
// import { StickyQuoteBar } from "@/components/site/StickyQuoteBar";
// import { JsonLd } from "@/components/site/JsonLd";
// import { ProductCard } from "@/components/site/ProductCard";
// import { getProductBySlug, getRelated, getSparesFor } from "@/lib/queries";
// import { getSettings } from "@/lib/settings";
// import { siteUrl } from "@/lib/seo";
// import { telHref, waHref } from "@/lib/utils";

// export async function ProductDetail({ slug, kind }: { slug: string; kind: "product" | "spare" }) {
//   const p = await getProductBySlug(slug, kind);
//   if (!p) notFound();
//   const spare = kind === "spare";
//   const [s, related, spares] = await Promise.all([getSettings(), getRelated(p), spare ? Promise.resolve([]) : getSparesFor(p)]);
//   const base = siteUrl();
//   const listHref = spare ? "/spare-parts" : "/products";
//   const call = telHref(s.phone);
//   const wa = waHref(s.whatsapp, `Hello, I would like to enquire about: ${p.name}`);

//   const info: [string, string][] = spare
//     ? [
//         ["Part name", p.name],
//         ["Part type", p.partType],
//         ["Brand", p.brandName ?? ""],
//         ["Compatible equipment", p.compatibleEquipment],
//         ["Model", p.models.join(", ")],
//         ["Application", p.applications.join(", ")],
//         ["Material / specification", p.material],
//         ["Availability", p.availability],
//       ]
//     : [];
//   const infoRows = info.filter(([, v]) => v);

//   const tabs: Tab[] = [];
//   if (p.overview || p.features.length > 0) {
//     tabs.push({
//       id: "overview",
//       label: spare ? "Notes" : "Overview",
//       content: (
//         <div className="max-w-4xl space-y-8">
//           {p.overview && <p className="whitespace-pre-line text-base leading-relaxed text-muted">{p.overview}</p>}
//           {p.features.length > 0 && (
//             <div>
//               <h2 className="text-lg font-semibold text-brand-950">Key features</h2>
//               <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
//                 {p.features.map((f) => (
//                   <li key={f} className="flex gap-3 text-muted">
//                     <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"><Check size={13} strokeWidth={3} aria-hidden /></span>
//                     {f}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>
//       ),
//     });
//   }
//   if (p.specs.length > 0) {
//     tabs.push({
//       id: "specs",
//       label: "Specifications",
//       content: (
//         <table className="w-full max-w-4xl overflow-hidden rounded-lg border border-line text-sm">
//           <tbody>
//             {p.specs.map((sp, i) => (
//               <tr key={sp.label} className={i % 2 ? "bg-white" : "bg-surface"}>
//                 <th scope="row" className="w-2/5 px-4 py-3 text-left font-semibold text-brand-950">{sp.label}</th>
//                 <td className="px-4 py-3 text-muted">{sp.value}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       ),
//     });
//   }
//   if (!spare && (p.applications.length > 0 || p.models.length > 0)) {
//     tabs.push({
//       id: "applications",
//       label: "Applications & models",
//       content: (
//         <div className="grid max-w-4xl gap-10 sm:grid-cols-2">
//           {p.applications.length > 0 && (
//             <div>
//               <h2 className="text-lg font-semibold text-brand-950">Applications</h2>
//               <ul className="mt-4 space-y-2.5">
//                 {p.applications.map((a) => (
//                   <li key={a} className="flex gap-3 text-muted">
//                     <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"><Check size={13} strokeWidth={3} aria-hidden /></span>
//                     {a}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//           {p.models.length > 0 && (
//             <div>
//               <h2 className="text-lg font-semibold text-brand-950">Available models</h2>
//               <ul className="mt-4 flex flex-wrap gap-2">
//                 {p.models.map((m) => <li key={m} className="rounded-md border border-line bg-white px-3 py-1.5 text-sm text-ink">{m}</li>)}
//               </ul>
//             </div>
//           )}
//         </div>
//       ),
//     });
//   }

//   return (
//     <>
//       <StickyQuoteBar name={p.name} waHref={wa} label={spare ? "Send Enquiry" : "Request a Quote"} />
//       <div className="border-b border-line bg-surface">
//         <div className="container-x py-4">
//           <Breadcrumbs
//             items={[
//               { label: "Home", href: "/" },
//               { label: spare ? "Spare Parts" : "Products", href: listHref },
//               { label: p.name },
//             ]}
//           />
//         </div>
//       </div>

//       <section className="section !py-10 lg:!py-14">
//         <div className="container-x grid gap-10 lg:grid-cols-2">
//           <ProductGallery images={[p.imageUrl, ...p.gallery].filter((x): x is string => !!x)} name={p.name} />

//           <div>
//             <div className="flex flex-wrap gap-x-4 text-xs font-semibold uppercase tracking-wider text-brand-600">
//               {p.brandName && <span>{p.brandName}</span>}
//               {spare ? p.partType && <span className="text-muted">{p.partType}</span> : p.categoryName && <span className="text-muted">{p.categoryName}</span>}
//             </div>
//             <h1 className="mt-3 text-3xl font-semibold tracking-tight text-brand-950 sm:text-4xl">{p.name}</h1>
//             <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{p.shortDescription}</p>
//             {!spare && p.specs.length > 0 && (
//               <ul className="mt-5 flex flex-wrap gap-2" aria-label="Key specifications">
//                 {p.specs.slice(0, 3).map((sp) => (
//                   <li key={sp.label} className="rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs text-brand-900">
//                     <span className="font-semibold">{sp.label}:</span> {sp.value}
//                   </li>
//                 ))}
//               </ul>
//             )}
//             {p.availability && <p className="mt-5 text-sm"><span className="font-semibold text-brand-950">Availability:</span> <span className="text-muted">{p.availability}</span></p>}

//             <div className="mt-8 flex flex-col gap-3 sm:flex-row">
//               <a href="#quote" className="btn btn-primary py-3.5">{spare ? "Send Spare Parts Enquiry" : "Request a Quote"}</a>
//               <a href={call} className="btn btn-outline py-3.5">Call Now</a>
//               <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa py-3.5">WhatsApp</a>
//             </div>

//             {spare && infoRows.length > 0 && (
//               <dl className="mt-10 divide-y divide-line border-y border-line text-sm">
//                 {infoRows.map(([k, v]) => (
//                   <div key={k} className="grid grid-cols-[10rem_1fr] gap-4 py-3">
//                     <dt className="font-semibold text-brand-950">{k}</dt>
//                     <dd className="text-muted">{v}</dd>
//                   </div>
//                 ))}
//               </dl>
//             )}
//           </div>
//         </div>
//       </section>

//       {tabs.length > 0 && (
//         <section className="border-t border-line bg-white py-12 lg:py-16">
//           <div className="container-x">
//             <ProductTabs tabs={tabs} />
//           </div>
//         </section>
//       )}

//       <section className="bg-brand-900 py-14 text-white lg:py-20" id="quote">
//         <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
//           <div>
//             <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">{spare ? "Spare Parts Enquiry" : "Get a Quote"}</p>
//             <h2 className="mt-3 text-3xl font-semibold tracking-tight">{spare ? "Need this spare part?" : "Need This Product?"}</h2>
//             <p className="mt-4 max-w-md text-white/70">Share your details and requirement. We will confirm availability and respond quickly.</p>
//           </div>
//           <div className="text-ink">
//             <EnquiryForm
//               kind={spare ? "spare" : "quote"}
//               id="detail-enquiry"
//               productId={p.id}
//               defaults={spare ? { spare: p.name, product: p.compatibleEquipment || p.models[0] } : { product: p.name }}
//               callHref={call}
//               waHref={wa}
//             />
//           </div>
//         </div>
//       </section>

//       {related.length > 0 && (
//         <section className="section">
//           <div className="container-x">
//             <h2 className="text-2xl font-semibold tracking-tight text-brand-950">Related {spare ? "spare parts" : "products"}</h2>
//             <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//               {related.map((r) => <ProductCard key={r.id} p={r} />)}
//             </div>
//             <Link href={listHref} className="mt-8 inline-block text-sm font-semibold text-brand-700">← Back to {spare ? "spare parts" : "products"}</Link>
//           </div>
//         </section>
//       )}

//       {spares.length > 0 && (
//         <section className="section-alt section">
//           <div className="container-x">
//             <h2 className="text-2xl font-semibold tracking-tight text-brand-950">You may also need: spare parts</h2>
//             <p className="mt-2 text-sm text-muted">Commonly needed parts for {p.brandName ?? "this"} equipment. Send us the exact model and we will confirm the right part.</p>
//             <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//               {spares.map((r) => <ProductCard key={r.id} p={r} />)}
//             </div>
//             <Link href="/spare-parts" className="mt-8 inline-block text-sm font-semibold text-brand-700">Browse all spare parts →</Link>
//           </div>
//         </section>
//       )}

//       <JsonLd
//         data={{
//           "@context": "https://schema.org",
//           "@type": "Product",
//           name: p.name,
//           description: p.shortDescription || p.overview,
//           url: `${base}${listHref}/${p.slug}`,
//           ...(p.imageUrl ? { image: p.imageUrl } : {}),
//           ...(p.brandName ? { brand: { "@type": "Brand", name: p.brandName } } : {}),
//           ...(p.categoryName ? { category: p.categoryName } : {}),
//         }}
//       />
//     </>
//   );
// }




// import Link from "next/link";
// import { Check } from "lucide-react";
// import { notFound } from "next/navigation";
// import { EnquiryForm } from "@/components/site/EnquiryForm";
// import { Breadcrumbs } from "@/components/site/Breadcrumbs";
// import { ProductGallery } from "@/components/site/ProductGallery";
// import { ProductTabs, type Tab } from "@/components/site/ProductTabs";
// import { StickyQuoteBar } from "@/components/site/StickyQuoteBar";
// import { JsonLd } from "@/components/site/JsonLd";
// import { ProductCard } from "@/components/site/ProductCard";
// import { getProductBySlug, getRelated, getSparesFor } from "@/lib/queries";
// import { getSettings } from "@/lib/settings";
// import { siteUrl } from "@/lib/seo";
// import { telHref, waHref } from "@/lib/utils";

// export async function ProductDetail({ slug, kind }: { slug: string; kind: "product" | "spare" }) {
//   const p = await getProductBySlug(slug, kind);
//   if (!p) notFound();
//   const spare = kind === "spare";
//   const [s, related, spares] = await Promise.all([getSettings(), getRelated(p), spare ? Promise.resolve([]) : getSparesFor(p)]);
//   const base = siteUrl();
//   const listHref = spare ? "/spare-parts" : "/products";
//   const call = telHref(s.phone);
//   const wa = waHref(s.whatsapp, `Hello, I would like to enquire about: ${p.name}`);

//   const info: [string, string][] = spare
//     ? [
//         ["Part name", p.name],
//         ["Part type", p.partType],
//         ["Brand", p.brandName ?? ""],
//         ["Compatible equipment", p.compatibleEquipment],
//         ["Model", p.models.join(", ")],
//         ["Application", p.applications.join(", ")],
//         ["Material / specification", p.material],
//         ["Availability", p.availability],
//       ]
//     : [];
//   const infoRows = info.filter(([, v]) => v);

//   const tabs: Tab[] = [];
//   if (p.overview || p.features.length > 0) {
//     tabs.push({
//       id: "overview",
//       label: spare ? "Notes" : "Overview",
//       content: (
//         <div className="max-w-4xl space-y-8">
//           {p.overview && <p className="whitespace-pre-line text-base leading-relaxed text-muted">{p.overview}</p>}
//           {p.features.length > 0 && (
//             <div>
//               <h2 className="text-lg font-semibold text-brand-950">Key features</h2>
//               <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
//                 {p.features.map((f) => (
//                   <li key={f} className="flex gap-3 text-muted">
//                     <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"><Check size={13} strokeWidth={3} aria-hidden /></span>
//                     {f}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>
//       ),
//     });
//   }
//   if (p.specs.length > 0) {
//     tabs.push({
//       id: "specs",
//       label: "Specifications",
//       content: (
//         <table className="w-full max-w-4xl overflow-hidden rounded-lg border border-line text-sm">
//           <tbody>
//             {p.specs.map((sp, i) => (
//               <tr key={sp.label} className={i % 2 ? "bg-white" : "bg-surface"}>
//                 <th scope="row" className="w-2/5 px-4 py-3 text-left font-semibold text-brand-950">{sp.label}</th>
//                 <td className="px-4 py-3 text-muted">{sp.value}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       ),
//     });
//   }
//   if (!spare && (p.applications.length > 0 || p.models.length > 0)) {
//     tabs.push({
//       id: "applications",
//       label: "Applications & models",
//       content: (
//         <div className="grid max-w-4xl gap-10 sm:grid-cols-2">
//           {p.applications.length > 0 && (
//             <div>
//               <h2 className="text-lg font-semibold text-brand-950">Applications</h2>
//               <ul className="mt-4 space-y-2.5">
//                 {p.applications.map((a) => (
//                   <li key={a} className="flex gap-3 text-muted">
//                     <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"><Check size={13} strokeWidth={3} aria-hidden /></span>
//                     {a}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//           {p.models.length > 0 && (
//             <div>
//               <h2 className="text-lg font-semibold text-brand-950">Available models</h2>
//               <ul className="mt-4 flex flex-wrap gap-2">
//                 {p.models.map((m) => <li key={m} className="rounded-md border border-line bg-white px-3 py-1.5 text-sm text-ink">{m}</li>)}
//               </ul>
//             </div>
//           )}
//         </div>
//       ),
//     });
//   }

//   return (
//     <>
//       <StickyQuoteBar name={p.name} waHref={wa} label={spare ? "Send Enquiry" : "Request a Quote"} />
//       <div className="border-b border-line bg-surface pt-[5.25rem]">
//         <div className="container-x py-4">
//           <Breadcrumbs
//             items={[
//               { label: "Home", href: "/" },
//               { label: spare ? "Spare Parts" : "Products", href: listHref },
//               { label: p.name },
//             ]}
//           />
//         </div>
//       </div>

//       <section className="section !py-10 lg:!py-14">
//         <div className="container-x grid gap-10 lg:grid-cols-2">
//           <ProductGallery images={[p.imageUrl, ...p.gallery].filter((x): x is string => !!x)} name={p.name} />

//           <div>
//             <div className="flex flex-wrap gap-x-4 text-xs font-semibold uppercase tracking-wider text-brand-600">
//               {p.brandName && <span>{p.brandName}</span>}
//               {spare ? p.partType && <span className="text-muted">{p.partType}</span> : p.categoryName && <span className="text-muted">{p.categoryName}</span>}
//             </div>
//             <h1 className="mt-3 text-3xl font-semibold tracking-tight text-brand-950 sm:text-4xl">{p.name}</h1>
//             <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{p.shortDescription}</p>
//             {!spare && p.specs.length > 0 && (
//               <ul className="mt-5 flex flex-wrap gap-2" aria-label="Key specifications">
//                 {p.specs.slice(0, 3).map((sp) => (
//                   <li key={sp.label} className="rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs text-brand-900">
//                     <span className="font-semibold">{sp.label}:</span> {sp.value}
//                   </li>
//                 ))}
//               </ul>
//             )}
//             {p.availability && <p className="mt-5 text-sm"><span className="font-semibold text-brand-950">Availability:</span> <span className="text-muted">{p.availability}</span></p>}

//             <div className="mt-8 flex flex-col gap-3 sm:flex-row">
//               <a href="#quote" className="btn btn-primary py-3.5">{spare ? "Send Spare Parts Enquiry" : "Request a Quote"}</a>
//               <a href={call} className="btn btn-outline py-3.5">Call Now</a>
//               <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa py-3.5">WhatsApp</a>
//             </div>

//             {spare && infoRows.length > 0 && (
//               <dl className="mt-10 divide-y divide-line border-y border-line text-sm">
//                 {infoRows.map(([k, v]) => (
//                   <div key={k} className="grid grid-cols-[10rem_1fr] gap-4 py-3">
//                     <dt className="font-semibold text-brand-950">{k}</dt>
//                     <dd className="text-muted">{v}</dd>
//                   </div>
//                 ))}
//               </dl>
//             )}
//           </div>
//         </div>
//       </section>

//       {tabs.length > 0 && (
//         <section className="border-t border-line bg-white py-12 lg:py-16">
//           <div className="container-x">
//             <ProductTabs tabs={tabs} />
//           </div>
//         </section>
//       )}

//       <section className="bg-brand-900 py-14 text-white lg:py-20" id="quote">
//         <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
//           <div>
//             <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">{spare ? "Spare Parts Enquiry" : "Get a Quote"}</p>
//             <h2 className="mt-3 text-3xl font-semibold tracking-tight">{spare ? "Need this spare part?" : "Need This Product?"}</h2>
//             <p className="mt-4 max-w-md text-white/70">Share your details and requirement. We will confirm availability and respond quickly.</p>
//           </div>
//           <div className="text-ink">
//             <EnquiryForm
//               kind={spare ? "spare" : "quote"}
//               id="detail-enquiry"
//               productId={p.id}
//               defaults={spare ? { spare: p.name, product: p.compatibleEquipment || p.models[0] } : { product: p.name }}
//               callHref={call}
//               waHref={wa}
//             />
//           </div>
//         </div>
//       </section>

//       {related.length > 0 && (
//         <section className="section">
//           <div className="container-x">
//             <h2 className="text-2xl font-semibold tracking-tight text-brand-950">Related {spare ? "spare parts" : "products"}</h2>
//             <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//               {related.map((r) => <ProductCard key={r.id} p={r} />)}
//             </div>
//             <Link href={listHref} className="mt-8 inline-block text-sm font-semibold text-brand-700">← Back to {spare ? "spare parts" : "products"}</Link>
//           </div>
//         </section>
//       )}

//       {spares.length > 0 && (
//         <section className="section-alt section">
//           <div className="container-x">
//             <h2 className="text-2xl font-semibold tracking-tight text-brand-950">You may also need: spare parts</h2>
//             <p className="mt-2 text-sm text-muted">Commonly needed parts for {p.brandName ?? "this"} equipment. Send us the exact model and we will confirm the right part.</p>
//             <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//               {spares.map((r) => <ProductCard key={r.id} p={r} />)}
//             </div>
//             <Link href="/spare-parts" className="mt-8 inline-block text-sm font-semibold text-brand-700">Browse all spare parts →</Link>
//           </div>
//         </section>
//       )}

//       <JsonLd
//         data={{
//           "@context": "https://schema.org",
//           "@type": "Product",
//           name: p.name,
//           description: p.shortDescription || p.overview,
//           url: `${base}${listHref}/${p.slug}`,
//           ...(p.imageUrl ? { image: p.imageUrl } : {}),
//           ...(p.brandName ? { brand: { "@type": "Brand", name: p.brandName } } : {}),
//           ...(p.categoryName ? { category: p.categoryName } : {}),
//         }}
//       />
//     </>
//   );
// }



// import Link from "next/link";
// import { Check } from "lucide-react";
// import { notFound } from "next/navigation";
// import { EnquiryForm } from "@/components/site/EnquiryForm";
// import { Breadcrumbs } from "@/components/site/Breadcrumbs";
// import { ProductGallery } from "@/components/site/ProductGallery";
// import { ProductTabs, type Tab } from "@/components/site/ProductTabs";
// import { StickyQuoteBar } from "@/components/site/StickyQuoteBar";
// import { JsonLd } from "@/components/site/JsonLd";
// import { ProductCard } from "@/components/site/ProductCard";
// import { getCategories, getProductBySlug, getRelated, getSparesFor } from "@/lib/queries";
// import { categoryHref } from "@/components/site/links";
// import { getSettings } from "@/lib/settings";
// import { siteUrl } from "@/lib/seo";
// import { telHref, waHref } from "@/lib/utils";

// /** Label / value table in the same style as the reference: striped rows, bold label on the left. */
// function SpecTable({ rows, label }: { rows: [string, string][]; label: string }) {
//   return (
//     <div className="overflow-hidden rounded-2xl border border-line">
//       <table className="w-full text-sm" aria-label={label}>
//         <tbody>
//           {rows.map(([k, v], i) => (
//             <tr key={k} className={i % 2 === 0 ? "bg-surface" : "bg-white"}>
//               <th scope="row" className="w-[42%] px-4 py-3 text-left align-top font-semibold text-brand-950 sm:px-5">{k}</th>
//               <td className="px-4 py-3 text-muted sm:px-5">{v}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export async function ProductDetail({ slug, kind }: { slug: string; kind: "product" | "spare" }) {
//   const p = await getProductBySlug(slug, kind);
//   if (!p) notFound();
//   const spare = kind === "spare";
//   const [s, related, spares, categories] = await Promise.all([
//     getSettings(),
//     getRelated(p),
//     spare ? Promise.resolve([]) : getSparesFor(p),
//     spare ? Promise.resolve([]) : getCategories(),
//   ]);
//   const base = siteUrl();
//   const listHref = spare ? "/spare-parts" : "/products";
//   const call = telHref(s.phone);
//   const wa = waHref(s.whatsapp, `Hello, I would like to enquire about: ${p.name}`);

//   const info: [string, string][] = spare
//     ? [
//         ["Part name", p.name],
//         ["Part type", p.partType],
//         ["Brand", p.brandName ?? ""],
//         ["Compatible equipment", p.compatibleEquipment],
//         ["Model", p.models.join(", ")],
//         ["Application", p.applications.join(", ")],
//         ["Material / specification", p.material],
//         ["Availability", p.availability],
//       ]
//     : [];
//   const infoRows = info.filter(([, v]) => v);

//   const tabs: Tab[] = [];
//   if (p.overview || p.features.length > 0) {
//     tabs.push({
//       id: "overview",
//       label: spare ? "Notes" : "Overview",
//       content: (
//         <div className="max-w-4xl space-y-8">
//           {p.overview && <p className="whitespace-pre-line text-base leading-relaxed text-muted">{p.overview}</p>}
//           {p.features.length > 0 && (
//             <div>
//               <h2 className="text-lg font-semibold text-brand-950">Key features</h2>
//               <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
//                 {p.features.map((f) => (
//                   <li key={f} className="flex gap-3 text-muted">
//                     <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"><Check size={13} strokeWidth={3} aria-hidden /></span>
//                     {f}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>
//       ),
//     });
//   }
//   if (!spare && (p.applications.length > 0 || p.models.length > 0)) {
//     tabs.push({
//       id: "applications",
//       label: "Applications & models",
//       content: (
//         <div className="grid max-w-4xl gap-10 sm:grid-cols-2">
//           {p.applications.length > 0 && (
//             <div>
//               <h2 className="text-lg font-semibold text-brand-950">Applications</h2>
//               <ul className="mt-4 space-y-2.5">
//                 {p.applications.map((a) => (
//                   <li key={a} className="flex gap-3 text-muted">
//                     <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"><Check size={13} strokeWidth={3} aria-hidden /></span>
//                     {a}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//           {p.models.length > 0 && (
//             <div>
//               <h2 className="text-lg font-semibold text-brand-950">Available models</h2>
//               <ul className="mt-4 flex flex-wrap gap-2">
//                 {p.models.map((m) => <li key={m} className="rounded-md border border-line bg-white px-3 py-1.5 text-sm text-ink">{m}</li>)}
//               </ul>
//             </div>
//           )}
//         </div>
//       ),
//     });
//   }

//   return (
//     <>
//       <StickyQuoteBar name={p.name} waHref={wa} label={spare ? "Send Enquiry" : "Request a Quote"} />
//       <div className="border-b border-line bg-surface pt-[5.25rem]">
//         <div className="container-x py-4">
//           <Breadcrumbs
//             items={[
//               { label: "Home", href: "/" },
//               { label: spare ? "Spare Parts" : "Products", href: listHref },
//               { label: p.name },
//             ]}
//           />
//         </div>
//       </div>

//       <section className="section !py-10 lg:!py-14">
//         <div className={"container-x grid gap-10 " + (categories.length > 0 ? "lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12" : "")}>
//           {categories.length > 0 && (
//             <aside aria-label="Product categories" className="lg:sticky lg:top-28 lg:self-start">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-sm font-bold uppercase tracking-wide text-brand-950">Categories</h2>
//                 <span aria-hidden className="h-px flex-1 bg-brand-950/40" />
//               </div>
//               <ul className="mt-4">
//                 {categories.map((c) => {
//                   const on = c.name === p.categoryName;
//                   return (
//                     <li key={c.id} className="border-b border-line last:border-0">
//                       <Link
//                         href={categoryHref(c)}
//                         aria-current={on ? "true" : undefined}
//                         className={"block py-3 text-[15px] transition-colors hover:text-brand-700 " + (on ? "font-semibold text-brand-700" : "text-ink")}
//                       >
//                         {c.name}
//                       </Link>
//                     </li>
//                   );
//                 })}
//               </ul>
//             </aside>
//           )}

//           {/* product block: framed image left, details right */}
//           <div className="grid items-start gap-8 rounded-3xl border border-line p-5 sm:p-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
//             <ProductGallery images={[p.imageUrl, ...p.gallery].filter((x): x is string => !!x)} name={p.name} />

//           <div>
//             <div className="flex flex-wrap gap-x-4 text-xs font-semibold uppercase tracking-wider text-brand-600">
//               {p.brandName && <span>{p.brandName}</span>}
//               {spare ? p.partType && <span className="text-muted">{p.partType}</span> : p.categoryName && <span className="text-muted">{p.categoryName}</span>}
//             </div>
//             <h1 className="mt-3 text-3xl font-semibold tracking-tight text-brand-950 sm:text-4xl">{p.name}</h1>
//             <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{p.shortDescription}</p>
//             {!spare && p.applications.length > 0 && (
//               <p className="mt-4 text-sm leading-relaxed text-muted">
//                 <span className="font-semibold text-brand-950">Applications:</span> {p.applications.join(", ")}
//               </p>
//             )}
//             {!spare && p.specs.length > 0 && (
//               <div className="mt-6">
//                 <SpecTable rows={p.specs.map((sp) => [sp.label, sp.value])} label="Specifications" />
//               </div>
//             )}
//             {p.availability && <p className="mt-6 text-sm"><span className="font-semibold text-brand-950">Availability:</span> <span className="text-muted">{p.availability}</span></p>}

//             <div className="mt-8 flex flex-col gap-3 sm:flex-row">
//               <a href="#quote" className="btn btn-primary py-3.5">{spare ? "Send Spare Parts Enquiry" : "Request a Quote"}</a>
//               <a href={call} className="btn btn-outline py-3.5">Call Now</a>
//               <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa py-3.5">WhatsApp</a>
//             </div>

//             {spare && infoRows.length > 0 && (
//               <div className="mt-8">
//                 <SpecTable rows={infoRows} label="Spare part details" />
//               </div>
//             )}
//           </div>
//           </div>
//         </div>
//       </section>

//       {tabs.length > 0 && (
//         <section className="border-t border-line bg-white py-12 lg:py-16">
//           <div className="container-x">
//             <ProductTabs tabs={tabs} />
//           </div>
//         </section>
//       )}

//       <section className="bg-brand-900 py-14 text-white lg:py-20" id="quote">
//         <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
//           <div>
//             <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">{spare ? "Spare Parts Enquiry" : "Get a Quote"}</p>
//             <h2 className="mt-3 text-3xl font-semibold tracking-tight">{spare ? "Need this spare part?" : "Need This Product?"}</h2>
//             <p className="mt-4 max-w-md text-white/70">Share your details and requirement. We will confirm availability and respond quickly.</p>
//           </div>
//           <div className="text-ink">
//             <EnquiryForm
//               kind={spare ? "spare" : "quote"}
//               id="detail-enquiry"
//               productId={p.id}
//               defaults={spare ? { spare: p.name, product: p.compatibleEquipment || p.models[0] } : { product: p.name }}
//               callHref={call}
//               waHref={wa}
//             />
//           </div>
//         </div>
//       </section>

//       {related.length > 0 && (
//         <section className="section">
//           <div className="container-x">
//             <h2 className="text-2xl font-semibold tracking-tight text-brand-950">Related {spare ? "spare parts" : "products"}</h2>
//             <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//               {related.map((r) => <ProductCard key={r.id} p={r} />)}
//             </div>
//             <Link href={listHref} className="mt-8 inline-block text-sm font-semibold text-brand-700">← Back to {spare ? "spare parts" : "products"}</Link>
//           </div>
//         </section>
//       )}

//       {spares.length > 0 && (
//         <section className="section-alt section">
//           <div className="container-x">
//             <h2 className="text-2xl font-semibold tracking-tight text-brand-950">You may also need: spare parts</h2>
//             <p className="mt-2 text-sm text-muted">Commonly needed parts for {p.brandName ?? "this"} equipment. Send us the exact model and we will confirm the right part.</p>
//             <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//               {spares.map((r) => <ProductCard key={r.id} p={r} />)}
//             </div>
//             <Link href="/spare-parts" className="mt-8 inline-block text-sm font-semibold text-brand-700">Browse all spare parts →</Link>
//           </div>
//         </section>
//       )}

//       <JsonLd
//         data={{
//           "@context": "https://schema.org",
//           "@type": "Product",
//           name: p.name,
//           description: p.shortDescription || p.overview,
//           url: `${base}${listHref}/${p.slug}`,
//           ...(p.imageUrl ? { image: p.imageUrl } : {}),
//           ...(p.brandName ? { brand: { "@type": "Brand", name: p.brandName } } : {}),
//           ...(p.categoryName ? { category: p.categoryName } : {}),
//         }}
//       />
//     </>
//   );
// }




import Link from "next/link";
import { Check } from "lucide-react";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { ProductGallery } from "@/components/site/ProductGallery";
import { ProductTabs, type Tab } from "@/components/site/ProductTabs";
import { StickyQuoteBar } from "@/components/site/StickyQuoteBar";
import { JsonLd } from "@/components/site/JsonLd";
import { ProductCard } from "@/components/site/ProductCard";
import { getCategories, getProductBySlug, getRelated, getSparesFor } from "@/lib/queries";
import { categoryHref } from "@/components/site/links";
import { getSettings } from "@/lib/settings";
import { siteUrl } from "@/lib/seo";
import { telHref, waHref } from "@/lib/utils";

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

/** Label / value table in the same style as the reference: striped rows, bold label on the left. */
function SpecTable({ rows, label }: { rows: [string, string][]; label: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <table className="w-full text-sm" aria-label={label}>
        <tbody>
          {rows.map(([k, v], i) => (
            <tr key={k} className={i % 2 === 0 ? "bg-surface" : "bg-white"}>
              <th scope="row" className="w-[42%] px-4 py-3 text-left align-top font-semibold text-brand-950 sm:px-5">{k}</th>
              <td className="px-4 py-3 text-muted sm:px-5">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export async function ProductDetail({ slug, kind }: { slug: string; kind: "product" | "spare" }) {
  const p = await getProductBySlug(slug, kind);
  if (!p) notFound();
  const spare = kind === "spare";
  const [s, related, spares, categories] = await Promise.all([
    getSettings(),
    getRelated(p),
    spare ? Promise.resolve([]) : getSparesFor(p),
    spare ? Promise.resolve([]) : getCategories(),
  ]);
  const base = siteUrl();
  const listHref = spare ? "/spare-parts" : "/products";
  const call = telHref(s.phone);
  const wa = waHref(s.whatsapp, `Hello, I would like to enquire about: ${p.name}`);

  const info: [string, string][] = spare
    ? [
        ["Part name", p.name],
        ["Part type", p.partType],
        ["Brand", p.brandName ?? ""],
        ["Compatible equipment", p.compatibleEquipment],
        ["Model", p.models.join(", ")],
        ["Application", p.applications.join(", ")],
        ["Material / specification", p.material],
        ["Availability", p.availability],
      ]
    : [];
  const infoRows = info.filter(([, v]) => v);

  const tabs: Tab[] = [];
  if (p.overview || p.features.length > 0) {
    tabs.push({
      id: "overview",
      label: spare ? "Notes" : "Overview",
      content: (
        <div className="max-w-4xl space-y-8">
          {p.overview && <p className="whitespace-pre-line text-base leading-relaxed text-muted">{p.overview}</p>}
          {p.features.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-brand-950">Key features</h2>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-muted">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"><Check size={13} strokeWidth={3} aria-hidden /></span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ),
    });
  }
  if (!spare && (p.applications.length > 0 || p.models.length > 0)) {
    tabs.push({
      id: "applications",
      label: "Applications & models",
      content: (
        <div className="grid max-w-4xl gap-10 sm:grid-cols-2">
          {p.applications.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-brand-950">Applications</h2>
              <ul className="mt-4 space-y-2.5">
                {p.applications.map((a) => (
                  <li key={a} className="flex gap-3 text-muted">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"><Check size={13} strokeWidth={3} aria-hidden /></span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {p.models.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-brand-950">Available models</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.models.map((m) => <li key={m} className="rounded-md border border-line bg-white px-3 py-1.5 text-sm text-ink">{m}</li>)}
              </ul>
            </div>
          )}
        </div>
      ),
    });
  }

  return (
    <>
      <StickyQuoteBar name={p.name} waHref={wa} label={spare ? "Send Enquiry" : "Request a Quote"} />
      <div className="border-b border-line bg-surface pt-[5.25rem]">
        <div className="container-x py-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: spare ? "Spare Parts" : "Products", href: listHref },
              { label: p.name },
            ]}
          />
        </div>
      </div>

      <section className="section !py-10 lg:!py-14">
        <div className={"container-x grid gap-10 " + (categories.length > 0 ? "lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12" : "")}>
          {categories.length > 0 && (
            <aside aria-label="Product categories" className="lg:sticky lg:top-28 lg:self-start">
              <div className="flex items-center gap-4">
                <h2 className="text-sm font-bold uppercase tracking-wide text-brand-950">Categories</h2>
                <span aria-hidden className="h-px flex-1 bg-brand-950/40" />
              </div>
              <ul className="mt-4">
                {categories.map((c) => {
                  const on = c.name === p.categoryName;
                  return (
                    <li key={c.id} className="border-b border-line last:border-0">
                      <Link
                        href={categoryHref(c)}
                        aria-current={on ? "true" : undefined}
                        className={"block py-3 text-[15px] transition-colors hover:text-brand-700 " + (on ? "font-semibold text-brand-700" : "text-ink")}
                      >
                        {c.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </aside>
          )}

          {/* product block: framed image left, details right */}
          <div className="grid items-start gap-8 rounded-3xl border border-line p-5 sm:p-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <ProductGallery images={[p.imageUrl, ...p.gallery].filter((x): x is string => !!x)} name={p.name} />

          <div>
            <div className="flex flex-wrap gap-x-4 text-xs font-semibold uppercase tracking-wider text-brand-600">
              {p.brandName && <span>{p.brandName}</span>}
              {spare ? p.partType && <span className="text-muted">{p.partType}</span> : p.categoryName && <span className="text-muted">{p.categoryName}</span>}
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-brand-950 sm:text-4xl">{p.name}</h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{p.shortDescription}</p>
            {!spare && p.applications.length > 0 && (
              <p className="mt-4 text-sm leading-relaxed text-muted">
                <span className="font-semibold text-brand-950">Applications:</span> {p.applications.join(", ")}
              </p>
            )}
            {!spare && p.specs.length > 0 && (
              <div className="mt-6">
                <SpecTable rows={p.specs.map(splitSpec)} label="Specifications" />
              </div>
            )}
            {p.availability && <p className="mt-6 text-sm"><span className="font-semibold text-brand-950">Availability:</span> <span className="text-muted">{p.availability}</span></p>}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#quote" className="btn btn-primary py-3.5">{spare ? "Send Spare Parts Enquiry" : "Request a Quote"}</a>
              <a href={call} className="btn btn-outline py-3.5">Call Now</a>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa py-3.5">WhatsApp</a>
            </div>

            {spare && infoRows.length > 0 && (
              <div className="mt-8">
                <SpecTable rows={infoRows} label="Spare part details" />
              </div>
            )}
          </div>
          </div>
        </div>
      </section>

      {tabs.length > 0 && (
        <section className="border-t border-line bg-white py-12 lg:py-16">
          <div className="container-x">
            <ProductTabs tabs={tabs} />
          </div>
        </section>
      )}

      <section className="bg-brand-900 py-14 text-white lg:py-20" id="quote">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">{spare ? "Spare Parts Enquiry" : "Get a Quote"}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">{spare ? "Need this spare part?" : "Need This Product?"}</h2>
            <p className="mt-4 max-w-md text-white/70">Share your details and requirement. We will confirm availability and respond quickly.</p>
          </div>
          <div className="text-ink">
            <EnquiryForm
              kind={spare ? "spare" : "quote"}
              id="detail-enquiry"
              productId={p.id}
              defaults={spare ? { spare: p.name, product: p.compatibleEquipment || p.models[0] } : { product: p.name }}
              callHref={call}
              waHref={wa}
            />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="container-x">
            <h2 className="text-2xl font-semibold tracking-tight text-brand-950">Related {spare ? "spare parts" : "products"}</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => <ProductCard key={r.id} p={r} />)}
            </div>
            <Link href={listHref} className="mt-8 inline-block text-sm font-semibold text-brand-700">← Back to {spare ? "spare parts" : "products"}</Link>
          </div>
        </section>
      )}

      {spares.length > 0 && (
        <section className="section-alt section">
          <div className="container-x">
            <h2 className="text-2xl font-semibold tracking-tight text-brand-950">You may also need: spare parts</h2>
            <p className="mt-2 text-sm text-muted">Commonly needed parts for {p.brandName ?? "this"} equipment. Send us the exact model and we will confirm the right part.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {spares.map((r) => <ProductCard key={r.id} p={r} />)}
            </div>
            <Link href="/spare-parts" className="mt-8 inline-block text-sm font-semibold text-brand-700">Browse all spare parts →</Link>
          </div>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          description: p.shortDescription || p.overview,
          url: `${base}${listHref}/${p.slug}`,
          ...(p.imageUrl ? { image: p.imageUrl } : {}),
          ...(p.brandName ? { brand: { "@type": "Brand", name: p.brandName } } : {}),
          ...(p.categoryName ? { category: p.categoryName } : {}),
        }}
      />
    </>
  );
}