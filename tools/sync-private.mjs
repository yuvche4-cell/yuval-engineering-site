// Copies the student chat screenshots into the working tree. They are never committed
// (see .gitignore): the repository is public and publication needs each student's consent.
//
//   node tools/sync-private.mjs [source folder]
//
// Source folder (default: the project files folder) holds the PNGs and alt-texts.md, which lists
// them in display order:  "1. some-name.png" followed by a line "alt: ...".
// Output: public/img/reviews/<name>.webp and src/data/private/chat-reviews.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const SRC = process.argv[2] || process.env.PRIVATE_REVIEWS_DIR || '/mnt/project-files/copy/testimonials/full';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMG_OUT = path.join(ROOT, 'public/img/reviews');
const DATA_OUT = path.join(ROOT, 'src/data/private');
// Screenshots that must never be used, whatever the list says.
const NEVER = [/bfb88b0c/i, /680694b1/i];

const md = fs.readFileSync(path.join(SRC, 'alt-texts.md'), 'utf8');
const entries = [...md.matchAll(/^\s*\d+\.\s+([\w.-]+\.png)\s*\r?\n\s*alt:\s*(.+?)\s*$/gm)]
  .map(([, file, alt]) => ({ file, alt }));
if (!entries.length) throw new Error(`No "N. file.png / alt: ..." entries in ${SRC}/alt-texts.md`);
for (const e of entries) if (NEVER.some((re) => re.test(e.file))) throw new Error(`${e.file} must never be published`);

fs.rmSync(IMG_OUT, { recursive: true, force: true });
fs.mkdirSync(IMG_OUT, { recursive: true });
fs.mkdirSync(DATA_OUT, { recursive: true });

const list = [];
for (const { file, alt } of entries) {
  const name = file.replace(/\.png$/i, '.webp');
  const info = await sharp(path.join(SRC, file)).webp({ quality: 86 }).toFile(path.join(IMG_OUT, name));
  list.push({ src: `/img/reviews/${name}`, w: info.width, h: info.height, alt });
}
fs.writeFileSync(path.join(DATA_OUT, 'chat-reviews.json'), JSON.stringify(list, null, 2) + '\n');
const kb = Math.round(fs.readdirSync(IMG_OUT).reduce((s, f) => s + fs.statSync(path.join(IMG_OUT, f)).size, 0) / 1024);
console.log(`${list.length} screenshots -> public/img/reviews/ (${kb} KB), list -> src/data/private/chat-reviews.json`);
