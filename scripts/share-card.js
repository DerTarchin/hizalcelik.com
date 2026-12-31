// Makes the picture that shows when a project's link is shared: public/assets/media/share/<id>.jpg
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';
import sharp from 'sharp';
import { checkId, fail, mediaDir, projectDir, readJson } from './lib.js';

const HELP = `
npm run card -- <project id> [options]

Puts the card together from src/projects/<id>/card.json:

  {
    "layout": "3b",
    "images": [
      {"file": "final.jpg", "x": 0.4, "y": 0.5, "zoom": 1.2},
      {"file": "sketch.jpg"},
      {"file": "loop.mp4", "at": 2.5}
    ]
  }

  layout    1    one image                2   two halves           2r  two, the left one wider
            3s   three strips             3b  one large, two small on the right
            3c   three leaning both ways  4a  three on top, a wide one below
            4b   two by two               5v  five strips          5a, 5b, 6  small shards
  images    left to right, then top to bottom. Files are the page's images, or in a --from folder
  x, y      the point of the image to put in the middle of its shard: 0 to 1, default 0.5
  zoom      1 fills the shard. Less than 1 shows the whole image with its edges stretched outwards
  at        for a video, the second to use
  "mirror": true flips the layout (images then go right to left), "divider": "white" (or "none") instead of black,
  "overlay": "logo.png" is a see-through image laid over the whole card

  --from <folder>    more images, such as video stills or originals
  --preview <file>   write a large card (2400x1260) there, and leave the site's alone
  --image <file>     use this finished picture as the card, instead of card.json
`;

const W = 2400;
const H = 1260;
const SITE_WIDTH = 1200;

// Corners of each shard, clockwise, on the 2400x1260 card.
const TOP_LEFT = [[0, 0], [920, 0], [727, 450], [0, 635]];
const BOTTOM_LEFT = [[0, 635], [727, 450], [380, H], [0, H]];
const TOP_MIDDLE = [[920, 0], [1545, 0], [1475, 774], [689, 540]];
const RIGHT = [[1545, 0], [W, 0], [W, 1050], [1475, 774]];
const TOP_RIGHT = [[920, 0], [W, 0], [W, 1050], [689, 540]];
const BOTTOM = [[689, 540], [W, 1050], [W, H], [380, H]];
const BOTTOM_MIDDLE = [[689, 540], [1175, 685], [1410, H], [380, H]];
const BOTTOM_RIGHT = [[1175, 685], [W, 1050], [W, H], [1410, H]];
const strip = (i) => {
  const edge = (n, lean) => (n === 0 ? 0 : n === 5 ? W : 480 * n + lean);
  return [[edge(i, 85), 0], [edge(i + 1, 85), 0], [edge(i + 1, -85), H], [edge(i, -85), H]];
};
const LAYOUTS = {
  1: [[[0, 0], [W, 0], [W, H], [0, H]]],
  2: [[[0, 0], [1410, 0], [990, H], [0, H]], [[1410, 0], [W, 0], [W, H], [990, H]]],
  '2r': [[[0, 0], [1550, 0], [1130, H], [0, H]], [[1550, 0], [W, 0], [W, H], [1130, H]]],
  '3s': [[[0, 0], [1080, 0], [860, H], [0, H]], [[1080, 0], [1720, 0], [1500, H], [860, H]], [[1720, 0], [W, 0], [W, H], [1500, H]]],
  '3b': [[[0, 0], [1560, 0], [1180, H], [0, H]], [[1560, 0], [W, 0], [W, 740], [1391, 560]], [[1391, 560], [W, 740], [W, H], [1180, H]]],
  '3c': [[[0, 0], [900, 0], [660, H], [0, H]], [[900, 0], [1620, 0], [1740, H], [660, H]], [[1620, 0], [W, 0], [W, H], [1740, H]]],
  '4a': [[[0, 0], [840, 0], [480, H], [0, H]], [[840, 0], [1560, 0], [1490, 809], [668, 602]], [[1560, 0], [W, 0], [W, 1038], [1490, 809]], [[668, 602], [W, 1038], [W, H], [480, H]]],
  '4b': [[[0, 0], [1380, 0], [1190, 570], [0, 770]], [[1380, 0], [W, 0], [W, 800], [1157, 670]], [[0, 770], [1190, 570], [960, H], [0, H]], [[1157, 670], [W, 800], [W, H], [960, H]]],
  '5v': [0, 1, 2, 3, 4].map(strip),
  '5a': [TOP_LEFT, TOP_MIDDLE, RIGHT, BOTTOM_LEFT, BOTTOM],
  '5b': [TOP_LEFT, TOP_RIGHT, BOTTOM_LEFT, BOTTOM_MIDDLE, BOTTOM_RIGHT],
  6: [TOP_LEFT, TOP_MIDDLE, RIGHT, BOTTOM_LEFT, BOTTOM_MIDDLE, BOTTOM_RIGHT],
};

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { from: { type: 'string' }, preview: { type: 'string' }, image: { type: 'string' }, help: { type: 'boolean' } },
});
const [id] = positionals;
if (values.help || !id) {
  console.log(HELP);
  process.exit(values.help ? 0 : 1);
}
checkId(id);
if (!fs.existsSync(projectDir(id))) fail(`There is no src/projects/${id}.`);

function find(file) {
  const base = path.join(mediaDir, 'indie', id);
  const places = [...(values.from ? [values.from] : []), path.join(base, 'full'), base];
  const found = places.map((folder) => path.join(folder, file)).find((candidate) => fs.existsSync(candidate));
  return found ?? fail(`${file} is not one of the project's images${values.from ? ` or in ${values.from}` : '. Is it in another folder? Add --from <folder>'}.`);
}

/** The picture itself, upright and without transparency. Videos give one frame. */
async function open({ file, at = 0 }) {
  let source = find(file);
  if (/\.(mp4|mov|m4v|gif)$/i.test(file)) {
    try {
      source = execFileSync('ffmpeg', ['-v', 'error', '-ss', String(at), '-i', source, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], { maxBuffer: 1e8 });
    } catch (error) {
      fail(error.code === 'ENOENT' ? 'Videos need ffmpeg: brew install ffmpeg' : `ffmpeg could not read ${file}.`);
    }
    if (!source.length) fail(`${file} is shorter than ${at} seconds.`);
  }
  const { data, info } = await sharp(source).rotate().flatten({ background: '#fff' }).png().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

/** The middle of a shard's own shape. Its bounding box has a different one. */
function middleOf(shape) {
  let area = 0;
  let x = 0;
  let y = 0;
  shape.forEach(([x0, y0], i) => {
    const [x1, y1] = shape[(i + 1) % shape.length];
    const cross = x0 * y1 - x1 * y0;
    area += cross;
    x += (x0 + x1) * cross;
    y += (y0 + y1) * cross;
  });
  return [x / 3 / area, y / 3 / area];
}

const points = (shape, left = 0, top = 0) => shape.map(([x, y]) => `${x - left},${y - top}`).join(' ');

async function makeShard(shape, image) {
  const { x = 0.5, y = 0.5, zoom = 1 } = image;
  const xs = shape.map(([px]) => px);
  const ys = shape.map(([, py]) => py);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  const width = Math.max(...xs) - left;
  const height = Math.max(...ys) - top;

  const picture = await open(image);
  const scale = Math.max(width / picture.width, height / picture.height) * zoom;
  if (scale > 1.8) console.log(`  ${image.file} is enlarged ${scale.toFixed(1)}×: look for a bigger original`);
  const size = { width: Math.round(picture.width * scale), height: Math.round(picture.height * scale) };
  // Zoomed out, the edges of the image are stretched to fill the shard.
  const full = { width: Math.max(width, size.width), height: Math.max(height, size.height) };
  const edge = { left: Math.floor((full.width - size.width) / 2), top: Math.floor((full.height - size.height) / 2) };
  const filled = await sharp(picture.data)
    .resize({ ...size, fit: 'fill' })
    .extend({ ...edge, right: full.width - size.width - edge.left, bottom: full.height - size.height - edge.top, extendWith: 'copy' })
    .png()
    .toBuffer();

  // Moves the chosen point to the middle of the shard, as far as the image reaches.
  const [middleX, middleY] = middleOf(shape);
  const offset = (focus, length, middle, visible) => Math.round(Math.min(Math.max(focus * length - middle, 0), length - visible));
  const area = {
    left: offset(x, full.width, middleX - left, width),
    top: offset(y, full.height, middleY - top, height),
    width,
    height,
  };
  const cropped = await sharp(filled).extract(area).png().toBuffer();
  const mask = Buffer.from(`<svg width="${width}" height="${height}"><polygon points="${points(shape, left, top)}"/></svg>`);
  const input = await sharp(cropped).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  return { input, left, top };
}

/** Lines between shards, but not along the edge of the card. */
function dividers(shapes, colour) {
  const lines = shapes.flatMap((shape) =>
    shape.map((from, i) => [from, shape[(i + 1) % shape.length]]).filter(
      ([[x0, y0], [x1, y1]]) => !(x0 === x1 && (x0 === 0 || x0 === W)) && !(y0 === y1 && (y0 === 0 || y0 === H))
    )
  );
  const svg = lines.map(([[x0, y0], [x1, y1]]) => `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}"/>`).join('');
  return Buffer.from(`<svg width="${W}" height="${H}" stroke="${colour}" stroke-width="17" stroke-linecap="round">${svg}</svg>`);
}

async function assemble() {
  const card = readJson(path.join(projectDir(id), 'card.json'), null);
  if (!card) fail(`There is no src/projects/${id}/card.json yet.${HELP}`);
  const { layout, images = [], mirror, divider = 'black', overlay } = card;
  let shapes = LAYOUTS[layout] ?? fail(`card.json: "layout" is one of ${Object.keys(LAYOUTS).join(', ')}.`);
  if (shapes.length !== images.length) fail(`card.json: layout ${layout} takes ${shapes.length} images, not ${images.length}.`);
  if (mirror) shapes = shapes.map((shape) => shape.map(([x, y]) => [W - x, y]).reverse());
  const layers = await Promise.all(shapes.map((shape, i) => makeShard(shape, images[i])));
  if (shapes.length > 1 && divider !== 'none') layers.push({ input: dividers(shapes, divider), left: 0, top: 0 });
  if (overlay) layers.push({ input: await sharp(find(overlay)).resize(W, H, { fit: 'inside' }).toBuffer(), gravity: 'centre' });
  return sharp({ create: { width: W, height: H, channels: 3, background: '#000' } }).composite(layers).png().toBuffer();
}

if (values.image && !fs.existsSync(values.image)) fail(`Not found: ${values.image}`);
const card = values.image ?? (await assemble());
const target = values.preview ?? path.join(mediaDir, 'share', `${id}.jpg`);
fs.mkdirSync(path.dirname(target), { recursive: true });
const width = values.preview ? W : SITE_WIDTH;
await sharp(card)
  .resize(width, Math.round((width * H) / W), { fit: 'cover' })
  .flatten({ background: '#fff' })
  .jpeg({ quality: values.preview ? 90 : 82, mozjpeg: true })
  .toFile(target);
console.log(`  ${path.relative(process.cwd(), target)}  ${Math.round(fs.statSync(target).size / 1024)}KB`);
