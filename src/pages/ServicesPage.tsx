import { Link } from 'react-router-dom';
import { breadcrumbJsonLd } from '@/data/site';
import { PageHero, Breadcrumbs, CtaBand, SectionHeading, ServiceGrid } from '@/components/Blocks';
import { useSeo } from '@/components/Seo';
import { IMG } from '@/data/site';

export default function ServicesPage() {
  useSeo({
    title: 'Electrical Services in Los Angeles, CA | Noble Electric',
    description:
      'Explore Noble Electric electrical services in Los Angeles, CA: residential and commercial electrical work, panel upgrades, wiring repair, lighting, and more. Call (424) 512-2695.',
    canonicalPath: '/services',
    jsonLd: [
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Electrical Services', path: '/services' },
      ]),
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="Electrical Services"
        title="Electrical Services from Noble Electric"
        description="Residential and commercial electrical services across Los Angeles, CA, from panel upgrades and wiring repair to lighting installation and outlet repair."
        imageId={IMG.switchboard}
        imageAlt="Electrical wiring and connections worked on by an electrician in Los Angeles, CA"
        ctaLabel="Call (424) 512-2695"
      />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Electrical Services' }]} />

      <section className="bg-mist py-16">
        <div className="container-xl">
          <SectionHeading
            eyebrow="Our Services"
            title="Ten Core Electrical Services, One Phone Call Away"
            text="Each service below has its own page with details, common problems, and answers to frequent questions. Every job starts with a call to (424) 512-2695."
          />
          <div className="mt-12">
            <ServiceGrid />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-xl max-w-3xl text-center">
          <h2 className="text-2xl font-bold md:text-3xl">Serving Los Angeles and Nearby Cities</h2>
          <p className="mt-4 text-slate-600">
            Noble Electric serves Los Angeles, CA and surrounding communities including Culver City,
            Beverly Hills, Santa Monica, Pasadena, Glendale, and more. Visit our{' '}
            <Link to="/service-areas" className="font-semibold text-brand hover:underline">
              service areas
            </Link>{' '}
            to see the locations we cover, or call to confirm availability for your address.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
