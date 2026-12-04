import { Link } from 'react-router-dom';
import { PhoneCall, ShieldAlert, CircleCheck } from 'lucide-react';
import { SITE, photo, breadcrumbJsonLd, serviceJsonLd, faqJsonLd } from '@/data/site';
import { getService, services as allServices } from '@/data/services';
import { AREA_CITIES } from '@/data/locations';
import { PageHero, Breadcrumbs, CtaBand, FaqAccordion, RelatedServices } from '@/components/Blocks';
import { useSeo } from '@/components/Seo';

export default function ServicePage({ path }: { path: string }) {
  const service = getService(path);
  if (!service) return <p>Service not found.</p>;

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Electrical Services', path: '/services' },
    { name: `${service.name} in Los Angeles, CA` },
  ];

  return (
    <ServicePageContent service={service} crumbs={crumbs} />
  );
}

function ServicePageContent({
  service,
  crumbs,
}: {
  service: NonNullable<ReturnType<typeof getService>>;
  crumbs: { name: string; path?: string }[];
}) {
  const related = service.related
    .map((p) => allServices.find((s) => s.path === p))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  useSeo({
    title: `${service.name} in Los Angeles, CA | Noble Electric`,
    description: `${service.name} from Noble Electric in Los Angeles, CA. ${service.blurb} Call (424) 512-2695 to discuss your electrical needs.`,
    canonicalPath: service.path,
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      serviceJsonLd({
        name: `${service.name} in Los Angeles, CA`,
        description: service.blurb,
        path: service.path,
        areaName: 'Los Angeles, CA',
      }),
      faqJsonLd(service.faqs),
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="Electrical Service"
        title={`${service.name} in Los Angeles, CA`}
        description={service.blurb}
        imageId={service.imageId}
        imageAlt={service.imageAlt}
      />
      <Breadcrumbs items={crumbs} />

      <section className="bg-white py-16">
        <div className="container-xl grid gap-12 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">
                {service.name} from Noble Electric
              </h2>
              {service.intro.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 leading-relaxed text-slate-600">
                  {p}
                </p>
              ))}
            </div>

            <div>
              <h2 className="text-2xl font-bold">Common Problems We See</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.problems.map((p) => (
                  <li key={p} className="flex gap-2 text-sm leading-relaxed text-slate-600">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-mist p-8">
              <h2 className="text-xl font-bold">What This Service Covers</h2>
              <ul className="mt-4 space-y-3">
                {service.covers.map((c) => (
                  <li key={c} className="flex gap-2 text-sm leading-relaxed text-slate-600">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {c}
                  </li>
                ))}
              </ul>
            </div>

            <img
              src={photo(service.imageId, 1000, 560)}
              alt={service.imageAlt}
              loading="lazy"
              className="w-full rounded-2xl object-cover shadow-md"
            />

            <div>
              <h2 className="text-2xl font-bold">Who May Need This Service</h2>
              <ul className="mt-4 space-y-3">
                {service.who.map((w) => (
                  <li key={w} className="flex gap-2 text-sm leading-relaxed text-slate-600">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {w}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold">What You Can Expect</h2>
              <ol className="mt-4 space-y-3">
                {service.expect.map((e, i) => (
                  <li key={e} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy font-display text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    {e}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border-l-4 border-gold bg-gold-light/40 p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <ShieldAlert className="h-5 w-5 text-gold-dark" /> Electrical Safety Note
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{service.safety}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
              <div className="mt-6">
                <FaqAccordion faqs={service.faqs} />
              </div>
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-2xl bg-navy p-8 text-white">
                <h3 className="text-xl font-bold text-white">
                  Call for {service.name.replace(/ and$/, '')}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Speak with an electrician at Noble Electric about your electrical issue or
                  project in Los Angeles, CA.
                </p>
                <a href={SITE.phoneTel} className="btn-call mt-5 w-full">
                  <PhoneCall className="h-5 w-5" /> Call {SITE.phoneDisplay}
                </a>
                <p className="mt-4 text-xs text-slate-400">
                  Phone calls are the only way to reach us. No forms, no waiting.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="text-base font-bold">Related Electrical Services</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {related.map((r) => (
                    <li key={r.path}>
                      <Link to={r.path} className="text-brand hover:underline">
                        {r.name} in Los Angeles, CA
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link to="/services" className="font-medium text-navy hover:underline">
                      All electrical services
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="text-base font-bold">Service Areas</h3>
                <p className="mt-2 text-xs text-slate-500">
                  We provide this service across our service area, including:
                </p>
                <ul className="mt-3 grid gap-2 text-sm">
                  {AREA_CITIES.slice(0, 5).map((c) => (
                    <li key={c.slug}>
                      <Link
                        to={`/electrical-services-${c.slug}`}
                        className="text-brand hover:underline"
                      >
                        {service.name} in {c.city}, CA
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link to="/service-areas" className="font-medium text-navy hover:underline">
                      All service areas
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="container-xl">
          <h2 className="text-center text-2xl font-bold md:text-3xl">
            Other Electrical Services in Los Angeles, CA
          </h2>
          <div className="mt-10">
            <RelatedServices currentPath={service.path} />
          </div>
        </div>
      </section>

      <CtaBand
        title={`Need ${service.name} in Los Angeles?`}
        text="Call Noble Electric today to discuss your electrical needs."
      />
    </>
  );
}
