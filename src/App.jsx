import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AudioPlayer } from '@/components/AudioPlayer';
import { trackPage } from '@/lib/analytics';
import { applyHead } from '@/lib/head';
import { loadedRoute, loadRoute, matchRoute, prefetchRoute } from '@/lib/routes';

export default function App({ initialRoute }) {
  // "visit" remounts the page on every navigation, like a page load would.
  const [{ route, visit }, setState] = useState({ route: initialRoute, visit: 0 });
  const current = useRef(route);

  useEffect(() => {
    let latest = 0;

    // Loads the target page, then swaps it in.
    async function show(match, commit) {
      const ticket = ++latest;
      let next = loadedRoute(match);
      if (!next) {
        try {
          next = await loadRoute(match);
        } catch {
          return commit.fallback(); // e.g. offline, or the site was redeployed
        }
      }
      if (ticket !== latest) return;
      commit.before?.();
      current.current = next;
      flushSync(() => setState((state) => ({ route: next, visit: state.visit + 1 })));
      commit.after?.();
    }

    // Fetches a page's code when the mouse gets to its link, so it opens right away.
    function onPointerOver(event) {
      const link = event.target.closest?.('a[href]');
      if (link?.origin === window.location.origin) prefetchRoute(link.pathname);
    }

    function onClick(event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a[href]');
      if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin || url.hash) return;
      const match = matchRoute(url.pathname);
      if (!match) return;
      event.preventDefault();
      if (!url.pathname.endsWith('/')) url.pathname += '/';
      show(match, {
        before: () => window.history.pushState(null, '', url),
        after: () => {
          window.scrollTo(0, 0);
          trackPage(url.pathname + url.search);
        },
        fallback: () => window.location.assign(url),
      });
    }

    function onPopState(event) {
      // The gallery handles its own history: categories, and projects opened over it.
      const match = matchRoute(window.location.pathname);
      const { page, project } = current.current;
      if (page === 'home' && (match?.page === 'home' || event.state?.overlay)) return;
      // Jumping to an #anchor also ends up here; that's the browser's job.
      if (match?.page === page && match.id === project?.id && page !== 'search') return;
      const reload = () => window.location.reload();
      if (!match) return reload();
      show(match, { fallback: reload });
    }

    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onPopState);
    return () => {
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  useLayoutEffect(() => {
    if (visit > 0) applyHead(route);
  }, [route, visit]);

  return (
    <>
      <route.Component key={visit} project={route.project} />
      <AudioPlayer />
    </>
  );
}
