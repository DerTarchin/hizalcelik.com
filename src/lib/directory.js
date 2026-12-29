import directory from 'virtual:directory';

// The project database (data/directory.json) with its defaults filled in.
for (const [id, work] of Object.entries(directory.work)) {
  work.id = id;
  work.group?.forEach((item) => (item.group_id = id));
  if (!work.thumb) work.thumb = `${id}.jpg`;
  if ([true, 1].includes(work.thumb_vid)) work.thumb_vid = `${id}.mp4`;
}
directory.intro.forEach((slide, i) => (slide.id = `intro_${i}`));

export const works = directory.work;
export const intro = directory.intro;
export const gallery = Object.fromEntries(
  Object.entries(directory.gallery).map(([category, ids]) => [category, ids.split(', ')])
);
export const categories = Object.keys(gallery);
