"use client";

import { useState } from "react";
import { Img } from "./Img";
import { cn } from "@/lib/utils";

/** Main photo with hover-zoom (mouse) and a thumbnail strip. */
export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const list = images.length ? images : [null];
  const current = list[Math.min(i, list.length - 1)];

  function move(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
    setZoom(true);
  }

  return (
    <div>
      <div
        className={cn("relative overflow-hidden rounded-xl border border-line bg-white", current && "cursor-zoom-in")}
        onPointerMove={move}
        onPointerLeave={() => setZoom(false)}
      >
        <div className="transition-transform duration-200 ease-out" style={{ transform: zoom ? "scale(1.9)" : "scale(1)", transformOrigin: origin }}>
          <Img src={current} alt={name} ratio="4/3" fit="contain" priority sizes="(min-width: 1024px) 50vw, 100vw" className="bg-white" />
        </div>
        {list.length > 1 && (
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white">
            {Math.min(i, list.length - 1) + 1} / {list.length}
          </span>
        )}
      </div>

      {list.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5" aria-label="Product photos">
          {list.slice(0, 10).map((g, idx) => (
            <li key={`${g}-${idx}`}>
              <button
                type="button"
                onClick={() => setI(idx)}
                aria-label={`Show photo ${idx + 1} of ${name}`}
                aria-current={idx === i ? "true" : undefined}
                className={cn(
                  "block w-full overflow-hidden rounded-lg border-2 transition-colors",
                  idx === i ? "border-brand-600" : "border-line hover:border-brand-300",
                )}
              >
                <Img src={g} alt="" ratio="1/1" fit="contain" sizes="120px" className="bg-white" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}