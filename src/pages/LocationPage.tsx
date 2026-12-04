import { Link } from 'react-router-dom';
import { PhoneCall, MapPin, CircleCheck } from 'lucide-react';
import { SITE, photo, breadcrumbJsonLd, serviceJsonLd, faqJsonLd } from '@/data/site';
import { services as allServices } from '@/data/services';
import { AREA_CITIES, type AreaCity } from '@/data/locations';
import { PageHero, Breadcrumbs, CtaBand, FaqAccordion } from '@/components/Blocks';
import { useSeo } from '@/components/Seo';

export default function LocationPage({ city }: { city: AreaCity }) {
  const path = `/electrical-services-${city.slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas' },
    { name: `Electrician in ${city.city}, CA` },
  ];

  useSeo({
    title: `Electrician in ${city.city}, CA | Noble Electric`,
    description: `Noble Electric provides residential and commercial electrical services in ${city.city}, CA, including panel upgrades, wiring repair, lighting, and outlet repair. Call (424) 512-2695.`,
    canonicalPath: path,
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      serviceJsonLd({
        name: `Electrical Services in ${city.city}, CA`,
        description: `Residential and commercial electrical services by Noble Electric in ${city.city}, California.`,
        path,
        areaName: `${city.city}, CA`,
      }),
      faqJsonLd([
        {
          q: `Do you serve ${city.city}, CA?`,
          a: `Noble Electric is based in Los Angeles, CA and serves ${city.city} and the surrounding communities. Call (424) 512-2695 to confirm availability for your address.`,
        },
        {
          q: `What electrical services do you provide in ${city.city}?`,
          a: `Our electrical services include residential and commercial electrical work, electrical panel upgrades, wiring repair, switch and outlet repair, lighting installation and repair, lighting retrofitting, and electrical maintenance.`,
        },
        {
          q: `How do I schedule electrical work in ${city.city}?`,
          a: `Call Noble Electric at (424) 512-2695, describe your electrical issue or project, and we will confirm availability and discuss the details with you.`,
        },
      ]),
    ],
  });

  const others = AREA_CITIES.filter((c) => c.slug !== city.slug).slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow={`Serving ${city.city}, CA`}
        title={`Electrician in ${city.city}, CA`}
        description={`Noble Electric provides professional residential and commercial electrical services in ${city.city}, CA. Call (424) 512-2695 to discuss your electrical needs.`}
        imageId={city.imageId}
        imageAlt={city.imageAlt}
      />
      <Breadcrumbs items={crumbs} />

      <section className="bg-white py-16">
        <div className="container-xl grid gap-12 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">
                Electrical Services in {city.city}, California
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">{city.context}</p>
              <p className="mt-4 leading-relaxed text-slate-600">
                Noble Electric is based in Los Angeles at {SITE.addressLine}, and provides the
                communities around the city with the same standard of electrical work: careful
                troubleshooting, professional repairs, and clear communication from the first phone
                call to the walkthrough of the finished work.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">What We Do in {city.city}</h2>
              <p className="mt-2 text-slate-600">
                Call to discuss any of the following electrical services for your {city.city}{' '}
                property:
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {allServices.map((s) => (
                  <li key={s.path} className="flex gap-2 text-sm leading-relaxed text-slate-600">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>
                      <Link to={s.path} className="font-medium text-navy hover:text-brand">
                        {s.name}
                      </Link>{' '}
                      &mdash; {s.blurb.split('.')[0].toLowerCase()}.
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-mist p-8">
              <h2 className="text-xl font-bold">
                Residential and Commercial Electrical Work in {city.city}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {city.city} homes and businesses have different electrical needs, and we handle
                both. Homeowners call us for outlet and switch repairs, lighting installation,
                wiring repairs, and panel upgrades. Businesses rely on us for lighting repair and
                retrofitting, electrical maintenance, and troubleshooting that keeps their spaces
                running.
              </p>
              <a href={SITE.phoneTel} className="btn-call mt-6">
                <PhoneCall className="h-5 w-5" /> Call {SITE.phoneDisplay}
              </a>
            </div>

            <div>
              <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
              <div className="mt-6">
                <FaqAccordion
                  faqs={[
                    {
                      q: `Do you serve ${city.city}, CA?`,
                      a: `Noble Electric is based in Los Angeles, CA and serves ${city.city} and the surrounding communities. Call (424) 512-2695 to confirm availability for your address.`,
                    },
                    {
                      q: `What electrical services do you provide in ${city.city}?`,
                      a: `Our services include residential and commercial electrical work, electrical panel upgrades, wiring repair, switch and outlet repair, lighting installation and repair, lighting retrofitting, and electrical maintenance.`,
                    },
                    {
                      q: `How do I schedule electrical work in ${city.city}?`,
                      a: `Call (424) 512-2695, describe your electrical issue or project, and we will confirm availability and discuss the details with you directly.`,
                    },
                    {
                      q: `Do you work on older ${city.city} homes?`,
                      a: `Yes. Much of our work involves older electrical systems, including panel upgrades, wiring repairs, and fixture replacements in properties of every age.`,
                    },
                  ]}
                />
              </div>
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-2xl bg-navy p-8 text-white">
                <h3 className="text-xl font-bold text-white">
                  Speak With an Electrician in {city.city}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Call Noble Electric and describe your electrical issue or project. We will confirm
                  availability for your {city.city} address.
                </p>
                <a href={SITE.phoneTel} className="btn-call mt-5 w-full">
                  <PhoneCall className="h-5 w-5" /> Call {SITE.phoneDisplay}
                </a>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="flex items-center gap-2 text-base font-bold">
                  <MapPin className="h-4 w-4 text-brand" /> Nearby Service Areas
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {others.map((c) => (
                    <li key={c.slug}>
                      <Link
                        to={`/electrical-services-${c.slug}`}
                        className="text-brand hover:underline"
                      >
                        Electrician in {c.city}, CA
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

              <img
                src={photo(city.imageId, 600, 420)}
                alt={city.imageAlt}
                loading="lazy"
                className="w-full rounded-2xl object-cover shadow-sm"
              />
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Need an Electrician in ${city.city}, CA?`}
        text="Call Noble Electric today and discuss your electrical needs with a professional."
      />
    </>
  );
}
