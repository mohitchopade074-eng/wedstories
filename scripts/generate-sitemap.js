import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const projectsDir = path.join(rootDir, 'content', 'projects');
const siteFile = path.join(rootDir, 'content', 'settings', 'site.json');
const publicSitemapPath = path.join(rootDir, 'public', 'sitemap.xml');

function readJsonSafe(filePath, fallback = {}) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

const site = readJsonSafe(siteFile, {});
const baseUrl = (site?.seo?.siteUrl || 'https://wedstories.vercel.app').replace(/\/+$/, '');

const staticRoutes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/portfolio', priority: '0.9', changefreq: 'weekly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', priority: '0.8', changefreq: 'monthly' }
];

const projectRoutes = [];
if (fs.existsSync(projectsDir)) {
  const files = fs.readdirSync(projectsDir).filter((file) => file.endsWith('.json'));
  for (const file of files) {
    const project = readJsonSafe(path.join(projectsDir, file), null);
    if (!project || project.published === false) continue;
    const slug = (project.slug || file.replace(/\.json$/i, '')).trim();
    projectRoutes.push({
      path: `/portfolio/${encodeURIComponent(slug)}`,
      lastmod: project.date || undefined,
      priority: '0.7',
      changefreq: 'monthly'
    });
  }
}

const urls = [...staticRoutes, ...projectRoutes]
  .map((route) => {
    const lastmodTag = route.lastmod ? `\n    <lastmod>${route.lastmod}</lastmod>` : '';
    return `  <url>\n    <loc>${baseUrl}${route.path}</loc>${lastmodTag}\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`;
  })
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

fs.writeFileSync(publicSitemapPath, xml, 'utf8');
console.log(`Generated sitemap.xml with ${staticRoutes.length + projectRoutes.length} URLs.`);
