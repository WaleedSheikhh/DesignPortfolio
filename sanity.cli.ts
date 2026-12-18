import { defineCliConfig } from 'sanity/cli';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');

export default defineCliConfig({
  api: {
    projectId: process.env.PUBLIC_SANITY_PROJECT_ID || env.PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.PUBLIC_SANITY_DATASET || env.PUBLIC_SANITY_DATASET || 'production',
  },
  deployment: {
    appId: 'td04it84uyev2enas8hmn0e4',
  },
});
