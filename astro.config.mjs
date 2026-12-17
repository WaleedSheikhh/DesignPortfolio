import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import sanity from '@sanity/astro';
import react from '@astrojs/react';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');
const projectId = process.env.PUBLIC_SANITY_PROJECT_ID || env.PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.PUBLIC_SANITY_DATASET || env.PUBLIC_SANITY_DATASET || 'production';

export default defineConfig({
  // TODO: Replace with your live portfolio domain before deploying
  site: 'https://muhammadwaleed.design',
  output: 'static',
  integrations: [
    sitemap(),
    ...(projectId
      ? [
          sanity({
            projectId,
            dataset,
            apiVersion: '2026-12-17',
            useCdn: false,
            studioBasePath: '/admin',
            studioRouterHistory: 'hash',
          }),
          react(),
        ]
      : []),
  ],
});
