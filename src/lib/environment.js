// Feature flags the stylesheets rely on, set as classes on <html>.

const root = () => document.documentElement;

export const isMobile = () => window.screen.width <= 767;
export const canHover = () => !root().classList.contains('no-hover');

function addFeatureClasses() {
  const video = document.createElement('video');
  const flags = {
    video: !!video.canPlayType,
    smil: /SVGAnimate/.test(
      {}.toString.call(document.createElementNS('http://www.w3.org/2000/svg', 'animate'))
    ),
    cssanimations: 'animationName' in root().style || 'webkitAnimationName' in root().style,
    clippath: ['clipPath', 'webkitClipPath'].some((prop) => prop in root().style),
  };
  for (const [name, ok] of Object.entries(flags)) root().classList.add(ok ? name : `no-${name}`);
  if (isMobile()) root().classList.add('mobile');
}

function checkVideoAutoplay() {
  const { classList } = root();
  if (classList.contains('videoautoplay')) return;
  classList.remove('no-videoautoplay');
  const video = document.createElement('video');
  video.src = '';
  video.pause();
  const report = () => classList.add(video.paused ? 'no-videoautoplay' : 'videoautoplay');
  const playing = video.play();
  if (playing) playing.then(report, report);
  else report();
}

// "hover" while a mouse is in use, "no-hover" while the screen is being touched.
function trackHover() {
  const { classList } = root();
  let hovering = false;
  let lastTouch = 0;
  const enable = () => {
    if (hovering || Date.now() - lastTouch < 500) return;
    classList.add('hover');
    classList.remove('no-hover');
    hovering = true;
  };
  const touch = () => {
    lastTouch = Date.now();
    if (!hovering) return;
    classList.remove('hover');
    classList.add('no-hover');
    hovering = false;
  };
  document.addEventListener('touchstart', touch, true);
  document.addEventListener('mousemove', enable, true);
  enable();
}

export function initEnvironment() {
  addFeatureClasses();
  checkVideoAutoplay();
  if (!('ontouchstart' in window)) document.addEventListener('click', checkVideoAutoplay);
  trackHover();
}
