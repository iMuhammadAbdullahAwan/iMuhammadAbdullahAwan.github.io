# Muhammad Abdullah Awan — Portfolio

A dark, animated developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion** and **React Three Fiber**.

## Highlights

- **3D hero**: a distorted, glowing core with a wireframe shell, orbiting rings and satellites, and sparkles. It tilts toward your mouse.
- **Motion everywhere**: staggered blur-in reveals, rotating role text, magnetic buttons, an animated scroll-progress bar, a scroll-drawn experience timeline and animated project filtering.
- **Glass "spotlight" cards** with a cursor-following glow and 3D tilt.
- **Aurora background**, grid, film grain and an animated conic-gradient border.
- **Fast and accessible**: the 3D scene is lazy-loaded, runs lighter on phones, and is swapped for a CSS orb when WebGL is missing or the visitor prefers reduced motion. Every animation respects `prefers-reduced-motion`.
- **One content file**: edit `src/data/profile.ts` to change any text, skill, project or link.

## SEO

Built so search engines can find and understand the site:

- Full metadata: title, description, keywords, canonical URL, Open Graph and Twitter cards with a 1200×630 share image (`public/og-image.png`).
- `schema.org` structured data (Person, WebSite, ProfilePage) with your job, location, university, skills and profile links.
- Generated `sitemap.xml`, `robots.txt` and web manifest, plus an SVG favicon.
- All content is rendered to static HTML, with one `h1` and semantic sections.

Before you deploy, set these environment variables (Vercel: Project Settings → Environment Variables; GitHub Pages: in the workflow `env`):

| Variable | Example | Why |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://imuhammadabdullahawan.github.io` | Your live address, used in canonical links, the sitemap and share cards |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | `abc123...` | Optional: the code from Google Search Console |

After it's live, add the site in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters), submit `sitemap.xml`, and link the site from your GitHub, LinkedIn and X profiles. Those links help it rank for your name.

## Sections

Hero · About · Skills · Services · Experience · Projects (filterable) · Education, research & certifications · Contact

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm run lint
```

## Edit your content

Everything lives in [`src/data/profile.ts`](src/data/profile.ts):

- `profile.contact`: add your `email` and `linkedin` (empty values are hidden).
- `projects`: add `github` or `live` links to show icons on each card; set `featured: true` to show a project as a large card.
- `profile.resumeUrl`: drop a PDF in `public/` and point to it.

## Deploy

### Vercel (easiest)

Import the repository at vercel.com and click **Deploy**. No settings needed.

### GitHub Pages

The included workflow (`.github/workflows/deploy.yml`) builds a static export and publishes it on every push to `main`.

1. Push this repo to GitHub.
2. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow by hand). The site appears at `https://imuhammadabdullahawan.github.io/`.

This repo is named `<your-username>.github.io`, so `NEXT_PUBLIC_BASE_PATH` is empty in the workflow. In a repo with any other name, set it to `/<repo-name>`.

To build the static files yourself:

```bash
GITHUB_PAGES=true npm run build   # output in ./out
```

## Project structure

```
src/
  app/            layout, global styles, page
  components/
    sections/     Hero, About, Skills, Services, Experience, Projects, Education, Contact
    three/        HeroScene (React Three Fiber) and its loader/fallback
    ui/           Reveal, SpotlightCard, MagneticButton, SectionHeading, icons
  data/profile.ts all site content
  lib/hooks.ts    media-query, reduced-motion and WebGL hooks
```

## Tech

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Three.js · @react-three/fiber · @react-three/drei · lucide-react
