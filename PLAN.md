# MEMI Dental — Ultra Plan

> Build target: a refined, editorial dental-practice website for **MEMI Dental** (formerly Glow Dental), Closter, NJ.
> Stack: **Astro** (static + island) with **Svelte** components for any interactive bits.

---

## 1. Brand & Visual Language

The mocks (`01_home.jpeg` … `12_insurance.jpeg`) make the design language unmistakable:

- **Editorial luxury, not "dental clinic."** Calm, generous whitespace, thin hairline rules, eyebrow micro-labels in tracked-out small caps, sparing use of italic for emphasis on a single phrase per heading.
- **Two surface tones, alternating.**
  - Warm cream `#F4EFE8` for "active" sections (hero, services, team).
  - Slightly lighter cream `#F8F5EE` for "rest" sections (philosophy, in-between bands).
- **Two strong inversions:**
  - Header bar — same cream, hairline bottom border.
  - Footer — warm near-black `#1B1815`, muted cream text, faint dividers.
  - Emergency-page hero is a full-width near-black band with cream text and a brass CTA — the only "urgent" moment on the site.
- **Type system.**
  - Display / headings: **Cormorant Garamond** (or close fallback) — high-contrast serif, used at large sizes, with selective `<em>` italics inline ("Finds *Its Home*.", "Quality dentistry should be *precise, honest, and deeply personal.*"). H1s often break across two visual lines with the italic clause on the second line.
  - Body / UI: **Inter** at ~15–16px, color `#3A332C`, line-height ~1.65.
  - Eyebrow / labels / footer headings: `font-family: Inter`, `text-transform: uppercase`, `letter-spacing: 0.18em`, `font-size: 11px`, color `#8A7E6E`.
- **Color tokens.**
  - `--bg`           `#F4EFE8`  (default surface)
  - `--bg-alt`       `#F8F5EE`  (alt section)
  - `--bg-card`      `#EFE8DC`  (card / inset on cream)
  - `--ink`          `#1B1815`  (primary text + dark surfaces)
  - `--ink-soft`     `#3A332C`  (body text)
  - `--ink-muted`    `#6B5F52`  (secondary)
  - `--ink-faint`    `#8A7E6E`  (eyebrow / footer body)
  - `--rule`         `#D6CCBC`  (hairline)
  - `--accent`       `#B89B7E`  (brass — used on dark backgrounds only)
- **Buttons.** Outlined rectangle, 1px border in `--ink`, ~52px tall, label in tracked uppercase Inter 12–13px. On dark backgrounds the button is filled `--accent` with `--ink` text.
- **Imagery.** Mocks show grey placeholder rectangles with tiny "DR. LEE PHOTO", "BEFORE", "AFTER", "CASE 1" labels — we'll mirror this with a reusable `<Placeholder>` slot so real photography can drop in later.
- **Hairlines, not borders.** Sections separate with a single 1px `--rule` line, not heavy boxes.
- **Motion budget.** Minimal: subtle fade-up on scroll for headings/cards, smooth color transition on links/buttons. No parallax, no carousels by default.

---

## 2. Information Architecture

Routes (Astro file → URL):

| File | URL | Mock |
|---|---|---|
| `src/pages/index.astro` | `/` | `01_home` |
| `src/pages/experience.astro` | `/experience` | `02_experience` |
| `src/pages/urgent-care.astro` | `/urgent-care` | `03_emergency` |
| `src/pages/veneers.astro` | `/veneers` | `04_veneers` |
| `src/pages/implants.astro` | `/implants` | `05_implants` |
| `src/pages/invisalign.astro` | `/invisalign` | `06_invisalign` |
| `src/pages/botox.astro` | `/botox` | `07_botox` |
| `src/pages/preventive-care.astro` | `/preventive-care` | `08_preventive` |
| `src/pages/restorative.astro` | `/restorative` | `09_restorative` |
| `src/pages/family-care.astro` | `/family-care` | `10_family` |
| `src/pages/teeth-whitening.astro` | `/teeth-whitening` | `11_whitening` |
| `src/pages/insurance.astro` | `/insurance` | `12_insurance` |
| `src/pages/ko/index.astro` | `/ko` | (Korean home) |
| `src/pages/ko/[…].astro` | `/ko/<page>` | Korean equivalents of every English route |

Header nav (mock, in order, condensed): `ABOUT  SERVICES  EXPERIENCE  INSURANCE  EMERGENCY` + right-aligned **`EN / 한국어`** language toggle + `BOOK A CONSULTATION` outline button. `SERVICES` is a hover/click flyout listing the eight services; `ABOUT` jumps to the team / philosophy section on home.

Footer: 4 columns — **MEMI brand block** (logo + Closter NJ + Korean & English · 한국어 상담 가능 + "Formerly Glow Dental"), **Services**, **Practice** (Experience, Team, Insurance, NYC Opening 2027), **Contact** (Book, address, IG handle). The language toggle also appears once at the bottom of the footer brand block for users who scroll past the header.

---

## 3. Component Inventory

Astro components (presentational, no JS):

- `Layout.astro` — html shell, `<head>` (meta, fonts, favicon), `<Header>`, `<slot/>`, `<Footer>`.
- `Header.astro` — sticky cream bar, hairline bottom, logo wordmark, nav, CTA button.
- `Footer.astro` — dark band.
- `Section.astro` — wraps a section; props `tone="default"|"alt"|"dark"`, `divider={true|false}`, max-width container.
- `Eyebrow.astro` — small-caps label.
- `Heading.astro` — H1/H2 with optional italic clause prop (renders the second visual line in italics).
- `Prose.astro` — body paragraph wrapper with measure cap (~62ch).
- `Button.astro` — `variant="outline"|"solid"`, optional href.
- `Rule.astro` — 1px hairline.
- `Placeholder.astro` — grey image stand-in with label slot (for mocks).
- `ServiceRow.astro` — the long stacked-row services list on the home page (label + title + body).
- `BeforeAfter.astro` — vertical pair of placeholders with `BEFORE` / `AFTER` mid-labels and `CASE n` end-cap (used on Veneers, Implants, Invisalign).
- `TeamCard.astro` — wide row: photo placeholder right, name + title + bio left.
- `TimelineEntry.astro` — 3-up year/place/body block (home "Our Journey").
- `PillarCard.astro` — 3-up patient-focused / evidence-based / refined-care.
- `DifferenceCard.astro` — eyebrow label + bold title + body, used in 6-up grid on Experience page.
- `Quote.astro` — centered italic pull quote with attribution underline.
- `CTA.astro` — centered closing block (italic line, body, button).
- `LanguageToggle.astro` — pill of two segments `EN | 한국어`, current locale highlighted, the other links to the matching page in the other locale (e.g. `/veneers` ⇄ `/ko/veneers`). Sits in the header (right of nav, before the CTA) and once in the footer brand block. Pure server-rendered — locale comes from the page's frontmatter, no JS needed for the toggle itself.

Svelte components (interactive):

- `NavMenu.svelte` — mobile drawer + services flyout for desktop. Hydrates with `client:load`. Receives `locale` and `dict` props so its labels (About, Services, Experience, Insurance, Emergency, Book a Consultation) localize too. The mobile drawer also surfaces the language toggle as its first item.
- `Reveal.svelte` — IntersectionObserver-based fade/translate-up wrapper for headings & cards. `client:visible`.

Everything else is static Astro — no JS shipped to those routes.

---

## 4. Page-by-Page Build Notes

Content for every page is verbatim from `website draft1.pdf` (already extracted). I will preserve "fi" / "fl" ligatures the PDF dropped (e.g., "re ned" → "refined", "certi ed" → "certified", "con dent" → "confident", "  uoride" → "fluoride", "  gures" → "figures") — these are extraction artifacts, not author intent.

### 4.1 Home (`/`)
1. **Hero** — eyebrow `MEMI DENTAL · CLOSTER, NJ · FORMERLY GLOW DENTAL`. H1 "Where Every Smile *Finds Its Home.*". Sub-line in eyebrow style. Italic divider tagline `Fine Dentistry · Personalized Care · Lasting Beauty`. Body para 1. **Inset box** (italic, lighter cream) Glow Dental transition message. Body para 2. Outline button "Book a Consultation".
2. **Philosophy** — eyebrow `OUR PHILOSOPHY`. H2 "Quality dentistry should be *precise, honest, and deeply personal.*". Lead body. Three `PillarCard` columns — Patient-Focused / Evidence-Based / Refined Care.
3. **Services** — eyebrow `OUR SERVICES`. H2 "Comprehensive Dental Care in New Jersey *— All Under One Roof*". Intro body. Then 9 stacked `ServiceRow` items (cosmetic, implants, invisalign, botox, crown & bridge, whitening, preventive, emergency, family) inside a card block on alt-tone background, each row separated by a hairline.
4. **Team** — eyebrow `OUR TEAM`. H2 "Meet Our *Dental Team in NJ*". Three `TeamCard` rows for Dr. Junho Lee, Dr. Jihye Park, Dr. Clara Park.
5. **Insurance & Payment** — eyebrow `INSURANCE & PAYMENT`. H2 "Dental Insurance & *Flexible Payment Plans* in NJ". Body. Two stacked outlined cards: MEMI In-House Dental Plan + Dental Insurance & Financing.
6. **Our Journey** — eyebrow `OUR JOURNEY`. H2 "From Seoul to New Jersey, USA *— A Global Standard of Care*". Three `TimelineEntry` columns, last one tagged "Opening Soon".
7. **Final CTA** — H2 "Ready to find *your smile's home?*" + tagline + body + outline button.

### 4.2 Experience (`/experience`)
1. **Hero** (cream) — eyebrow, H1 "This is not your typical dentist's office. *This is something else.*", lead inset (italic), body para.
2. **Core Statements** — eyebrow `CORE PRINCIPLES`. H2 "Elevated care. *Genuine warmth.* Without exception." Then 4 stacked rows: huge faded `01`/`02`/`03`/`04` numeral, title, body. Hairlines between.
3. **Central Quote** — `Quote` component, full bleed cream.
4. **MEMI Difference (6 cards)** — eyebrow `THE MEMI DIFFERENCE`, H2 "Why patients travel from across *New York and New Jersey* to see us.", 6 `DifferenceCard`s in a single stacked card panel (alt cream).
5. **Closing CTA** — H2 "Come and feel *the difference yourself.*" + body + button "Begin Your Experience".

### 4.3 Urgent / Emergency (`/urgent-care`)
1. **Dark hero band** — eyebrow `URGENT CARE · CLOSTER, NJ · SAME-DAY APPOINTMENTS` (in `--ink-faint`), H1 white "Emergency Dentist in Closter, NJ *— We're Here When You Need Us Most*", urgent body, **brass solid CTA** "Call Now — Same-Day Appointments Available".
2. **Cream section** — eyebrow `DENTAL EMERGENCIES WE TREAT`. H2 "We treat all dental emergencies *with precision and calm.*" Then 5 stacked H3/body rows: Tooth Pain, Root Canal, Broken/Fractured, Wisdom Tooth, Korean-Speaking Team.
3. **Mid call box** — small inset card (italic line, address line, brass arrow CTA "SAME-DAY APPOINTMENT →").
4. **Closing CTA** — H2 "Dental emergency? *We're ready.*" + body line + outline button.

### 4.4 Veneers (`/veneers`)
1. **Hero** — eyebrow `COSMETIC DENTISTRY · CLOSTER, NJ · BERGEN COUNTY`. H1 "Where Precision *Meets Artistry.*" + subline + body.
2. **Real patients. Real results.** — eyebrow `BEFORE & AFTER — VENEER CASES`. H2 "Real patients. *Real results.*" body. Then 5 `BeforeAfter` cases stacked.
3. **No-Prep / Smile Design / Ceramist** — eyebrow `NO-PREP VENEERS NJ`. H2 "Preserve What's Natural. *Transform What's Possible.*" Three stacked H3/body rows + a wide placeholder.
4. **Quote** — Dr. Lee educator quote.
5. **Closing CTA** — H2 "Ready to see your *new smile?*" + body + outline button "Book a Smile Consultation".

### 4.5 Implants (`/implants`)
1. **Hero** — eyebrow `IMPLANT DENTISTRY · CLOSTER, NJ · BERGEN COUNTY`. H1 "10,000+ Cases. *98.4% 10-Year Success Rate.*" Subline. Body.
2. **Before/after** — eyebrow `BEFORE & AFTER — IMPLANT CASES`. H2 "Precision outcomes. *Lasting results.*" 5 `BeforeAfter` stacks.
3. **Approach** — eyebrow `OUR APPROACH`. H2 "Evidence-Based. Minimally Invasive. *Renowned for Less Pain.*" Three stacked H3/body rows: 98.4% rate, Peer-Reviewed Publications, Educator.
4. **Implant procedures (alt cream card)** — eyebrow `IMPLANT PROCEDURES`. H2 "From simple to complex *— every case treated with equal precision.*" Four stacked rows in card.
5. **Closing CTA** — "The implant you deserve. *The precision you can trust.*" + body + outline button.

### 4.6 Invisalign (`/invisalign`)
1. Hero (cream) — eyebrow `ORTHODONTICS · CLOSTER, NJ · BERGEN COUNTY`. H1 "Invisalign in Closter, NJ *— Straighter Smiles, Discreetly Done.*" Sub. Body.
2. Before/After — H2 "Natural alignment. *Lasting results.*" 3 cases.
3. Specialist + Teens & Adults + Korean-Speaking — H2 "Dr. Jihye Park *— Your Invisalign Specialist in NJ*". Three stacked H3 rows. Wide placeholder.
4. Closing CTA — "Your straighter smile *starts here.*"

### 4.7 Botox (`/botox`)
1. Hero — eyebrow `AESTHETIC · CLOSTER, NJ · BERGEN COUNTY`. H1 "Dental Botox in Closter, NJ *— Aesthetic & Therapeutic Treatment.*"
2. Two H2/body rows: Cosmetic Botox NJ; Therapeutic Botox for TMJ & Teeth Grinding.
3. Closing CTA.

### 4.8 Preventive Care (`/preventive-care`)
1. Hero — eyebrow `PREVENTIVE · CLOSTER, NJ`. H1 "Preventive Dentistry in Closter, NJ *— Protect Your Smile for Life.*"
2. Three stacked H2/body rows: Custom Night Guards; Sleep Apnea Oral Appliance; Fluoride Treatment.
3. Closing CTA.

### 4.9 Restorative (`/restorative`)
1. Hero — eyebrow `RESTORATIVE · CLOSTER, NJ`. H1 "Restorative Dentistry in Closter, NJ *— Saving Your Smile, One Tooth at a Time.*"
2. Save Your Natural Tooth row.
3. Treatment Plan row + Dr. Lee quote.
4. World-class lab quality row.
5. Crowns & Bridges row.
6. Closing CTA.

### 4.10 Family Care (`/family-care`)
1. Hero — eyebrow `FAMILY · CLOSTER, NJ`. H1 "Family & Pediatric Dentistry in Closter, NJ *— Where Every Age Feels at Home.*"
2. Dental home for entire family.
3. Pediatric dentistry in Bergen County.
4. Comprehensive care for teens & adults.
5. Glow Dental Family — Now at MEMI Dental (alt cream block).
6. Closing CTA.

### 4.11 Whitening (`/teeth-whitening`)
1. Hero — eyebrow `AESTHETIC · CLOSTER, NJ`. H1 "Zoom Teeth Whitening *— A Brighter Smile in a Single Visit.*"
2. Why Professional row.
3. How It Works row + bulleted "What to expect" list (5 items).
4. Is Zoom Right for You row.
5. Closing CTA.

### 4.12 Insurance (`/insurance`)
1. Hero — eyebrow `INSURANCE & PAYMENT · CLOSTER, NJ`. H1 "Dental Insurance in NJ *— We Make Quality Care Accessible.*"
2. Most major plans row.
3. In-House Membership row.
4. Flexible payment + CareCredit row.
5. Korean & English billing team row.
6. Closing CTA.

---

## 5. Localization — English / Korean

Two locales, both first-class. The PDF was authored in English with a clear Korean audience (eyebrow has 한국어 상담 가능, every page mentions Korean-speaking staff, the IA already includes a `/ko` Korean page). The site needs a real toggle between them.

**Routing model: directory-based, fully static.**

- English at the root: `/`, `/veneers`, `/implants`, `/insurance`, …
- Korean at `/ko/`: `/ko`, `/ko/veneers`, `/ko/implants`, `/ko/insurance`, …
- The Korean routes mirror the English ones 1:1, so the toggle's "switch to Korean" link is mechanically the current path with `/ko` prepended (and vice-versa).
- This keeps every page statically rendered, gives Korean its own indexable URLs (better SEO than client-side translation), and avoids runtime locale negotiation.

**Why not `astro.config.mjs` `i18n` config?** Astro's built-in `i18n` is fine but adds prefix-strategy decisions. For a 2-locale, 12-page site, mirrored directories are simpler, more legible, and don't require config gymnastics.

**Dictionary layout.**

- `src/i18n/en.ts` and `src/i18n/ko.ts` export typed `Dictionary` objects.
- Two scopes:
  1. **Chrome strings** (header nav, footer headings, button labels, eyebrow phrases shared across pages) — live in the dictionaries.
  2. **Page body copy** (hero paragraphs, service descriptions, etc.) — lives inline in each page file. We don't pretend to be a CMS; English pages stay English, Korean pages have their own Korean copy in `src/pages/ko/*.astro`.
- `src/i18n/index.ts` exports `useT(locale)` returning `t("nav.book")` etc., plus `otherLocale(locale)` and `localizedPath(path, locale)` helpers used by the toggle.

**`Layout.astro` accepts a `locale` prop.** Each page passes `locale="en"` or `locale="ko"`. `Layout` sets `<html lang={locale}>`, picks the chrome dictionary, and threads it down to `Header`/`Footer`/`NavMenu`/`LanguageToggle`. Adding `locale` to the Layout prop is the only API change pages have to absorb.

**`LanguageToggle.astro` placement & behavior.**

- Header: between the nav group and the `Book a Consultation` CTA.
- Footer: bottom of the brand block.
- Mobile: first item inside the drawer, before the nav links.
- Visual: two short segments separated by a hairline divider — `EN  |  한국어`. Active locale is `--ink`, inactive is `--ink-faint` and is a real `<a>` to the mirrored path.
- For Korean pages, fonts add **Noto Sans KR** as a body fallback so Hangul renders cleanly (Inter has no Korean glyphs).

**SEO.** Each `<head>` includes:
- `<link rel="alternate" hreflang="en" href="…">`
- `<link rel="alternate" hreflang="ko" href="/ko…">`
- `<link rel="alternate" hreflang="x-default" href="…">` (English).
This is a small `Head.astro` partial included by `Layout.astro`.

**Korean copy source.** v1 ships with the **chrome translated and the home page translated**. The other 11 Korean routes render with translated chrome + an English-fallback body marked with a `<p class="lang-note">번역 진행 중 — Translation in progress</p>` notice, so the toggle works on every page from day one without faking translations we don't have. Each page can be filled in as Dr. Lee provides Korean copy.

---

## 6. Tech Setup

```
npm create astro@latest -- --template minimal --typescript strict --no-install --no-git .
npx astro add svelte
npm i
```

- TypeScript strict on.
- Global CSS in `src/styles/global.css` with the tokens above + minimal reset.
- Fonts via Google Fonts `<link rel="preconnect">` in `Layout.astro` (Cormorant Garamond 400/500/600 + italics; Inter 400/500; Noto Sans KR 400/500 for Korean fallback).
- No client JS by default; only `NavMenu.svelte` (`client:load`) and `Reveal.svelte` (`client:visible`). Reveal can be skipped if it adds complexity — the design works fully static.
- Per-page `<head>` `title` and `description` from each page's META DATA block in the PDF (Korean pages get translated meta).
- Build: `npm run build`. Verify with `npm run dev` on `http://localhost:4321`.

---

## 7. Build Order

1. Scaffold + global styles + tokens + fonts.
2. `Layout`, `Header`, `Footer` — verify on a stub home page.
3. Primitive components: `Section`, `Eyebrow`, `Heading`, `Prose`, `Button`, `Rule`, `Placeholder`, `Quote`.
4. Composite components: `ServiceRow`, `TeamCard`, `PillarCard`, `TimelineEntry`, `DifferenceCard`, `BeforeAfter`, `CTA`.
5. Home page (most components live here — proves the system).
6. Remaining 11 pages, fastest to slowest: emergency → botox → whitening → preventive-care → invisalign → family-care → restorative → insurance → veneers → implants → experience.
7. **Localization layer:** dictionaries (`en.ts`, `ko.ts`), `LanguageToggle.astro`, `useT` / `otherLocale` / `localizedPath` helpers, Noto Sans KR font load, `Layout` accepts `locale`, `hreflang` head tags.
8. **Korean routes:** mirror all 12 paths under `/ko/*.astro`. Translate chrome and home; other pages render translated chrome + "Translation in progress" notice + English fallback body.
9. Mobile sweep (`< 720px`): single column, smaller display sizes, drawer nav (drawer surfaces toggle as first item).
10. Build, then dev-serve, then click through every route in both locales.

---

## 8. Out of Scope (v1)

- Real photography (placeholders only).
- Real booking integration (CTA buttons are `<a>` to `#book` for now).
- Full Korean translations of all 11 non-home pages — chrome translates, body renders with a translation-in-progress notice until copy is supplied.
- Auto-redirect by `Accept-Language` — users opt in via the toggle, which keeps URLs predictable and prevents accidental locale flips.
- CMS — content stays inline in `.astro` files; refactor to content collections later if it grows.
