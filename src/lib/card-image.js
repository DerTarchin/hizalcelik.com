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
  const boxRatio = boxWidth / boxHeight;
  const flip = (width > height && ratio < boxRatio) || (width < height && ratio > boxRatio);

  const fillsHeight =
    (width > height && !flip) || (width < height && flip) || (width === height && boxWidth <= boxHeight);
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

export function fitCardImage(img) {
  if (measure(img).fillsHeight) img.style.height = '100%';
  else img.style.width = '100%';
}

/** Swaps the animated pixel sizes for relative ones, so the image keeps up with resizing. */
function settle(img) {
  const { style } = img;
  style.width = '';
  style.height = '';
  if (img.classList.contains('zoom-out')) {
    style.maxWidth = '100%';
    style.maxHeight = '100%';
    return;
  }
  style.maxWidth = 'none';
  style.maxHeight = 'none';
  const { offsetWidth: w, offsetHeight: h } = img;
  const { offsetWidth: boxW, offsetHeight: boxH } = img.parentNode;
  const flip = (w > h && w / h < boxW / boxH) || (w < h && w / h > boxW / boxH);
  if ((w > h && !flip) || (w < h && flip) || (w === h && boxW < boxH)) style.height = '100%';
  else style.width = '100%';
}

// Each image's latest zoom. A hover that interrupts one reverses it; other cards aren't affected.
const zooms = new WeakMap();

/** @param zoom "in" or "out" */
export function animateCardImage(zoom, img) {
  const running = zooms.get(img);
  if (running && !running.completed) {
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
    complete: () => settle(img),
  });
  zooms.set(img, animation);
}
