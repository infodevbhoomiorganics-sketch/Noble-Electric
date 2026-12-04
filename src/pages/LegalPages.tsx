import { SITE, breadcrumbJsonLd, IMG } from '@/data/site';
import { PageHero, Breadcrumbs } from '@/components/Blocks';
import { useSeo } from '@/components/Seo';

export function PrivacyPolicyPage() {
  useSeo({
    title: 'Privacy Policy | Noble Electric',
    description:
      'Privacy policy for the Noble Electric website, describing what information is collected when you visit or call.',
    canonicalPath: '/privacy-policy',
    jsonLd: [
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy-policy' },
      ]),
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How the Noble Electric website handles information."
        imageId={IMG.panelAdjust}
        imageAlt="Electrician adjusting an electrical panel in Los Angeles, CA"
        ctaLabel={`Call ${SITE.phoneDisplay}`}
      />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Privacy Policy' }]} />
      <section className="bg-white py-16">
        <div className="container-xl max-w-3xl space-y-6 leading-relaxed text-slate-600">
          <p className="text-sm text-slate-400">Last updated: December 2026</p>
          <h2 className="text-xl font-bold text-navy">Information We Collect</h2>
          <p>
            This website is informational and is designed around phone contact. We do not provide
            forms on this website, so we do not collect names, email addresses, or message content
            through it. If you call us, we collect the information you choose to share by phone,
            such as your name, address, and details of your electrical needs, in order to provide
            service.
          </p>
          <h2 className="text-xl font-bold text-navy">Analytics and Usage Data</h2>
          <p>
            Like most websites, basic technical information such as browser type, pages visited, and
            approximate location may be processed through hosting and analytics services to keep the
            site working and to understand how it is used.
          </p>
          <h2 className="text-xl font-bold text-navy">Third-Party Content</h2>
          <p>
            This website embeds a Google Maps listing and links to third-party sites. Those services
            are governed by their own privacy policies, and we encourage you to review them.
          </p>
          <h2 className="text-xl font-bold text-navy">Children</h2>
          <p>
            This website is intended for adults seeking electrical services and is not directed at
            children.
          </p>
          <h2 className="text-xl font-bold text-navy">Changes to This Policy</h2>
          <p>
            We may update this policy from time to time. Changes are posted on this page with an
            updated date.
          </p>
          <h2 className="text-xl font-bold text-navy">Contact</h2>
          <p>
            Questions about this policy can be raised by phone at{' '}
            <a href={SITE.phoneTel} className="font-semibold text-brand hover:underline">
              {SITE.phoneDisplay}
            </a>
            , or by mail at {SITE.addressLine}, United States.
          </p>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  useSeo({
    title: 'Terms and Conditions | Noble Electric',
    description:
      'Terms and conditions for using the Noble Electric website and for electrical services in Los Angeles, CA.',
    canonicalPath: '/terms-and-conditions',
    jsonLd: [
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Terms and Conditions', path: '/terms-and-conditions' },
      ]),
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description="The terms that apply when you use the Noble Electric website."
        imageId={IMG.panel}
        imageAlt="Electrician working on electrical panel wiring in Los Angeles, CA"
        ctaLabel={`Call ${SITE.phoneDisplay}`}
      />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Terms and Conditions' }]} />
      <section className="bg-white py-16">
        <div className="container-xl max-w-3xl space-y-6 leading-relaxed text-slate-600">
          <p className="text-sm text-slate-400">Last updated: December 2026</p>
          <h2 className="text-xl font-bold text-navy">Use of This Website</h2>
          <p>
            This website is provided by Noble Electric for general information about our electrical
            services in Los Angeles, California. You agree to use it lawfully and not to interfere
            with its operation.
          </p>
          <h2 className="text-xl font-bold text-navy">No Electrical Advice</h2>
          <p>
            Content on this website, including service descriptions and safety notes, is general
            information and not a substitute for an electrician evaluating your specific property.
            Electrical work should be performed by qualified professionals; do not attempt
            electrical repairs on your own.
          </p>
          <h2 className="text-xl font-bold text-navy">Service Availability</h2>
          <p>
            Service availability, scheduling, and scope are confirmed by phone for each project.
            Nothing on this website constitutes a commitment to perform work at a particular price
            or time.
          </p>
          <h2 className="text-xl font-bold text-navy">Intellectual Property</h2>
          <p>
            The content, design, and branding of this website belong to Noble Electric and may not
            be reproduced without permission.
          </p>
          <h2 className="text-xl font-bold text-navy">Limitation of Liability</h2>
          <p>
            To the extent permitted by law, Noble Electric is not liable for indirect or
            consequential damages arising from use of this website.
          </p>
          <h2 className="text-xl font-bold text-navy">Governing Law</h2>
          <p>These terms are governed by the laws of the State of California.</p>
          <h2 className="text-xl font-bold text-navy">Contact</h2>
          <p>
            Questions about these terms can be raised by phone at{' '}
            <a href={SITE.phoneTel} className="font-semibold text-brand hover:underline">
              {SITE.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
