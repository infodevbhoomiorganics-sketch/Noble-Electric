import { Link } from 'react-router-dom';
import {
  PhoneCall,
  ShieldCheck,
  MapPin,
  Star,
  ClipboardCheck,
  Search,
  Wrench,
  BadgeCheck,
  Home,
  Building2,
  Phone,
} from 'lucide-react';
import { SITE, photo, websiteJsonLd, IMG } from '@/data/site';
import { ServiceGrid, SectionHeading, CtaBand, FaqAccordion } from '@/components/Blocks';
import { useSeo } from '@/components/Seo';
import { AREA_CITIES, localBusinessSchema } from '@/data/locations';
import { ReviewsSummary } from '@/components/Reviews';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/data/reviews';

const homeFaqs = [
  {
    q: 'Do you handle both residential and commercial electrical work?',
    a: 'Yes. Noble Electric provides electrical services for both residential properties, such as houses, condos, and apartments, and commercial properties, such as offices and retail spaces, in Los Angeles, CA. Call (424) 512-2695 to discuss your property.',
  },
  {
    q: 'What kinds of electrical problems can you help with?',
    a: 'Common calls include dead outlets, faulty switches, flickering lights, tripping breakers, panel concerns, wiring faults, and lighting repairs. The best way to find out is to call and describe what you are experiencing.',
  },
  {
    q: 'Can you upgrade an older electrical panel?',
    a: 'Panel upgrades and conversions are a core part of our work. We evaluate your existing panel on site and recommend the right approach based on its condition and your needs. See our electrical panel upgrades page for details.',
  },
  {
    q: 'Do you install new lighting, or only repair existing fixtures?',
    a: 'Both. We repair failing fixtures and install new lighting, including recessed lighting and outdoor lighting, subject to the specifics of the property. Call to discuss your lighting project.',
  },
  {
    q: 'Which areas do you serve?',
    a: 'We are based in Los Angeles, CA, and serve the surrounding communities. See our service areas page for the locations we cover, and call to confirm availability for your address.',
  },
  {
    q: 'How do I get started?',
    a: 'It starts with a phone call. Call (424) 512-2695, describe your electrical issue or project, and we will confirm availability and discuss the details with you directly.',
  },
];

const processSteps = [
  {
    icon: Phone,
    title: 'Call Noble Electric',
    text: 'Reach us at (424) 512-2695. A real conversation is the fastest way to get started.',
  },
  {
    icon: ClipboardCheck,
    title: 'Describe Your Needs',
    text: 'Tell us what you are experiencing, whether it is a repair, an upgrade, or a planned project.',
  },
  {
    icon: Search,
    title: 'Confirm the Details',
    text: 'We confirm availability for your location and discuss the scope before any work is scheduled.',
  },
  {
    icon: Wrench,
    title: 'We Complete the Work',
    text: 'The agreed electrical work is completed carefully, with clear communication along the way.',
  },
  {
    icon: BadgeCheck,
    title: 'Review and Recommendations',
    text: 'We walk you through the completed work and any recommendations for your electrical system.',
  },
];

export default function HomePage() {
  useSeo({
    title: 'Noble Electric | Professional Electrician in Los Angeles, CA',
    description:
      'Noble Electric provides residential and commercial electrical services in Los Angeles, CA, including panel upgrades, wiring repair, lighting, and outlet repair. Call (424) 512-2695.',
    canonicalPath: '/',
    jsonLd: [websiteJsonLd(), localBusinessSchema()],
  });

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <img
          src={photo(IMG.heroPanel, 1800, 900)}
          alt="Professional electrician working on a residential electrical panel in Los Angeles, CA"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />
        <div className="container-xl relative grid gap-10 py-20 md:min-h-[34rem] md:items-center md:py-28 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-gold">Licensed &amp; Insured Electrical Contractor</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-white md:text-5xl">
              Professional Electrical Services in Los Angeles, CA
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-200">
              Looking for professional electrical services in Los Angeles? Noble Electric provides
              electrical service solutions for residential and commercial properties, subject to the
              company&apos;s verified service offerings. Call to discuss your electrical needs.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={SITE.phoneTel} className="btn-call text-base">
                <PhoneCall className="h-5 w-5" /> Call (424) 512-2695
              </a>
              <Link to="/services" className="btn-outline text-base">
                Explore Electrical Services
              </Link>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <img
              src={photo(IMG.panelDrill, 900, 640)}
              alt="Electrician using a drill on a circuit breaker panel during an installation"
              className="rounded-2xl object-cover shadow-2xl ring-1 ring-white/20"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-b border-slate-100 bg-white">
        <div className="container-xl grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-bold text-navy">Los Angeles Based</p>
              <p className="text-sm text-slate-600">{SITE.addressLine}, US</p>
            </div>
          </div>
          <a href={SITE.phoneTel} className="flex items-start gap-3">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-bold text-navy">Call Noble Electric</p>
              <p className="text-sm text-slate-600">{SITE.phoneE164}</p>
            </div>
          </a>
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3"
          >
            <Star className="mt-0.5 h-5 w-5 shrink-0 text-gold" fill="currentColor" strokeWidth={0} />
            <div>
              <p className="text-sm font-bold text-navy">{GOOGLE_RATING} on Google</p>
              <p className="text-sm text-slate-600">{GOOGLE_REVIEW_COUNT} Google reviews</p>
            </div>
          </a>
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-bold text-navy">Professional Standards</p>
              <p className="text-sm text-slate-600">Electrical work performed with safety in mind</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-mist py-20">
        <div className="container-xl">
          <SectionHeading
            eyebrow="What We Do"
            title="Electrical Services in Los Angeles, CA"
            text="From a single faulty outlet to a full panel upgrade, Noble Electric handles the electrical work Los Angeles homes and businesses depend on. Every service starts with a phone call."
          />
          <div className="mt-12">
            <ServiceGrid />
          </div>
        </div>
      </section>

      {/* Residential / Commercial split */}
      <section className="bg-white py-20">
        <div className="container-xl grid gap-8 lg:grid-cols-2">
          {[
            {
              icon: Home,
              title: 'Residential Electrical Services',
              text: 'Repairs, troubleshooting, lighting, outlets, and panel work for houses, condos, and apartments across Los Angeles.',
              path: '/residential-electrical-services-los-angeles-ca',
              linkLabel: 'Residential Electrical Services in Los Angeles, CA',
              imageId: IMG.wiringRoom,
              imageAlt: 'Electrician performing residential electrical work in a Los Angeles, CA home',
            },
            {
              icon: Building2,
              title: 'Commercial Electrical Services',
              text: 'Electrical maintenance, troubleshooting, lighting, and upgrades for offices, retail spaces, and commercial properties.',
              path: '/commercial-electrical-services-los-angeles-ca',
              linkLabel: 'Commercial Electrical Services in Los Angeles, CA',
              imageId: IMG.commercialTeam,
              imageAlt: 'Electricians assessing commercial electrical wiring in a Los Angeles, CA building',
            },
          ].map((block) => (
            <article key={block.path} className="overflow-hidden rounded-2xl bg-navy text-white shadow-lg">
              <img
                src={photo(block.imageId, 900, 500)}
                alt={block.imageAlt}
                loading="lazy"
                className="h-56 w-full object-cover"
              />
              <div className="p-8">
                <block.icon className="h-8 w-8 text-gold" />
                <h3 className="mt-4 text-xl font-bold text-white">{block.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-300">{block.text}</p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a href={SITE.phoneTel} className="btn-call px-5 py-2.5 text-sm">
                    <PhoneCall className="h-4 w-4" /> Call Now
                  </a>
                  <Link to={block.path} className="text-sm font-semibold text-gold hover:text-white">
                    {block.linkLabel}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-mist py-20">
        <div className="container-xl">
          <SectionHeading
            eyebrow="Why Choose Noble Electric"
            title="An Electrician You Can Talk To"
            text="Electrical work is about trust as much as skill. Here is what you can expect when you call Noble Electric."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Wrench,
                title: 'Professional Electrical Work',
                text: 'Repairs and installations done properly, with tidy workmanship and reliable results.',
              },
              {
                icon: Search,
                title: 'Careful Troubleshooting',
                text: 'We diagnose the real cause of electrical problems instead of just treating symptoms.',
              },
              {
                icon: ShieldCheck,
                title: 'Safety First',
                text: 'Electrical safety guides every job, from a switch replacement to a full panel upgrade.',
              },
              {
                icon: Home,
                title: 'Property-Focused Solutions',
                text: 'Recommendations are based on your property, its age, and how you actually use it.',
              },
              {
                icon: PhoneCall,
                title: 'Clear Communication',
                text: 'You will understand what was found, what was done, and what it cost, in plain language.',
              },
              {
                icon: BadgeCheck,
                title: 'Upgrades and Maintenance',
                text: 'Appropriate electrical upgrades and preventive maintenance to keep systems dependable.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-8 shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-electric-light">
                  <item.icon className="h-6 w-6 text-electric" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20">
        <div className="container-xl">
          <SectionHeading
            eyebrow="How It Works"
            title="Our Electrical Service Process"
            text="Working with Noble Electric is straightforward. It starts and ends with a conversation."
          />
          <ol className="mt-12 grid gap-8 md:grid-cols-3 lg:grid-cols-5">
            {processSteps.map((step, i) => (
              <li key={step.title} className="relative rounded-2xl border border-slate-100 bg-mist p-6">
                <span className="absolute -top-3 left-6 flex h-7 w-7 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-navy">
                  {i + 1}
                </span>
                <step.icon className="mt-2 h-7 w-7 text-brand" />
                <h3 className="mt-3 text-base font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Service areas */}
      <section className="bg-navy py-20 text-white">
        <div className="container-xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-gold">Where We Work</p>
            <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">Service Areas</h2>
            <p className="mt-4 text-slate-300">
              Noble Electric is based in Los Angeles, CA and serves surrounding communities. Call to
              confirm availability for your address.
            </p>
          </div>
          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
            <Link
              to="/service-areas"
              className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy hover:bg-gold-dark"
            >
              Los Angeles, CA (Primary)
            </Link>
            {AREA_CITIES.map((c) => (
              <Link
                key={c.slug}
                to={`/electrical-services-${c.slug}`}
                className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
              >
                {c.city}, CA
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ReviewsSummary />

      {/* FAQs */}
      <section className="bg-white py-20">
        <div className="container-xl max-w-3xl">
          <SectionHeading
            eyebrow="Common Questions"
            title="Electrical Service FAQs"
            text="Answers to the questions Los Angeles property owners ask most often."
          />
          <div className="mt-10">
            <FaqAccordion faqs={homeFaqs} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
