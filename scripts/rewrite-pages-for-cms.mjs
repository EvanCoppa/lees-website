import { writeFile } from "node:fs/promises";

const englishPages = [
  ["index", "home"],
  ["experience", "experience"],
  ["urgent-care", "urgent-care"],
  ["veneers", "veneers"],
  ["implants", "implants"],
  ["invisalign", "invisalign"],
  ["botox", "botox"],
  ["preventive-care", "preventive-care"],
  ["restorative", "restorative"],
  ["family-care", "family-care"],
  ["teeth-whitening", "teeth-whitening"],
  ["insurance", "insurance"],
];

const koreanPages = [
  ["index", "home"],
  ["experience", "experience"],
  ["urgent-care", "urgent-care"],
  ["veneers", "veneers"],
  ["implants", "implants"],
  ["invisalign", "invisalign"],
  ["botox", "botox"],
  ["preventive-care", "preventive-care"],
  ["restorative", "restorative"],
  ["family-care", "family-care"],
  ["teeth-whitening", "teeth-whitening"],
  ["insurance", "insurance"],
];

const englishTemplate = (slug) => `---
import Layout from "../layouts/Layout.astro";
import CmsPage from "../components/CmsPage.astro";
import { getPageContent, getSiteSettings } from "../lib/content";

const page = await getPageContent("en", "${slug}");
const settings = await getSiteSettings();
---

<Layout
  title={page.seo.title}
  description={page.seo.description}
  settings={settings}
>
  <CmsPage page={page} settings={settings} />
</Layout>
`;

const koreanTemplate = (slug) => `---
import Layout from "../../layouts/Layout.astro";
import CmsPage from "../../components/CmsPage.astro";
import { getPageContent, getSiteSettings } from "../../lib/content";

const page = await getPageContent("ko", "${slug}");
const settings = await getSiteSettings();
---

<Layout
  title={page.seo.title}
  description={page.seo.description}
  locale="ko"
  settings={settings}
>
  <CmsPage page={page} settings={settings} />
</Layout>
`;

for (const [file, slug] of englishPages) {
  await writeFile(`src/pages/${file}.astro`, englishTemplate(slug));
}

for (const [file, slug] of koreanPages) {
  await writeFile(`src/pages/ko/${file}.astro`, koreanTemplate(slug));
}

console.log(`Rewrote ${englishPages.length + koreanPages.length} Astro pages for CMS content loading.`);
