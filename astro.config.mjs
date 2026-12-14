// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: /** @type {any} */ (globalThis).process?.env?.SITE_URL || 'https://poe2quests.github.io',
  output: 'static',
  trailingSlash: 'always',
  integrations: [preact()],
  vite: {
    plugins: [tailwindcss()],
  },
});
