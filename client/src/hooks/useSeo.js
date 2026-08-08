import { useEffect } from 'react';

const SITE_NAME = 'Sarathi Overseas';

/**
 * Lightweight SEO helper — sets document title + meta description/canonical
 * without pulling in react-helmet. Good enough for CSR; for full SSR-grade
 * SEO (crawlers reading pre-rendered meta tags), pair with a prerender step
 * at build time.
 */
export default function useSeo({ title, description, canonical }) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }

    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', canonical);
    }
  }, [title, description, canonical]);
}
