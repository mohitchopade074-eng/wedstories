import { useEffect } from 'react';
import { getSiteSettings } from './contentLoader';

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    if (value) {
      element.setAttribute(key, value);
    }
  });
}

export function useSEO({ title, description, image = '/images/logo.jpg', path = '' }) {
  useEffect(() => {
    const site = getSiteSettings();
    const brandName = site?.brandName || 'WedStories';
    const fullTitle = title
      ? `${title} | ${brandName}`
      : site?.seo?.defaultTitle || brandName;
    const metaDesc = description || site?.seo?.defaultDescription || '';
    const siteUrl = (site?.seo?.siteUrl || window.location.origin).replace(/\/+$/, '');
    const canonicalUrl = `${siteUrl}${path || window.location.pathname}`;
    const absoluteImage = image.startsWith('http')
      ? image
      : `${siteUrl}${image.startsWith('/') ? image : `/${image}`}`;

    document.title = fullTitle;

    upsertMeta('meta[name="description"]', { name: 'description', content: metaDesc });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: metaDesc
    });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: absoluteImage });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: metaDesc
    });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: absoluteImage });

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, image, path]);
}
