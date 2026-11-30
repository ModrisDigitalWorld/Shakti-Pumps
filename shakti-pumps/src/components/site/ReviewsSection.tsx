import { Reveal } from "./Reveal";
import { ReviewsSlider, Stars } from "./ReviewsSlider";
import { getReviews } from "@/lib/queries";
import { getSettings } from "@/lib/settings";

const safeUrl = (u: string) => (/^https?:\/\//i.test(u) ? u : "");

function GoogleG({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Google">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6C12.3 13.5 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
      <path fill="#FBBC05" d="M10.4 28.8c-.5-1.4-.8-3-.8-4.8s.3-3.3.8-4.8l-7.8-6C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.8-6z" />
      <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.6l-7.5-5.8c-2 1.4-4.7 2.2-7.7 2.2-6.3 0-11.7-4-13.6-9.8l-7.8 6C6.5 42.6 14.600 48 24 48z" />
    </svg>
  );
}

/** Reviews copied by the owner from the public Google listing (Admin → Reviews). Hidden when there are none. */
export async function ReviewsSection() {
  const [items, s] = await Promise.all([getReviews(), getSettings()]);
  if (!items.length) return null;

  const avg = items.reduce((a, r) => a + r.rating, 0) / items.length;
  const label = avg >= 4.5 ? "Excellent" : avg >= 4 ? "Very good" : avg >= 3 ? "Good" : "Rated";
  const all = safeUrl(s.googleReviewsUrl);
  const write = safeUrl(s.googleWriteReviewUrl);

  return (
    <section className="section bg-white py-16" id="reviews" aria-labelledby="reviews-h">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col items-center gap-3 text-center">
            <p className="eyebrow inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-brand-700">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600"></span>
              Customer reviews
            </p>
            <h2 id="reviews-h" className="h2 font-bold tracking-tight text-brand-950">{label}</h2>
            <Stars n={avg} size={26} />
            <p className="text-sm text-muted">
              Based on <strong className="text-brand-950">{items.length}</strong> {items.length === 1 ? "review" : "reviews"}
            </p>
            <GoogleG />
          </div>
        </Reveal>

        <div className="mt-8"><ReviewsSlider items={items.map(({ id, name, rating, text, reviewDate, photoUrl }) => ({ id, name, rating, text, reviewDate, photoUrl }))} /></div>

        {(all || write) && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {all && <a href={all} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Read all reviews on Google</a>}
            {write && <a href={write} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Write a review</a>}
          </div>
        )}
      </div>
    </section>
  );
}