import { Link } from 'react-router-dom';
import { PhoneCall, Home as HomeIcon, Wrench, MapPin } from 'lucide-react';
import { SITE, IMG } from '@/data/site';
import { services } from '@/data/services';
import { AREA_CITIES } from '@/data/locations';
import { useSeo } from '@/components/Seo';
import { photo } from '@/data/site';

export default function NotFoundPage() {
  useSeo({
    title: 'Page Not Found | Noble Electric',
    description: 'The page you are looking for could not be found. Call Noble Electric at (424) 512-2695.',
    canonicalPath: '/404',
  });

  return (
    <section className="relative overflow-hidden bg-navy py-24 text-center text-white">
      <img
        src={photo(IMG.panelAdjust, 1600, 700)}
        alt="Electrician working on an electrical panel"
        className="absolute inset-0 h-full w-full object-cover opacity-15"
      />
      <div className="container-xl relative">
        <p className="font-display text-7xl font-bold text-gold">404</p>
        <h1 className="mt-4 text-3xl font-bold text-white">This Page Could Not Be Found</h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">
          The page you are looking for may have moved or no longer exists. Try one of the links
          below, or call Noble Electric to discuss your electrical needs.
        </p>
        <a href={SITE.phoneTel} className="btn-call mt-8 text-lg">
          <PhoneCall className="h-5 w-5" /> Call (424) 512-2695
        </a>
        <div className="mx-auto mt-12 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
          {[
            { to: '/', icon: HomeIcon, label: 'Homepage', text: 'Start from the beginning.' },
            {
              to: '/services',
              icon: Wrench,
              label: 'Electrical Services',
              text: 'Browse all ten services.',
            },
            {
              to: '/service-areas',
              icon: MapPin,
              label: 'Service Areas',
              text: 'See where we work.',
            },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-2xl border border-white/20 bg-white/5 p-6 transition-colors hover:border-gold hover:bg-white/10"
            >
              <l.icon className="h-6 w-6 text-gold" />
              <p className="mt-3 font-semibold text-white">{l.label}</p>
              <p className="mt-1 text-sm text-slate-400">{l.text}</p>
            </Link>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm">
          {services.slice(0, 5).map((s) => (
            <Link
              key={s.path}
              to={s.path}
              className="rounded-full border border-white/20 px-4 py-2 text-slate-200 hover:border-gold hover:text-gold"
            >
              {s.name}
            </Link>
          ))}
          {AREA_CITIES.slice(0, 3).map((c) => (
            <Link
              key={c.slug}
              to={`/electrical-services-${c.slug}`}
              className="rounded-full border border-white/20 px-4 py-2 text-slate-200 hover:border-gold hover:text-gold"
            >
              Electrician in {c.city}, CA
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
