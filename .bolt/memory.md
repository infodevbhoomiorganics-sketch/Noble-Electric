# Project memory

## Product intent & audience

- Multi-page local-SEO website for Noble Electric, an electrical contractor in Los Angeles, CA.
- Strict call-only conversion strategy: phone CTAs everywhere; no contact/booking/quote/chat forms of any kind.
- Site structure (built): homepage, About, Services overview, Service Areas overview, Contact, Privacy Policy, Terms, custom 404, 10 LA service pages, 10 city location pages — all individual service-location pages follow `/{service-name}-{service-area-name}` (no nested URLs).
- Audience: LA homeowners and businesses searching for electrician/panel/wiring/lighting/outlet services.

## Brand personality & voice

- Premium, professional, trustworthy trades brand.
- Original, non-thin content per page; no keyword stuffing; no invented claims (no founding date, team, years, licenses, certifications, awards, guarantees, reviews, or hours unless verified).
- Verified business facts: phone `+1 (424) 512-2695` (`tel:+14245122695`), address 2320 S Robertson Blvd #396, Los Angeles, CA 90034; Google Maps listing link and exact embed iframe supplied by user (embed URL must not be modified).

## Visual design & UX direction

- Palette: navy / gold / electric blue; fonts: Montserrat (headings) + Inter (body).
- Real electrician photography, hover animations, responsive layouts, accessible nav (desktop dropdowns, mobile accordion menu).
- Sticky mobile Call Now bar; every service card/page ends in a `tel:` CTA; 404 also has a call button.
- Lucide icons only (per global instructions); `@/` path alias for imports.

## Decisions, constraints & rationale

- Deployment: site is live on Vercel. Added `vercel.json` with a rewrite serving `index.html` for all paths — fixes 404s on refreshing deep URLs (SPA client-side routing) and ensures all 27 URLs resolve directly for crawlers.
- Original website could not be accessed (typo'd domain unresolved; name collisions with other companies) — per user rule, only user-supplied facts are published; About page frames license/insurance/hours as "confirm by phone."
- Fixed earlier build error: schema helper lives in the locations data file; three files had wrong imports — corrected to import from locations.
- SEO implemented: unique title/description/canonical per page, one H1, JSON-LD (Electrician, WebSite, Service, FAQ, Breadcrumb) with verified facts only, sitemap listing all 27 URLs, robots.txt, responsive Maps embed wrapper.
- Ten city pages built: Culver City, Beverly Hills, Santa Monica, West Hollywood, Pasadena, Glendale, Burbank, Inglewood, South Pasadena (one name pending in notes — verify list consistency).
- Favicon set generated via ImageMagick (ico, 32px, 192px, apple-touch) using electrical symbol matching palette; default framework favicon removed.
- Typecheck and production build pass.

## Open questions & assumptions

- Canonical/official domain still unverified — must confirm before publication.
- Ten service-area city list: verify all ten names match the user's intended list (nine confirmed above).
- Actual business hours, license number, insurance, and additional verified service areas remain unconfirmed; only add if user verifies.
- Existing indexed URLs unknown (old site inaccessible), so 301 redirect plan is deferred; revisit if user supplies the old sitemap.
- User needs to redeploy on Vercel for the `vercel.json` fix to take effect — confirm refresh-404 is resolved after redeploy.