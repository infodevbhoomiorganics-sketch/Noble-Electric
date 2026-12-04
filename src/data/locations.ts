import { SITE, localBusinessJsonLd } from '@/data/site';

export interface AreaCity {
  /** City slug used in URLs, e.g. "culver-city-ca". */
  slug: string;
  city: string;
  /** Original local context used on location pages. */
  context: string;
  imageId: number;
  imageAlt: string;
}

/**
 * Additional service-area cities. Los Angeles, CA is the primary location and
 * is handled separately. Coverage for each city should be confirmed by phone.
 */
export const AREA_CITIES: AreaCity[] = [
  {
    slug: 'culver-city-ca',
    city: 'Culver City',
    context:
      'Culver City combines long-established residential neighborhoods with a busy commercial core around the studios and downtown district. That mix means electrical work in the area ranges from updating older home electrical equipment to supporting lighting and circuits in commercial spaces.',
    imageId: 27928760,
    imageAlt: 'Electrician working on a residential circuit breaker panel in Culver City, CA',
  },
  {
    slug: 'beverly-hills-ca',
    city: 'Beverly Hills',
    context:
      'Beverly Hills is known for its large, custom homes, many of them decades old with substantial electrical systems. Panel capacity, lighting design, and careful workmanship matter in these properties, and electrical projects there often call for an experienced, detail-focused approach.',
    imageId: 257736,
    imageAlt: 'Electrician wiring a circuit breaker panel in a Beverly Hills, CA home',
  },
  {
    slug: 'santa-monica-ca',
    city: 'Santa Monica',
    context:
      "Santa Monica's coastal air is hard on outdoor electrical equipment, and its housing stock spans craftsman-era homes to modern mid-rise commercial buildings. Electrical work in the area often includes corrosion-related repairs, lighting projects, and system updates.",
    imageId: 17924298,
    imageAlt: 'Electrician servicing an outdoor electrical panel in Santa Monica, CA',
  },
  {
    slug: 'west-hollywood-ca',
    city: 'West Hollywood',
    context:
      'West Hollywood packs a dense mix of apartment buildings, condominiums, and hospitality businesses into a small area. Electrical needs in the city range from outlet and switch repairs in older units to lighting installation and retrofits for commercial interiors.',
    imageId: 4755949,
    imageAlt: 'Modern interior lighting installed in a West Hollywood, CA commercial space',
  },
  {
    slug: 'pasadena-ca',
    city: 'Pasadena',
    context:
      'Pasadena is famous for its historic craftsman homes and early-1900s housing stock. Older electrical systems, limited panel capacity, and aging wiring are common reasons homeowners in Pasadena call an electrician.',
    imageId: 32497160,
    imageAlt: 'Electrician inspecting an older residential electrical panel in Pasadena, CA',
  },
  {
    slug: 'glendale-ca',
    city: 'Glendale',
    context:
      'Glendale pairs hillside residential neighborhoods with active commercial corridors like Brand Boulevard. Electrical work in the city covers everything from home lighting and panel projects to maintenance for commercial spaces.',
    imageId: 27928762,
    imageAlt: 'Electrician using a drill on an electrical panel in a Glendale, CA home',
  },
  {
    slug: 'burbank-ca',
    city: 'Burbank',
    context:
      "Burbank's residential neighborhoods sit alongside studios and production-related businesses, so local electrical needs span home repairs and upgrades as well as commercial lighting and circuit work.",
    imageId: 20500461,
    imageAlt: 'Electrician working on indoor wiring in a Burbank, CA property',
  },
  {
    slug: 'inglewood-ca',
    city: 'Inglewood',
    context:
      'Inglewood has seen significant renovation and new construction in recent years, alongside its long-standing homes. That blend creates steady demand for electrical repairs, panel upgrades, and lighting installation.',
    imageId: 7937307,
    imageAlt: 'Electrical outlet and wiring installation in an Inglewood, CA home',
  },
  {
    slug: 'south-pasadena-ca',
    city: 'South Pasadena',
    context:
      'South Pasadena is largely residential, with a housing stock that in many cases predates modern electrical expectations. Panel upgrades, wiring repairs, and careful lighting work are frequent projects in the city.',
    imageId: 3615735,
    imageAlt: 'Wiring repair work inside a South Pasadena, CA home',
  },
];

export const PRIMARY_AREA = {
  name: 'Los Angeles, CA',
  slug: 'los-angeles-ca',
};

export const allAreaNames = [PRIMARY_AREA.name, ...AREA_CITIES.map((c) => `${c.city}, CA`)];

export function localBusinessSchema() {
  return localBusinessJsonLd(allAreaNames);
}
