// Builds a self-contained preview copy of dist/ in preview/ for the claude.ai artifact viewer:
// - root-absolute links (/img/x.png, /academy/) become relative (../img/x.png, ../academy/index.html)
// - links to pages that are not built yet go to soon.html
// - the Heebo font files are inlined into the CSS (the viewer only loads fonts from data: URIs)
// Usage: npx astro build && node tools/preview.mjs
import fs from 'node:fs';
import path from 'node:path';

const DIST = 'dist', OUT = 'preview';
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(DIST, OUT, { recursive: true });

// the viewer reserves names starting with "_": serve Astro's bundle folder as assets/
fs.renameSync(path.join(OUT, '_astro'), path.join(OUT, 'assets'));
for (const f of fs.readdirSync(path.join(OUT, 'assets')).filter((f) => f.startsWith('_')))
  fs.renameSync(path.join(OUT, 'assets', f), path.join(OUT, 'assets', f.replace(/^_+/, '')));
for (const f of fs.readdirSync(OUT, { recursive: true }).map(String).filter((f) => /\.(html|css|js)$/.test(f))) {
  const p = path.join(OUT, f);
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replaceAll('/_astro/', '/assets/').replace(/\/assets\/_+/g, '/assets/'));
}
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  return e.isDirectory() ? walk(p) : [p];
});
const files = walk(OUT);
const exists = (rel) => fs.existsSync(path.join(OUT, rel));

// inline fonts into css
for (const f of files.filter((f) => f.endsWith('.css'))) {
  let css = fs.readFileSync(f, 'utf8');
  css = css.replace(/url\((\/assets\/[^)]+\.woff2)\)/g, (m, u) => {
    // only Hebrew + Latin are needed for this site; drop the other subsets to keep files small
    if (!/heebo-(hebrew|latin)-wght/.test(u)) return m;
    const b = fs.readFileSync(path.join(OUT, u)).toString('base64');
    return `url(data:font/woff2;base64,${b})`;
  });
  css = css.replace(/url\((\/[^)]+)\)/g, (m, u) => `url(${path.relative(path.dirname(f), path.join(OUT, u))})`);
  fs.writeFileSync(f, css);
}
for (const f of files.filter((f) => /heebo-(hebrew|latin)-wght/.test(f))) fs.rmSync(f);

// soon page
fs.writeFileSync(path.join(OUT, 'soon.html'), `<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>בבנייה</title>
<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#EDE8DF;color:#1C2B3D;font:18px/1.6 system-ui,sans-serif;text-align:center;padding:24px}a{display:inline-block;margin-top:18px;background:#E1A730;color:#1C2B3D;font-weight:800;padding:12px 24px;border-radius:999px;text-decoration:none}</style></head>
<body><div><h1>העמוד הזה ייבנה בשלב הבא</h1><p>זו תצוגה מקדימה של האתר בזמן הבנייה.</p><a href="index.html">חזרה לדף הבית</a></div></body></html>`);

// relative links in html
for (const f of files.filter((f) => f.endsWith('.html'))) {
  const dir = path.dirname(f);
  const rel = (to) => path.relative(dir, path.join(OUT, to)) || '.';
  let html = fs.readFileSync(f, 'utf8');
  html = html.replace(/(href|src|poster|data-[a-z-]+)="\/(?!\/)([^"#?]*)([#?][^"]*)?"/g, (m, attr, p, tail = '') => {
    let target = p;
    if (target === '' || target.endsWith('/')) target += 'index.html';
    if (!exists(target)) target = 'soon.html';
    return `${attr}="${rel(target)}${tail}"`;
  });
  if (!html.includes('claude:search')) html = html.replace('</title>', '</title><meta name="claude:search" content="Preview of a Hebrew right-to-left website for an engineering academy that sells construction courses. Visitors watch an opening animation, read about the founder and browse courses shown as building floors, with reviews and course pages.">');
  fs.writeFileSync(f, html);
}
console.log('preview ready:', walk(OUT).length, 'files');
