import { useEffect } from 'react';
import { SITE } from '@/data/site';

interface SeoProps {
  title: string;
  description: string;
  canonicalPath: string;
  jsonLd?: object[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function setSeo({ title, description, canonicalPath, jsonLd }: SeoProps) {
  document.title = title;
  upsertMeta('name', 'description', description);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', `${SITE.domain}${canonicalPath}`);
  upsertMeta('name', 'robots', 'index, follow');
  upsertLink('canonical', `${SITE.domain}${canonicalPath}`);

  document.head.querySelectorAll('script[data-seo-jsonld]').forEach((n) => n.remove());
  for (const data of jsonLd ?? []) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-jsonld', 'true');
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }
}

/** Page component wrapper: calls setSeo on mount and on prop change. */
export function useSeo(props: SeoProps) {
  useEffect(() => {
    setSeo(props);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.title, props.description, props.canonicalPath, JSON.stringify(props.jsonLd)]);
}
