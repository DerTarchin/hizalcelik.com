import anime from '@/vendor/anime';

// Card images are cropped to fill their box ("in") and shrink to show the whole
// picture on hover ("out"). Which side fits the box depends on both aspect ratios.

function measure(img) {
  const box = img.parentNode;
  const size = box.dataset.size?.split('x').map(Number);
  const width = size ? size[0] : img.naturalWidth;
  const height = size ? size[1] : img.naturalHeight;
  const boxWidth = box.offsetWidth;
  const boxHeight = box.offsetHeight;
  const ratio = width / height;
  // Wider than the box: as high as the box, with the sides cut off. Otherwise the other way around.
  const fillsHeight = ratio >= boxWidth / boxHeight;
  return {
    current: { width: img.offsetWidth || width, height: img.offsetHeight || height },
    fillsHeight,
    in: fillsHeight
      ? { width: ratio * boxHeight, height: boxHeight }
      : { width: boxWidth, height: boxWidth / ratio },
    out: fillsHeight
      ? { width: boxWidth, height: boxWidth / ratio }
      : { width: ratio * boxHeight, height: boxHeight },
  };
}

/** Makes the image fill its box, or fit inside it while zoomed out. Again whenever the box changes shape. */
export function fitCardImage(img) {
  const isOut = img.classList.contains('zoom-out');
  const { fillsHeight } = measure(img);
  Object.assign(img.style, {
    width: isOut || fillsHeight ? '' : '100%',
    height: !isOut && fillsHeight ? '100%' : '',
    maxWidth: isOut ? '100%' : 'none',
    maxHeight: isOut ? '100%' : 'none',
  });
}

// Each image's latest zoom. A hover that interrupts one reverses it; other cards aren't affected.
const zooms = new WeakMap();

export const isZooming = (img) => zooms.get(img)?.completed === false;

/** @param zoom "in" or "out" */
export function animateCardImage(zoom, img) {
  if (isZooming(img)) {
    const running = zooms.get(img);
    running.play();
    running.reverse();
    return;
  }
  const sizes = measure(img);
  const { current, [zoom]: target } = sizes;
  const animation = anime({
    targets: img,
    width: [`${current.width}px`, `${target.width}px`],
    height: [`${current.height}px`, `${target.height}px`],
    duration: 100,
    easing: 'easeInCubic',
    begin: () => {
      img.style.maxWidth = 'none';
      img.style.maxHeight = 'none';
    },
    // Relative sizes again, instead of the pixels it just animated.
    complete: () => fitCardImage(img),
  });
  zooms.set(img, animation);
}
