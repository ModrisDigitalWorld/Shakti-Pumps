"use client";

import Script from "next/script";

// Copy these two values from the embed code Elfsight gives you.
const SCRIPT_SRC = "https://elfsightcdn.com/platform.js"; // the src="..." of the <script> line
const WIDGET_CLASS = "elfsight-app-2d9c2f11-f64e-4fce-acdb-fb823c962078"; // the class="elfsight-app-..." of the <div>

export function GoogleReviews() {
  if (SCRIPT_SRC.startsWith("PASTE") || WIDGET_CLASS.startsWith("PASTE")) return null;
  return (
    <section className="section" id="reviews">
      <div className="container-x">
        <p className="eyebrow inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-brand-700">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-600"></span>
          Customer reviews
        </p>
        <h2 className="h2">What customers say about us</h2>
        <div className="mt-10">
          <Script src={SCRIPT_SRC} strategy="lazyOnload" />
          <div className={WIDGET_CLASS} data-elfsight-app-lazy />
        </div>
      </div>
    </section>
  );
}