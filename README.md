# Maraga 2027 site

A React rebuild of [davidmaraga.com](https://www.davidmaraga.com): plain, fast and built around what a voter comes
for (who he is, what he will do, what it means for their county, how to help).

**Stack:** Vite · React 19 · TypeScript · Tailwind CSS v4 · React Router

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
```

## Structure

```
src/
  App.tsx              Router, navbar, footer
  data/                All site copy: pillars, timeline, videos, press statements
    issues.ts          The ten national problems and their fixes
    counties/          A profile and plan for each of the 47 counties (part1–3), joined to the map in index.ts
    kenya.ts           Map projection, border, county positions
  lib/                 Scroll helpers, site search, hash scroll
  components/          Navbar, Footer, Button, Eyebrow, PageHeader, CTASection, VolunteerForm, PressCard,
                       KenyaMap, CommandPalette, FlagRule, DraftNote
  sections/home/       Home page sections
  pages/               Home, About, Issues, Pillars, Counties, County, Press, Join, NotFound
```

## Pages

- **Home:** split hero (slogan, join and donate, days to election day, full-height portrait) and three ways in
  (plan, county, volunteer); his record in three numbers; what Reset, Restore and Rebuild commit to; the ten issues as a problem / fix table; the
  five pillars; a county picker with map; latest statements; videos; the volunteer form.
- **Issues (`/issues`):** each issue shows the problem (with the campaign's figure and quote) beside the plan
  (three commitments, the pillar it belongs to, source statements). Linkable as `/issues#debt`.
- **Pillars (`/pillars`):** each pillar, what it covers, the issues it fixes and how many county plans use it.
- **Counties (`/counties`, `/counties/:slug`):** search and region filters; each county page sets what needs fixing
  against the plan for that county, with neighbours and previous/next.
- **Search:** ⌘K / Ctrl K, `/` or the navbar button searches pages, counties, issues, pillars and statements.

## Design rules

- No animation library. The only movement is colour change on hover and native smooth scrolling to anchors
  (off under `prefers-reduced-motion`).
- One typeface (Bricolage Grotesque), white and light-grey surfaces, dark green for structure, red for Donate, "the problem"
  and the flag-coloured Reset / Restore / Rebuild band.
- Headings are one colour. Corners are 6–8px. Lists use hairline rules, not cards, unless the item is a link target.
- The v2 showpieces (pinned pillars temple, pinned issue cards, intro loader) are in git history at `6cc2227`.

## Before going live

- **Images** are hotlinked from the live campaign site (`src/data/site.ts`), which has already moved files once
  (the old `/DAVID.jpeg` and `/MARAGA.jpg` paths now 404). Copy them into `public/` and update the paths. Resize the
  portrait (`IMG_2052.jpg`, 3932×5898, ~4 MB) to about 1200px wide first.
- **Volunteer form** isn't connected to anything yet. Wire up `onSubmit` in `src/components/VolunteerForm.tsx`.
  The current site also asks for constituency, ward and polling station and uses reCAPTCHA.
- **Press statements** link to the full text on the current site. Add `/press/:slug` pages to move that content over.
- **New copy to review:** the pillar summaries, the timeline years, the hero line and the three Reset/Restore/Rebuild
  lines on the home page, the "Get involved" points and the CTA lines are new wording based on the current
  site and press statements. Have the campaign confirm them.
- **Counties map** (`src/data/kenya.ts`) is illustrative: the border and county positions are approximate.
- **Full-bleed photo:** the podium shot is 2048px wide. That's fine for most screens, but use a larger original
  if one exists for very wide displays.
- **Draft copy:** while running `npm run dev`, dashed "Draft (dev only)" notes mark copy the campaign must sign off.
  They don't render in production builds. In short:
  - The **issue problems, quotes and figures** come from the campaign's statements; the **fixes and commitments**
    are new wording.
  - All 47 **county profiles** are new, written from general public knowledge with no statistics, named people,
    parties or communities. Every one needs local review. Specific claims worth checking first:
    - *Headquarters:* Taita/Taveta is listed as Mwatate (Wundanyi is often given); Tharaka-Nithi as Kathwana (Chuka is
      often treated as the real one); Laikipia as Rumuruti.
    - *Coast and east:* Kwale's mineral sands mining may have wound down around 2024; Wajir's gums and resins; Embu's
      Tana dams sit on its borders; Kitui's limestone and beekeeping; Lamu fishers' compensation for the port; the
      Embu plan's reference to muguka bans.
    - *Rift Valley:* Turkwel Gorge placed in West Pokot; the Turkana plan item on working with Ethiopia over Lake
      Turkana's waters is diplomatically sensitive; Bomet's Nyangores River; Laikipia's Ewaso Ng'iro and Nanyuki
      horticulture; Kericho's tea-plucking machines (politically charged); banditry closing schools in the Kerio
      Valley and rising lakes flooding schools in Baringo; "mathenge" as the name for Prosopis.
    - *West, Nyanza, Central, Nairobi:* Bungoma's Nabuyole Falls, the Webuye paper mill and "fake fertiliser";
      Nyamira's Manga Ridge; tea in Vihiga; Murang'a's water supply to Nairobi; Yala Swamp in Siaya (sensitive);
      gold in Kakamega and Migori (kept general); Homa Bay deliberately doesn't mention HIV.
- **SPA hosting:** configure the host to serve `index.html` for unknown paths so deep links like `/pillars` and `/counties/kisumu` work.
