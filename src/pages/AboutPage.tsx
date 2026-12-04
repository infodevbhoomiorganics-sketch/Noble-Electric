import { PhoneCall, Wrench, ShieldCheck, Home, Building2, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE, photo, breadcrumbJsonLd, IMG } from '@/data/site';
import { PageHero, Breadcrumbs, CtaBand, SectionHeading } from '@/components/Blocks';
import { useSeo } from '@/components/Seo';

export default function AboutPage() {
  useSeo({
    title: 'About Noble Electric | Electrician in Los Angeles, CA',
    description:
      'Learn about Noble Electric, an electrical contractor in Los Angeles, CA providing residential and commercial electrical services. Call (424) 512-2695.',
    canonicalPath: '/about',
    jsonLd: [
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
      ]),
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Noble Electric: Electrical Contractor in Los Angeles, CA"
        description="A Los Angeles electrical contractor focused on honest electrical work, careful troubleshooting, and clear communication for homes and businesses."
        imageId={IMG.multimeter}
        imageAlt="Electrician testing electrical wiring with a multimeter in Los Angeles, CA"
      />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'About Us' }]} />

      <section className="bg-white py-16">
        <div className="container-xl grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Who We Are</p>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">Electrical Work, Done Properly</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-slate-600">
              <p>
                Noble Electric is an electrical contractor based in Los Angeles, California. We
                provide electrical services for residential and commercial properties, from
                troubleshooting a single faulty outlet to upgrading the panel that powers an entire
                building.
              </p>
              <p>
                Los Angeles properties are as varied as the city itself, and electrical work here
                means adapting to each one: older wiring that needs careful handling, panels that
                were never designed for modern loads, and lighting that has to fit both the space
                and the way it is used. We approach every job by understanding the property first,
                then recommending the work that genuinely fits it.
              </p>
              <p>
                We are a call-first business. Instead of forms and waitlists, you speak directly
                with us at <strong>{SITE.phoneDisplay}</strong> and we figure out together what your
                property needs.
              </p>
            </div>
            <a href={SITE.phoneTel} className="btn-call mt-8">
              <PhoneCall className="h-5 w-5" /> Call {SITE.phoneDisplay}
            </a>
          </div>
          <img
            src={photo(IMG.panelDrill, 900, 680)}
            alt="Electrician working on an electrical panel during a service call in Los Angeles, CA"
            loading="lazy"
            className="rounded-2xl object-cover shadow-lg"
          />
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="container-xl">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="How We Approach Electrical Work"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Search,
                title: 'Diagnose Before Repair',
                text: 'Electrical symptoms often have hidden causes. We troubleshoot methodically so the fix addresses the problem, not just the symptom.',
              },
              {
                icon: ShieldCheck,
                title: 'Safety in Everything',
                text: 'Electrical safety shapes how we work and what we recommend. If something in your system is unsafe, we will tell you plainly.',
              },
              {
                icon: Wrench,
                title: 'Right-Sized Solutions',
                text: 'We recommend the work your property actually needs, whether that is a repair, an upgrade, or simply watching something over time.',
              },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl bg-white p-8 shadow-sm">
                <v.icon className="h-8 w-8 text-electric" />
                <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-xl max-w-3xl">
          <p className="eyebrow">Capabilities</p>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Residential and Commercial</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-slate-600">
            <div className="flex gap-3">
              <Home className="mt-1 h-5 w-5 shrink-0 text-brand" />
              <p>
                For homes, our work covers electrical repairs, troubleshooting, wiring, outlets and
                switches, lighting installation and repair, panel upgrades and conversions, and
                electrical maintenance. See our{' '}
                <Link to="/residential-electrical-services-los-angeles-ca" className="font-semibold text-brand hover:underline">
                  residential electrical services in Los Angeles, CA
                </Link>
                .
              </p>
            </div>
            <div className="flex gap-3">
              <Building2 className="mt-1 h-5 w-5 shrink-0 text-brand" />
              <p>
                For businesses, we provide commercial electrical services including lighting,
                troubleshooting, maintenance, and upgrades for offices, retail spaces, and other
                commercial properties. See our{' '}
                <Link to="/commercial-electrical-services-los-angeles-ca" className="font-semibold text-brand hover:underline">
                  commercial electrical services in Los Angeles, CA
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="mt-8 rounded-2xl border border-slate-200 bg-mist p-6 text-sm leading-relaxed text-slate-600">
            <p className="font-semibold text-navy">A note on credentials</p>
            <p className="mt-2">
              We publish only what we can stand behind. Licensing, insurance, and qualification
              details are confirmed directly during your call, and we are happy to answer questions
              about them before any work is scheduled. Call {SITE.phoneDisplay} to discuss your
              project.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Discuss Your Electrical Project"
        text="Call Noble Electric and talk directly with an electrician about what your property needs."
      />
    </>
  );
}
