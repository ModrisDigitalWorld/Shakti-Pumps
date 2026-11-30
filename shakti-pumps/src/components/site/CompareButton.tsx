"use client";

import { Check, Plus } from "lucide-react";
import { useCompare } from "@/lib/compare";
import { cn } from "@/lib/utils";

export function CompareButton({ slug, name }: { slug: string; name: string }) {
  const c = useCompare();
  const on = c.has(slug);
  const blocked = !on && c.full;
  return (
    <button
      type="button"
      onClick={() => c.toggle({ slug, name })}
      disabled={blocked}
      aria-pressed={on}
      title={blocked ? "You can compare up to 3 products" : undefined}
      className={cn(
        "mt-3 inline-flex items-center gap-1.5 self-start text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        on ? "text-brand-800" : "text-muted hover:text-brand-700",
      )}
    >
      {on ? <Check size={14} aria-hidden /> : <Plus size={14} aria-hidden />}
      {on ? "Added to compare" : "Compare"}
    </button>
  );
}