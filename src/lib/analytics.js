export function trackPage(page) {
  window.ga?.('set', 'page', page);
  window.ga?.('send', 'pageview');
}
