import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { loadEnv } from 'vite';
import { schemaTypes } from './sanity/schemaTypes';

const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');
const projectId = process.env.PUBLIC_SANITY_PROJECT_ID || env.PUBLIC_SANITY_PROJECT_ID;

if (!projectId) {
  throw new Error('Set PUBLIC_SANITY_PROJECT_ID before running the Sanity Studio.');
}

export default defineConfig({
  name: 'portfolio',
  title: 'Portfolio content',
  projectId,
  dataset: process.env.PUBLIC_SANITY_DATASET || env.PUBLIC_SANITY_DATASET || 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Portfolio')
          .items([
            S.listItem()
              .title('Site settings')
              .id('siteSettings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings'),
              ),
            S.divider(),
            ...[
              'project',
              'socialPost',
              'service',
              'client',
              'testimonial',
              'experience',
              'frame',
            ].map((type) => S.documentTypeListItem(type)),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});
