
// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { Fragment, useEffect, useRef, useState } from "react";
// import { ArrowRight, ChevronDown } from "lucide-react";
// import { NAV_LINKS } from "@/lib/constants";
// import { cn } from "@/lib/utils";

// export function Logo({ name, light }: { name: string; light?: boolean }) {
//   return (
//     <span className="flex items-center gap-2.5">
//       <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden>
//         <rect width="30" height="30" rx="4" className={light ? "fill-white" : "fill-brand-700"} />
//         <circle cx="15" cy="15" r="7" fill="none" strokeWidth="2" className={light ? "stroke-brand-800" : "stroke-white"} />
//         <path d="M15 8v7l5 3" fill="none" strokeWidth="2" strokeLinecap="round" className={light ? "stroke-brand-800" : "stroke-white"} />
//       </svg>
//       <span className={cn("whitespace-nowrap text-[15px] font-bold uppercase tracking-[0.16em]", light ? "text-white" : "text-brand-950")}>{name}</span>
//     </span>
//   );
// }

// export type MenuItem = { label: string; href: string };
// export type NavMenu = Record<string, MenuItem[]>;

// /** Hover / focus dropdown under a desktop nav link. */
// function Dropdown({ children, items, allHref }: { children: React.ReactNode; items: MenuItem[]; allHref: string }) {
//   const [open, setOpen] = useState(false);
//   const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
//   const pathname = usePathname();
//   useEffect(() => setOpen(false), [pathname]);
//   useEffect(() => () => clearTimeout(timer.current), []);
//   const show = () => {
//     clearTimeout(timer.current);
//     setOpen(true);
//   };
//   const hide = () => {
//     timer.current = setTimeout(() => setOpen(false), 140);
//   };
//   return (
//     <div
//       className="relative"
//       onMouseEnter={show}
//       onMouseLeave={hide}
//       onFocus={show}
//       onBlur={(e) => {
//         if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
//       }}
//       onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
//     >
//       {children}
//       <div
//         className={cn(
//           "absolute left-1/2 top-full z-50 w-[19rem] -translate-x-1/2 pt-4 transition-all duration-200",
//           open ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0",
//         )}
//       >
//         <div data-lenis-prevent className="max-h-[70vh] overflow-y-auto rounded-2xl border border-line bg-white p-2 shadow-[0_24px_60px_-24px_rgb(15_23_42/0.4)]">
//           <ul>
//             {items.map((it) => (
//               <li key={it.href + it.label}>
//                 <Link href={it.href} className="block rounded-xl px-3.5 py-2.5 text-[13px] font-medium normal-case tracking-normal text-ink transition-colors hover:bg-brand-50 hover:text-brand-800">
//                   {it.label}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//           <Link href={allHref} className="mt-1 flex items-center justify-between rounded-xl bg-surface px-3.5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-800 hover:bg-brand-50">
//             View all
//             <ArrowRight size={14} aria-hidden />
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// export function Header({ name, menu = {} }: { name: string; menu?: NavMenu }) {
//   const pathname = usePathname();
//   const [open, setOpen] = useState(false);
//   const [exp, setExp] = useState<string | null>(null);

//   useEffect(() => setOpen(false), [pathname]);
//   useEffect(() => {
//     document.body.style.overflow = open ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [open]);

//   const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
//   const num = (i: number) => String(i + 1).padStart(2, "0");

//   return (
//     <>
//       {/* Transparent wrapper, 84px tall (5.25rem), pulled up (-mb) so the page's hero sits behind the floating pill. */}
//       <header className="sticky top-0 z-50 -mb-[5.25rem] py-2.5">
//         <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 min-[1620px]:max-w-[1480px]">
//           <div className="flex h-16 items-center justify-between gap-3 rounded-4xl border border-line bg-white py-1.5 pl-1.5 pr-2 shadow-[0_6px_24px_-12px_rgb(15_23_42/0.25)]">
//             {/* logo tile */}
//             <Link href="/" aria-label={`${name} Home`} className="flex h-full items-center rounded-full border border-line bg-surface px-4 transition-colors hover:border-brand-300">
//               <Logo name={name} />
//             </Link>

//             {/* numbered nav group */}
//             <nav aria-label="Main" className="hidden items-center gap-0.5 rounded-full border border-line bg-surface p-1 md:flex">
//               {NAV_LINKS.map((l, i) => {
//                 const on = active(l.href);
//                 const sub = menu[l.href];
//                 const link = (
//                   <Link
//                     href={l.href}
//                     aria-current={on ? "page" : undefined}
//                     className={cn(
//                       "group relative flex items-center gap-2 whitespace-nowrap rounded-full border px-2.5 py-2 text-[11.5px] font-extrabold uppercase tracking-[0.06em] transition-colors min-[1620px]:px-3",
//                       on ? "border-brand-200 bg-white text-brand-950" : "border-transparent text-ink/70 hover:bg-white hover:text-brand-950",
//                     )}
//                   >
//                     <span aria-hidden className="hidden text-[10px] tabular-nums text-brand-600 min-[1620px]:inline">{num(i)}</span>
//                     <span>{l.label}</span>
//                     {sub?.length ? <ChevronDown size={13} aria-hidden className="-ml-0.5 text-brand-600" /> : null}
//                     {on && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-600" />}
//                     <span
//                       aria-hidden
//                       className={cn(
//                         "absolute inset-x-2.5 bottom-1 h-0.5 origin-left rounded-full bg-brand-600 transition-transform duration-300",
//                         on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
//                       )}
//                     />
//                   </Link>
//                 );
//                 return sub?.length ? (
//                   <Dropdown key={l.href} items={sub} allHref={l.href}>
//                     {link}
//                   </Dropdown>
//                 ) : (
//                   <Fragment key={l.href}>{link}</Fragment>
//                 );
//               })}
//             </nav>

//             <div className="flex items-center gap-2">
//               <Link href="/get-a-quote" className="btn btn-primary hidden whitespace-nowrap !rounded-full !py-2.5 pl-5 pr-4 text-[12px] uppercase tracking-[0.12em] sm:inline-flex">
//                 Get a Quote
//                 {/* <ArrowRight size={16} aria-hidden /> */}
//               </Link>
//               <button
//                 type="button"
//                 className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white md:hidden"
//                 aria-label={open ? "Close menu" : "Open menu"}
//                 aria-expanded={open}
//                 onClick={() => setOpen((o) => !o)}
//               >
//                 <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
//                   {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Mobile-only slide-down menu; hidden on md and up. */}
//       {open && (
//         <div data-lenis-prevent className="fixed inset-x-0 top-[5.25rem] z-[45] h-[calc(100dvh-5.25rem)] overflow-y-auto overscroll-contain bg-white md:hidden">
//           <nav aria-label="Mobile" className="container-x flex flex-col pb-10 pt-4">
//             {NAV_LINKS.map((l, i) => {
//               const sub = menu[l.href];
//               const isOpen = exp === l.href;
//               return (
//                 <div key={l.href} className="border-b border-line">
//                   <div className="flex items-center">
//                     <Link
//                       href={l.href}
//                       aria-current={active(l.href) ? "page" : undefined}
//                       className={cn("flex flex-1 items-center gap-4 py-4 text-lg font-medium", active(l.href) ? "text-brand-700" : "text-ink")}
//                     >
//                       <span aria-hidden className="w-6 text-xs tabular-nums text-brand-600">{num(i)}</span>
//                       {l.label}
//                     </Link>
//                     {sub?.length ? (
//                       <button
//                         type="button"
//                         aria-expanded={isOpen}
//                         aria-label={`${l.label} submenu`}
//                         onClick={() => setExp(isOpen ? null : l.href)}
//                         className="grid h-10 w-10 place-items-center rounded-full text-brand-700"
//                       >
//                         <ChevronDown size={20} className={cn("transition-transform", isOpen && "rotate-180")} aria-hidden />
//                       </button>
//                     ) : null}
//                   </div>
//                   {sub?.length && isOpen ? (
//                     <ul className="mb-3 ml-10 space-y-0.5 border-l border-line pl-4">
//                       {sub.map((it) => (
//                         <li key={it.href + it.label}>
//                           <Link href={it.href} className="block py-2 text-base text-ink/80 hover:text-brand-700">{it.label}</Link>
//                         </li>
//                       ))}
//                     </ul>
//                   ) : null}
//                 </div>
//               );
//             })}
//             <Link href="/get-a-quote" className="btn btn-primary mt-6 !rounded-full py-4 text-base">
//               Get a Quote
//               {/* <ArrowRight size={18} aria-hidden /> */}
//             </Link>
//           </nav>
//         </div>
//       )}
//     </>
//   );
// }




"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Mail, Phone } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn, telHref } from "@/lib/utils";

export function Logo({ name, light }: { name: string; light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden>
        <rect width="30" height="30" rx="4" className={light ? "fill-white" : "fill-brand-700"} />
        <circle cx="15" cy="15" r="7" fill="none" strokeWidth="2" className={light ? "stroke-brand-800" : "stroke-white"} />
        <path d="M15 8v7l5 3" fill="none" strokeWidth="2" strokeLinecap="round" className={light ? "stroke-brand-800" : "stroke-white"} />
      </svg>
      <span className={cn("whitespace-nowrap text-[15px] font-bold uppercase tracking-[0.16em]", light ? "text-white" : "text-brand-950")}>{name}</span>
    </span>
  );
}

export type MenuItem = { label: string; href: string };
export type NavMenu = Record<string, MenuItem[]>;

/** Hover / focus dropdown under a desktop nav link. */
function Dropdown({ children, items, allHref }: { children: React.ReactNode; items: MenuItem[]; allHref: string }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const pathname = usePathname();
  const [cur, setCur] = useState("");
  useEffect(() => {
    setOpen(false);
    setCur(window.location.pathname + window.location.search);
  }, [pathname]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    timer.current = setTimeout(() => setOpen(false), 140);
  };
  return (
    <div
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      {children}
      <div
        className={cn(
          "absolute left-0 top-full z-50 w-max min-w-[17rem] max-w-[26rem] pt-4 transition-all duration-200",
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0",
        )}
      >
        <div data-lenis-prevent className="max-h-[70vh] overflow-y-auto rounded-2xl bg-brand-900 p-2 shadow-[0_28px_60px_-20px_rgb(15_23_42/0.55)]">
          <ul>
            {items.map((it) => {
              const on = !it.href.includes("#") && it.href === cur;
              return (
                <li key={it.href + it.label}>
                  <Link
                    href={it.href}
                    aria-current={on ? "page" : undefined}
                    className={cn(
                      "block rounded-xl px-5 py-3 text-[15px] font-medium normal-case tracking-normal transition-colors",
                      on ? "bg-red-600 text-white" : "text-white hover:bg-red-600",
                    )}
                  >
                    {it.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href={allHref}
            className="mt-1 flex items-center justify-between rounded-xl border-t border-white/15 px-5 pb-2 pt-4 text-[12px] font-semibold uppercase tracking-[0.1em] text-brand-200 transition-colors hover:text-white"
          >
            View all
            <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}

export type TopBar = { phone: string; email: string; badge?: string };

export function Header({ name, menu = {}, topbar }: { name: string; menu?: NavMenu; topbar?: TopBar }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [exp, setExp] = useState<string | null>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const num = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <>
      {/* Sticky full-width top bar + header wrapper; -mb pulls the page hero up behind it. */}
      <div className="sticky top-0 z-50 -mb-[5.25rem] w-full">
        {/* Full-width sticky top contact strip (desktop only). */}
        {topbar && (
          <div className="hidden w-full bg-brand-950 text-white md:block">
            <div className="flex min-h-10 w-full items-center justify-between gap-4 px-4 py-2 text-[12.5px] sm:px-6">
              {topbar.badge ? (
                <span className="inline-flex items-center gap-2 rounded-md bg-brand-600 px-3 py-1 font-semibold">
                  {topbar.badge}
                </span>
              ) : (
                <span />
              )}
              <div className="flex items-center gap-5">
                <a href={telHref(topbar.phone)} className="inline-flex items-center gap-2 transition-colors hover:text-brand-200">
                  <Phone size={14} aria-hidden />
                  Call us  {topbar.phone}
                </a>
                <span aria-hidden className="h-3 w-px bg-white/30" />
                <a href={`mailto:${topbar.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-brand-200">
                  <Mail size={14} aria-hidden />
                  {topbar.email}
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Full-width sticky header bar, 64px (h-16) tall. */}
        <header className="w-full">
          <div className="flex h-16 w-full items-center justify-between gap-3 border-b border-line bg-white px-4 py-1.5 shadow-[0_6px_24px_-12px_rgb(15_23_42/0.25)] sm:px-6">
            {/* logo tile */}
            <Link href="/" aria-label={`${name} Home`} className="flex h-full items-center rounded-full border border-line bg-surface px-4 transition-colors hover:border-brand-300">
              <Logo name={name} />
            </Link>

            {/* numbered nav group */}
            <nav aria-label="Main" className="hidden items-center gap-0.5 rounded-full border border-line bg-surface p-1 md:flex">
              {NAV_LINKS.map((l, i) => {
                const on = active(l.href);
                const sub = menu[l.href];
                const link = (
                  <Link
                    href={l.href}
                    aria-current={on ? "page" : undefined}
                    className={cn(
                      "group relative flex items-center gap-2 whitespace-nowrap rounded-full border px-2.5 py-2 text-[11.5px] font-extrabold uppercase tracking-[0.06em] transition-colors min-[1620px]:px-3",
                      on ? "border-brand-200 bg-white text-brand-950" : "border-transparent text-ink/70 hover:bg-white hover:text-brand-950",
                    )}
                  >
                    <span aria-hidden className="hidden text-[10px] tabular-nums text-brand-600 min-[1620px]:inline">{num(i)}</span>
                    <span>{l.label}</span>
                    {sub?.length ? <ChevronDown size={13} aria-hidden className="-ml-0.5 text-brand-600" /> : null}
                    {on && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-600" />}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-2.5 bottom-1 h-0.5 origin-left rounded-full bg-brand-600 transition-transform duration-300",
                        on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                );
                return sub?.length ? (
                  <Dropdown key={l.href} items={sub} allHref={l.href}>
                    {link}
                  </Dropdown>
                ) : (
                  <Fragment key={l.href}>{link}</Fragment>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link href="/get-a-quote" className="btn btn-primary hidden whitespace-nowrap !rounded-full !py-2.5 pl-5 pr-4 text-[12px] uppercase tracking-[0.12em] sm:inline-flex">
                Get a Quote
                {/* <ArrowRight size={16} aria-hidden /> */}
              </Link>
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white md:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
                </svg>
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile-only slide-down menu; hidden on md and up. */}
      {open && (
        <div data-lenis-prevent className="fixed inset-x-0 top-[5.25rem] z-[45] h-[calc(100dvh-5.25rem)] overflow-y-auto overscroll-contain bg-white md:hidden">
          <nav aria-label="Mobile" className="container-x flex flex-col pb-10 pt-4">
            {NAV_LINKS.map((l, i) => {
              const sub = menu[l.href];
              const isOpen = exp === l.href;
              return (
                <div key={l.href} className="border-b border-line">
                  <div className="flex items-center">
                    <Link
                      href={l.href}
                      aria-current={active(l.href) ? "page" : undefined}
                      className={cn("flex flex-1 items-center gap-4 py-4 text-lg font-medium", active(l.href) ? "text-brand-700" : "text-ink")}
                    >
                      <span aria-hidden className="w-6 text-xs tabular-nums text-brand-600">{num(i)}</span>
                      {l.label}
                    </Link>
                    {sub?.length ? (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-label={`${l.label} submenu`}
                        onClick={() => setExp(isOpen ? null : l.href)}
                        className="grid h-10 w-10 place-items-center rounded-full text-brand-700"
                      >
                        <ChevronDown size={20} className={cn("transition-transform", isOpen && "rotate-180")} aria-hidden />
                      </button>
                    ) : null}
                  </div>
                  {sub?.length && isOpen ? (
                    <ul className="mb-3 ml-10 space-y-0.5 border-l border-line pl-4">
                      {sub.map((it) => (
                        <li key={it.href + it.label}>
                          <Link href={it.href} className="block py-2 text-base text-ink/80 hover:text-brand-700">{it.label}</Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              );
            })}
            <Link href="/get-a-quote" className="btn btn-primary mt-6 !rounded-full py-4 text-base">
              Get a Quote
              {/* <ArrowRight size={18} aria-hidden /> */}
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}