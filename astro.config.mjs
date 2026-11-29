// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lelojnm.github.io',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
