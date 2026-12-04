import { PhoneCall, MapPin, Globe, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE, breadcrumbJsonLd } from '@/data/site';
import { AREA_CITIES, localBusinessSchema } from '@/data/locations';
import { Breadcrumbs, CtaBand, SectionHeading } from '@/components/Blocks';
import { ReviewsFull } from '@/components/Reviews';
import { useSeo } from '@/components/Seo';

export default function ContactPage() {
  useSeo({
    title: 'Contact Noble Electric | Electrician in Los Angeles, CA',
    description:
      'Contact Noble Electric by phone at (424) 512-2695 for electrical services in Los Angeles, CA. Find our address, Google Maps listing, and service-area information.',
    canonicalPath: '/contact',
    jsonLd: [
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
      localBusinessSchema(),
    ],
  });

  return (
    <>
      <section className="bg-navy py-16 text-white">
        <div className="container-xl text-center">
          <p className="eyebrow text-gold">Contact</p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-5xl">Contact Noble Electric</h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-200">
            The fastest way to reach Noble Electric is by phone. Call{' '}
            <a href={SITE.phoneTel} className="font-semibold text-gold hover:text-white">
              {SITE.phoneDisplay}
            </a>{' '}
            and speak directly with us about your electrical needs.
          </p>
          <a href={SITE.phoneTel} className="btn-call mt-8 text-lg">
            <PhoneCall className="h-5 w-5" /> Call {SITE.phoneDisplay}
          </a>
        </div>
      </section>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Contact' }]} />

      <section className="bg-white py-16">
        <div className="container-xl grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-slate-100 bg-mist p-8">
              <PhoneCall className="h-8 w-8 text-brand" />
              <h2 className="mt-4 text-xl font-bold">Call Us</h2>
              <p className="mt-2 text-sm text-slate-600">
                Phone calls are the only way to reach us, and the best way to get a fast answer
                about your electrical issue or project.
              </p>
              <a
                href={SITE.phoneTel}
                className="mt-4 block font-display text-2xl font-bold text-navy hover:text-brand"
              >
                {SITE.phoneE164}
              </a>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-mist p-8">
              <MapPin className="h-8 w-8 text-brand" />
              <h2 className="mt-4 text-xl font-bold">Business Address</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {SITE.address.street}
                <br />
                {SITE.address.city}, {SITE.address.state} {SITE.address.zip}, United States
              </p>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-navy"
              >
                <Globe className="h-4 w-4" /> View our Google Maps listing
              </a>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-mist p-8">
              <Clock className="h-8 w-8 text-brand" />
              <h2 className="mt-4 text-xl font-bold">Business Hours</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                For current business hours, please call us at {SITE.phoneDisplay} or check our
                Google Maps listing.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xl font-bold">Find Us on the Map</h2>
            <p className="mt-2 text-sm text-slate-600">
              Noble Electric is located at {SITE.addressLine}. The map below shows our Google Maps
              listing.
            </p>
            <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-100 shadow-sm sm:aspect-[16/10]">
              <iframe
                src={SITE.mapsEmbed}
                title="Noble Electric on Google Maps"
                width="600"
                height="450"
                style={{ border: 0, width: '100%', height: '100%' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-600">
              We are an electrical contractor serving {SITE.address.city} and nearby communities,
              including{' '}
              {AREA_CITIES.map((c, i) => (
                <span key={c.slug}>
                  <Link to={`/electrical-services-${c.slug}`} className="font-medium text-brand hover:underline">
                    {c.city}, CA
                  </Link>
                  {i < AREA_CITIES.length - 1 ? ', ' : '.'}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="container-xl">
          <SectionHeading
            eyebrow="Call First"
            title="Why We Work by Phone"
            text="Electrical problems are easier to solve in a two-minute conversation than in a dozen back-and-forth messages. Calling lets us understand your situation, confirm availability for your location, and schedule the right kind of visit, all at once."
          />
        </div>
      </section>

      <ReviewsFull />

      <CtaBand
        title="Speak With an Electrician"
        text="Call Noble Electric today to discuss your electrical needs."
      />
    </>
  );
}
