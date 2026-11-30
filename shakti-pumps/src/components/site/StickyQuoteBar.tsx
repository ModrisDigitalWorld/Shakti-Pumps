// "use client";

// import { useEffect, useState } from "react";
// import { cn } from "@/lib/utils";

// /** Slim bar under the header once the visitor scrolls past the product title; hides when the quote form is on screen. */
// export function StickyQuoteBar({ name, waHref, label }: { name: string; waHref: string; label: string }) {
//   const [past, setPast] = useState(false);
//   const [atForm, setAtForm] = useState(false);

//   useEffect(() => {
//     const on = () => setPast(window.scrollY > 520);
//     on();
//     window.addEventListener("scroll", on, { passive: true });
//     const form = document.getElementById("quote");
//     const io = form ? new IntersectionObserver(([e]) => setAtForm(e.isIntersecting)) : null;
//     if (form) io?.observe(form);
//     return () => {
//       window.removeEventListener("scroll", on);
//       io?.disconnect();
//     };
//   }, []);

//   const show = past && !atForm;
//   return (
//     <div
//       aria-hidden={!show}
//       className={cn(
//         "fixed inset-x-0 top-16 z-40 border-b border-line bg-white/95 shadow-md shadow-brand-950/5 backdrop-blur transition-transform duration-300",
//         show ? "translate-y-0" : "-translate-y-[130%]",
//       )}
//     >
//       <div className="container-x flex items-center justify-between gap-3 py-2.5">
//         <p className="min-w-0 truncate text-sm font-semibold text-brand-950">{name}</p>
//         <div className="flex shrink-0 gap-2">
//           <a href={waHref} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1} className="btn btn-wa btn-sm hidden sm:inline-flex">WhatsApp</a>
//           <a href="#quote" tabIndex={show ? 0 : -1} className="btn btn-primary btn-sm">{label}</a>
//         </div>
//       </div>
//     </div>
//   );
// }





"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Slim bar under the header once the visitor scrolls past the product title; hides when the quote form is on screen. */
export function StickyQuoteBar({ name, waHref, label }: { name: string; waHref: string; label: string }) {
  const [past, setPast] = useState(false);
  const [atForm, setAtForm] = useState(false);

  useEffect(() => {
    const on = () => setPast(window.scrollY > 520);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const form = document.getElementById("quote");
    const io = form ? new IntersectionObserver(([e]) => setAtForm(e.isIntersecting)) : null;
    if (form) io?.observe(form);
    return () => {
      window.removeEventListener("scroll", on);
      io?.disconnect();
    };
  }, []);

  const show = past && !atForm;
  return (
    <div
      aria-hidden={!show}
      className={cn(
        "fixed inset-x-0 top-[5.25rem] z-40 border-b border-line bg-white/95 shadow-md shadow-brand-950/5 backdrop-blur transition-[transform,opacity] duration-300",
        show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-[130%] opacity-0",
      )}
    >
      <div className="container-x flex items-center justify-between gap-3 py-2.5">
        <p className="min-w-0 truncate text-sm font-semibold text-brand-950">{name}</p>
        <div className="flex shrink-0 gap-2">
          <a href={waHref} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1} className="btn btn-wa btn-sm hidden sm:inline-flex">WhatsApp</a>
          <a href="#quote" tabIndex={show ? 0 : -1} className="btn btn-primary btn-sm">{label}</a>
        </div>
      </div>
    </div>
  );
}