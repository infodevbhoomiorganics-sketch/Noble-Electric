import { useEffect } from 'react';
import { Phone, PhoneCall, MapPin, Clock, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE } from '@/data/site';
import { services } from '@/data/services';
import { AREA_CITIES, localBusinessSchema } from '@/data/locations';

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json">{JSON.stringify(data)}</script>;
}

export function SiteFooter() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-xl grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold">
              <Zap className="h-6 w-6 text-navy" strokeWidth={2.5} />
            </span>
            <span className="font-display text-xl font-bold text-white">Noble Electric</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            Residential and commercial electrical services in Los Angeles, California. Call to
            discuss your electrical needs with a professional electrician.
          </p>
          <a href={SITE.phoneTel} className="mt-5 inline-flex items-center gap-2 font-semibold text-gold hover:text-white">
            <Phone className="h-4 w-4" /> Call {SITE.phoneDisplay}
          </a>
        </div>

        <nav aria-label="Electrical services">
          <h3 className="font-display text-base font-bold text-white">Electrical Services</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.path}>
                <Link to={s.path} className="hover:text-gold">
                  {s.name} in Los Angeles, CA
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Service areas">
          <h3 className="font-display text-base font-bold text-white">Service Areas</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/service-areas" className="hover:text-gold">
                All Service Areas
              </Link>
            </li>
            {AREA_CITIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/electrical-services-${c.slug}`} className="hover:text-gold">
                  Electrician in {c.city}, CA
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-base font-bold text-white">Contact</h3>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={SITE.phoneTel} className="font-semibold text-white hover:text-gold">
                {SITE.phoneE164}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{SITE.addressLine}, United States</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-gold/50 underline-offset-2 hover:text-gold"
              >
                View our Google Maps listing
              </a>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link to="/about" className="hover:text-gold">
              About Us
            </Link>
            <Link to="/contact" className="hover:text-gold">
              Contact
            </Link>
            <Link to="/privacy-policy" className="hover:text-gold">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-gold">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <p className="container-xl text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Noble Electric. All rights reserved. Electrician and
          electrical contractor serving Los Angeles, CA and surrounding communities.
        </p>
      </div>
      <JsonLd data={localBusinessSchema()} />
    </footer>
  );
}

export function StickyMobileCall() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 p-3 shadow-[0_-4px_16px_rgba(23,40,61,0.12)] backdrop-blur md:hidden">
      <a href={SITE.phoneTel} className="btn-call w-full text-base">
        <PhoneCall className="h-5 w-5" /> Call (424) 512-2695
      </a>
    </div>
  );
}

export { JsonLd };
