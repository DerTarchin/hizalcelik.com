import Blazy from 'blazy';

// Lazy loading: anything with class "b-lazy" gets its data-src once it nears the
// viewport, picking data-src-s / data-src-m on smaller screens and the part after
// "|" on high-density ones. Use the components in src/components instead of
// writing that markup by hand.
let blazy;

export function initLazyLoading() {
  blazy = new Blazy({
    breakpoints: [
      { width: 767, src: 'data-src-s' },
      { width: 1200, src: 'data-src-m' },
    ],
  });
  setInterval(loadVisible, 1500); // catches layout changes that don't scroll or resize
}

export function loadVisible() {
  blazy?.revalidate();
}
