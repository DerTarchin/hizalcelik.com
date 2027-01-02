import { projectDescription } from './project-meta';

const NAME = 'Hızal Çelik';
const SITE = 'http://hizalcelik.com';

// The picture in link previews. Projects have their own (npm run card).
const card = (file, alt, width, height) => ({ url: `https://hizalcelik.com/assets/media/${file}`, alt, width, height });
const DEFAULT_CARD = card('card-thumb.jpg', `${NAME}'s portfolio`, 2400, 1260);

const PAGES = {
  home: {
    path: '/',
    title: `${NAME} - Developer, Designer, Artist`,
    description: 'His portfolio, projects, blog and more!',
  },
  search: { title: `All Works | ${NAME}`, description: 'Complete list of his projects and works.' },
  about: { title: `About | ${NAME}`, description: `About ${NAME}` },
  directory: { title: `Directory | ${NAME}`, description: 'Every project, newest first.', secret: true },
  dump: {
    title: `Creative Dump | ${NAME}`,
    description: `Ideas, unfinished projects, and little bursts of imagination by ${NAME}`,
  },
  comingsoon: { title: `Coming Soon! | ${NAME}`, description: 'Work will be added soon...' },
};

/** Everything page-specific that belongs in <head>, for any route. */
export function headFor({ page, project }) {
  if (page !== 'project') {
    const { path = `/${page}/`, title, description, secret } = PAGES[page];
    return { title, ogTitle: title, description, url: SITE + path, image: DEFAULT_CARD, notranslate: ['home', 'search', 'directory'].includes(page), secret };
  }
  const { id, work } = project;
  const heading = work.page.title ?? work.page.heading ?? work.title;
  return {
    title: `${heading} | ${NAME}`,
    ogTitle: work.page.ogTitle ?? `${heading} | ${NAME}`,
    description: projectDescription(work, NAME),
    url: `${SITE}/${id}/`,
    image: project.hasCard ? card(`share/${id}.jpg`, heading, 1200, 630) : DEFAULT_CARD,
  };
}

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const imageTags = ({ url, alt, width, height }) => [
  ['og:image', url],
  ['og:image:width', width],
  ['og:image:height', height],
  ['og:image:alt', alt],
];

/** The same tags as HTML, for the prerendered pages. */
export function headHtml(route) {
  const { title, ogTitle, url, description, image, notranslate } = headFor(route);
  return [
    `<title>${escape(title)}</title>`,
    `<meta property="og:title" content="${escape(ogTitle)}">`,
    `<meta property="og:url" content="${escape(url)}">`,
    `<meta name="description" content="${escape(description)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    ...imageTags(image).map(([name, content]) => `<meta property="${name}" content="${escape(String(content))}">`),
    ...(notranslate ? ['<meta name="google" content="notranslate">'] : []),
  ].join('\n    ');
}

/** Keeps <head>, <html> and <body> in step when navigating without a page load. */
export function applyHead(route) {
  const { title, ogTitle, url, description, image, notranslate } = headFor(route);
  const set = (attribute, name, content) => {
    let tag = document.head.querySelector(`meta[${attribute}="${name}"]`);
    if (content === undefined) return tag?.remove();
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute(attribute, name);
      document.head.append(tag);
    }
    tag.setAttribute('content', content);
  };
  document.title = title;
  set('property', 'og:title', ogTitle);
  set('property', 'og:url', url);
  set('name', 'description', description);
  set('property', 'og:description', description);
  for (const [name, content] of imageTags(image)) set('property', name, content);
  set('name', 'google', notranslate ? 'notranslate' : undefined);
  document.documentElement.dataset.page = dataPage(route);
  document.body.className = bodyClass(route);
}

export const bodyClass = ({ page }) => (page === 'home' ? 'isHome' : 'dark indie');
export const dataPage = ({ page, project }) => (page === 'home' ? 'gallery' : (project?.id ?? page));
