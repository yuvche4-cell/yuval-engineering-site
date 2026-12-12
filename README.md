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
- `public/video/intro.mp4`: opening animation v3, 0–12.3 s (icon assembled); the words, Caliber and the
  flight to the header run live in `src/components/Intro.astro`. `?nointro` skips it.
