// Google Analytics 4. Every page view is sent from here, because pages change without a page load.
const ID = 'G-WV7E7RDD1P';
const isLive = () => /(^|\.)hizalcelik\.com$/.test(window.location.hostname);

let previous;

function gtag() {
  window.dataLayer.push(arguments); // Google's script needs the arguments object, not an array
}

/** @param page  address of the page, with or without the domain */
export function trackPage(page, title = document.title) {
  if (!isLive()) return;
  const url = new URL(page, window.location.href).href;
  gtag('event', 'page_view', {
    page_location: url,
    page_title: title,
    page_referrer: previous ?? document.referrer,
  });
  previous = url;
}

/** Counts the first page, and loads Google's script once the page is done loading. */
export function startAnalytics() {
  if (!isLive()) return;
  window.dataLayer = window.dataLayer || [];
  gtag('js', new Date());
  gtag('config', ID, { send_page_view: false });
  trackPage(window.location.href);

  const load = () => {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
    document.head.append(script);
  };
  if (document.readyState === 'complete') load();
  else window.addEventListener('load', load, { once: true });
}
