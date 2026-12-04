import { Star, PhoneCall, Quote } from 'lucide-react';
import { SITE } from '@/data/site';
import { REVIEWS, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/data/reviews';
import { SectionHeading } from '@/components/Blocks';

function Stars({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-gold" aria-label="Rated 5 out of 5 stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={className} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}

/** Reviews summary band (dark) used on the homepage. */
export function ReviewsSummary() {
  return (
    <section className="bg-navy py-20 text-white">
      <div className="container-xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-gold">Google Reviews</p>
          <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
            Rated {GOOGLE_RATING} from {GOOGLE_REVIEW_COUNT} Google Reviews
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <Stars className="h-6 w-6" />
            <span className="text-lg font-semibold text-white">{GOOGLE_RATING}</span>
          </div>
          <p className="mt-3 text-slate-300">
            Here is what customers say about working with Noble Electric.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.slice(0, 4).map((r) => (
            <figure key={r.name} className="flex flex-col rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
              <Stars />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-200">
                {r.text.length > 190 ? `${r.text.slice(0, 190)}…` : r.text}
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold text-white">{r.name}</span>
                <span className="text-slate-400"> · Google review · {r.when}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center gap-4">
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-gold hover:text-white"
          >
            Read all {GOOGLE_REVIEW_COUNT} reviews on Google
          </a>
          <a href={SITE.phoneTel} className="btn-call">
            <PhoneCall className="h-5 w-5" /> Call {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

/** Full reviews list (light) used on the contact page. */
export function ReviewsFull() {
  return (
    <section className="bg-white py-16">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Customer Reviews"
          title={`Rated ${GOOGLE_RATING} from ${GOOGLE_REVIEW_COUNT} Google Reviews`}
          text="Real feedback from customers who called Noble Electric for electrical work."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {REVIEWS.map((r) => (
            <figure
              key={r.name}
              className="flex flex-col rounded-2xl border border-slate-100 bg-mist p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-4">
                <Stars />
                <Quote className="h-5 w-5 text-slate-300" />
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                {r.text}
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold text-navy">{r.name}</span>
                <span className="text-slate-500"> · Google review · {r.when}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-brand hover:text-navy"
          >
            Read all {GOOGLE_REVIEW_COUNT} reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
