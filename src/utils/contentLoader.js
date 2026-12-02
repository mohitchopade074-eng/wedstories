import homeData from '../../content/pages/home.json';
import aboutData from '../../content/pages/about.json';
import siteData from '../../content/settings/site.json';

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Wedding',
  'Haldi',
  'Pre-Wedding',
  'Baby Shower',
  'Model Shoot',
  'Casual',
  'Portrait',
  'Fashion',
  'Events',
  'Travel'
];

const projectModules = import.meta.glob('../../content/projects/*.json', {
  eager: true
});

function extractSlugFromPath(filePath) {
  const filename = filePath.split('/').pop() || '';
  return filename.replace(/\.json$/i, '');
}

function normalizeProject(rawModule, filePath) {
  const data = rawModule?.default || rawModule || {};
  const fallbackSlug = extractSlugFromPath(filePath);
  const slug = (data.slug && String(data.slug).trim()) || fallbackSlug;

  return {
    slug,
    title: data.title || 'Untitled Story',
    category: data.category || 'Wedding',
    published: data.published !== false,
    featured: Boolean(data.featured),
    date: data.date || '2026-01-01',
    location: data.location || '',
    description: data.description || '',
    coverImage: data.coverImage || '',
    coverAlt: data.coverAlt || data.title || 'WedStories portfolio photograph',
    gallery: Array.isArray(data.gallery)
      ? data.gallery
          .filter((item) => item && item.image)
          .map((item, idx) => ({
            image: item.image,
            alt: item.alt || `${data.title || 'Portfolio'} photograph ${idx + 1}`,
            caption: item.caption || '',
            span: item.span === 'wide' ? 'wide' : 'standard'
          }))
      : []
  };
}

export function getAllProjects({ includeUnpublished = false } = {}) {
  const items = Object.entries(projectModules).map(([path, mod]) =>
    normalizeProject(mod, path)
  );

  return items
    .filter((project) => includeUnpublished || project.published)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getProjectsByCategory(category, limit) {
  const published = getAllProjects();
  const filtered =
    !category || category === 'All'
      ? published
      : published.filter(
          (project) => project.category.toLowerCase() === category.toLowerCase()
        );
  return typeof limit === 'number' ? filtered.slice(0, limit) : filtered;
}

export function getFeaturedProjects(limit = 4) {
  const published = getAllProjects();
  const featured = published.filter((project) => project.featured);
  return (featured.length > 0 ? featured : published).slice(0, limit);
}

export function getProjectBySlug(slug) {
  if (!slug) return null;
  const normalized = decodeURIComponent(slug).trim().toLowerCase();
  return (
    getAllProjects().find(
      (project) => project.slug.toLowerCase() === normalized
    ) || null
  );
}

export function getSiteSettings() {
  return siteData;
}

export function getHomeContent() {
  return homeData;
}

export function getAboutContent() {
  return aboutData;
}
