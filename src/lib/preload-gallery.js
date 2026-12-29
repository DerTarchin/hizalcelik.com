import { gallery, works } from './directory';
import { isMobile } from './environment';

// Quietly fetches gallery images ahead of time: the tiny versions of the whole category,
// spiralling out from the current project, plus the full versions of its neighbours.

const preloaded = new Set();

function preload(id, size, delay) {
  setTimeout(() => {
    const key = `${id}/${size}`;
    if (preloaded.has(key)) return;
    preloaded.add(key);
    for (const img of works[id].img) new Image().src = `/assets/media/gallery-${size}/${img}`;
  }, delay);
}

export function preloadGallery(category, index) {
  const ids = gallery[category];
  const fullSize = window.screen.width > 1200 ? 'l' : isMobile() ? 's' : 'm';
  preload(ids[index], 'xs', 0);

  let distance = 1;
  for (; index + distance < ids.length || index - distance >= 0; distance++) {
    for (const neighbor of [index + distance, index - distance]) {
      if (ids[neighbor]) preload(ids[neighbor], 'xs', distance * 500);
      if (distance === 1) preload(ids[(neighbor + ids.length) % ids.length], fullSize, 500);
    }
  }
  for (const [first] of Object.values(gallery)) preload(first, 'xs', distance * 500);
}
