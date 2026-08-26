# Portfolio Template

A minimal, editorial-style personal portfolio built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). Warm neutral palette, large display type, a single accent color, and subtle scroll animations. Bilingual (Spanish/English) out of the box, with all copy and content driven from one data file.

## Tech stack

- **Astro 7** — static site generation
- **Tailwind CSS 4** — utility-first styling via the `@tailwindcss/vite` plugin (no `tailwind.config` needed; theme tokens live in `src/styles/global.css`)
- **TypeScript** — strict mode
- **@astrojs/sitemap** — automatic `sitemap-index.xml` generation

## Getting started

```bash
pnpm install
pnpm run dev
```

The site is available at `http://localhost:4321`.

```bash
pnpm run build   # type-checks and builds to ./dist
pnpm run preview # serve the production build locally
```

## Making it yours

Everything you need to personalize lives in a handful of places:

1. **Content** — edit `src/data/curriculum.ts`. This single file drives the whole page: your name, profile photo, bio, social links, work experience, tools, open-source packages, and projects. Every text field accepts an `{ es, en }` pair for both locales; wrap words in `*asterisks*` inside `description` to highlight them with the accent color.
2. **SEO metadata** — the same file's `seo` field sets each locale's page `title`, `description`, and `keywords` (also reused for Open Graph, Twitter cards, and the JSON-LD schema). The route files under `src/pages` just select a language and render `<Portfolio />` — you shouldn't need to touch them.
3. **Types** — if you add or remove a field from the data, update the matching shape in `src/types/curriculum.type.ts`.
4. **Images** — put profile photos, project screenshots, and icons in `public/`, then reference them by path (e.g. `/my-project.webp`) from `curriculum.ts`.
5. **Translations & UI strings** — section labels and other static copy live in `src/i18n/ui.ts`.
6. **Design tokens** — colors and fonts are defined once in `src/styles/global.css` under the `@theme` block (`--color-paper`, `--color-ink`, `--color-accent`, `--font-display`, `--font-sans`, …). Change them there to reskin the whole site.

## Before deploying

Update `site` in `astro.config.mjs` to your own domain — it's used to build canonical URLs, hreflang tags, Open Graph URLs, and the sitemap:

```js
export default defineConfig({
  site: 'https://your-domain.com',
  // ...
});
```

Also update the `Sitemap:` line in `public/robots.txt` to match.

## Deploying to GitHub Pages

A ready-to-use workflow lives at `.github/workflows/deploy.yml`. It builds the site with pnpm and publishes it via GitHub Pages on every push to `main`.

To enable it:

1. In your repository settings, set **Pages → Source** to **GitHub Actions**.
2. Push to `main` (or trigger the workflow manually from the Actions tab).

If your default branch isn't `main`, update the `branches` filter in the workflow file.

## Project structure

```
src/
├── components/    # one component per UI section (Header, Experience, Projects, ...)
├── data/          # curriculum.ts — all portfolio content
├── i18n/          # translation strings and helpers
├── layouts/       # Layout.astro — document shell, meta tags, SEO
├── pages/         # route entry points (es at /, en at /en)
├── styles/        # global.css — Tailwind import and design tokens
└── types/         # shared TypeScript types
```

## SEO

The layout ships with canonical URLs, `hreflang` alternates for both locales, Open Graph and Twitter card meta tags, a `Person` JSON-LD schema built from your `curriculum.ts` data, and an auto-generated sitemap. You shouldn't need to touch any of this beyond setting your own `site` URL.

## Performance

- The profile photo in `curriculum.ts` is optimized at build time via `astro:assets` (resized and re-encoded to WebP). If you point `photo` at a host other than `avatars.githubusercontent.com`, add its hostname to `image.remotePatterns` in `astro.config.mjs`, or drop the file in `public/` and reference it locally instead.
- The Google Fonts stylesheet loads as a normal blocking request on purpose: deferring it causes the fallback and web fonts to reflow the page at different sizes (visible layout shift). Blocking costs a bit of paint time but keeps `CLS` at 0.

## Credits

Originally inspired by the work of [midudev](https://github.com/midudev/porfolio.dev).
