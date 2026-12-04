// "use client";

// import { useCallback, useEffect, useState } from "react";
// import Link from "next/link";
// import { cn } from "@/lib/utils";

// interface Slide {
//   image: string;
//   eyebrow: string;
//   line1: string;
//   line2: string;
//   href: string;
//   cta: string;
// }

// const SLIDES: Slide[] = [
//   {
//     image: "/slides/slide-1.jpg",
//     eyebrow: "Electric Motors & Spares",
//     line1: "Non-Flame Proof Motors",
//     line2: "Flame Proof Motors, Special Motors",
//     href: "/products",
//     cta: "Read More",
//   },
//   {
//     image: "/slides/slide-2.jpg",
//     eyebrow: "Industrial Pumps & Spares",
//     line1: "Centrifugal & Submersible Pumps",
//     line2: "Process Pumps, Spare Parts",
//     href: "/products",
//     cta: "Read More",
//   },
//   {
//     image: "/slides/slide-3.jpg",
//     eyebrow: "Industrial Valves & Controls",
//     line1: "Gate, Globe & Butterfly Valves",
//     line2: "Control Valves, Actuators",
//     href: "/products",
//     cta: "Read More",
//   },
//   {
//     image: "/slides/slide-4.jpg",
//     eyebrow: "Power Transmission & Drives",
//     line1: "Gearboxes & Couplings",
//     line2: "Variable Frequency Drives, Spares",
//     href: "/products",
//     cta: "Read More",
//   },
//   {
//     image: "/slides/slide-5.jpg",
//     eyebrow: "Authorized Engineering Solutions",
//     line1: "OEM Spare Parts & Services",
//     line2: "Water, Industrial & Commercial",
//     href: "/get-a-quote",
//     cta: "Read More",
//   },
// ];

// const DELAY = 3000;

// export function HeroSlider({ ksbDesignation }: { ksbDesignation: string }) {
//   const [i, setI] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const n = SLIDES.length;
//   const go = useCallback((x: number) => setI(((x % n) + n) % n), [n]);

//   useEffect(() => {
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
//       setPaused(true);
//     }
//   }, []);

//   useEffect(() => {
//     if (paused) return;
//     const t = setTimeout(() => setI((x) => (x + 1) % n), DELAY);
//     return () => clearTimeout(t);
//   }, [i, paused, n]);

//   const handleKeyDown = (e: React.KeyboardEvent) => {
//     if (e.key === "ArrowLeft") {
//       go(i - 1);
//     } else if (e.key === "ArrowRight") {
//       go(i + 1);
//     }
//   };

//   const currentSlide = SLIDES[i];

//   return (
//     <section
//       aria-roledescription="carousel"
//       aria-label="Featured"
//       tabIndex={0}
//       onKeyDown={handleKeyDown}
//       className="relative isolate overflow-hidden bg-brand-950 text-white focus:outline-none focus:ring-2 focus:ring-brand-400"
//       onMouseEnter={() => setPaused(true)}
//       onMouseLeave={() => setPaused(false)}
//       onFocus={() => setPaused(true)}
//       onBlur={() => setPaused(false)}
//     >
//       <div className="grid min-h-[36rem] lg:min-h-[36rem]">
//         {SLIDES.map((slide, idx) => {
//           const active = idx === i;
//           return (
//             <div
//               key={slide.image}
//               role="group"
//               aria-roledescription="slide"
//               aria-label={`${idx + 1} of ${n}`}
//               aria-hidden={!active}
//               className={cn(
//                 "pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700",
//                 active ? "z-10 opacity-100" : "z-0 opacity-0",
//               )}
//             >
//               <div
//                 className={cn(
//                   "absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms] ease-out",
//                   active ? "scale-105" : "scale-100",
//                 )}
//                 style={{ backgroundImage: `url(${slide.image})` }}
//                 aria-hidden
//               />
//               <div
//                 className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent"
//                 aria-hidden
//               />
//             </div>
//           );
//         })}

//         <div className="relative col-start-1 row-start-1 z-40 flex items-center">
//           <div
//             key={i}
//             className="container-x relative px-12 py-16 text-left sm:px-16 sm:py-20 animate-rise"
//           >
//             <div className="max-w-3xl">
//               <p className="text-base font-medium tracking-wide text-white/90 sm:text-lg">
//                 {currentSlide.eyebrow}
//               </p>
//               <h1 className="mt-2 text-2xl font-bold uppercase leading-snug tracking-wide text-white sm:text-3xl lg:text-4xl">
//                 <span className="block">{currentSlide.line1}</span>
//                 <span className="block">{currentSlide.line2}</span>
//               </h1>
//               {ksbDesignation && (
//                 <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand-200">
//                   {ksbDesignation}
//                 </p>
//               )}
//               <div className="mt-7">
//                 <Link
//                   href={currentSlide.href}
//                   className="inline-flex items-center justify-center rounded-full bg-white px-7 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-900 shadow-md transition-colors hover:bg-brand-100"
//                 >
//                   {currentSlide.cta}
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* <button
//         type="button"
//         onClick={() => go(i - 1)}
//         aria-label="Previous slide"
//         className="absolute left-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-xl text-white shadow-md backdrop-blur-md transition-colors hover:bg-white/30 sm:left-5"
//       >
//         ‹
//       </button>
//       <button
//         type="button"
//         onClick={() => go(i + 1)}
//         aria-label="Next slide"
//         className="absolute right-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-xl text-white shadow-md backdrop-blur-md transition-colors hover:bg-white/30 sm:right-5"
//       >
//         ›
//       </button> */}

//       <div
//         className="absolute inset-x-0 bottom-5 z-30 flex justify-center gap-2.5"
//         role="tablist"
//         aria-label="Choose slide"
//       >
//         {SLIDES.map((slide, idx) => (
//           <button
//             key={slide.image}
//             type="button"
//             role="tab"
//             aria-selected={idx === i}
//             aria-label={`Go to slide ${idx + 1}`}
//             onClick={() => go(idx)}
//             className={cn(
//               "h-2.5 rounded-full shadow-sm transition-all",
//               idx === i
//                 ? "w-8 bg-white"
//                 : "w-2.5 bg-white/50 hover:bg-white/80",
//             )}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }

"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Slide {
  image: string;
  eyebrow: string;
  line1: string;
  line2: string;
  line3: string;
  href: string;
  cta: string;
}

const SLIDES: Slide[] = [
  {
    image: "/slides/slide-1.jpg",
    eyebrow: "Electric Motors",
    line1: "Non-Flame Proof Motors",
    line2: "Flame Proof Motors",
    line3: "Special Motors",
    href: "/products",
    cta: "Read More",
  },
  {
    image: "/slides/slide-2.jpg",
    eyebrow: "Industrial Valves",
    line1: "Gate Valves, Globe Valves, Check Valves ",
    line2: "Butterfly Valves, Ball Valves",
    line3: "Wafer Check Valves",
    href: "/products",
    cta: "Read More",
  },
  {
    image: "/slides/slide-3.jpg",
    eyebrow: "Industrial Pumps",
    line1: "Centrifugal Pumps,Submersible Pumps",
    line2: "Hydro pneumatic Systems And ",
    line3: "Fire Fighting Pumps & System",
    href: "/products",
    cta: "Read More",
  },
  {
    image: "/slides/slide-4.jpg",
    eyebrow: "Couplings and Accessories",
    line1: "Flexible couplings, Spacer Couplings",
    line2: "Fluid Couplings And Tyre Couplings ",
    line3: "For Exacting Power Transmission Applications.",
    href: "/products",
    cta: "Read More",
  },
//   {
//     image: "/slides/slide-5.jpg",
//     eyebrow: "Authorized Engineering Solutions",
//     line1: "OEM Spare Parts & Services",
//     line2: "Water, Industrial & Commercial",
//     line3: "Special Motors",
//     href: "/get-a-quote",
//     cta: "Read More",
//   },
];

const DELAY = 3000;

export function HeroSlider({ ksbDesignation }: { ksbDesignation: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = SLIDES.length;

  const go = useCallback(
    (x: number) => {
      if (n === 0) return;
      setI(((x % n) + n) % n);
    },
    [n],
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    if (paused || n <= 1) return;
    const timer = window.setTimeout(() => {
      setI((prev) => (prev + 1) % n);
    }, DELAY);
    return () => window.clearTimeout(timer);
  }, [i, paused, n]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(i - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(i + 1);
    }
  };

  if (n === 0) return null;

  const currentSlide = SLIDES[i];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative isolate overflow-hidden bg-brand-950 text-white focus:outline-none focus:ring-2 focus:ring-brand-400"
    >
      <div className="grid min-h-[36rem] lg:min-h-[36rem]">
        {SLIDES.map((slide, idx) => {
          const active = idx === i;
          return (
            <div
              key={slide.image}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${n}`}
              aria-hidden={!active}
              className={cn(
                "pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700",
                active ? "z-10 opacity-100" : "z-0 opacity-0",
              )}
            >
              <div
                className={cn(
                  "absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms] ease-out",
                  active ? "scale-105" : "scale-100",
                )}
                style={{ backgroundImage: `url(${slide.image})` }}
                aria-hidden
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent"
                aria-hidden
              />
            </div>
          );
        })}

        <div className="relative col-start-1 row-start-1 z-40 flex items-center">
          <div
            key={i}
            className="container-x relative px-12 py-16 text-left sm:px-16 sm:py-20 animate-rise"
          >
            <div className="max-w-3xl">
              <p className="text-base font-medium tracking-wide text-white/90 sm:text-lg">
                {currentSlide.eyebrow}
              </p>
              <h1 className="mt-2 text-2xl font-bold uppercase leading-snug tracking-wide text-white sm:text-2xl lg:text-3xl">
                <span className="block">{currentSlide.line1}</span>
                <span className="block">{currentSlide.line2}</span>
                <span className="block">{currentSlide.line3}</span>
              </h1>
              {ksbDesignation && (
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand-200">
                  {ksbDesignation}
                </p>
              )}
              <div className="mt-7">
                <Link
                  href={currentSlide.href}
                  className="inline-flex items-center justify-center rounded-full bg-white px-7 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-900 shadow-md transition-colors hover:bg-brand-100"
                >
                  {currentSlide.cta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute inset-x-0 bottom-5 z-30 flex justify-center gap-2.5"
        role="tablist"
        aria-label="Choose slide"
      >
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.image}
            type="button"
            role="tab"
            aria-selected={idx === i}
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => go(idx)}
            className={cn(
              "h-2.5 rounded-full shadow-sm transition-all",
              idx === i
                ? "w-8 bg-white"
                : "w-2.5 bg-white/50 hover:bg-white/80",
            )}
          />
        ))}
      </div>
    </section>
  );
}
