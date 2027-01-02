// Last build step: writes dist/<page>/index.html for every page, with its content and
// metadata already in the HTML, so pages show up before any JavaScript has loaded.
import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const { renderAll } = await import(path.join(root, '.prerender/entry-server.js'));

// The CSS goes inside each page: it's small, and pages can show without waiting for another file.
let template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
const [stylesheet, cssFile] = template.match(/<link rel="stylesheet"[^>]*href="(\/build\/[^"]+)">/);
const css = await fs.readFile(path.join(dist, cssFile), 'utf8');
template = template.replace(stylesheet, () => `<style>${css.trim()}</style>`);
const manifestFile = path.join(dist, '.vite/manifest.json');
const manifest = JSON.parse(await fs.readFile(manifestFile, 'utf8'));

// The chunks a page will ask for, so the browser can fetch them all at once.
const PAGE_FILES = { home: 'Home', project: 'Project', search: 'Search', about: 'About', directory: 'Directory', dump: 'Dump', comingsoon: 'ComingSoon' };
function chunksFor(page, id) {
  const files = new Set();
  const visit = (key) => {
    const chunk = manifest[key];
    if (!chunk) throw new Error(`No chunk in the build for ${key}`);
    if (chunk.isEntry || files.has(chunk.file)) return;
    files.add(chunk.file);
    chunk.imports?.forEach(visit);
  };
  visit(`src/pages/${PAGE_FILES[page]}.jsx`);
  if (id) visit(Object.keys(manifest).find((key) => key.endsWith(`virtual:project/${id}`)));
  return [...files];
}

const pages = await renderAll();
for (const { page, id, path: route, html, head, secret, bodyClass, dataPage } of pages) {
  const preloads = chunksFor(page, id).map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`);
  // React asks browsers to fetch every image early, which defeats lazy loading.
  const content = html.replace(/<link rel="preload" as="image"[^>]*>/g, '');
  const document = template
    .replace(/<title>.*?<\/title>/, () => head)
    .replaceAll('content="index,follow"', secret ? 'content="noindex,follow"' : '$&')
    .replace('data-page="gallery"', `data-page="${dataPage}"`)
    .replace('<body>', `<body class="${bodyClass}">`)
    .replace('</head>', `  ${preloads.join('\n    ')}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
  await fs.mkdir(path.join(dist, route), { recursive: true });
  await fs.writeFile(path.join(dist, route, 'index.html'), document);
}

await fs.rm(path.join(dist, '.vite'), { recursive: true });
await fs.rm(path.join(root, '.prerender'), { recursive: true });
await fs.writeFile(path.join(dist, '.nojekyll'), '');
console.log(`Prerendered ${pages.length} pages.`);
