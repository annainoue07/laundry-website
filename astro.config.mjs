// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Change this when the site gets its own domain. Shared links and Google use it.
  site: 'https://laundry-website.laundry-world.workers.dev',
  i18n: { locales: ['en', 'es'], defaultLocale: 'en' },
  vite: { plugins: [tailwindcss()] },
});
