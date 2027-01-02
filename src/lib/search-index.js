import { works } from './directory';

const ABBREVIATIONS = {
  js: 'javascript',
  ai: 'a.i.',
  ml: 'machine learning',
  hci: 'human-computer interaction',
  hri: 'human-robot interaction',
  cgi: 'computationally generated image',
  rc: 'remote controlled',
  'pro.': 'professional',
  'misc.': 'miscellaneous',
  'sci-fi': 'science fiction',
  'ui-ux': 'user interface / experience',
  ui: 'user interface',
  ux: 'user experience',
  'science fiction': 'sci-fi',
  ems: 'electronic media studio',
  'ems:': 'electronic media studio:',
  datavis: 'data visualization',
  excap: 'experimental capture',
};
// However it's typed. Only the first is suggested.
const AI_ASSISTED_TAGS = ['ai-assisted', 'ai assisted', 'a.i. assisted', 'a.i.-assisted'];
const COLLEGE_TAGS = ['course', 'academic', 'college', 'coursework', 'classwork', 'assignment'];

// Short names that find a tag too, but aren't suggested: "ppt" finds everything "powerpoint" does.
const SHORT_NAMES = { powerpoint: 'ppt' };
const shorten = (tag) => Object.entries(SHORT_NAMES).reduce((text, [name, short]) => text.replaceAll(name, short), tag);

const expand = (text) =>
  text
    .split(' ')
    .map((word) => (Object.hasOwn(ABBREVIATIONS, word) ? ABBREVIATIONS[word] : word))
    .join(' ');

const fullYear = (year) => (parseInt(year, 10) < 100 ? parseInt(year, 10) + 2000 : parseInt(year, 10));

/** 2016 -> [2016]; "2011,2015" -> [2011, 2015]; "2014-16" -> [2014, 2015, 2016] */
function parseYears(year) {
  return String(year)
    .split(/[/s ,]+/)
    .flatMap((part) => {
      const [from, to = from] = part.split('-').map(fullYear);
      return Array.from({ length: to - from + 1 }, (_, i) => from + i);
    });
}

/** The latest date of a project, as a number: Fall 2016 -> 2016.75. Without a season, mid-year. */
const SEASONS = { Spring: 0.25, Summer: 0.5, Fall: 0.75 };
function latestDate(year, terms = []) {
  const latest = Math.max(...parseYears(year));
  const seasons = terms
    .map((term) => term.split(' '))
    .filter(([, termYear]) => Number(termYear) === latest)
    .map(([season]) => SEASONS[season]);
  return latest + (seasons.length ? Math.max(...seasons) : 0.5);
}

/**
 * @returns tiles        one per project, or one per item for projects with a "group"
 *          tags         Map of searchable tag -> tiles
 *          suggestions  the tags offered by autocomplete
 *          tileTags     Map of tile key -> { tile, tags }, for "a + b" searches
 */
function buildIndex() {
  const tiles = [];
  const tags = new Map();
  const hiddenTags = new Map(); // searchable, but not suggested
  const tileTags = new Map();
  const addTo = (map, tag, tile) => map.has(tag) ? map.get(tag).push(tile) : map.set(tag, [tile]);

  function addTile(data, workTags, labels) {
    const parent = works[data.group_id];
    const tile = {
      ...data,
      info: data.info ?? parent?.info,
      doodle: !!(data.doodle || parent?.doodle),
      labels, // its class, then the main tags, as shown on the directory page
      key: tiles.length,
      date: latestDate(data.year, (parent ?? data).terms),
    };
    tiles.push(tile);

    const id = parent ? data.title : data.id;
    const addTag = (tag) => {
      addTo(tags, tag, tile);
      if (!tileTags.has(id)) tileTags.set(id, { tile, tags: [id] });
      const entry = tileTags.get(id);
      if (!entry.tags.includes(tag)) entry.tags.push(tag);
      const short = shorten(tag);
      if (short !== tag) {
        addTo(hiddenTags, short, tile);
        if (!entry.tags.includes(short)) entry.tags.push(short);
      }
    };

    const title = data.title.toLowerCase();
    addTag(title);
    if (expand(title) !== title) addTag(expand(title));
    if (title.includes(',')) addTo(hiddenTags, title.replaceAll(',', ''), tile); // a comma means "or" in a search
    parseYears(data.year).forEach((year) => addTo(hiddenTags, String(year), tile));
    workTags.forEach((tag) => addTag(tag.toLowerCase()));

    const workId = (data.group_id || data.id).toLowerCase();
    addTo(hiddenTags, workId, tile);
    if (data.doodle) {
      addTo(hiddenTags, 'doodle', tile);
      addTo(hiddenTags, 'creative experiment', tile);
    }
    if (data.ai_assisted || parent?.ai_assisted) {
      const [suggested, ...others] = AI_ASSISTED_TAGS;
      addTag(suggested);
      others.forEach((tag) => addTo(hiddenTags, tag, tile));
    }
    if (parent) addTag(parent.title.toLowerCase()); // the page's own title finds all its tiles
  }

  for (const work of Object.values(works)) {
    if (work.dirignore) continue;
    const workTags = [work.tags, work.meta].filter(Boolean).flatMap((list) => list.split(', '));
    const courses = work.course ? [work.course] : (work.courses ?? []);
    // Tags that only fit some of the items ("only"), so the others aren't found by them.
    const claimed = new Set((work.group ?? []).flatMap((item) => item.only ?? []));
    for (const item of work.group ?? [work]) {
      const fits = (tag) => !claimed.has(tag) || !!item.only?.includes(tag);
      const itemCourses = courses.filter(fits);
      const itemTags = workTags.filter(fits);
      if (itemCourses.length) itemTags.push(...itemCourses, ...COLLEGE_TAGS);
      // Spelled-out versions of abbreviated tags. (The list grows while looping, on purpose.)
      for (const tag of itemTags) {
        const expanded = expand(tag.toLowerCase());
        if (expanded !== tag.toLowerCase() && !itemTags.includes(expanded)) itemTags.push(expanded);
      }
      const mainTags = (work.tags ?? '').split(', ').filter((tag) => tag && fits(tag));
      const courseNames = itemCourses.map((course) => course.split(' | ').at(-1)); // without the number
      addTile(item, itemTags, [...courseNames, ...mainTags]);
    }
  }

  const suggestions = [...tags.keys()].sort();
  for (const [tag, list] of hiddenTags) tags.set(tag, list);
  return { tiles, tags, suggestions, tileTags };
}

export const { tiles, tags, suggestions, tileTags } = buildIndex();

/** The ways to order the tiles. "featured" is the order of data/directory.json. */
export const sortedTiles = {
  featured: tiles,
  date: [...tiles].sort((a, b) => b.date - a.date), // newest first
};

/** "quoted" text must match the whole tag, anything else just part of it. */
const matches = (tag, text) => (text.includes('"') ? tag === text.slice(1, -1) : tag.includes(text));

export const everything = { query: '', tags: [], tiles };

/**
 * Runs a search: commas mean "or", plus signs mean "and".
 * @param previous  the last result; typing on narrows that one down
 */
export function search(query, previous = everything) {
  if (query === previous.query) return previous;
  if (query === '') return everything;

  const found = new Set();
  const matched = [];
  const add = (tag) => {
    matched.push(tag);
    tags.get(tag).forEach((tile) => found.add(tile));
  };

  const narrows =
    query.length > previous.query.length &&
    previous.query.length > 1 &&
    query.startsWith(previous.query) &&
    !/[,+]/.test(query);
  if (narrows) {
    previous.tags.filter((tag) => tag.includes(query)).forEach(add);
    return { query, tags: matched, tiles: [...found] };
  }

  const alternatives = query.split(',').map((part) => part.split('+').map((s) => s.trim()).filter(Boolean));
  const single = alternatives.filter((terms) => terms.length === 1).map(([term]) => term);
  const combined = alternatives.filter((terms) => terms.length > 1);
  for (const tag of tags.keys()) if (single.some((term) => matches(tag, term))) add(tag);
  for (const terms of combined) {
    for (const entry of tileTags.values()) {
      if (terms.every((term) => entry.tags.some((tag) => matches(tag, term)))) found.add(entry.tile);
    }
  }
  return { query, tags: matched, tiles: [...found] };
}
