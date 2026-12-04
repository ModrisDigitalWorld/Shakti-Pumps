
// import { Header } from "@/components/site/Header";
// import { Footer } from "@/components/site/Footer";
// import { StickyContact } from "@/components/site/StickyContact";
// import { JsonLd } from "@/components/site/JsonLd";
// import { getCategories, getIndustries } from "@/lib/queries";
// import { categoryHref } from "@/components/site/links";
// import { getSettings } from "@/lib/settings";
// import { CookieConsent } from "@/components/site/CookieConsent";
// import { siteUrl } from "@/lib/seo";
// import { WhatsAppButton } from "@/components/site/WhatsAppButton";
// import { SmoothScroll } from "@/components/site/SmoothScroll";
// import { ScrollProgress } from "@/components/site/ScrollProgress";
// import { CompareTray } from "@/components/site/CompareTray";

// export const revalidate = 60;

// export default async function SiteLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [s, categories, industries] = await Promise.all([getSettings(), getCategories(), getIndustries()]);
//   const menu = {
//     "/products": categories.filter((c) => !c.parentId).map((c) => ({ label: c.name, href: categoryHref(c) })),
//     "/industries": industries.map((i) => ({ label: i.name, href: `/industries#${i.slug}` })),
//   };
//   const base = siteUrl();
//   return (
//     <>
//       <SmoothScroll />
//       <ScrollProgress />
//       <a
//         href="#main"
//         className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2"
//       >
//         Skip to content
//       </a>
//       <Header name={s.businessName} menu={menu} />
//       <main id="main">{children}</main>
//       <Footer s={s} categories={categories} />
//       <StickyContact phone={s.phone} whatsapp={s.whatsapp} />
//       <WhatsAppButton whatsapp={s.whatsapp} />
//       <CookieConsent gaId={process.env.NEXT_PUBLIC_GA_ID} />
//       <CompareTray />
//       <JsonLd
//         data={{
//           "@context": "https://schema.org",
//           "@type": "LocalBusiness",
//           "@id": `${base}/#business`,
//           name: s.businessName,
//           description: `${s.ksbDesignation}. Pumps, motors, valves, KSB products and spare parts.`,
//           url: base,
//           telephone: s.phone,
//           email: s.email,
//           address: {
//             "@type": "PostalAddress",
//             streetAddress: s.address,
//             addressLocality: "Karnal",
//             addressRegion: "Haryana",
//             addressCountry: "IN",
//           },
//           areaServed: { "@type": "AdministrativeArea", name: "Haryana" },
//           ...(s.establishedYear ? { foundingDate: s.establishedYear } : {}),
//         }}
//       />
//     </>
//   );
// }





// import { Header } from "@/components/site/Header";
// import { Footer } from "@/components/site/Footer";
// import { StickyContact } from "@/components/site/StickyContact";
// import { JsonLd } from "@/components/site/JsonLd";
// import { getCategories, getIndustries } from "@/lib/queries";
// import { categoryHref } from "@/components/site/links";
// import { getSettings } from "@/lib/settings";
// import { CookieConsent } from "@/components/site/CookieConsent";
// import { siteUrl } from "@/lib/seo";
// import { WhatsAppButton } from "@/components/site/WhatsAppButton";
// import { SmoothScroll } from "@/components/site/SmoothScroll";
// import { ScrollProgress } from "@/components/site/ScrollProgress";
// import { CompareTray } from "@/components/site/CompareTray";

// export const revalidate = 60;

// export default async function SiteLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [s, categories, industries] = await Promise.all([getSettings(), getCategories(), getIndustries()]);
//   const menu = {
//     "/products": categories.filter((c) => !c.parentId).map((c) => ({ label: c.name, href: categoryHref(c) })),
//     "/industries": industries.map((i) => ({ label: i.name, href: `/industries#${i.slug}` })),
//   };
//   const base = siteUrl();
//   return (
//     <>
//       <SmoothScroll />
//       <ScrollProgress />
//       <a
//         href="#main"
//         className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2"
//       >
//         Skip to content
//       </a>
//       <Header name={s.businessName} menu={menu} topbar={{ phone: s.phone, email: s.email, badge: s.ksbDesignation }} />
//       <main id="main">{children}</main>
//       <Footer s={s} categories={categories} />
//       <StickyContact phone={s.phone} whatsapp={s.whatsapp} />
//       <WhatsAppButton whatsapp={s.whatsapp} />
//       <CookieConsent gaId={process.env.NEXT_PUBLIC_GA_ID} />
//       <CompareTray />
//       <JsonLd
//         data={{
//           "@context": "https://schema.org",
//           "@type": "LocalBusiness",
//           "@id": `${base}/#business`,
//           name: s.businessName,
//           description: `${s.ksbDesignation}. Pumps, motors, valves, KSB products and spare parts.`,
//           url: base,
//           telephone: s.phone,
//           email: s.email,
//           address: {
//             "@type": "PostalAddress",
//             streetAddress: s.address,
//             addressLocality: "Karnal",
//             addressRegion: "Haryana",
//             addressCountry: "IN",
//           },
//           areaServed: { "@type": "AdministrativeArea", name: "Haryana" },
//           ...(s.establishedYear ? { foundingDate: s.establishedYear } : {}),
//         }}
//       />
//     </>
//   );
// }





import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StickyContact } from "@/components/site/StickyContact";
import { JsonLd } from "@/components/site/JsonLd";
import { getCategories, getIndustries } from "@/lib/queries";
import { categoryHref } from "@/components/site/links";
import { getSettings } from "@/lib/settings";
import { CookieConsent } from "@/components/site/CookieConsent";
import { siteUrl } from "@/lib/seo";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { CompareTray } from "@/components/site/CompareTray";

export const revalidate = 60;

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [s, categories, industries] = await Promise.all([getSettings(), getCategories(), getIndustries()]);
  const menu = {
    "/products": categories.filter((c) => !c.parentId).map((c) => ({ label: c.name, href: categoryHref(c) })),
    "/industries": industries.map((i) => ({ label: i.name, href: `/industries#${i.slug}` })),
  };
  const base = siteUrl();
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip">
      <SmoothScroll />
      <ScrollProgress />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header name={s.businessName} menu={menu} topbar={{ phone: s.phone, email: s.email, badge: s.ksbDesignation }} />
      <main id="main" className="w-full flex-1">
        {children}
      </main>
      <Footer s={s} categories={categories} />
      <StickyContact phone={s.phone} whatsapp={s.whatsapp} />
      <WhatsAppButton whatsapp={s.whatsapp} />
      <CookieConsent gaId={process.env.NEXT_PUBLIC_GA_ID} />
      <CompareTray />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": `${base}/#business`,
          name: s.businessName,
          description: `${s.ksbDesignation}. Pumps, motors, valves, KSB products and spare parts.`,
          url: base,
          telephone: s.phone,
          email: s.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: s.address,
            addressLocality: "Karnal",
            addressRegion: "Haryana",
            addressCountry: "IN",
          },
          areaServed: { "@type": "AdministrativeArea", name: "Haryana" },
          ...(s.establishedYear ? { foundingDate: s.establishedYear } : {}),
        }}
      />
    </div>
  );
}