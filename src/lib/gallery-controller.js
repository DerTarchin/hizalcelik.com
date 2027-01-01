import { isMobile } from '@/lib/environment';
import { flushSync } from 'react-dom';
import anime from '@/vendor/anime';
import { trackPage } from './analytics';
import { aimDoors } from './barn-doors';
import { gallery, intro, works } from './directory';
import { preloadGallery } from './preload-gallery';
import { reveal } from './revealer';
import { headFor } from './head';
import { loadRoute, matchRoute, prefetchRoute } from './routes';

const DURATION = 500;
// How long before the pictures are all in place the button and tags start to open.
const OVERLAY_LEAD = 700;

export const initialView = {
  category: '',
  frames: [], // { key, work, state: 'in' | 'out' | '', hidden, title }
  panel: null, // text over and under the frame: { key, work, button: { url, href }, showInfo }
  overlay: null, // a page opened on top: { key, route, className, onClose }
  galleryHidden: false,
  galleryClass: '',
};

const body = () => document.body.classList;

function readUrl() {
  const params = new URLSearchParams(window.location.search);
  const category = (params.get('c') ?? '').split('/')[0];
  return {
    category: Object.hasOwn(gallery, category) ? category : '',
    work: (params.get('w') ?? '').split('/')[0],
  };
}

/**
 * Runs the home page: the intro slideshow, the project galleries with their transitions,
 * the pages that open on top of them, and the address bar that goes with it all.
 * What's on screen lives in React state (`setView`, see Home.jsx); this drives the
 * animations between those states.
 *
 * @param elements  refs: view (the whole section), gallery (the frames), info (the caption)
 */
export function createGalleryController(setView, elements) {
  let alive = true;
  let nextKey = 0;
  let { category, work } = readUrl();
  let index = 0;
  let transitioning = false;
  let timeline = null;
  let overlayState = 'closed'; // closed -> loading -> open -> closed
  let closeUrl = null;
  let endReveal = null;
  let endHide = null;

  // Animations need the new elements right away, hence flushSync.
  const render = (update) =>
    alive &&
    flushSync(() => setView((view) => ({ ...view, ...(typeof update === 'function' ? update(view) : update) })));

  const shards = (selector = '.frame') => [...elements.gallery.current.querySelectorAll(`${selector} .shard`)];
  const currentWork = () => works[gallery[category][index]];

  function setTransitioning(value) {
    transitioning = value;
    body().toggle('galleryTransitioning', value);
    if (!value) showOverlay();
  }

  // The button and tags have their own timing, so they can open before a transition is over.
  let overlayTimer;
  let infoIsCurrent = false; // whether they already belong to the new project
  let openOnInfo = false;
  function hideOverlay() {
    clearTimeout(overlayTimer);
    infoIsCurrent = openOnInfo = false;
    body().add('overlayHidden');
  }
  function showOverlay() {
    clearTimeout(overlayTimer);
    body().remove('overlayHidden');
  }
  /** @param picturesDone  milliseconds until the last picture is in place */
  function showOverlayBefore(picturesDone) {
    clearTimeout(overlayTimer);
    overlayTimer = setTimeout(() => {
      if (infoIsCurrent) showOverlay();
      else openOnInfo = true;
    }, picturesDone - OVERLAY_LEAD);
  }

  // ---------------------------------------------------------------- address bar

  function updateUrl() {
    if (!category) return;
    const query = `c=${category}&w=${gallery[category][index].toLowerCase()}/`;
    const current = window.location.href.split('?')[1];
    if (current && (current.endsWith('/') ? current : `${current}/`) === query) return;
    window.history.replaceState(window.history.state, '', `${window.location.href.split('?')[0]}?${query}`);
    trackPage(`/?${query}`);
    body().remove('isHome');
  }

  /** Shows whatever the address bar says. */
  function sync() {
    if (overlayState === 'open') return closeOverlay();
    if (matchRoute(window.location.pathname)?.page !== 'home') return openOverlay(window.location.href);
    if (!category) window.history.replaceState(null, '', '/');
    else index = Math.max(0, gallery[category].indexOf(work));

    anime({
      targets: [elements.view.current, ...elements.view.current.querySelectorAll('.nav-arrow-container')],
      duration: 250,
      opacity: 0,
      easing: 'linear',
      begin() {
        if (!alive) return;
        setTransitioning(true);
        hideOverlay();
      },
      complete() {
        if (!alive) return;
        render(({ panel }) => ({ frames: [], panel: panel && { ...panel, button: {}, showInfo: false } }));
        elements.view.current.style.opacity = '1';
        if (category) startGallery();
        else startSlideshow();
      },
    });
  }

  // -------------------------------------------------------------------- gallery

  function addFrame(state) {
    const frame = { key: nextKey++, work: currentWork(), state, hidden: true };
    render(({ frames }) => ({ frames: [...frames, frame] }));
  }

  function showFrames() {
    render(({ frames }) => ({ frames: frames.map((frame) => ({ ...frame, hidden: false })) }));
    aimOverlay();
  }

  /** Points the button and tags at the line behind them in the newest frame. */
  function aimOverlay() {
    if (!alive || !category) return;
    aimDoors(elements.gallery.current.lastElementChild, elements.view.current.querySelectorAll('.doors'));
  }

  function setInfo() {
    if (!alive) return;
    elements.info.current.style.opacity = 0;
    const work = currentWork();
    const button = work.url ? { href: work.url } : { url: `/${work.id}/` };
    render({ panel: { key: nextKey++, work, button, showInfo: true } });
    aimOverlay();
    infoIsCurrent = true;
    if (openOnInfo) showOverlay();
    if (button.url) prefetchRoute(button.url);
  }

  function hideInfo() {
    render(({ panel }) => ({ panel: { ...panel, button: {} } }));
    anime({
      targets: elements.info.current,
      duration: DURATION * 0.65,
      opacity: 0,
      easing: 'easeInQuad',
      complete: setInfo,
    });
  }

  function showInfo() {
    if (!alive) return;
    const info = elements.info.current;
    anime({
      targets: info.querySelectorAll('.letter'),
      translateY: [-100, 0],
      easing: 'easeOutExpo',
      duration: 1400,
      delay: (el, i) => 30 * i,
      begin: () => (info.style.opacity = 1),
    });
    anime({
      targets: info.querySelectorAll('.year'),
      duration: DURATION * 0.65,
      opacity: [0, 1],
      easing: 'easeInQuad',
    });
  }

  function startGallery() {
    body().remove('isHome');
    hideOverlay();
    addFrame('');
    setInfo();
    showOverlayBefore(500 + (shards().length - 1) * 200 + 1000);
    timeline?.pause();
    timeline = anime
      .timeline()
      .add({
        targets: shards(),
        opacity: [0, 1],
        duration: 1000,
        delay: (el, i) => i * 200 + 500,
        easing: 'easeInQuad',
        begin() {
          showFrames();
          setTransitioning(true);
          updateUrl();
        },
        complete() {
          showInfo();
        },
      })
      .add({
        targets: elements.view.current.querySelectorAll('.nav-arrow-container'),
        opacity: 1,
        duration: 1000,
        // On phones they're beside the button, so they're there when it opens.
        delay: (el, i) => (isMobile() ? 0 : i * 500),
        easing: isMobile() ? 'easeOutCubic' : 'easeInQuad',
        offset: '-=1000',
        begin: () => preloadGallery(category, index),
        complete: () => setTransitioning(false),
      });
  }

  /** @param step 1 for the next project, -1 for the previous one */
  function move(step) {
    if (!category || gallery[category].length === 1 || transitioning) return;
    index = (index + step + gallery[category].length) % gallery[category].length;
    setTransitioning(true);
    hideOverlay();

    render(({ frames }) => ({ frames: frames.map((frame) => ({ ...frame, state: 'out' })) }));
    addFrame('in');
    const leaving = shards('.frame.out');
    const entering = shards('.frame.in');
    if (step > 0) {
      leaving.reverse();
      entering.reverse();
    }
    const stagger = (el, i) => i * (DURATION / 5);
    const overlap = DURATION * 0.7;
    const enterAt = leaving.length > 5 ? overlap * 1.33 : overlap;
    showOverlayBefore(enterAt + stagger(null, entering.length - 1) + DURATION);

    anime
      .timeline()
      .add({
        targets: leaving,
        translateZ: [0, -50],
        opacity: [1, 0],
        duration: DURATION,
        delay: stagger,
        easing: 'easeInQuad',
        begin() {
          if (!alive) return;
          preloadGallery(category, index);
          hideInfo();
        },
        complete() {
          render(({ frames }) => ({ frames: frames.filter(({ state }) => state !== 'out') }));
          showInfo();
        },
      })
      .add({
        targets: entering,
        translateZ: [50, 0],
        opacity: [0, 1],
        duration: DURATION,
        delay: stagger,
        easing: 'easeOutCubic',
        offset: enterAt,
        begin() {
          if (!alive) return;
          showFrames();
          updateUrl();
        },
        complete() {
          if (!alive) return;
          setTransitioning(false);
          // Without this reflow, mobile browsers don't start the panning animation.
          for (const img of elements.gallery.current.querySelectorAll('.img')) {
            img.classList.remove('img');
            void img.offsetWidth;
            img.classList.add('img');
          }
          render(({ frames }) => ({ frames: frames.map((frame) => ({ ...frame, state: '' })) }));
        },
      });
  }

  // ------------------------------------------------------------ intro slideshow

  function startSlideshow() {
    body().add('isHome');
    setTransitioning(false);
    render({
      frames: intro.map((slide) => ({ key: slide.id, work: { ...slide, style: 5 }, state: '', title: slide.text })),
    });
    timeline?.pause();
    timeline = anime.timeline({ loop: true });

    const duration = DURATION * 1.5;
    const step = { duration, delay: (el, i) => i * (duration / 5) };
    const enter = { ...step, translateZ: [50, 0], opacity: [0, 1], easing: 'easeOutCubic' };
    const leave = { ...step, translateZ: [0, -50], opacity: [1, 0], easing: 'easeInQuad' };
    [...elements.gallery.current.children].forEach((frame, i) => {
      const title = frame.querySelectorAll('.overlay-title');
      const images = frame.querySelectorAll('.shard');
      timeline
        .add({ ...enter, targets: title, offset: i > 0 ? `-=${duration / 5}` : '-=0' })
        .add({ ...leave, targets: title })
        .add({ ...enter, targets: images, offset: `-=${DURATION / 2}` })
        .add({ ...leave, targets: images });
    });
  }

  // ------------------------------------------------------ pages opened on top

  async function openOverlay(href) {
    if (overlayState !== 'closed') return;
    const url = new URL(href, window.location.href);
    const match = matchRoute(url.pathname);
    overlayState = 'loading';
    let route;
    try {
      route = await loadRoute(match);
    } catch {
      window.location.assign(url);
    }
    if (!alive || !route) return;
    overlayState = 'open';

    closeUrl = window.location.href;
    if (closeUrl !== url.href) {
      window.history.pushState({ overlay: true }, '', url);
      trackPage(href, headFor(route).title);
    }

    const direction = 'cornertopright';
    const id = route.project?.id ?? route.page;
    const onClose = () => {
      closeOverlay();
      window.history.replaceState(null, '', closeUrl);
    };
    const setClass = (className) =>
      render(({ overlay }) => ({ overlay: overlay && { ...overlay, className } }));
    const animating = `module--animate-${direction}`;
    let className = animating;

    body().add('moduleActive');
    render({ overlay: { key: nextKey++, route, id: `_${id}`, className, onClose } });
    endReveal?.();
    endReveal = reveal(
      direction,
      () => {
        render({ galleryHidden: true });
        setClass((className = `vis ${animating}`));
      },
      () => setClass((className = className.replace(animating, '').trim()))
    );
  }

  function closeOverlay() {
    const direction = 'cornerbottomleft';
    render({ galleryClass: `module--animate-${direction}` });
    endHide?.();
    endHide = reveal(
      direction,
      () => {
        render({ galleryHidden: false, overlay: null });
        body().remove('moduleActive');
        overlayState = 'closed';
      },
      () => render({ galleryClass: '' })
    );
  }

  // --------------------------------------------------------------------- input

  function onPopState() {
    if (matchRoute(window.location.pathname)?.page !== 'home' && !window.history.state?.overlay) return;
    ({ category, work } = readUrl());
    render({ category });
    sync();
  }

  function onKeyDown({ key }) {
    if (key === 'ArrowLeft') move(-1);
    if (key === 'ArrowRight') move(1);
  }

  let touch = null;
  function onTouchStart({ touches: [{ clientX: x, clientY: y }] }) {
    touch = { x, y };
  }
  function onTouchMove({ touches: [{ clientX, clientY }] }) {
    if (!touch || transitioning || overlayState === 'open') return;
    const x = touch.x - clientX;
    const y = touch.y - clientY;
    if (Math.abs(x) <= Math.abs(y) || y >= 100) return;
    move(x > 0 ? 1 : -1);
    touch = null;
  }

  const listeners = Object.entries({
    popstate: onPopState,
    resize: aimOverlay,
    keydown: onKeyDown,
    touchstart: onTouchStart,
    touchmove: onTouchMove,
  });
  const targetFor = (type) => (type === 'popstate' || type === 'resize' ? window : document);
  listeners.forEach(([type, listener]) => targetFor(type).addEventListener(type, listener));

  setView((view) => ({ ...view, category }));
  sync();

  return {
    previous: () => move(-1),
    next: () => move(1),

    showCategory(name) {
      category = name;
      render({ category });
      window.history.pushState(window.history.state, '', `${window.location.href.split('?')[0]}?c=${name}`);
      sync();
    },

    openPage(href) {
      if (!body().contains('overlayHidden')) openOverlay(href);
    },

    destroy() {
      alive = false;
      timeline?.pause();
      showOverlay();
      endReveal?.();
      endHide?.();
      listeners.forEach(([type, listener]) => targetFor(type).removeEventListener(type, listener));
    },
  };
}
