# WedStories — Photography Portfolio & Decap CMS

A production-ready, editorial photography portfolio built with **React (JavaScript)**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **Decap CMS** for GitHub + Vercel hosting.

## Key Features

- **Editorial Design**: Refined neutral alabaster palette (`#FAF8F4`), Cormorant Garamond serif headings, Plus Jakarta Sans UI typography, generous whitespace, and photography-first layouts.
- **Exact Brand Logo**: Preserves the original `/images/logo.jpg` artwork with its original aspect ratio in the navbar, footer, and favicon.
- **Dynamic CMS Content (`content/`)**: All projects, homepage sections, about page content, testimonials, and studio contact details are loaded from Decap CMS JSON files (`content/projects/*.json`, `content/pages/*.json`, `content/settings/site.json`).
- **Decap CMS at `/admin`**: Manage projects, categories (`Wedding`, `Pre-Wedding`, `Portrait`, `Fashion`, `Events`, `Travel`), publish/unpublish toggles, gallery images, homepage copy, about page, and contact details without touching code.
- **GitHub OAuth for Vercel (`/api/auth` & `/api/callback`)**: Built-in Vercel serverless functions handle GitHub OAuth token exchange securely using environment variables—no credentials in frontend code and no paid backend.
- **Image Optimization & External Storage Ready**: Lazy loading, loading placeholders, preserved aspect ratios, progressive gallery batching, and `src/utils/imageUrl.js` supporting seamless switching to Cloudinary or a custom CDN via `content/settings/site.json`.
- **Direct Enquiries**: Pre-filled WhatsApp enquiries, Instagram DM links, and Email links with an interactive enquiry builder on `/contact`.

## Local Development

```bash
npm install
npm run dev
```

To test Decap CMS locally without GitHub OAuth:

1. Temporarily uncomment `local_backend: true` in `public/admin/config.yml`.
2. Run `npx decap-server` in a second terminal.
3. Visit `http://localhost:5173/admin/`.

## Production Build

```bash
npm run build
```

This runs `scripts/generate-sitemap.js` (generating `public/sitemap.xml` from published CMS projects) followed by `vite build`.

## Deployment & OAuth Setup

1. Push the repository to GitHub (`main` branch).
2. Create a **GitHub OAuth App** (`Settings -> Developer settings -> OAuth Apps`) with Authorization callback URL `https://your-domain.com/api/callback`.
3. Update `repo`, `site_url`, `display_url`, and `base_url` in `public/admin/config.yml`.
4. Deploy on **Vercel** and add `OAUTH_CLIENT_ID` and `OAUTH_CLIENT_SECRET` in Vercel Environment Variables.
