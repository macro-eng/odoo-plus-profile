import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';



export default defineConfig({
  site: 'https://erp.odooyo.com',
  integrations: [sitemap()],
  // Set PUBLIC_SITE_URL in the hosting provider to enable absolute canonical,
  // Open Graph, and sitemap URLs. The placeholder keeps local builds valid.
  site: process.env.PUBLIC_SITE_URL || 'https://PLACEHOLDER_DOMAIN.com',

  output: 'static',

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'ar',
        locales: {
          ar: 'ar',
          en: 'en-US',
        },
      },
    }),
  ],

  // Astro 4+ built-in i18n routing
  // Arabic is the default locale; English will be added later.
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar', 'en'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
