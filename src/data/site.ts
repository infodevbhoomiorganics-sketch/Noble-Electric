import { REVIEWS } from '@/data/reviews';

export const SITE = {
  name: 'Noble Electric',
  domain: 'https://www.nobleelectric.co',
  phoneDisplay: '(424) 512-2695',
  phoneE164: '+1 (424) 512-2695',
  phoneTel: 'tel:+14245122695',
  address: {
    street: '2320 S Robertson Blvd #396',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90034',
    country: 'US',
  },
  addressLine: '2320 S Robertson Blvd #396, Los Angeles, CA 90034',
  mapsUrl: 'https://maps.app.goo.gl/5G7QdppDEXMkLeYY7',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3306.1355167717174!2d-118.39019048903357!3d34.04039471824429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2b940d22d765b%3A0x755f2c600cce3dfc!2sNoble%20Electric!5e0!3m2!1sen!2sin!4v1796364465065!5m2!1sen!2sin',
};

/** Builds a Pexels image URL at the requested crop size. */
export const photo = (id: number, w = 940, h = 650) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;

/** Verified stock photography IDs (Pexels). */
export const IMG = {
  heroPanel: 27928762,
  panel: 257736,
  panelDrill: 27928761,
  panelAdjust: 27928760,
  fusebox: 32497160,
  multimeter: 14319099,
  wiring: 7285965,
  wiringRoom: 20500461,
  outletGloves: 4981794,
  outlet: 7647233,
  socketInstall: 7937307,
  wallWires: 3615735,
  bulb: 4792521,
  ceilingBulb: 7641361,
  spots: 675968,
  pendant: 4755949,
  industrialLight: 18569736,
  commercial: 8961695,
  commercialTeam: 8961701,
  switchboard: 8488029,
  outdoor: 17924298,
} as const;

export function localBusinessJsonLd(areaServed: string[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Electrician',
    name: SITE.name,
    url: SITE.domain,
    telephone: SITE.phoneE164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: SITE.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: 34.0403903, longitude: -118.3876102 },
    hasMap: SITE.mapsUrl,
    sameAs: [SITE.mapsUrl],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '8',
    },
    review: REVIEWS.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.name },
      reviewBody: r.text,
      reviewRating: { '@type': 'Rating', ratingValue: String(r.rating) },
    })),
    areaServed,
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.domain,
  };
}

export function breadcrumbJsonLd(items: { name: string; path?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE.domain}${item.path}`,
    })),
  };
}

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  areaName: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: `${SITE.domain}${opts.path}`,
    areaServed: { '@type': 'Place', name: opts.areaName },
    provider: {
      '@type': 'Electrician',
      name: SITE.name,
      telephone: SITE.phoneE164,
      url: SITE.domain,
    },
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
