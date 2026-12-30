# Maraga 2027 — site redesign

A React rebuild of [davidmaraga.com](https://www.davidmaraga.com) with a modern editorial look and motion design.

**Stack:** Vite · React 19 · TypeScript · Tailwind CSS v4 · Motion (Framer Motion) · React Router · Lenis

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
```

## Structure

```
src/
  App.tsx              Router, layered page transitions, footer reveal, smooth scroll
  data/                All site copy: pillars, timeline, stats, videos, press statements
    issues.ts          The ten national problems and their fixes
    counties/          A profile and plan for each of the 47 counties (part1–3), joined to the map in index.ts
    kenya.ts           Map projection, border, county positions
  lib/                 Easings/variants, intro context, Lenis helpers, spotlight handler, site search, hash scroll
  components/          Intro (first-visit loader), Cursor, Navbar, Footer, Button, RollText,
                       SplitText, Reveal, Counter, Marquee, ScrollQuote, VolunteerForm, PressCard,
                       KenyaMap, CommandPalette, MiniTemple, DraftNote…
  sections/home/       Home page sections
  pages/               Home, About, Issues, Pillars, Counties, County, Press, Join, NotFound
```

## Motion

- **Intro** (first visit per session): sun rises over the hills, slogan cycles, counter to 100, then green and red
  panels lift to reveal the hero. Entrance animations wait for it via `useIntroDone()`.
- **Variable type:** Bricolage Grotesque's weight and width axes animate — headings swell from thin/condensed as
  they rise in; hero letters flex on hover.
- **Home:** hero with pointer-driven depth layers, a trailing glow and a Mount Kenya / acacia skyline in parallax;
  two-row ticker that skews with scroll speed; pinned Reset → Restore → Rebuild story where the sun rises with scroll;
  framed photo that expands to full-bleed; pinned "temple" where the five pillars rise from the Constitution and the
  Harambee roof lowers onto them (tap a pillar to inspect it); shared-layout video player; scroll-lit quote;
  interactive map of the 47 counties whose "Volunteer here" button pre-fills the form's county.
- **Issues page (`/issues`):** ten pinned cards. Each opens on the problem, with the campaign's own figure and quote;
  scrolling grows a green circle out of the "Fix it" button until the fix and its three commitments cover the card.
  The home page previews it as a list where each problem is struck through and rolls over to its fix.
- **Counties (`/counties`):** search and region filters, with the map dimming counties that don't match.
- **County pages (`/counties/:slug`):** the map zooms in on the county; what powers it; its challenges set against
  the plan, each point tagged with its pillar; a small temple lighting the pillars it draws on; the national issues
  it tackles; neighbouring counties and previous/next by county code.
- **Search:** ⌘K / Ctrl K, `/` or the navbar button opens a palette over pages, counties, issues, pillars and statements.
- **Pillars page:** a small temple in the sidebar whose columns fill as you read each pillar; each pillar links to
  the issues it fixes and shows how many county plans use it.
- **About:** pinned horizontal timeline driven by vertical scroll.
- **Everywhere:** layered page transitions that show the destination name; footer revealed from beneath the page;
  cursor follower with contextual labels (`data-cursor="Play"`); rolling button labels; pointer spotlight on cards.
- Everything honours `prefers-reduced-motion`: no intro, no cursor follower, no Lenis, ticker and transforms paused.

## Before going live

- **Images** are hotlinked from the live campaign site (`src/data/site.ts`), which has already moved files once
  (the old `/DAVID.jpeg` and `/MARAGA.jpg` paths now 404). Copy them into `public/` and update the paths. Resize the
  portrait (`IMG_2052.jpg`, 3932×5898, ~4 MB) to about 1200px wide first.
- **Volunteer form** isn't connected to anything yet. Wire up `onSubmit` in `src/components/VolunteerForm.tsx`.
  The current site also asks for constituency, ward and polling station and uses reCAPTCHA.
- **Press statements** link to the full text on the current site. Add `/press/:slug` pages to move that content over.
- **New copy to review:** the pillar summaries, the timeline years, the Reset/Restore/Rebuild step copy, the
  Kiswahili values row, the "Get involved" points and the CTA lines are new wording based on the current site and
  press statements. So are the Kiswahili labels in the pillars temple and counties map (Harambee, Jamhuri ya Kenya,
  Katiba ya Kenya, Kutoka pwani hadi ziwani, Kaunti, Bahari Hindi). Have the campaign confirm them.
- **Counties map** (`src/data/kenya.ts`) is illustrative: the border and county positions are approximate, and the
  lines between counties are decorative, not real boundaries. The 290 constituencies and 1,450 wards figures should
  be checked against the IEBC's current numbers.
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
