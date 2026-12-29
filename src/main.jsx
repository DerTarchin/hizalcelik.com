import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { startAnalytics } from './lib/analytics';
import { initEnvironment } from './lib/environment';
import { applyHead } from './lib/head';
import { initLazyLoading } from './lib/lazy';
import { loadRoute, matchRoute } from './lib/routes';
import './styles/index.css';

async function start() {
  startAnalytics();
  initEnvironment();

  const root = document.getElementById('root');
  const route = await loadRoute(matchRoute(window.location.pathname) ?? { page: 'home' });
  const app = <App initialRoute={route} />;

  if (root.firstElementChild) {
    hydrateRoot(root, app);
  } else {
    // `npm run dev` serves an empty page; the built site is prerendered.
    applyHead(route);
    createRoot(root).render(app);
  }
  initLazyLoading();
}

start();
