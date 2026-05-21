import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import sanity from '@sanity/astro';

const sanityProjectId = process.env.PUBLIC_SANITY_PROJECT_ID || '00000000';
const sanityDataset = process.env.PUBLIC_SANITY_DATASET || 'production';
const sanityApiVersion = process.env.PUBLIC_SANITY_API_VERSION || '2026-05-21';

export default defineConfig({
  integrations: [
    sanity({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      useCdn: false,
    }),
    svelte(),
  ],
  site: 'https://memidental.com',
});
