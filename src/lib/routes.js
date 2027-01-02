import projects from 'virtual:projects';

// Each page is its own download, so a project page doesn't pay for the gallery's code.
const PAGES = {
  home: () => import('@/pages/Home'),
  project: () => import('@/pages/Project'),
  search: () => import('@/pages/Search'),
  about: () => import('@/pages/About'),
  directory: () => import('@/pages/Directory'),
  dump: () => import('@/pages/Dump'),
  comingsoon: () => import('@/pages/ComingSoon'),
};
const STANDALONE = ['search', 'about', 'directory', 'dump', 'comingsoon'];

/** "/1337/" -> { page: 'project', id: '1337' }; undefined if it isn't one of our pages. */
export function matchRoute(pathname) {
  const [, id = '', rest] = decodeURIComponent(pathname).match(/^\/([^/]*)\/?(.*)$/) ?? [];
  if (rest) return undefined;
  if (!id || id === 'index.html') return { page: 'home' };
  if (STANDALONE.includes(id)) return { page: id };
  if (Object.hasOwn(projects, id)) return { page: 'project', id };
  return undefined;
}

const loaded = new Map();
const keyOf = ({ page, id = '' }) => `${page}/${id}`;

/** Downloads what a route needs: { page, Component, project }. */
export async function loadRoute(match) {
  const key = keyOf(match);
  if (!loaded.has(key)) {
    const [{ default: Component }, project] = await Promise.all([
      PAGES[match.page](),
      match.page === 'project' ? projects[match.id]().then((module) => module.default) : undefined,
    ]);
    loaded.set(key, { page: match.page, Component, project });
  }
  return loaded.get(key);
}

/** The same, right away, or undefined if it hasn't been downloaded yet. */
export const loadedRoute = (match) => loaded.get(keyOf(match));

/** Downloads a page ahead of time. If that fails, it's simply downloaded when it's opened. */
export function prefetchRoute(pathname) {
  const match = matchRoute(pathname);
  if (match) loadRoute(match).catch(() => {});
}

export const allRoutes = () => [
  { page: 'home' },
  ...STANDALONE.map((page) => ({ page })),
  ...Object.keys(projects).map((id) => ({ page: 'project', id })),
];
