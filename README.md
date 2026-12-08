# Biolab — microscope store (portfolio case)

**Live:** https://polinamos01.github.io/biolab-site/ ([English](https://polinamos01.github.io/biolab-site/en/) · [Français](https://polinamos01.github.io/biolab-site/fr/))

Biolab is a fictional brand of laboratory and educational microscopes. This repository is a production‑quality static build of its online store, implemented pixel‑close from a Figma design (desktop 1440 px and mobile 390 px) in English and French.

> Demo project: no real orders, payments or personal data are processed. Brands, people, contacts and documents on the site are fictional.

## The case in short

| | |
|---|---|
| **Task** | Turn a 29‑frame Figma design into a fast, accessible, bilingual store front |
| **Stack** | Astro 7 (static output) · TypeScript · Tailwind CSS v4 · `astro:assets` image pipeline · GitHub Pages via GitHub Actions |
| **Languages** | `/en/` (default) and `/fr/`: natural, not literal, translations; `hreflang`, language switcher, browser‑language redirect at `/` |
| **Pages** | Home · Catalog with filters · 6 category pages · 15 product pages · About · Cart · Where to buy · Dealers · Contacts · News + articles · Privacy · Terms · 404 |
| **Quality** | Lighthouse (mobile) 94–99 performance, 100 accessibility on audited pages, 100 best practices, 100 SEO |

## What's inside

- **Catalog:** filters (application, type, optics, magnification, price) synced with the URL, so links like `/en/catalog/?application=pharma` are shareable. Includes "show more" paging and an empty state. On mobile the filters open in a full‑screen drawer.
- **Product page:**
  - gallery with detail views, quantity stepper, stock indicator
  - sticky section navigation, spec table, video, gallery, related products and reviews
  - `Product` JSON‑LD with offers and ratings
- **Sample PDFs:** each product gets a user manual and an EU declaration, generated at build time by a tiny dependency‑free PDF writer (`src/lib/pdf.ts`).
- **Cart:**
  - stored in `localStorage`, with the header badge synced across tabs
  - quantity changes, removal, weight and total; promo code `AUTUMN10` (−10 %)
  - validated demo checkout
- **Search:** instant suggestions from local data, with full keyboard support (arrow keys, Enter, Escape).
- **Demo interactions:** quiz, sign‑in modal, call‑back and one‑click‑buy modals, contact and dealer forms. All are native `<dialog>` and `<form>` elements with focus return and `aria-invalid` handling.
- **SEO:** unique title and description per page and language, canonical URLs, Open Graph, `sitemap-index.xml` with i18n alternates, plus JSON‑LD for Organization, Product, FAQPage, ItemList, NewsArticle and CollectionPage.
- **Performance:** zero client frameworks (only small vanilla TS modules). Images are resized to WebP with responsive `srcset`. Fonts are self‑hosted and preloaded.

## Decisions worth noting

- **Contrast:** brand blue (#2a81b8 → #2474a6) and accent green (#6eab29 → #5e9622) are darkened a few percent so text meets WCAG AA. The difference is barely visible next to the Figma originals.
- **Fictional replacements:** real client and partner logos from the mock‑up became fictional geometric wordmarks. Placeholder certificate tiles became illustrated document cards.
- **Display font:** the design uses the commercial Magistral typeface; the site ships Saira (SIL Open Font License), a free face with a similar squared, technical feel.
- **Currency and contacts:** content uses EUR prices, a fictional +33 1 99 00 xx xx number (a range reserved for fiction) and `hello@biolab-microscopes.com`.

## Project structure

```text
src/
  pages/[lang]/        localized routes (catalog, product/[slug], about, cart, …)
  components/          Header, Footer, ProductCard, Carousel, CatalogBrowser, Faq, …
  data/products.ts     product data (bilingual descriptions, specs, reviews)
  i18n/en.json, fr.json UI texts
  scripts/             cart store and client behaviour (vanilla TS)
  assets/              images and icons exported from Figma
```

## Run locally

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview
```

Node 22+ is required.

## Deploy

Every push to `main` builds the site with [`withastro/action`](https://github.com/withastro/action) and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).

The site lives under the `/biolab-site` base path, so internal URLs are always built with the `url()` / `withBase()` helpers in `src/i18n/index.ts`, never as hard-coded `/…` paths. To host it at a domain root, build with `BASE_PATH=/ SITE_URL=https://example.com npm run build`.
