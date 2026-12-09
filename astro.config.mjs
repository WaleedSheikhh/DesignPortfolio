import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // TODO: Replace with your live portfolio domain before deploying
  site: 'https://muhammadwaleed.design',
  output: 'static',
  integrations: [sitemap()],
});
