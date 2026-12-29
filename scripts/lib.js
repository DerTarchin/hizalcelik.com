// Shared by the command line tools.
import fs from 'node:fs';
import path from 'node:path';

export const root = path.resolve(import.meta.dirname, '..');
export const mediaDir = path.join(root, 'public/assets/media');
export const directoryFile = path.join(root, 'data/directory.json');
export const projectDir = (id) => path.join(root, 'src/projects', id);

export const readJson = (file, fallback) =>
  fallback !== undefined && !fs.existsSync(file) ? fallback : JSON.parse(fs.readFileSync(file, 'utf8'));

export const writeDirectory = (directory) =>
  fs.writeFileSync(directoryFile, JSON.stringify(directory, null, 4) + '\n');

/** One image per line, so captions are easy to edit. */
export function writeImages(id, images) {
  const line = (image) => `{${Object.entries(image).map(([k, v]) => `"${k}": ${JSON.stringify(v)}`).join(', ')}}`;
  const lines = Object.entries(images).map(([file, image]) => `  ${JSON.stringify(file)}: ${line(image)}`);
  fs.writeFileSync(path.join(projectDir(id), 'images.json'), `{\n${lines.join(',\n')}\n}\n`);
}

export function fail(message) {
  console.error(`\n${message}\n`);
  process.exit(1);
}

export const checkId = (id) => {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(id ?? '')) fail(`"${id ?? ''}" can't be a project id: use lowercase letters, numbers and dashes.`);
};
