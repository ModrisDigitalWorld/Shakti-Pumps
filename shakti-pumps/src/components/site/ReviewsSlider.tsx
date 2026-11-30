"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export interface ReviewItem {
  id: number;
  name: string;
  rating: number;
  text: string;
  reviewDate: string;
  photoUrl: string;
}

export function Stars({ n, size = 16 }: { n: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} aria-hidden className={i <= Math.round(n) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"} />
      ))}
    </span>
  );
}

function Card({ r }: { r: ReviewItem }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 180;
  return (
    <article className="flex w-[84%] shrink-0 snap-start flex-col rounded-xl border border-line/80 bg-white p-5 shadow-xs sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.67rem)]">
      <header className="flex items-center gap-3">
        {r.photoUrl ? (
          <Image src={r.photoUrl} alt="" width={44} height={44} unoptimized={!r.photoUrl.includes("res.cloudinary.com")} className="h-11 w-11 rounded-full object-cover" />
        ) : (
          <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-700 text-lg font-semibold text-white" aria-hidden>
            {r.name.trim().charAt(0).toUpperCase()}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-brand-950">{r.name}</p>
          {r.reviewDate && <p className="text-xs text-muted">{r.reviewDate}</p>}
        </div>
      </header>
      <div className="mt-3"><Stars n={r.rating} /></div>
      {r.text && (
        <>
          <p className={`mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700 ${open ? "" : "line-clamp-4"}`}>{r.text}</p>
          {long && (
            <button type="button" onClick={() => setOpen((o) => !o)} className="mt-2 self-start text-xs font-semibold text-brand-700 hover:underline" aria-expanded={open}>
              {open ? "Show less" : "Read more"}
            </button>
          )}
        </>
      )}
    </article>
  );
}

export function ReviewsSlider({ items }: { items: ReviewItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <div className="relative">
      <div
        ref={ref}
        tabIndex={0}
        aria-label="Customer reviews"
        className="flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((r) => <Card key={r.id} r={r} />)}
      </div>
      {items.length > 1 && (
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Previous reviews" className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-brand-800 shadow-xs transition-colors hover:border-brand-400">
            <ChevronLeft size={20} aria-hidden />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next reviews" className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-brand-800 shadow-xs transition-colors hover:border-brand-400">
            <ChevronRight size={20} aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}