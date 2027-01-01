// Lazy loading: anything with class "b-lazy" gets its data-src once it nears the screen,
// and then the class "b-loaded". data-src-s / data-src-m are for smaller screens, and the
// part after "|" is for high-density ones. Use the components in src/components instead of
// writing that markup by hand. New elements are picked up by themselves.

// Embedded pages start a full screen early: one that starts while it's already in view
// freezes scrolling for a moment.
const MARGIN = { frame: '100%', other: '100px' };

/** Page images: the smallest file that looks sharp at the height it's shown at. */
function sourceBySize(element) {
  // More than twice the pixels is hard to see, and so is a file that's stretched a little.
  const height = (element.clientHeight * Math.min(window.devicePixelRatio, 2)) / 1.5;
  const source = (name) => element.getAttribute(name);
  return source(height <= 200 ? 'data-src-200' : height <= 400 ? 'data-src-400' : 'data-src');
}

function sourceOf(element) {
  if (element.hasAttribute('data-src-200')) return sourceBySize(element);
  const { srcS, srcM, src } = element.dataset;
  const width = window.screen.width;
  const [normal, dense] = ((width <= 767 && srcS) || (width > 767 && width <= 1200 && srcM) || src || '').split('|');
  return window.devicePixelRatio > 1 && dense ? dense : normal;
}

// A bad connection can lose a download, and the image would stay blurred.
const RETRY_AFTER = [1, 2, 5, 10, 20, 30, 60];

const download = (src) =>
  new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = src;
  });

async function load(element) {
  const src = sourceOf(element);
  if (!src) return;
  const isImage = element instanceof HTMLImageElement;
  if (isImage || !('src' in element)) {
    // Downloaded first, so the placeholder stays until the image is complete.
    let isLoaded = await download(src);
    for (const seconds of RETRY_AFTER) {
      if (isLoaded || !element.isConnected) break;
      await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
      isLoaded = await download(src);
    }
    if (!isLoaded) return element.classList.add('b-error');
  }
  if (element.matches('.ps-img video')) {
    // The placeholder stays until the first frame is there.
    await new Promise((resolve) => {
      element.addEventListener('loadeddata', resolve, { once: true });
      element.src = src;
      // Browsers can refuse to start it, like iPhones saving power. Then a tap does.
      element.play().catch(() => document.addEventListener('touchend', () => element.play().catch(() => {}), { once: true }));
    });
  } else if ('src' in element) element.src = src;
  else element.style.backgroundImage = `url("${src}")`;
  element.classList.add('b-loaded');
  for (const name of ['data-src', 'data-src-s', 'data-src-m', 'data-src-200', 'data-src-400']) element.removeAttribute(name);
}

export function initLazyLoading() {
  const watch = (rootMargin) => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          load(target);
        }
      },
      { rootMargin }
    );
    return observer;
  };
  const frames = watch(MARGIN.frame);
  const others = watch(MARGIN.other);
  const observe = (element) => (element instanceof HTMLIFrameElement ? frames : others).observe(element);

  document.querySelectorAll('.b-lazy').forEach(observe);
  new MutationObserver((changes) => {
    for (const { addedNodes, removedNodes } of changes) {
      for (const node of addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches('.b-lazy')) observe(node);
        node.querySelectorAll('.b-lazy').forEach(observe);
      }
      for (const node of removedNodes) {
        if (!(node instanceof Element) || node.isConnected) continue;
        for (const element of [node, ...node.querySelectorAll('.b-lazy')]) {
          frames.unobserve(element);
          others.unobserve(element);
        }
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
}
