import siteSettings from '../../content/settings/site.json';

/**
 * Resolves a CMS image path for local /uploads or an external CDN (e.g. Cloudinary).
 * Allows switching to an external image host in content/settings/site.json without
 * rewriting any React component or project JSON files.
 */
export function resolveImageUrl(src, options = {}) {
  if (!src) return '';
  if (/^(https?:|data:|blob:)/i.test(src)) {
    return src;
  }

  const mediaConfig = siteSettings?.media || {};
  const provider = mediaConfig.provider || 'local';
  const cdnBaseUrl = (mediaConfig.cdnBaseUrl || '').replace(/\/+$/, '');

  if (provider !== 'local' && cdnBaseUrl) {
    const cleanPath = src.replace(/^\/+/, '');
    if (provider === 'cloudinary') {
      const baseTransform = mediaConfig.cloudinaryTransform || 'f_auto,q_auto';
      const widthPart = options.width ? `,w_${options.width},c_limit` : '';
      return `${cdnBaseUrl}/${baseTransform}${widthPart}/${cleanPath}`;
    }
    return `${cdnBaseUrl}/${cleanPath}`;
  }

  return src.startsWith('/') ? src : `/${src}`;
}

/**
 * Generates responsive srcSet strings when an external CDN with width transforms
 * is configured. For local static files, returns undefined so the browser uses src.
 */
export function resolveImageSrcSet(src, widths = [640, 1024, 1600]) {
  if (!src || /^(https?:|data:|blob:)/i.test(src)) return undefined;
  const mediaConfig = siteSettings?.media || {};
  if (mediaConfig.provider === 'cloudinary' && mediaConfig.cdnBaseUrl) {
    return widths
      .map((w) => `${resolveImageUrl(src, { width: w })} ${w}w`)
      .join(', ');
  }
  return undefined;
}
