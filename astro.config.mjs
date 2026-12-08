// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: https://polinamos01.github.io/biolab-site/
export const SITE = process.env.SITE_URL ?? 'https://polinamos01.github.io';
export const BASE = process.env.BASE_PATH ?? '/biolab-site';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  base: BASE,
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['en', 'fr'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  image: {
    responsiveStyles: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-GB', fr: 'fr-FR' },
      },
      // skip noindex pages (404, cart) and the language-redirect root
      filter: (page) => !/\/(404|cart)\/?$/.test(page) && page !== `${SITE}${BASE}/`,
    }),
  ],
});
