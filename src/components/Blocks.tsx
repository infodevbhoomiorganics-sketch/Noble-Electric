import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, PhoneCall } from 'lucide-react';
import { SITE, photo } from '@/data/site';
import type { Service } from '@/data/services';
import { services as allServices } from '@/data/services';

export function PageHero({
  eyebrow,
  title,
  description,
  imageId,
  imageAlt,
  ctaLabel = `Call ${SITE.phoneDisplay}`,
}: {
  eyebrow: string;
  title: string;
  description: string;
  imageId: number;
  imageAlt: string;
  ctaLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <img
        src={photo(imageId, 1600, 700)}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover opacity-25"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/60" />
      <div className="container-xl relative flex min-h-[20rem] flex-col justify-center py-16 md:min-h-[24rem]">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-white md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-200">{description}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={SITE.phoneTel} className="btn-call">
            <PhoneCall className="h-5 w-5" /> {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-slate-100 bg-mist">
      <ol className="container-xl flex flex-wrap items-center gap-1 py-3 text-xs text-slate-500">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3 w-3 text-slate-300" aria-hidden />}
            {item.path ? (
              <Link to={item.path} className="hover:text-brand">
                {item.name}
              </Link>
            ) : (
              <span className="font-medium text-slate-700">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function FaqAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
      {faqs.map((f, i) => (
        <div key={f.q}>
          <button
            type="button"
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-navy hover:bg-mist"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            {f.q}
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-brand transition-transform ${open === i ? 'rotate-180' : ''}`}
            />
          </button>
          {open === i && <p className="px-5 pb-5 leading-relaxed text-slate-600">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

export function CtaBand({
  title = 'Need Professional Electrical Services?',
  text = 'Call Noble Electric today and discuss your electrical needs with a professional electrician.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-navy">
      <div className="container-xl flex flex-col items-center gap-6 py-16 text-center">
        <h2 className="text-2xl font-bold text-white md:text-3xl">{title}</h2>
        <p className="max-w-2xl text-slate-300">{text}</p>
        <a href={SITE.phoneTel} className="btn-call text-lg">
          <PhoneCall className="h-5 w-5" /> Call {SITE.phoneDisplay}
        </a>
      </div>
    </section>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <Link to={service.path} className="block overflow-hidden" tabIndex={-1} aria-hidden>
        <img
          src={photo(service.imageId, 760, 440)}
          alt={service.imageAlt}
          loading="lazy"
          className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold leading-snug">
          <Link to={service.path} className="hover:text-brand">
            {service.name} in Los Angeles, CA
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{service.blurb}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a href={SITE.phoneTel} className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-light">
            <PhoneCall className="h-4 w-4" /> Call Now
          </a>
          <Link
            to={service.path}
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-navy"
          >
            {service.name} <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ServiceGrid() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {allServices.map((s) => (
        <ServiceCard key={s.path} service={s} />
      ))}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-bold md:text-3xl">{title}</h2>
      {text && <p className="mt-4 text-slate-600">{text}</p>}
    </div>
  );
}

export function RelatedServices({ currentPath }: { currentPath: string }) {
  const related = allServices.filter((s) => s.path !== currentPath).slice(0, 3);
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {related.map((s) => (
        <Link
          key={s.path}
          to={s.path}
          className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
        >
          <p className="font-semibold text-navy">{s.name}</p>
          <p className="mt-1 text-xs text-slate-500">in Los Angeles, CA</p>
        </Link>
      ))}
    </div>
  );
}
