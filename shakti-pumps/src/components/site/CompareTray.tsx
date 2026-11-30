"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useCompare } from "@/lib/compare";

/** Floating bar listing the products picked for comparison. Hidden until something is selected. */
export function CompareTray() {
  const c = useCompare();
  const path = usePathname();
  if (!c.items.length || path.startsWith("/compare")) return null;
  const href = `/compare?items=${c.items.map((i) => encodeURIComponent(i.slug)).join(",")}`;
  return (
    <div className="fixed inset-x-3 bottom-16 z-40 mx-auto max-w-2xl rounded-xl border border-line bg-white p-3 shadow-xl md:bottom-4" role="region" aria-label="Compare products">
      <div className="flex flex-wrap items-center gap-2">
        <ul className="flex min-w-0 flex-1 flex-wrap gap-2">
          {c.items.map((i) => (
            <li key={i.slug} className="flex max-w-[11rem] items-center gap-1.5 rounded-full bg-brand-50 py-1 pl-3 pr-1.5 text-xs font-medium text-brand-900">
              <span className="truncate">{i.name}</span>
              <button type="button" onClick={() => c.remove(i.slug)} aria-label={`Remove ${i.name} from compare`} className="grid h-5 w-5 shrink-0 place-items-center rounded-full hover:bg-brand-100">
                <X size={12} aria-hidden />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={c.clear} className="px-2 text-xs text-muted underline underline-offset-2">Clear</button>
        {c.items.length >= 2 ? (
          <Link href={href} className="btn btn-primary btn-sm">Compare ({c.items.length})</Link>
        ) : (
          <span className="text-xs text-muted">Add one more to compare</span>
        )}
      </div>
    </div>
  );
}