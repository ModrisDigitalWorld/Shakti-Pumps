// "use client";

// import { useRouter, useSearchParams } from "next/navigation";

// export function SortSelect({ value }: { value: string }) {
//   const router = useRouter();
//   const sp = useSearchParams();
//   return (
//     <label className="flex items-center gap-2 text-sm text-muted">
//       <span className="hidden sm:inline">Sort by</span>
//       <select
//         value={value}
//         aria-label="Sort products"
//         onChange={(e) => {
//           const u = new URLSearchParams(sp.toString());
//           if (e.target.value === "featured") u.delete("sort");
//           else u.set("sort", e.target.value);
//           u.delete("page");
//           router.push(`/products${u.toString() ? `?${u.toString()}` : ""}`);
//         }}
//         className="rounded-md border border-line bg-white px-3 py-2 text-sm text-ink"
//       >
//         <option value="featured">Featured</option>
//         <option value="newest">Newest</option>
//         <option value="name">Name A–Z</option>
//       </select>
//     </label>
//   );
// }



"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function SortSelect({ value }: { value: string }) {
  const router = useRouter();
  const sp = useSearchParams();
  const path = usePathname();
  return (
    <label className="flex items-center gap-2 text-sm text-muted">
      <span className="hidden sm:inline">Sort by</span>
      <select
        value={value}
        aria-label="Sort results"
        onChange={(e) => {
          const u = new URLSearchParams(sp.toString());
          if (e.target.value === "featured") u.delete("sort");
          else u.set("sort", e.target.value);
          u.delete("page");
          router.push(`${path}${u.toString() ? `?${u.toString()}` : ""}`);
        }}
        className="rounded-md border border-line bg-white px-3 py-2 text-sm text-ink"
      >
        <option value="featured">Featured</option>
        <option value="newest">Newest</option>
        <option value="name">Name A–Z</option>
      </select>
    </label>
  );
}