import { PhotoSwipe, PhotoSwipeUI } from '@/vendor/photoswipe';
import { animateCardImage } from './card-image';

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/**
 * PhotoSwipe only knows pictures. A video opens as its first frame, and this puts the video on
 * top of that, as far along as it was on the page.
 */
function playVideos(lightbox, items) {
  const root = document.querySelector('.pswp');
  const playing = new Map(); // picture in the lightbox → its video
  const isShown = (img) => lightbox.currItem.container?.contains(img);

  function update() {
    for (const [img, video] of playing) {
      if (!img.isConnected) {
        video.remove();
        playing.delete(img);
        continue;
      }
      video.style.width = img.style.width;
      video.style.height = img.style.height;
      if (!isShown(img)) video.pause();
      else if (video.paused) video.play().catch(() => {});
    }
  }

  function add() {
    for (const item of items) {
      if (!item.video) continue;
      for (const img of item.container?.querySelectorAll('.pswp__img') ?? []) {
        if (playing.has(img) || img.matches('.pswp__img--placeholder')) continue;
        const video = document.createElement('video');
        Object.assign(video, { muted: true, loop: true, playsInline: true, className: 'pswp__video' });
        video.src = item.el.getAttribute('href');
        video.currentTime = item.video.currentTime;
        img.after(video);
        playing.set(img, video);
      }
    }
    update();
  }

  const observer = new MutationObserver(add);
  observer.observe(root, { childList: true, subtree: true });
  lightbox.listen('afterChange', update);
  lightbox.listen('resize', () => requestAnimationFrame(update));
  lightbox.listen('destroy', () => {
    observer.disconnect();
    for (const video of playing.values()) video.remove();
    playing.clear();
  });
}

/** Opens the images in a group (see ImageGroup) in the full-screen viewer. */
export function openLightbox(group, index, { animate = true } = {}) {
  const items = [...group.children].map((link) => {
    const img = link.firstElementChild;
    const [w, h] = link.dataset.size.split('x').map(Number);
    const { picture, caption } = img.dataset;
    return {
      msrc: picture ?? img.getAttribute('src'),
      src: picture ?? link.getAttribute('href'),
      video: picture && img,
      w,
      h,
      el: link,
      title: `<strong>${escape(img.alt ?? img.getAttribute('aria-label'))}</strong> <em>${escape(caption)}</em>`,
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
  if (items.some(({ video }) => video)) playVideos(lightbox, items);
  lightbox.init();

  // Card images zoomed out to match the opened picture, so let them zoom back in.
  lightbox.listen('initialZoomOut', () => {
    const link = lightbox.currItem.el;
    if (!link.parentNode?.classList.contains('card-img')) return;
    const img = link.firstElementChild;
    link.parentNode.classList.remove('freeze');
    img.classList.remove('zoom-out');
    if (img instanceof HTMLImageElement) img.src = link.href;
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
