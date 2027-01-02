// Creates a project page: its directory entry, its files and all its images.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';
import { checkId, directoryFile, fail, projectDir, readJson, root, writeDirectory, writeImages } from './lib.js';

const HELP = `
npm run new -- <project id> --title <title> --info <one line> --year <year> --tags <a, b> [options]

The id is the address: hizalcelik.com/<id>/

  --meta <a, b>          extra tags: in search and the footer, not in the homepage gallery
  --category <a, b>      shown at the top of the page, e.g. "Code, Art"
  --date <text>          shown at the top (default: the year), e.g. "Fall 2016"
  --tech <text>          "technologies used"; may contain [links](https://…)
  --images <folder>      images for the page (repeat for more folders or files)
  --thumb <image>        All Works tile
  --thumb-video <video>  plays in that tile
  --gallery <image>      homepage gallery image; repeat it: 3 for styles 1–4, 6 for style 5
  --style <1–5>          layout of the homepage gallery images (default 1)
  --feature <a, b>       homepage categories to appear in: code, design, art, video, photo
  --ai-assisted          AI helped make it (generated images, or AI-written code or designs)
  --doodle               a sketch or experiment, which All Works can hide
  --after <project id>   place in All Works (default: first)
`;

const text = { type: 'string' };
const many = { type: 'string', multiple: true, default: [] };
const { values: v, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    title: text, info: text, year: text, tags: text, meta: text, category: text, date: text, tech: text,
    images: many, thumb: text, 'thumb-video': text, gallery: many, style: text, feature: text,
    'ai-assisted': { type: 'boolean' }, doodle: { type: 'boolean' }, after: text, help: { type: 'boolean' },
  },
});
const [id] = positionals;
if (v.help || !id) {
  console.log(HELP);
  process.exit(v.help ? 0 : 1);
}

// Check everything first, so a typo doesn't leave half a project behind.
checkId(id);
const missing = ['title', 'info', 'year', 'tags'].filter((key) => !v[key]);
if (missing.length) fail(`Missing: ${missing.map((key) => `--${key}`).join(', ')}${HELP}`);
const directory = readJson(directoryFile);
if (directory.work[id]) fail(`"${id}" is already in data/directory.json.`);
if (fs.existsSync(projectDir(id))) fail(`src/projects/${id} already exists.`);
if (fs.existsSync(path.join(root, 'src/pages', `${id}.jsx`)) || ['search', 'about', 'directory', 'sitemap', 'dump', 'comingsoon', 'assets', 'photodata', 'build'].includes(id)) fail(`/${id}/ is already used by the site.`);
if (v.after && !directory.work[v.after]) fail(`--after: there is no project "${v.after}".`);
const list = (value) => value?.split(',').map((item) => item.trim()).filter(Boolean) ?? [];
const features = list(v.feature);
for (const category of features) if (!directory.gallery[category]) fail(`--feature: "${category}" is not one of ${Object.keys(directory.gallery).join(', ')}.`);
if (features.length && !v.gallery.length) fail('--feature needs --gallery images.');
const style = Number(v.style ?? 1);
if (![1, 2, 3, 4, 5].includes(style)) fail('--style is 1 to 5.');
const needed = style === 5 ? 6 : 3;
if (v.gallery.length && v.gallery.length !== needed) fail(`Style ${style} needs ${needed} --gallery images, not ${v.gallery.length}.`);
for (const file of [...v.images, ...v.gallery, v.thumb, v['thumb-video']]) if (file && !fs.existsSync(file)) fail(`Not found: ${file}`);

const year = /^\d{4}$/.test(v.year) ? Number(v.year) : v.year;
const header = [
  { ...(v.category && { category: list(v.category) }), date: [v.date ?? String(year)] },
  ...(v.tech ? [{ 'technologies used': v.tech }] : []),
];
const entry = {
  title: v.title,
  info: v.info,
  year,
  ...(v.gallery.length && { style, btn: 'View Project', img: v.gallery.map((_, i) => `${id}${i + 1}.jpg`) }),
  tags: list(v.tags).join(', '),
  ...(v.meta && { meta: list(v.meta).join(', ') }),
  ...(v['thumb-video'] && { thumb_vid: 1 }),
  ...(v['ai-assisted'] && { ai_assisted: 1 }),
  ...(v.doodle && { doodle: 1 }),
  page: { header },
};

fs.mkdirSync(projectDir(id), { recursive: true });
try {
  writeImages(id, {});
  const args = [
    ...v.images,
    ...(v.thumb ? ['--thumb', v.thumb] : []),
    ...(v['thumb-video'] ? ['--thumb-video', v['thumb-video']] : []),
    ...v.gallery.flatMap((file) => ['--gallery', file]),
  ];
  if (args.length) execFileSync(process.execPath, [path.join(import.meta.dirname, 'images.js'), id, ...args], { stdio: 'inherit' });
} catch {
  fs.rmSync(projectDir(id), { recursive: true });
  fail('Stopped: the images could not be processed. The project was not added.');
}

// Order in the directory is order on the All Works page.
const works = Object.entries(directory.work);
const after = v.after ?? works.filter(([key]) => key.startsWith('galleryend-')).at(-1)?.[0];
works.splice(works.findIndex(([key]) => key === after) + 1, 0, [id, entry]);
directory.work = Object.fromEntries(works);
for (const category of features) {
  const ids = directory.gallery[category].split(', ');
  const end = ids.findIndex((item) => item.startsWith('galleryend-'));
  ids.splice(end < 0 ? ids.length : end, 0, id);
  directory.gallery[category] = ids.join(', ');
}
writeDirectory(directory);

const [first, ...others] = Object.keys(readJson(path.join(projectDir(id), 'images.json')));
const used = [first && 'FullImage', others.length && 'GalleryCard'].filter(Boolean);
const grid = others.map((file) => `          '${file}',`).join('\n');
fs.writeFileSync(
  path.join(projectDir(id), 'index.jsx'),
  `${used.length ? `import { ${used.join(', ')} } from '@/components';\n\n` : ''}export default function Content() {
  return (
    <>
${first ? `      <FullImage image="${first}" spaced />\n` : ''}      <p>TODO: describe the project.</p>
${others.length ? `      <GalleryCard\n        images={[\n${grid}\n        ]}\n      >\n        <h3>TODO: title</h3>\n        <p>TODO: text</p>\n      </GalleryCard>\n` : ''}    </>
  );
}
`
);
console.log(`
Created /${id}/
  src/projects/${id}/index.jsx     the page (components: src/projects/README.md)
  src/projects/${id}/images.json   captions
  data/directory.json              title, tags and details
Next: npm run dev, then npm run check${v.thumb ? '' : `\nStill needed: npm run images -- ${id} --thumb <image>`}`);
