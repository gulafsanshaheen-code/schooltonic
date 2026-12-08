# School Tonic: homepage UI clone

This project rebuilds the homepage of parentsquare.com from scratch in React. It covers the front end only: layout, responsive behaviour, scroll animation and interactions. There is no backend. Every link points to an in-page `#anchor`, and nothing is sent anywhere.

> **Not affiliated with ParentSquare, Inc.** This is a UI study. Everything below is made up for this project:
>
> - the brand name ("School Tonic")
> - every line of copy
> - the district seals, testimonials, people and figures
>
> None of the original's logos, photos, video, product screenshots or licensed fonts are used.

## Run it

You need Node.js 20.19+ or 22.12+.

```powershell
npm.cmd install
npm.cmd run dev        # http://localhost:5178
npm.cmd run build      # production build in dist/
npm.cmd run preview    # serves dist/ at http://localhost:5179
npm.cmd run typecheck
```

`npm.cmd` is for Windows PowerShell with scripts disabled. Elsewhere, plain `npm` works.

`.npmrc` points npm at the Yarn mirror (`registry.yarnpkg.com`) because `registry.npmjs.org` is blocked on the PC this was built on. The mirror serves the same packages. Delete `.npmrc` on a machine where npmjs works.

## Deploy

`vercel.json` selects Vercel's Vite preset. When you import this repository into Vercel, no settings are needed: it runs `npm run build` and serves `dist/`.

## Stack

| Part | What |
| --- | --- |
| Build | Vite 8, TypeScript 7 (strict) |
| UI | React 19 |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`), plus component CSS in `src/styles/` |
| Motion | GSAP 3 with ScrollTrigger, through `@gsap/react` |
| Icons | lucide-react, plus hand-drawn SVG feature icons |
| Fonts | Sora (headings) and Inter (body), self-hosted variable fonts from Fontsource |

## What's on the page

Top to bottom, with the file that draws each part:

| Part | File |
| --- | --- |
| Announcement bar | `src/layout/AnnouncementBar.tsx` |
| Header with four mega-menus and a phone menu; it hides when you scroll down and comes back when you scroll up | `src/layout/Header.tsx`, `src/layout/NavPanel.tsx` |
| Hero, pinned while you scroll. The headline blurs out, the outcome tags and stats blur in, and the photo flies into one of the tags. | `src/sections/Hero.tsx` |
| Two side-by-side feature blocks with HTML/CSS mock-ups of a reach dashboard and an engagement chart | `src/sections/SplitFeature.tsx`, `src/sections/mockups/` |
| Scrolling strip of made-up district seals | `src/sections/Partners.tsx` |
| Testimonial carousel | `src/sections/Testimonials.tsx` |
| Tabs for each kind of user (leaders, teachers, families and others) with stacked photos | `src/sections/RoleTabs.tsx` |
| Use-case cards that snap as they scroll sideways | `src/sections/UseCases.tsx` |
| Platform features grid | `src/sections/PlatformFeatures.tsx` |
| Call-to-action card | `src/sections/Cta.tsx` |
| Resources | `src/sections/Resources.tsx` |
| Footer | `src/layout/Footer.tsx` |

## Changing the brand and words

| What to change | File |
| --- | --- |
| Brand and company name, announcement, menus, footer links, address, legal links, disclaimer | `src/content/site.ts` |
| All homepage copy, stats, testimonials, tabs and cards | `src/content/home.ts` |
| Photos (Unsplash ids) and their alt text | `src/content/photos.ts` |
| Logo mark | `src/components/Logo.tsx` |
| Browser-tab icon | `public/favicon.svg` |
| The made-up district seals | `src/components/DistrictSeals.tsx` |
| Colours, spacing and breakpoints (`@theme` and `:root`) | `src/styles/index.css` |
| Type scale (`.heading-*`), buttons, eyebrows and other shared pieces | `src/styles/components.css` |

## How it's built

- **Design tokens.** `@theme static` in `src/styles/index.css` replaces Tailwind's palette with five 11-step brand scales: green, pink, blue, orange and purple. In each scale, `light` is step 01, the base colour is step 06 and `dark` is step 10.
- **Breakpoints.** They are desktop-first, like the original's. `xs` is 461px, `sm` 561, `ph` 661, `md` 761, `tb` 861, `lg` 961, `xl` 1061 and `2xl` 1161. Use them with Tailwind's `max-*` variants: `max-md:` applies below 761px.
- **Component CSS.** Four files are imported into Tailwind's `components` layer in this order:
  1. `components.css`: shared pieces such as headings and buttons
  2. `header.css`
  3. `hero.css`
  4. `sections.css`

  Because of that order, a section's own rule beats a shared rule of equal specificity. Utility classes still override all four files. Keep the order if you add files.
- **Mock-ups.** The dashboard and chart are drawn on a 580-unit artboard and sized in container-query units (`u()` in `src/sections/mockups/scale.ts`). They scale as one picture at any width.
- **Hero animation.** It is one GSAP timeline, driven by the scroll position and pinned for two screen heights. Sizes and positions are measured again whenever the window is resized.
- **Reduced motion.** When the system's "reduce motion" setting is on:
  - the hero shows both panels stacked, with no pinning
  - the logo strip stops moving
  - smooth scrolling and transitions are switched off
- **Accessibility.**
  - A skip link goes straight to the content.
  - In the menus, Escape closes the menu and Tab stays inside it.
  - The tabs follow the WAI-ARIA tabs pattern: arrow keys, Home and End move between tabs.
  - Hidden carousel slides and tab panels are `inert`.
  - The carousel counter is announced to screen readers.
  - Every image has alt text or is marked as decorative.

## Photos and fonts

- **Photos** are free stand-ins from Unsplash, used under the Unsplash License. They load from `images.unsplash.com` at the size each slot needs. Replace them with your own photos before any real use. For example, the hero photo shows a small brand label on a backpack.
- **Fonts.** Sora and Inter are released under the SIL Open Font License. Sora stands in for the original's licensed heading font.

## Not included

- Any backend: no forms, sign-in, search or analytics.
- Pages other than the homepage.
- The cookie banner.

## `reference/`

This folder holds screenshots and measurements of the original site, used to compare the clone with it frame by frame. They are someone else's work, so `reference/` is listed in `.gitignore`. Keep it out of any repository or upload.
