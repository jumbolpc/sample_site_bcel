# Modern BCEL — Corporate Website

A 5-page corporate website prototype for **Modern BCEL**, built as a React SPA with no backend/database. Content, rates, and figures are fictional — see the disclaimer in the footer of every page.

Full requirements and phase-by-phase build log: [`docs/spec.md`](docs/spec.md).

## Tech stack

- **React 19** + **Vite 8** — SPA, no server-side rendering
- **react-router-dom v7** — client-side routing, code-split per route (`React.lazy`)
- **CSS Modules** + design tokens copied from `.claude/skills/design-system/`
- **Vitest** + **Testing Library** — unit tests (`calcLoan`, `calcDeposit`) and smoke tests (every route renders)
- No backend: all data lives in `src/data/*.json`; the contact form is a client-only mock (no network request is ever sent)

## Getting started

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm test          # run the Vitest suite once
npm run lint      # oxlint
```

In development, an extra route `/_kitchen-sink` renders every UI primitive in every state. It's stripped from the production build.

## Project structure

```
src/
  components/
    ui/        Design-system primitives (Button, Card, Tabs, Dialog, Table, ...)
    layout/    Header, Footer, PageHero, Section, Container, SkipLink
    features/  Page-specific composites (RateTable, LoanCalculator, ContactForm, ...)
  pages/       One file per route (Home, About, Services, Investment, Contact, NotFound)
  data/        Static JSON — every user-facing string is {lo, en, zh}
  i18n/        LanguageProvider + useT() + lo/en/zh.json
  context/     ThemeProvider (light/dark)
  hooks/       useDocumentMeta (per-route <title> + meta description)
  utils/       calcLoan, calcDeposit, formatCurrency, formatDate, iconMap
  styles/      tokens/ (from the design system) + theme-dark.css (extension, not in the source DS)
  test/        Vitest setup + cross-route smoke tests
```

## i18n

Three languages: Lao (default), English, Chinese. Switch via the header dropdown; the choice persists in `localStorage` and updates `<html lang>`. Chinese uses a separate font (`Noto Serif SC`) loaded lazily only when selected, since the DS ships no CJK font.

`Intl.DateTimeFormat('lo-LA', ...)` is unreliable across browsers (many ship reduced ICU data without Lao), so Lao dates are formatted with a hand-rolled month table in `utils/formatDate.js` rather than trusted to the browser.

## Dark mode

Not part of the original BCEL Design System (light-only). Derived in `src/styles/theme-dark.css` from the existing red/navy/gold/gray scale — see the comment at the top of that file for the exact contrast numbers behind each choice, including one deliberate deviation from the naive "use red-500 in dark mode" approach where measurement showed it fails WCAG AA for button text.

## Deploying (SPA fallback)

This is a client-side-routed SPA — the host must serve `index.html` for every path, not 404 on deep links like `/services`.

- **Netlify**: `public/_redirects` (already included) handles this automatically.
- **Vercel**: add a `vercel.json` with a rewrite (`{ "source": "/(.*)", "destination": "/index.html" }`).
- **Nginx**: `try_files $uri /index.html;` in the location block.
- **GitHub Pages**: needs the 404.html-redirect trick (not included here — ask before adding, it changes routing behavior).

No domain or hosting target was chosen as of this build — confirm before deploying, and keep the site `noindex`ed until it's meant to be public, since it is not the real BCEL website.
