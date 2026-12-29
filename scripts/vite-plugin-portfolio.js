// Turns data/directory.json + src/projects/<id>/ into importable modules.
//
//   virtual:directory      the directory without the per-page details (kept small,
//                          because the gallery and search pages download all of it)
//   virtual:projects       { [id]: () => import(everything needed to render that page) }
//   virtual:project/<id>   one project: page content, image list and page details
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const directoryFile = path.join(root, 'data/directory.json');
const projectsDir = path.join(root, 'src/projects');

export const readDirectory = () => JSON.parse(fs.readFileSync(directoryFile, 'utf8'));

export const projectIds = () =>
  fs.readdirSync(projectsDir).filter((id) => fs.existsSync(path.join(projectsDir, id, 'index.jsx')));

function publicDirectory() {
  const directory = readDirectory();
  for (const work of Object.values(directory.work)) delete work.page;
  return directory;
}

function projectModule(id) {
  const { title, info, tags, meta, page = {} } = readDirectory().work[id] ?? {};
  if (!title) throw new Error(`src/projects/${id} has no entry in data/directory.json`);
  const images = path.join(projectsDir, id, 'images.json');
  return [
    `import Content from ${JSON.stringify(path.join(projectsDir, id, 'index.jsx'))};`,
    fs.existsSync(images) ? `import images from ${JSON.stringify(images)};` : 'const images = {};',
    `export default { id: ${JSON.stringify(id)}, Content, images, work: ${JSON.stringify({ title, info, tags, meta, page })} };`,
  ].join('\n');
}

export default function portfolio() {
  return {
    name: 'portfolio',

    resolveId(id) {
      if (id.startsWith('virtual:')) return '\0' + id;
    },

    load(id) {
      if (!id.startsWith('\0virtual:')) return;
      this.addWatchFile(directoryFile);
      if (id === '\0virtual:directory') {
        return `export default ${JSON.stringify(publicDirectory())};`;
      }
      if (id === '\0virtual:projects') {
        const entries = projectIds().map(
          (p) => `${JSON.stringify(p)}: () => import(${JSON.stringify('virtual:project/' + p)})`
        );
        return `export default {\n${entries.join(',\n')}\n};`;
      }
      if (id.startsWith('\0virtual:project/')) return projectModule(id.split('/').pop());
    },

    // The directory has always been public at /directory.json, so keep publishing it.
    generateBundle() {
      if (this.environment?.name === 'ssr') return;
      this.emitFile({
        type: 'asset',
        fileName: 'directory.json',
        source: JSON.stringify(publicDirectory()),
      });
    },

    // GitHub Pages redirects /about to /about/, so npm run preview does too.
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const [pathname, query] = req.url.split('?');
        const page = path.join(root, 'dist', decodeURIComponent(pathname), 'index.html');
        if (pathname.endsWith('/') || !fs.existsSync(page)) return next();
        res.writeHead(301, { Location: `${pathname}/${query ? `?${query}` : ''}` }).end();
      });
    },

    configureServer(server) {
      const reload = (file) => {
        if (file !== directoryFile && !file.startsWith(projectsDir)) return;
        for (const mod of server.moduleGraph.idToModuleMap.values()) {
          if (mod.id?.startsWith('\0virtual:')) server.moduleGraph.invalidateModule(mod);
        }
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.add(directoryFile);
      server.watcher.on('change', (file) => file === directoryFile && reload(file));
      server.watcher.on('add', reload);
      server.watcher.on('unlink', reload);

      // Serve index.html inside public/ folders (the embedded demos), as GitHub Pages does.
      server.middlewares.use((req, res, next) => {
        const [pathname, query] = req.url.split('?');
        if (pathname !== '/' && pathname.endsWith('/')) {
          const file = path.join(root, 'public', decodeURIComponent(pathname), 'index.html');
          if (fs.existsSync(file)) req.url = pathname + 'index.html' + (query ? '?' + query : '');
        }
        next();
      });
    },
  };
}
