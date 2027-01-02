// Used at build time by scripts/prerender.js to turn every route into static HTML.
import { renderToString } from 'react-dom/server';
import App from './App';
import { bodyClass, dataPage, headFor, headHtml } from './lib/head';
import { allRoutes, loadRoute } from './lib/routes';

export async function renderAll() {
  return Promise.all(
    allRoutes().map(async (match) => {
      const route = await loadRoute(match);
      return {
        page: match.page,
        id: match.id,
        path: match.page === 'home' ? '' : (match.id ?? match.page),
        html: renderToString(<App initialRoute={route} />),
        head: headHtml(route),
        secret: headFor(route).secret,
        bodyClass: bodyClass(route),
        dataPage: dataPage(route),
      };
    })
  );
}
