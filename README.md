# Muhammad Waleed — Portfolio

A static [Astro](https://astro.build) portfolio for **Muhammad Waleed** (UI/UX Design, Product Design, Branding, and Social Graphics), built with hand-written CSS custom properties, GSAP 3 (`ScrollTrigger`, `SplitText`, `Flip`), Lenis smooth scroll, View Transitions (`ClientRouter`), and `@astrojs/sitemap`.

---

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server (http://localhost:4321)
npm run build    # Build static site into ./dist
npm run preview  # Preview the production build locally
```

---

## Portfolio Admin (`/admin`)

The site uses Sanity Studio to manage site settings, headings and page copy, contact details and budget choices, projects and case-study media, social posts, services, clients, testimonials, experience, and portfolio frames. Editors sign in with their Sanity account; public visitors do not get editing access.

1. Create a Sanity project at [sanity.io/manage](https://www.sanity.io/manage) and copy its project ID.
2. Copy `.env.example` to `.env` and set `PUBLIC_SANITY_PROJECT_ID` and `PUBLIC_SANITY_DATASET`. The project ID and dataset are public configuration; never put a write token in a `PUBLIC_` variable.
3. Add `http://localhost:4321` and `https://waleedamir.vercel.app` to the project's **API → CORS origins** in Sanity. Enable credentials only for these domains.
4. Run `npm run dev` and open `http://localhost:4321/admin`. The first run may show an empty CMS.
5. To copy the current JSON content into Sanity, create a Sanity API token with write access, put it in `SANITY_API_WRITE_TOKEN` in `.env`, then run `npm run seed:sanity`. Seeding creates missing documents only; it will not overwrite existing Sanity content. Existing local media paths are preserved, and uploaded images/videos can replace them in the Studio.
6. Deploy the site. Because Astro builds this portfolio as a static site, publishing content in Sanity requires a new site build before public pages change. Create a build/deploy hook in your hosting provider, then add a Sanity webhook for published document create/update/delete events pointing to that hook. Do not expose the hook URL or write token in the frontend.

### Vercel root directory

This repository contains a separate Sanity Studio project in `designportfolio/`. For the portfolio domain, configure the Vercel project's **Root Directory** to the repository root (not `designportfolio/`), use the Astro framework preset, build command `npm run build`, and output directory `dist`. If Vercel builds from `designportfolio/`, the domain will show the standalone Sanity Studio instead of the portfolio. Add `PUBLIC_SANITY_PROJECT_ID` and `PUBLIC_SANITY_DATASET` to the Vercel project's environment variables if you also want the embedded admin at `/admin`; the portfolio pages work without them using the JSON fallback.

If `PUBLIC_SANITY_PROJECT_ID` is unset, local development and builds continue using the existing `src/data/*.json` files, and the admin route is not included. Once configured, published Sanity content is fetched during the build; private drafts and write credentials are never sent to the public site.

### Register the embedded Studio with Sanity (optional)

The Studio is embedded in the portfolio at `/admin`; deploying the portfolio to Vercel also serves the Studio there. You do not need a separate `sanity deploy` command for `/admin` to load.

If you want Sanity Dashboard features to link to this self-hosted Studio, register its exact URL:

```bash
npx sanity@latest deploy --external --url https://waleedamir.vercel.app/admin
```

Replace the example domain with your deployed domain. The CLI account must be a member of the Sanity project configured by `PUBLIC_SANITY_PROJECT_ID`, with permission to read project details (`sanity.project.read`). If you see “User is missing required grant `sanity.project.read`,” check that the CLI is logged into the right Sanity account (`npx sanity@latest login`) and ask a project Administrator to invite that same account with the Developer or Administrator role. Sanity membership is tied to the sign-in method, so use the same login method that received the invitation. Do not try to fix this by exposing an API token in the site.

---

## Editing Content (`src/data/*.json`)

These JSON files are the local fallback content and the source used by the one-time Sanity seed command. After connecting Sanity, edit published content at `/admin` instead:

- **`src/data/site.json`**: Name, initials, email, city, timezone (`Area/City`), availability badge (`open` boolean + `label`), stats, social URLs, `formEndpoint`, hero/contact flipbook frames, toolkit pills, and about studio collage photos.
- **`src/data/projects.json`**: All portfolio case studies (`slug`, `title`, `client`, `logo`, `year`, `role`, `services`, `tools`, `summary`, `challenge`, `solution`, `stats`, `cover`, `gallery`, `liveUrl`, `featured`, `order`).
  - Up to 6 items with `"featured": true` appear on the Home **Selected work** stack, sorted by `order`.
  - Every item automatically generates `/work/<slug>` and appears on `/work`.
- **`src/data/services.json`**: The 4 home services (`id`, `name`, `before`, `after`, `media`, `description`, `deliverables`).
- **`src/data/frames.json`**: The 16 canvas artboard thumbnails in the Home **FrameStrip** (`client`, `name`, `thumb`, `w`, `h`, `alt`).
- **`src/data/posts.json`**: Social content archive shown on `/social-content` (`id`, `client`, `platform`, `aspect`, `type`, `src`, `poster`, `alt`), paginated at 24 posts per load.
- **`src/data/testimonials.json`**: Client testimonials slider cards and optional matching case study notes.
- **`src/data/clients.json`**: Client roster SVGs (`name`, `slug`, `logo`, `height`) shared by the Home marquee and About client grid.
- **`src/data/experience.json`**: Chronological timeline entries (`role`, `company`, `start`, `end`, `frame`).

---

## Adding a New Project or Social Post

After Sanity is configured, create a **Project** or **Social content** document in `/admin`, upload the cover/gallery/post media, complete its alt text and project overview, then publish. Add a Sanity build webhook as described above so the static site rebuilds. Projects marked **Feature on home page** appear in the selected-work section; `order` controls their ordering.

Without a Sanity project, add entries to `src/data/projects.json` or `src/data/posts.json` and use the normal site build. New case studies use the slug as their `/work/<slug>` URL.

---

## Swapping Brand Assets, Media, Fonts & Form Endpoint

1. **Brand Mark & Wordmark**:
   - Replace `public/brand/logomark.svg` (24×24 square mark) and `public/brand/wordmark.svg`.
   - Update `src/components/Wordmark.astro` if using an outlined vector path wordmark instead of SVG text.
   - Replace client marks in `public/brand/clients/*.svg` (keep vector shapes in `#0b0b0b`).
2. **Placeholder Media (`TODO:`)**:
   - Replace placeholder files under `public/media/` (`about/`, `hero/`, `services/`, `frames/`, `projects/`, `social/`) and `public/og/` with your final production AVIF/WebP images and MP4 loops.
3. **Typography (`public/fonts/` & `src/styles/tokens.css`)**:
   - Currently self-hosts open-source `Inter Tight` and `Inter` `.woff2` files.
   - To use custom fonts, place `.woff2` files inside `public/fonts/`, update `@font-face` rules in `src/styles/base.css` and preloads in `src/layouts/BaseLayout.astro`, then add your typeface names first in `--font-display` and `--font-sans` inside `src/styles/tokens.css`.
4. **Contact Form Endpoint (`src/data/site.json`)**:
   - Replace `"formEndpoint": "https://formspree.io/f/TODO_REPLACE_FORM_ID"` in `src/data/site.json` with your real Formspree form URL (or Netlify Forms / Web3Forms endpoint).
5. **Production Domain (`astro.config.mjs`)**:
   - `site` in `astro.config.mjs` is set to `https://waleedamir.vercel.app`; update it if your production domain changes so `sitemap-index.xml`, canonical links, and Open Graph URLs resolve accurately.

---

## Deploying

### Vercel
1. Push this repository to GitHub.
2. Import the repository in Vercel — Astro is auto-detected (`astro build`, output directory `dist`).
3. Deploy.

### Netlify
1. Push this repository to GitHub.
2. Create a new site in Netlify:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Deploy (or enable Netlify Forms if switching the contact form away from Formspree).
