// Makes every size the site needs from original images. Originals are never changed.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';
import sharp from 'sharp';
import { checkId, fail, mediaDir, projectDir, readJson, writeImages } from './lib.js';

const HELP = `
npm run images -- <project id> [images or folders…] [options]

  images or folders     go on the project page: every size, plus an entry in
                        src/projects/<id>/images.json (existing captions are kept)
  --thumb <image>       the square tile on the All Works page
  --thumb-video <video> plays in that tile (still needs --thumb as a fallback)
  --gallery <image>     one homepage gallery image; repeat it for each, in order
  --force               replace images that already exist
`;

const inside = (width, height) => ({ width, height, fit: 'inside', withoutEnlargement: true });
const square = (size) => ({ width: size, height: size, fit: 'cover' });

// folder: [resize, JPEG quality]. 72 looks as good as the site's older images at about 60% of
// their size. The -xs versions are blurred placeholders, shown until the real image has loaded.
const PROJECT = {
  full: [inside(2000, 2000), 76],
  'thumb-2x': [inside(undefined, 400), 72],
  thumb: [inside(undefined, 200), 72],
  'thumb-s': [inside(undefined, 100), 72],
  'thumb-xs': [inside(undefined, 100), 10],
};
const GALLERY = {
  'gallery-l': [inside(2000, 2000), 76],
  'gallery-m': [inside(1200, 1200), 76],
  'gallery-s': [inside(800, 800), 76],
  'gallery-xs': [inside(500, 500), 10],
};
const TILE = { thumb: [square(500), 76], 'thumb-s': [square(256), 76] };

const IMAGE = /\.(jpe?g|png|gif|webp|tiff?|avif|heic|heif|mp4|mov|m4v)$/i;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    thumb: { type: 'string' },
    'thumb-video': { type: 'string' },
    gallery: { type: 'string', multiple: true, default: [] },
    force: { type: 'boolean' },
    help: { type: 'boolean' },
  },
});
const [id, ...sources] = positionals;
if (values.help || !id) {
  console.log(HELP);
  process.exit(values.help ? 0 : 1);
}
checkId(id);
if (!sources.length && !values.thumb && !values['thumb-video'] && !values.gallery.length) fail(`Nothing to do.${HELP}`);
if (sources.length && !fs.existsSync(projectDir(id))) fail(`There is no src/projects/${id} yet. Run: npm run new -- ${id} …`);

for (const file of [...sources, values.thumb, values['thumb-video'], ...values.gallery]) {
  if (file && !fs.existsSync(file)) fail(`Not found: ${file}`);
}

/** Width and height the way the image is meant to be seen, whichever way the camera was held. */
async function dimensions(source) {
  const { width, height, orientation = 1 } = await sharp(source).metadata();
  return orientation >= 5 ? { width: height, height: width } : { width, height };
}

/** Exact size of an "inside" version. sharp's own rounding can be a pixel off between versions. */
async function exactSize(source, box) {
  if (box.fit !== 'inside') return box;
  const { width, height } = await dimensions(source);
  const scale = Math.min(1, (box.width ?? Infinity) / width, (box.height ?? Infinity) / height);
  return { width: Math.round(width * scale), height: Math.round(height * scale), fit: 'fill' };
}

/** Writes one version. PNG stays PNG, everything else becomes JPEG. */
async function write(source, target, [resize, quality]) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const image = sharp(source).rotate().resize(await exactSize(source, resize));
  if (target.endsWith('.png')) await image.png({ palette: quality < 50, quality, compressionLevel: 9 }).toFile(target);
  else await image.flatten({ background: '#fff' }).jpeg({ quality, mozjpeg: true }).toFile(target);
}

const skip = (target) => fs.existsSync(target) && !values.force;

/** "My Photo (1).HEIC" → "my_photo_1.jpg" */
async function webName(file) {
  const { name, ext } = path.parse(file);
  const clean = name.normalize('NFKD').replace(/[^\w-]+/g, '_').replace(/^_+|_+$/g, '').toLowerCase();
  const type = ext.toLowerCase();
  if (['.gif', '.mp4', '.mov', '.m4v'].includes(type)) return clean + ((await isTransparent(file)) ? '.gif' : '.mp4');
  return clean + (type === '.png' ? type : '.jpg');
}

/** A GIF with see-through parts stays one: videos can't have those in every browser. */
const isTransparent = async (source) => /\.gif$/i.test(source) && !(await sharp(source, { animated: true }).stats()).isOpaque;

/** GIFs and videos become a silent, looping mp4, with its first frame as the placeholder. */
async function projectVideo(source, name) {
  const base = path.join(mediaDir, 'indie', id);
  const target = path.join(base, name);
  fs.mkdirSync(base, { recursive: true });
  const filter = "scale='trunc(min(1280,iw)/2)*2':-2:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p";
  const colours = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709'];
  const options = ['-an', '-vf', filter, '-c:v', 'libx264', '-crf', '27', '-preset', 'slow', ...colours, '-movflags', '+faststart'];
  let frame;
  try {
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', source, ...options, target], { stdio: 'inherit' });
    frame = execFileSync('ffmpeg', ['-v', 'error', '-i', target, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], { maxBuffer: 1e8 });
  } catch (error) {
    fail(error.code === 'ENOENT' ? 'GIFs and videos need ffmpeg: brew install ffmpeg' : `ffmpeg could not convert ${source}.`);
  }
  const { width, height } = await sharp(frame).metadata();
  const picture = name.replace('.mp4', '.jpg');
  await write(frame, path.join(base, 'thumb', picture), [inside(width, height), 72]);
  await write(frame, path.join(base, 'thumb-xs', picture), PROJECT['thumb-xs']);
  return `${width}x${height}`;
}

/** See-through GIFs keep their original file, with a tiny still as the placeholder. */
async function projectGif(source, name) {
  const base = path.join(mediaDir, 'indie', id);
  fs.mkdirSync(path.join(base, 'thumb-xs'), { recursive: true });
  fs.copyFileSync(source, path.join(base, name));
  await sharp(source).resize({ height: 25, withoutEnlargement: true }).gif({ colours: 16 }).toFile(path.join(base, 'thumb-xs', name));
  const { width, height } = await sharp(source).metadata();
  return `${width}x${height}`;
}

async function projectImage(source, name) {
  const base = path.join(mediaDir, 'indie', id);
  for (const [folder, recipe] of Object.entries(PROJECT)) await write(source, path.join(base, folder, name), recipe);
  const { width, height } = await sharp(path.join(base, 'full', name)).metadata();
  return `${width}x${height}`;
}

const kb = (file) => `${Math.round(fs.statSync(file).size / 1024)}KB`;

if (sources.length) {
  const files = sources.flatMap((source) =>
    fs.statSync(source).isDirectory()
      ? fs
          .readdirSync(source)
          .filter((file) => IMAGE.test(file) && !file.startsWith('.'))
          .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
          .map((file) => path.join(source, file))
      : [source]
  );
  if (!files.length) fail('No images found there.');

  // The name without extension is the image's anchor on the page, so it has to be unique.
  const byAnchor = new Map();
  for (const file of files) {
    const anchor = path.parse(await webName(file)).name;
    if (!anchor) fail(`Rename ${file}: its name has no usable characters.`);
    if (byAnchor.has(anchor)) fail(`${file} and ${byAnchor.get(anchor)} would both be called "${anchor}". Rename one.`);
    byAnchor.set(anchor, file);
  }

  const images = readJson(path.join(projectDir(id), 'images.json'), {});
  for (const file of files) {
    const name = await webName(file);
    const convert = name.endsWith('.gif') ? projectGif : name.endsWith('.mp4') ? projectVideo : projectImage;
    const main = path.join(mediaDir, 'indie', id, convert === projectImage ? 'full' : '', name);
    if (images[name] && skip(main)) {
      console.log(`  ${name}  already there, skipped (--force replaces it)`);
      continue;
    }
    const { size: _, ...caption } = images[name] ?? {};
    images[name] = { size: await convert(file, name), ...caption };
    writeImages(id, images);
    const heavy = fs.statSync(main).size > 3e6 ? '  ← heavy, consider making it smaller' : '';
    console.log(`  ${name}  ${images[name].size}  ${kb(main)}${heavy}`);
  }
  console.log(`Page images are listed in src/projects/${id}/images.json. Add "title" and "cap" there for captions.`);
}

if (values.thumb) {
  for (const [folder, recipe] of Object.entries(TILE)) {
    const target = path.join(mediaDir, folder, `${id}.jpg`);
    if (skip(target)) console.log(`  ${folder}/${id}.jpg already there, skipped (--force replaces it)`);
    else {
      await write(values.thumb, target, recipe);
      console.log(`  ${folder}/${id}.jpg  ${kb(target)}`);
    }
  }
}

if (values['thumb-video']) {
  const target = path.join(mediaDir, 'thumb', `${id}.mp4`);
  if (skip(target)) console.log(`  thumb/${id}.mp4 already there, skipped (--force replaces it)`);
  else {
    const filter = "crop='min(iw,ih)':'min(iw,ih)',scale=500:500";
    const options = ['-an', '-vf', filter, '-c:v', 'libx264', '-crf', '30', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
    try {
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', values['thumb-video'], ...options, target], { stdio: 'inherit' });
    } catch (error) {
      fail(error.code === 'ENOENT' ? 'Tile videos need ffmpeg: brew install ffmpeg' : 'ffmpeg could not convert that video.');
    }
    console.log(`  thumb/${id}.mp4  ${kb(target)}  (set "thumb_vid": 1 in data/directory.json)`);
  }
}

if (values.gallery.length) {
  const names = values.gallery.map((_, i) => `${id}${i + 1}.jpg`);
  for (const [i, source] of values.gallery.entries()) {
    for (const [folder, recipe] of Object.entries(GALLERY)) {
      const target = path.join(mediaDir, folder, names[i]);
      if (skip(target)) console.log(`  ${folder}/${names[i]} already there, skipped (--force replaces it)`);
      else await write(source, target, recipe);
    }
  }
  console.log(`  gallery images: ${names.join(', ')}  (list them under "img" in data/directory.json)`);
}
