// import type { Metadata } from "next";
// import Link from "next/link";
// import { Img } from "@/components/site/Img";
// import { PageHero } from "@/components/site/PageHero";
// import { categoryHref } from "@/components/site/links";
// import { getCategories } from "@/lib/queries";
// import { getSettings } from "@/lib/settings";
// import { pageMeta } from "@/lib/seo";
// import { telHref } from "@/lib/utils";

// export const revalidate = 60;

// export const metadata: Metadata = pageMeta({
//   title: "About Shakti Pumps – Pumps, Motors, Valves & KSB Dealer, Karnal",
//   description:
//     "Shakti Pumps is a Haryana-based business dealing in pumps, motors, valves, KSB products and industrial spare parts, based in Karnal.",
//   path: "/about",
// });

// export default async function AboutPage() {
//   const [s, categories] = await Promise.all([getSettings(), getCategories()]);
//   return (
//     <>
//       <PageHero
//         eyebrow="About Us"
//         title="Engineering Products. Practical Support."
//       />
//       <section className="section">
//         <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
//           <div className="prose-sp">
//             <h2 className="!pt-0">Company introduction</h2>
//             <p>
//               {s.businessName} is a Haryana-based business dealing in pumps,
//               motors, valves, KSB products and industrial spare parts.
//             </p>
//             <p>
//               Our focus is on providing quality-oriented products, reliable
//               supply and responsive support according to customer requirements.
//             </p>
//             <h2>Business focus</h2>
//             <p>
//               We supply pumps, motors, valves and spare parts for a range of
//               water and industrial applications, covering both new equipment and
//               maintenance or replacement requirements.
//             </p>
//             <h2>Product categories</h2>
//             <ul>
//               {categories.map((c) => (
//                 <li key={c.id}>
//                   <Link
//                     href={categoryHref(c)}
//                     className="font-medium text-brand-700 hover:underline"
//                   >
//                     {c.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>

//             <h2>KSB association</h2>
//             <p>
//               {s.ksbDesignation}. We provide KSB products and related
//               requirements, including relevant pumps, valves and spare parts.{" "}
//               <Link
//                 href="/ksb"
//                 className="font-medium text-brand-700 hover:underline"
//               >
//                 Explore KSB products
//               </Link>
//               .
//             </p>

//             <h2>Customer approach</h2>
//             <p>
//               Customers can discover the product or spare they need, verify the
//               details, and enquire directly. We respond to enquiries promptly
//               and confirm availability before you commit.
//             </p>

//             {s.establishedYear && (
//               <>
//                 <h2>Established</h2>
//                 <p>{s.establishedYear}</p>
//               </>
//             )}

//             <h2>Location &amp; contact</h2>
//             <p className="whitespace-pre-line">{s.address}</p>
//             <p>
//               Phone:{" "}
//               <a href={telHref(s.phone)} className="text-brand-700">
//                 {s.phone}
//               </a>{" "}
//               · Email:{" "}
//               <a href={`mailto:${s.email}`} className="text-brand-700">
//                 {s.email}
//               </a>
//             </p>
//             <div className="flex flex-wrap gap-3 pt-2 not-prose">
//               <Link href="/get-a-quote" className="btn btn-primary">
//                 Get a Quote
//               </Link>
//               <Link href="/contact" className="btn btn-outline">
//                 Contact Us
//               </Link>
//             </div>
//           </div>
//           {s.aboutImageUrl && (
//             <Img
//               src={s.aboutImageUrl}
//               alt={`${s.businessName}`}
//               ratio="4/5"
//               className="h-fit rounded-md"
//               sizes="(min-width: 1024px) 35vw, 100vw"
//             />
//           )}
//         </div>
//       </section>
//     </>
//   );
// }






import type { Metadata } from "next";
import { ArrowRight, Check, ImageIcon, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link"
import { Img } from "@/components/site/Img";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { categoryHref } from "@/components/site/links";
import { getCategories } from "@/lib/queries";
import { getSettings } from "@/lib/settings";
import { pageMeta } from "@/lib/seo";
import { telHref } from "@/lib/utils";

export const revalidate = 60;

export const metadata: Metadata = pageMeta({
  title: "About Shakti Pumps – Pumps, Motors, Valves & KSB Dealer, Karnal",
  description:
    "Shakti Pumps is a Haryana-based business dealing in pumps, motors, valves, KSB products and industrial spare parts, based in Karnal.",
  path: "/about",
});

/** Headline with a short accent bar underneath. */
const Heading = ({ children }: { children: React.ReactNode }) => (
  <>
    <h2 className="text-5xl font-bold tracking-tight text-brand-950 sm:text-6xl">{children}</h2>
    <div aria-hidden className="mt-4 h-1 w-14 rounded-full bg-brand-600" />
  </>
);

/** Rounded photo; a designed placeholder shows until an image is uploaded in Admin → Site settings. */
function Photo({ src, alt, empty }: { src?: string; alt: string; empty: string }) {
  return src ? (
    <Img
      src={src}
      alt={alt}
      ratio="9/7"
      className="rounded-3xl shadow-[0_24px_60px_-28px_rgb(15_23_42/0.45)]"
      sizes="(min-width: 1024px) 40vw, 100vw"
    />
  ) : (
    <div className="grid aspect-[4/5] place-items-center rounded-3xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-300">
      <div className="text-center">
        <ImageIcon size={48} strokeWidth={1.4} className="mx-auto" aria-hidden />
        <p className="mt-3 text-sm text-brand-400">{empty}</p>
      </div>
    </div>
  );
}

export default async function AboutPage() {
  const [s, categories] = await Promise.all([getSettings(), getCategories()]);
  const est = Number(s.establishedYear);
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address.replace(/\n/g, ", "))}`;

  const highlights = [
    "Authorized channel partner for KSB pumps, motors, and valves",
    "Wide inventory of industrial, agricultural, and domestic pumping solutions",
    "Genuine spare parts and reliable technical application guidance",
    "Prompt quotations and dependable supply across Karnal and surrounding regions",
  ];

  return (
    <>
      <PageHero eyebrow="About Us" title="About Shakti Pumps" />

      {/* WHO WE ARE — text left, photo right */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal>
            <Heading>Who We Are</Heading>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                <strong className="font-semibold text-brand-950">{s.businessName}</strong> is a Karnal, Haryana-based supplier of pumps, electric motors, industrial valves, and genuine spare parts serving commercial, industrial, and agricultural customers.
              </p>
              <p>
                We focus on matching the right equipment to each operating duty point—helping buyers reduce downtime, energy waste, and maintenance issues over the service life of their systems.
              </p>
              <p>
                From single replacement units to multi-pump setups and spares, our team works directly with contractors, plant engineers, facility managers, and farmers.
              </p>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                    <Check size={13} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            {est > 1900 && est <= new Date().getFullYear() && (
              <p className="mt-6 inline-block rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-brand-900">
                Serving since <strong>{est}</strong>
              </p>
            )}
          </Reveal>
          <Reveal delay={120}>
            <Photo src={s.aboutImageUrl} alt={s.businessName} empty="No image uploaded yet" />
          </Reveal>
        </div>
      </section>

      {/* WHAT WE DO — photo left, text right */}
      <section className="section bg-surface">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <Photo src={s.aboutImage2Url} alt="What We Do" empty="No image uploaded yet" />
          </Reveal>
          <Reveal delay={120} className="order-1 lg:order-2">
            <Heading>What We Do</Heading>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              We supply fluid-handling equipment and components across core categories:
            </p>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link
                    href={categoryHref(c)}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3 text-sm font-semibold text-brand-950 transition-colors hover:border-brand-400 hover:text-brand-700"
                  >
                    <span>{c.name}</span>
                    <ArrowRight size={16} className="shrink-0 text-brand-500 transition-transform group-hover:translate-x-1" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Need help sizing a pump or verifying part compatibility? Share your flow rate, head, fluid type, or model details for a quick quote.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/get-a-quote" className="btn btn-primary">
                Get a Quote
                <ArrowRight size={16} aria-hidden />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* KSB + approach */}
      <section className="section">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-3xl border border-line p-7 sm:p-9">
              <h3 className="text-xl font-semibold text-brand-950">KSB Solutions</h3>
              <p className="mt-1 text-sm font-semibold text-brand-700">{s.ksbDesignation}</p>
              <p className="mt-3 leading-relaxed text-muted">
                We supply KSB pumps, motors, valves, and original spares engineered for consistent efficiency across industrial, municipal, and commercial applications.
              </p>
              <Link href="/ksb" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline">
                Explore KSB Products <ArrowRight size={15} aria-hidden />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100} className="h-full">
            <div className="h-full rounded-3xl border border-line p-7 sm:p-9">
              <h3 className="text-xl font-semibold text-brand-950">Our Approach</h3>
              <p className="mt-3 leading-relaxed text-muted">
                Clear specifications, transparent pricing, and practical recommendations based on real operating conditions—so you get equipment that performs reliably day after day.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VISIT US — address card over the map */}
      <section className="px-3 pb-16 sm:px-4 sm:pb-24" aria-labelledby="visit-h">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] border border-line bg-surface">
          {s.mapEmbedUrl ? (
            <iframe
              title={`${s.businessName} Location Map`}
              src={s.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[26rem] w-full border-0 lg:h-[30rem]"
            />
          ) : (
            <div className="h-48" />
          )}
          <div className="p-4 sm:p-6 lg:absolute lg:left-8 lg:top-8 lg:w-[22rem] lg:p-0">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_18px_50px_-24px_rgb(15_23_42/0.45)]">
              <h2 id="visit-h" className="text-xl font-semibold text-brand-950">Visit Us</h2>
              <p className="mt-1 text-sm text-muted">Stop by our Karnal location or reach out directly.</p>
              <ul className="mt-4 space-y-3 text-sm text-ink">
                <li className="flex gap-2.5">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-brand-600" aria-hidden />
                  <span className="whitespace-pre-line">{s.address}</span>
                </li>
                <li className="flex gap-2.5">
                  <Phone size={16} className="mt-0.5 shrink-0 text-brand-600" aria-hidden />
                  <a href={telHref(s.phone)} className="hover:text-brand-700">{s.phone}</a>
                </li>
                <li className="flex gap-2.5">
                  <Mail size={16} className="mt-0.5 shrink-0 text-brand-600" aria-hidden />
                  <a href={`mailto:${s.email}`} className="break-all hover:text-brand-700">{s.email}</a>
                </li>
              </ul>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 w-full">
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}