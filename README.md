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

## Editing Content (`src/data/*.json`)

All copy, media paths, metrics, and navigation data live in `src/data/`:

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

### Add a Case Study
1. Drop your cover media (`cover.webp` or `cover.mp4` + `cover.webp` poster), optional 9-item reel frames (`reel-01.webp` .. `reel-09.webp`), and gallery frames (`gallery-01.webp`, etc.) into `public/media/projects/<slug>/`.
2. Add an OG card (`1200×630`) at `public/og/work-<slug>.webp`.
3. Append a new entry to `src/data/projects.json` matching the existing schema. Set `"featured": true` and `order` `1..6` if it should appear on the Home page.

### Add a Social Post
1. Drop the `.webp` image or `.mp4` + poster `.webp` into `public/media/social/`.
2. Append `{ "id": "post-33", "client": "...", "platform": "Instagram|LinkedIn|TikTok|X", "aspect": "4/5|9/16|1/1", "type": "image|video", "src": "/media/social/...", "alt": "..." }` to `src/data/posts.json`.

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
   - Update `site` in `astro.config.mjs` from `https://muhammadwaleed.design` to your live URL so `sitemap-index.xml`, canonical links, and Open Graph URLs resolve accurately.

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
