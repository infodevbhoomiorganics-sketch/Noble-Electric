import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X, Zap } from 'lucide-react';
import { SITE } from '@/data/site';
import { services } from '@/data/services';
import { AREA_CITIES } from '@/data/locations';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-semibold transition-colors hover:text-brand ${isActive ? 'text-brand' : 'text-navy'}`;

function DesktopDropdown({
  label,
  base,
  items,
}: {
  label: string;
  base: string;
  items: { to: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 py-2 text-sm font-semibold text-navy transition-colors hover:text-brand focus:outline-none focus-visible:text-brand"
      >
        {label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 rounded-xl border border-slate-100 bg-white p-2 shadow-xl">
          <Link
            to={base}
            className="block rounded-lg bg-mist px-4 py-2.5 text-sm font-bold text-navy hover:bg-electric-light"
          >
            {label} Overview
          </Link>
          <div className="max-h-80 overflow-y-auto">
            {items.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block rounded-lg px-4 py-2.5 text-sm text-slate-700 hover:bg-mist hover:text-navy"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setExpanded(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [mobileOpen]);

  const serviceItems = services.map((s) => ({ to: s.path, label: s.name }));
  const areaItems = AREA_CITIES.map((c) => ({
    to: `/electrical-services-${c.slug}`,
    label: `Electrician in ${c.city}, CA`,
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur">
      <div className="bg-navy text-white">
        <div className="container-xl flex items-center justify-between py-1.5 text-xs">
          <p className="hidden sm:block">Residential &amp; commercial electrical services in Los Angeles, CA</p>
          <a href={SITE.phoneTel} className="flex items-center gap-1.5 font-semibold text-gold hover:text-white">
            <Phone className="h-3.5 w-3.5" /> {SITE.phoneE164}
          </a>
        </div>
      </div>

      <div className="container-xl flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3" aria-label="Noble Electric home">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy">
            <Zap className="h-6 w-6 text-gold" strokeWidth={2.5} />
          </span>
          <span className="font-display text-xl font-bold text-navy">Noble Electric</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About Us
          </NavLink>
          <DesktopDropdown label="Electrical Services" base="/services" items={serviceItems} />
          <DesktopDropdown label="Service Areas" base="/service-areas" items={areaItems} />
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
          <a href={SITE.phoneTel} className="btn-call px-5 py-2.5 text-sm">
            <Phone className="h-4 w-4" /> Call Now
          </a>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-navy hover:bg-mist md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div ref={menuRef} className="border-t border-slate-100 bg-white md:hidden">
          <nav className="container-xl flex flex-col gap-1 py-4" aria-label="Mobile navigation">
            <Link to="/" className="rounded-lg px-3 py-2.5 font-semibold text-navy hover:bg-mist">
              Home
            </Link>
            <Link to="/about" className="rounded-lg px-3 py-2.5 font-semibold text-navy hover:bg-mist">
              About Us
            </Link>
            <button
              type="button"
              className="rounded-lg px-3 py-2.5 text-left font-semibold text-navy hover:bg-mist"
              onClick={() => setExpanded(expanded === 'services' ? null : 'services')}
              aria-expanded={expanded === 'services'}
            >
              Electrical Services
            </button>
            {expanded === 'services' && (
              <div className="ml-3 flex flex-col border-l-2 border-electric/20 pl-3">
                <Link to="/services" className="rounded-lg px-3 py-2 text-sm font-semibold text-brand hover:bg-mist">
                  All Services
                </Link>
                {serviceItems.map((i) => (
                  <Link key={i.to} to={i.to} className="rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-mist">
                    {i.label}
                  </Link>
                ))}
              </div>
            )}
            <button
              type="button"
              className="rounded-lg px-3 py-2.5 text-left font-semibold text-navy hover:bg-mist"
              onClick={() => setExpanded(expanded === 'areas' ? null : 'areas')}
              aria-expanded={expanded === 'areas'}
            >
              Service Areas
            </button>
            {expanded === 'areas' && (
              <div className="ml-3 flex flex-col border-l-2 border-electric/20 pl-3">
                <Link to="/service-areas" className="rounded-lg px-3 py-2 text-sm font-semibold text-brand hover:bg-mist">
                  All Service Areas
                </Link>
                {areaItems.map((i) => (
                  <Link key={i.to} to={i.to} className="rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-mist">
                    {i.label}
                  </Link>
                ))}
              </div>
            )}
            <Link to="/contact" className="rounded-lg px-3 py-2.5 font-semibold text-navy hover:bg-mist">
              Contact
            </Link>
            <a href={SITE.phoneTel} className="btn-call mt-2">
              <Phone className="h-4 w-4" /> Call (424) 512-2695
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
