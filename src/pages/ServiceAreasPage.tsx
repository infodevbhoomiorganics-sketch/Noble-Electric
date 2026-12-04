import { Link } from 'react-router-dom';
import { MapPin, PhoneCall } from 'lucide-react';
import { SITE, photo, breadcrumbJsonLd, IMG } from '@/data/site';
import { AREA_CITIES, PRIMARY_AREA } from '@/data/locations';
import { services } from '@/data/services';
import { PageHero, Breadcrumbs, CtaBand, SectionHeading } from '@/components/Blocks';
import { useSeo } from '@/components/Seo';

export default function ServiceAreasPage() {
  useSeo({
    title: 'Electrical Service Areas | Noble Electric | Los Angeles, CA',
    description:
      'Noble Electric serves Los Angeles, CA and nearby communities including Culver City, Beverly Hills, Santa Monica, Pasadena, and Glendale. Call (424) 512-2695.',
    canonicalPath: '/service-areas',
    jsonLd: [
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Service Areas', path: '/service-areas' },
      ]),
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="Service Areas"
        title="Electrical Service Areas in the Los Angeles Region"
        description={`Noble Electric is based at ${SITE.addressLine} and serves the surrounding communities. Call to confirm availability for your address.`}
        imageId={IMG.commercialTeam}
        imageAlt="Electricians reviewing electrical work on a property in the Los Angeles region"
      />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Service Areas' }]} />

      <section className="bg-white py-16">
        <div className="container-xl">
          <SectionHeading
            eyebrow="Primary Location"
            title={`Electrical Contractor in ${PRIMARY_AREA.name}`}
            text="Our home base, and the center of our residential and commercial electrical service area."
          />
          <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
            <div className="grid md:grid-cols-2">
              <img
                src={photo(IMG.heroPanel, 800, 560)}
                alt="Electrician working on a residential electrical panel in Los Angeles, CA"
                loading="lazy"
                className="h-56 w-full object-cover md:h-full"
              />
              <div className="p-8">
                <MapPin className="h-8 w-8 text-brand" />
                <h3 className="mt-4 text-xl font-bold">Los Angeles, CA</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Based at {SITE.addressLine}, Noble Electric provides the full range of residential
                  and commercial electrical services across the city, from the Westside to
                  downtown.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={SITE.phoneTel} className="btn-call px-5 py-2.5 text-sm">
                    <PhoneCall className="h-4 w-4" /> Call Now
                  </a>
                  <Link
                    to="/residential-electrical-services-los-angeles-ca"
                    className="inline-flex items-center rounded-lg border-2 border-navy px-5 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
                  >
                    Services in Los Angeles
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="container-xl">
          <SectionHeading
            eyebrow="Nearby Communities"
            title="Surrounding Service Areas"
            text="We serve communities across the Los Angeles region. Call (424) 512-2695 to confirm availability for your address."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AREA_CITIES.map((c) => (
              <article
                key={c.slug}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <Link to={`/electrical-services-${c.slug}`} tabIndex={-1} aria-hidden>
                  <img
                    src={photo(c.imageId, 720, 400)}
                    alt={c.imageAlt}
                    loading="lazy"
                    className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6">
                  <h3 className="text-lg font-bold">
                    <Link to={`/electrical-services-${c.slug}`} className="hover:text-brand">
                      Electrician in {c.city}, CA
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Residential and commercial electrical services in {c.city}, including repairs,
                    panel work, wiring, and lighting.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href={SITE.phoneTel} className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-light">
                      <PhoneCall className="h-4 w-4" /> Call Now
                    </a>
                    <Link
                      to={`/electrical-services-${c.slug}`}
                      className="text-sm font-semibold text-brand hover:text-navy"
                    >
                      {c.city} electrical services
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-xl max-w-3xl text-center">
          <h2 className="text-2xl font-bold md:text-3xl">Electrical Services We Provide</h2>
          <p className="mt-4 text-slate-600">
            From panel upgrades to lighting retrofits, see the{' '}
            <Link to="/services" className="font-semibold text-brand hover:underline">
              electrical services
            </Link>{' '}
            Noble Electric provides across our service areas.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
            {services.map((s) => (
              <Link
                key={s.path}
                to={s.path}
                className="rounded-full bg-mist px-4 py-2 font-medium text-navy hover:bg-electric-light"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not Sure If We Serve Your Area?"
        text="Call Noble Electric and confirm availability for your address before scheduling any work."
      />
    </>
  );
}
