import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { Img } from "@/components/site/Img";
import { productHref } from "@/components/site/links";
import { getProductsBySlugs } from "@/lib/queries";
import { first } from "@/lib/utils";

export const metadata: Metadata = { title: "Compare products", robots: { index: false, follow: false } };

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function ComparePage({ searchParams }: { searchParams: SP }) {
  const slugs = [...new Set((first((await searchParams).items) ?? "").split(",").map((s) => s.trim()).filter(Boolean))].slice(0, 3);
  const items = await getProductsBySlugs(slugs);

  const specLabels = [...new Set(items.flatMap((p) => p.specs.map((s) => s.label)))];
  const rows: [string, (p: (typeof items)[number]) => string][] = [
    ["Brand", (p) => p.brandName ?? ""],
    ["Category", (p) => p.categoryName ?? ""],
    ["Material", (p) => p.material],
    ["Availability", (p) => p.availability],
    ["Applications", (p) => p.applications.join(", ")],
    ["Models", (p) => p.models.join(", ")],
    ...specLabels.map((l): [string, (p: (typeof items)[number]) => string] => [l, (p) => p.specs.find((s) => s.label === l)?.value ?? ""]),
  ];
  const shown = rows.filter(([, f]) => items.some((p) => f(p)));

  return (
    <>
      <PageHero eyebrow="Compare" title="Compare products side by side">
        Review specifications together, then request a quote for the one that fits.
      </PageHero>
      <section className="section !pt-10">
        <div className="container-x">
          {items.length < 2 ? (
            <div className="card p-10 text-center">
              <h2 className="text-xl font-semibold text-brand-950">Pick at least two products to compare</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">Use the “Compare” link on any product card, then come back here.</p>
              <Link href="/products" className="btn btn-primary mt-6">Browse products</Link>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-line" data-lenis-prevent-wheel>
              <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                <caption className="sr-only">Product comparison</caption>
                <thead>
                  <tr className="align-top">
                    <td className="w-40 bg-surface p-4" />
                    {items.map((p) => (
                      <th key={p.id} scope="col" className="border-l border-line p-4 font-normal">
                        <Img src={p.imageUrl} alt={p.name} fit="contain" ratio="4/3" className="rounded-md border border-line" />
                        <Link href={productHref(p)} className="mt-3 block text-base font-semibold text-brand-950 hover:text-brand-700">{p.name}</Link>
                        <p className="mt-1 text-xs text-muted">{p.shortDescription}</p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {shown.map(([label, f]) => (
                    <tr key={label} className="border-t border-line align-top">
                      <th scope="row" className="bg-surface p-4 text-xs font-semibold uppercase tracking-wider text-brand-950">{label}</th>
                      {items.map((p) => <td key={p.id} className="border-l border-line p-4 text-ink">{f(p) || <span className="text-muted">—</span>}</td>)}
                    </tr>
                  ))}
                  <tr className="border-t border-line">
                    <td className="bg-surface p-4" />
                    {items.map((p) => (
                      <td key={p.id} className="border-l border-line p-4">
                        <Link href={`/get-a-quote?product=${encodeURIComponent(p.name)}`} className="btn btn-primary btn-sm w-full">Request Quote</Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}