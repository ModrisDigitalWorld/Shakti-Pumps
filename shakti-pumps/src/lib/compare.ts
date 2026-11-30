"use client";

import { useEffect, useState } from "react";

export const COMPARE_MAX = 3;
const KEY = "shakti-compare";
const EVT = "compare-change";

export type CompareItem = { slug: string; name: string };

function read(): CompareItem[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => x && typeof x.slug === "string" && typeof x.name === "string").slice(0, COMPARE_MAX) : [];
  } catch {
    return [];
  }
}
function write(items: CompareItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* storage unavailable: selection just won't persist */
  }
  window.dispatchEvent(new Event(EVT));
}

/** Compare selection, kept in this browser only (localStorage). */
export function useCompare() {
  const [items, setItems] = useState<CompareItem[]>([]);
  useEffect(() => {
    const sync = () => setItems(read());
    sync();
    window.addEventListener(EVT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return {
    items,
    has: (slug: string) => items.some((i) => i.slug === slug),
    full: items.length >= COMPARE_MAX,
    toggle(it: CompareItem) {
      const cur = read();
      write(cur.some((i) => i.slug === it.slug) ? cur.filter((i) => i.slug !== it.slug) : cur.length < COMPARE_MAX ? [...cur, it] : cur);
    },
    remove: (slug: string) => write(read().filter((i) => i.slug !== slug)),
    clear: () => write([]),
  };
}