# MEMI Dental Studio

Sanity Studio for editing MEMI Dental website content.

## Setup

1. Log in to Sanity: `npx sanity@latest login`
2. Create or connect a project, then set:
   - `SANITY_STUDIO_PROJECT_ID`
   - `SANITY_STUDIO_DATASET=production`
3. Validate schemas: `npm run schema:validate`
4. Import the preserved site content: `npm run import:production`
5. Start Studio locally: `npm run dev`

The import file is generated from `../src/data/siteContent.snapshot.json`.
