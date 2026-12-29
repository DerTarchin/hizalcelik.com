import { PhotoSwipe, PhotoSwipeUI } from '@/vendor/photoswipe';
import { animateCardImage } from './card-image';

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Opens the images in a group (see ImageGroup) in the full-screen viewer. */
export function openLightbox(group, index, { animate = true } = {}) {
  const items = [...group.children].map((link) => {
    const img = link.firstElementChild;
    const [w, h] = link.dataset.size.split('x').map(Number);
    return {
      msrc: img.getAttribute('src'),
      src: link.getAttribute('href'),
      w,
      h,
      el: link,
      title: `<strong>${escape(img.alt)}</strong> <em>${escape(img.dataset.caption)}</em>`,
    };
  });
  const lightbox = new PhotoSwipe(document.querySelector('.pswp'), PhotoSwipeUI, items, {
    index,
    history: false,
    closeOnScroll: false,
    ...(animate ? {} : { showAnimationDuration: 0 }),
    getThumbBoundsFn(i) {
      const { left, top, width } = items[i].el.firstElementChild.getBoundingClientRect();
      return { x: left, y: top + window.scrollY, w: width };
    },
  });
  lightbox.init();

  // Card images zoomed out to match the opened picture, so let them zoom back in.
  lightbox.listen('initialZoomOut', () => {
    const link = lightbox.currItem.el;
    if (!link.parentNode?.classList.contains('card-img')) return;
    const img = link.firstElementChild;
    link.parentNode.classList.remove('freeze');
    img.classList.remove('zoom-out');
    img.src = link.href;
    setTimeout(() => animateCardImage('in', img), lightbox.options.showAnimationDuration);
  });
  return lightbox;
}

/** Links ending in #&gid=2&pid=3 open the third image of the page's second group. */
export function openLightboxFromUrl() {
  const { gid, pid } = Object.fromEntries(new URLSearchParams(window.location.hash.slice(1)));
  const group = document.querySelectorAll('.ps-img')[gid - 1];
  // A pid that's too high opens the group anyway, as PhotoSwipe picks the nearest image.
  if (group?.children.length && pid) openLightbox(group, pid - 1, { animate: false });
}
