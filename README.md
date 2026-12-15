# animenzzz128.github.io

Personal site of Jiaqi (Jacky) Yao: https://animenzzz128.github.io

A React + Vite + TypeScript app with one page per section. GitHub Actions builds it on every push to `main` and deploys it to GitHub Pages (`.github/workflows/deploy.yml`; Pages source must be set to "GitHub Actions").

```sh
npm ci
npm run dev     # http://localhost:5173
npm run build   # checks both languages and types, builds to dist/
```

| Page | Route | File |
| --- | --- | --- |
| Home | `/` or `/?focus=ops` | `src/hero/HomeHero.tsx`, `src/hero/Explore.tsx` |
| Projects | `/projects` | `src/pages/Projects.tsx`, cards from `src/projects.ts` |
| Admit Compass case study | `/projects/compass` | `src/pages/Compass.tsx` |
| TikTok Shop case study | `/experience/tiktok` | `src/pages/TikTok.tsx` |
| TouTouLe case study | `/projects/toutoule` | `src/pages/TouTouLe.tsx` |
| Dayweave case study | `/projects/dayweave` | `src/pages/Dayweave.tsx` |
| Experience and education | `/experience` | `src/pages/Experience.tsx` |
| About and photos | `/about` | `src/pages/About.tsx` |

- English and Chinese sit side by side (`.en` / `.zh` spans, or `<T en zh />`); the header toggle sets `data-lang` on `<html>`. `scripts/check-i18n.mjs` fails the build when a block lacks its other language.
- Page titles and share descriptions live in `src/meta.json`. `scripts/postbuild.mjs` writes an HTML file per route plus `404.html`, so direct links work on GitHub Pages.
- The interactive astronaut uses the still, head clip and helmet in `src/hero/media.ts`. Home opens with product management by default. `/?focus=ops#zh` prioritizes operations. Admit Compass leads both variants and the project index. The language fragment takes precedence over `utm_source=pdf-zh` or `pdf-en`, then saved preferences and browser language.
- The home page animates with CSS, Web Animations and IntersectionObserver. Inner pages use Lenis and GSAP from `src/motion.ts`.
- First download: only the home page, React and the router. Every other page is a `lazy()` route in `src/App.tsx`; GSAP and Lenis are never imported directly, only through `import('../motion')` and the lazy `SplitHeading`, so they load after first paint and the page still works if they fail.
- Fonts are self-hosted through `@fontsource` packages (`src/fonts.ts`), with no request to Google Fonts. Latin faces ship with the main stylesheet; the Chinese display face loads after first paint, and the Chinese text face only on the Chinese version. `vite.config.ts` drops the `.woff` fallbacks.
- `public/img/`: photos and project screenshots. Each project screenshot has a 960px copy beside it (`name-960.ext`) that `srcSet()` in `src/projects.ts` offers to phones and the home wall; regenerate it when the screenshot changes. `public/og/`: share-preview images, rendered by `scripts/og/render.cjs`.
- Analytics: GoatCounter, no cookies (`src/analytics.ts`, dashboard `jackyyao.goatcounter.com`). Besides page views it counts named events, `action/object@place`: `resume/en@hero`, `demo/<id>@home|case|projects|games`, `work/<id>@home`, `contact/linkedin|github|email|email-copy`, `proof/<id>: <link>` (links out of a case study), `read-end/<id>` (`ReadEnd` marker at the end of case studies and notes), `lang/zh|en`, `hero/enter`, `404/<path>`. Links are named by one click listener; add `event('name')` for anything that is not a link.
- Tagged links: `/?utm_campaign=resume&utm_source=pdf-en` shows up under Campaigns in GoatCounter; the parameters are removed from the address after the first hit. Open `/?me=1` once per browser to stop counting your own visits (`/?me=0` undoes it).
- `scripts/postbuild.mjs` also writes `sitemap.xml` and `robots.txt` from `src/meta.json`.
