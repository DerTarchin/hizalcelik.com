// Defaults for the "page" block of a project in data/directory.json.

/** The line under the page heading. null means the page has none. */
export const projectSubtitle = (work) =>
  work.page.subtitle !== undefined ? work.page.subtitle : work.info;

/** The meta description: the subtitle, credited, unless the page sets its own. */
export const projectDescription = (work, name) =>
  work.page.description ??
  `${(projectSubtitle(work) ?? work.info).replace(/\*/g, '').replace(/\.$/, '')}, by ${name}`;

/** Tags shown in the page footer. */
export const projectTags = (work) => [work.tags, work.meta].filter(Boolean).flatMap((t) => t.split(', '));

/** Link to the search page, filtered. */
export const searchLink = (query) => `/search?k=${encodeURI(query)}/`;
