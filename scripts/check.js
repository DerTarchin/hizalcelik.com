// Finds mistakes that wouldn't stop the build: missing files, broken references, leftovers.
import fs from 'node:fs';
import path from 'node:path';
import { directoryFile, mediaDir, projectDir, readJson, root } from './lib.js';

const errors = [];
const warnings = [];
const directory = readJson(directoryFile);
// Like fs.existsSync, but "a.JPG" isn't "a.jpg". Macs don't care, the live site does.
const folders = new Map();
function exists(file) {
  const folder = path.dirname(file);
  if (!folders.has(folder)) folders.set(folder, new Set(fs.existsSync(folder) ? fs.readdirSync(folder) : []));
  return folders.get(folder).has(path.basename(file)) && (folder === root || exists(folder));
}
const media = (...parts) => exists(path.join(mediaDir, ...parts));
const featured = new Set(Object.values(directory.gallery).flatMap((list) => list.split(', ')));
const ids = fs.readdirSync(path.join(root, 'src/projects')).filter((id) => fs.existsSync(path.join(projectDir(id), 'index.jsx')));

for (const [id, work] of Object.entries(directory.work)) {
  const at = `directory.json, ${id}`;
  for (const key of ['page', 'title', 'info', 'year', 'tags']) {
    if (key === 'page' ? ids.includes(id) && !work.page : ids.includes(id) && !work[key]) errors.push(`${at}: no "${key}"`);
  }
  if (!ids.includes(id) && !work.url && !work.dirignore && !work.group) errors.push(`${at}: no page in src/projects and no "url"`);
  const known = [work.tags, work.meta].filter(Boolean).flatMap((list) => list.split(', ')).concat(work.course ?? work.courses ?? []);
  for (const item of work.group ?? []) {
    for (const tag of item.only ?? []) {
      if (!known.includes(tag)) errors.push(`${at}: "${item.title}" has only "${tag}", which isn't in the project's tags, meta or courses`);
    }
  }
  if (!work.dirignore) {
    for (const tile of work.group ?? [{ id, ...work }]) {
      const thumb = tile.thumb ?? `${tile.id ?? id}.jpg`;
      for (const folder of ['thumb', 'thumb-s']) if (!media(folder, thumb)) errors.push(`${at}: missing ${folder}/${thumb}`);
      const video = [1, true].includes(tile.thumb_vid) ? `${tile.id ?? id}.mp4` : tile.thumb_vid;
      if (video && !media('thumb', video)) errors.push(`${at}: missing thumb/${video}`);
    }
  }
  for (const img of (featured.has(id) && work.img) || []) {
    for (const size of ['l', 'm', 's', 'xs']) if (!media(`gallery-${size}`, img)) errors.push(`${at}: missing gallery-${size}/${img}`);
  }
}

for (const [category, list] of Object.entries(directory.gallery)) {
  for (const id of list.split(', ')) {
    if (!directory.work[id]) errors.push(`directory.json, gallery "${category}": no project "${id}"`);
    else if (!directory.work[id].img) errors.push(`directory.json, gallery "${category}": ${id} has no "img"`);
  }
}

for (const id of ids) {
  const at = `src/projects/${id}`;
  if (!directory.work[id]) errors.push(`${at}: not in data/directory.json`);
  const images = readJson(path.join(projectDir(id), 'images.json'), {});
  const source = fs.readFileSync(path.join(projectDir(id), 'index.jsx'), 'utf8');
  for (const [file, { size }] of Object.entries(images)) {
    const gif = file.endsWith('.gif');
    const video = file.endsWith('.mp4');
    if (!/^\d+x\d+$/.test(size)) errors.push(`${at}/images.json: ${file} has no size`);
    if (video) {
      const picture = file.replace('.mp4', '.jpg');
      for (const part of [file, `thumb/${picture}`, `thumb-xs/${picture}`]) {
        if (!media('indie', id, ...part.split('/'))) errors.push(`${at}: missing ${part}`);
      }
      continue;
    }
    for (const folder of gif ? ['', 'thumb-xs'] : ['full', 'thumb-2x', 'thumb', 'thumb-xs']) {
      if (!media('indie', id, folder, file)) (folder === 'thumb-xs' ? warnings : errors).push(`${at}: missing ${path.join(folder, file)}`);
    }
  }
  if (!media('share', `${id}.jpg`)) warnings.push(`${at}: no share card, so links to it show the general one (npm run card -- ${id})`);
  if (source.includes('TODO')) errors.push(`${at}: still has a TODO`);
  const anchors = new Set(Object.keys(images).map((file) => file.replace(/\.[^.]*$/, '')));
  for (const [, target] of source.matchAll(/<ImageLink image="([^"]+)"/g)) {
    if (!anchors.has(target)) warnings.push(`${at}: <ImageLink image="${target}"> points to no image`);
  }
  for (const [, file] of source.matchAll(/["'](\/(?:assets|photodata)\/[^"'?#]+)["'?#]/g)) {
    if (!exists(path.join(root, 'public', decodeURIComponent(file)))) warnings.push(`${at}: ${file} doesn't exist`);
  }
}

for (const message of warnings) console.log(`warning  ${message}`);
for (const message of errors) console.log(`ERROR    ${message}`);
console.log(`${ids.length} project pages: ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
