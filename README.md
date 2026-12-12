# Yuval Engineering · אקדמיית קליבר — website

Static site built with Astro (Node 22).

```
npm install
npx astro build          # -> dist/
node tools/preview.mjs   # -> preview/ (relative links + inlined fonts, for the claude.ai preview)
```

- Data: `src/data/site.js`, `src/data/courses.js`
- Layout: `src/layouts/Base.astro`; styles: `src/styles/global.css`
- Spec: approved sketches in the project's `brainstorm/` folder; decisions in the project definition doc.
- Content in `[brackets]` is a placeholder until the real text, media, prices and links arrive.
- Opening animation (v4, the way tidhar.co.il does it): `public/video/intro.mp4` (1920x1080, computers) and
  `intro-m.mp4` (1080x1920, phones), 4.3 s, 3D blueprint to logo; its last frame is the flat logo, then
  `src/components/Intro.astro` joins Caliber and flies both to the header. Once per visit, click/Esc skips,
  `?nointro` skips it.

## Student chat screenshots (private)

The homepage reviews (`src/components/ChatReviews.astro`) are original chat screenshots from students.
They are **not in this repository**: it is public, and every student must agree to publication first.
Copy them in before building a preview:

```
node tools/sync-private.mjs [folder]   # default: the project files folder copy/testimonials/full
```

This writes `public/img/reviews/*.webp` and `src/data/private/chat-reviews.json` (both git-ignored).
Without them the strip shows placeholder cards. Do not deploy a build that includes them until every
student has agreed.
