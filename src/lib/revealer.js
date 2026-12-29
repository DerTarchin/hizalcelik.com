// Page reveal effect: coloured layers wipe across the screen while the content changes.
// Adapted from Codrops (http://www.codrops.com, MIT). The animation is in styles/animations.css.

const ROTATION = { cornertopright: -135, cornerbottomleft: 45 };
const COLORS = ['#202023', '#a3a3a3'];

/**
 * @param direction  "cornertopright" or "cornerbottomleft"
 * @param onCovered  called when the screen is covered, to swap the content
 * @param onEnd      called when the content is fully visible again
 * @returns a function that removes the effect
 */
export function reveal(direction, onCovered, onEnd) {
  const size = `${Math.hypot(window.innerWidth, window.innerHeight)}px`;
  const wrapper = document.createElement('div');
  wrapper.className = 'revealer';
  Object.assign(wrapper.style, {
    width: size,
    height: size,
    transform: `translate3d(-50%,-50%,0) rotate3d(0,0,1,${ROTATION[direction]}deg) translate3d(0,${size},0)`,
    opacity: 1,
  });

  let running = COLORS.length;
  for (const color of COLORS) {
    const layer = document.createElement('div');
    layer.className = 'revealer__layer';
    layer.style.background = color;
    layer.addEventListener(
      'animationend',
      () => {
        if (--running) return;
        wrapper.classList.remove(`revealer--${direction}`, 'revealer--animate');
        wrapper.style.opacity = 0;
        onEnd();
      },
      { once: true }
    );
    wrapper.append(layer);
  }
  document.body.append(wrapper);
  wrapper.classList.add(`revealer--${direction}`, 'revealer--animate');
  const timer = setTimeout(onCovered, 750);

  return () => {
    clearTimeout(timer);
    wrapper.remove();
  };
}
