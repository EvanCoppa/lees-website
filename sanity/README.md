# Sanity Migration Notes

The current website content is preserved in:

- `src/data/siteContent.snapshot.json`
- `sanity/import/memi-site-documents.ndjson`

The Astro site renders from Sanity when these environment variables are set, and falls back to the JSON snapshot when they are not:

- `PUBLIC_SANITY_PROJECT_ID`
- `PUBLIC_SANITY_DATASET=production`
- `PUBLIC_SANITY_API_VERSION=2026-05-21`

## Auth-dependent setup

This machine was not logged in to Sanity during setup, so the project creation, MCP configuration, and import commands must be run after login:

```bash
npx sanity@latest login --provider github --no-open
SANITY_STUDIO_PROJECT_ID=o11itm5j PUBLIC_SANITY_PROJECT_ID=o11itm5j npm run schema:validate --prefix studio
SANITY_STUDIO_PROJECT_ID=o11itm5j PUBLIC_SANITY_PROJECT_ID=o11itm5j npm run import:production --prefix studio
SANITY_STUDIO_PROJECT_ID=o11itm5j PUBLIC_SANITY_PROJECT_ID=o11itm5j npm run mcp:configure --prefix studio
```

The Sanity project has already been created:

```json
{
  "displayName": "MEMI Dental",
  "projectId": "o11itm5j",
  "dataset": "production",
  "studioUrl": "https://memi-dental.sanity.studio/"
}
```

Useful checks:

```bash
npm run schema:validate --prefix studio
npx sanity@latest documents validate --project-id o11itm5j --dataset production --yes --level error
```

Copy the project id into Vercel environment variables before production deploys.

After import, create a Sanity webhook that calls a Vercel Deploy Hook on publish/delete so content edits rebuild the static site.
