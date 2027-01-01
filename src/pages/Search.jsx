import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Autocomplete } from '@/components/Autocomplete';
import { cx } from '@/components/classes';
import { Page } from '@/components/Page';
import { SortMenu } from '@/components/SortMenu';
import { trackPage } from '@/lib/analytics';
import { isMobile } from '@/lib/environment';
import { headFor } from '@/lib/head';
import { everything, search, sortedTiles, suggestions } from '@/lib/search-index';

const normalize = (text) => text.toLowerCase().trim();

/** Reads ?k=art/&d=0&s=date (d=0: without sketches and experiments). */
function readUrl() {
  // Not URLSearchParams: a "+" in the address is part of the query, not a space.
  const params = Object.fromEntries(
    window.location.search
      .slice(1)
      .split('&')
      .map((part) => part.split(/=(.*)/s).map(decodeURIComponent))
  );
  return {
    text: (params.k ?? '').split('/')[0],
    doodles: params.d !== '0',
    sort: params.s?.startsWith('date') ? 'date' : 'featured',
  };
}

/** Counts a search once: when the typing stops, or when leaving the page before that. */
function useSearchTracking() {
  const pending = useRef(null);
  function send() {
    if (!pending.current) return;
    clearTimeout(pending.current.timer);
    trackPage(pending.current.page, headFor({ page: 'search' }).title);
    pending.current = null;
  }
  useLayoutEffect(() => send, []); // runs before the next page is counted
  return (page) => {
    clearTimeout(pending.current?.timer);
    pending.current = { page, timer: setTimeout(send, 1500) };
  };
}

/** "All Works": every project as a tile, with search. */
export default function Search({ overlay }) {
  const [text, setText] = useState('');
  const [result, setResult] = useState(everything);
  const [doodles, setDoodles] = useState(true);
  const [sort, setSort] = useState('featured');
  // The tiles wait until we know what the address asks for, so nothing flashes by.
  const [ready, setReady] = useState(false);
  const input = useRef(null);
  const trackSearch = useSearchTracking();

  useEffect(() => {
    const fromUrl = readUrl();
    setText(fromUrl.text);
    setResult(search(normalize(fromUrl.text)));
    setDoodles(fromUrl.doodles);
    setSort(fromUrl.sort);
    setReady(true);
    if (!isMobile()) input.current.focus();
  }, []);

  function update({ text: nextText = text, doodles: nextDoodles = doodles, sort: nextSort = sort }) {
    const next = search(normalize(nextText), result);
    setText(nextText);
    setResult(next);
    setDoodles(nextDoodles);
    setSort(nextSort);
    const params = [
      next.query && `k=${next.query}`,
      !nextDoodles && 'd=0',
      nextSort !== 'featured' && `s=${nextSort}`,
    ]
      .filter(Boolean)
      .join('&');
    const query = params && `?${params}`;
    window.history.replaceState(window.history.state, '', window.location.href.split('?')[0] + query);
    trackSearch(`/search/${query}`);
  }

  const visible = useMemo(
    () => new Set(result.tiles.filter((tile) => doodles || !tile.doodle)),
    [result, doodles]
  );

  return (
    <Page name="search" className="projindex" overlay={overlay}>
      <h2 style={{ marginBottom: '30px' }}>All Works</h2>

      <div className="search-bar">
        <Autocomplete
          id="filter"
          placeholder={ready && isMobile() ? 'Search for anything' : 'Search for anything (i.e. javascript)'}
          inputRef={input}
          value={text}
          onChange={(value) => update({ text: value })}
          suggestions={suggestions}
        />
        <SortMenu
          options={{ featured: 'Featured', date: 'Date' }}
          value={sort}
          onChange={(value) => update({ sort: value })}
        />
      </div>
      <div className="filter-sub">
        <div className="filter-checkbox">
          <label className="checkbox path">
            <input
              type="checkbox"
              id="doodle"
              checked={doodles}
              onChange={(event) => update({ doodles: event.target.checked })}
            />
            <svg viewBox="0 0 21 21">
              <path d="M5,10.75 L8.5,14.25 L19.4,2.3 C18.8333333,1.43333333 18.0333333,1 17,1 L4,1 C2.35,1 1,2.35 1,4 L1,17 C1,18.65 2.35,20 4,20 L17,20 C18.65,20 20,18.65 20,17 L20,7.99769186" />
            </svg>
          </label> <span>Include sketches and creative experiments</span>
        </div>
        <div id="count">{ready && `${visible.size} project${visible.size === 1 ? '' : 's'}`}</div>
      </div>

      <TileGrid tiles={sortedTiles[sort]} visible={visible} ready={ready} />
    </Page>
  );
}

/** The tiles, and the bar at the bottom describing the one under the mouse. */
function TileGrid({ tiles, visible, ready }) {
  const [hovered, setHovered] = useState(null);
  const [shown, setShown] = useState(false);

  function hover(tile) {
    if (isMobile()) return;
    setHovered(tile);
    setShown(true);
  }

  return (
    <>
      <ul className="thumbs" id="index-thumbs" onMouseLeave={() => setShown(false)}>
        {ready &&
          tiles.map((tile) => <Tile key={tile.key} tile={tile} hidden={!visible.has(tile)} onHover={hover} />)}
      </ul>

      <div className={cx('tooltip', shown && 'show')} id="tooltip">
        <div className="fullpage-content">
          <div id="tooltip_title">{hovered?.title}</div>
          <div>
            <span id="tooltip_year">{hovered?.year}</span>
            <span id="tooltip_info">{hovered?.info}</span>
          </div>
          <div
            id="tooltip_img"
            style={hovered ? { backgroundImage: `url(/assets/media/thumb/${hovered.thumb})` } : undefined}
          />
        </div>
      </div>
    </>
  );
}

const Tile = memo(
  function Tile({ tile, hidden, onHover }) {
    const { id, group_id, url, title, thumb, thumb_vid } = tile;
    const link = url ? { target: '_blank', href: url } : { href: `/${group_id ?? id}` };
    return (
      <li id={id} style={hidden ? { display: 'none' } : undefined} onMouseMove={() => onHover(tile)}>
        <div className="thumb-space" />
        <a {...link}>
          {thumb_vid && (
            <video
              className="b-lazy"
              autoPlay
              playsInline
              loop
              muted
              data-src={`/assets/media/thumb/${thumb_vid}`}
              poster="/assets/media/black.jpg"
            />
          )}
          <img
            className="b-lazy"
            data-src-s={`/assets/media/thumb-s/${thumb}`}
            data-src={`/assets/media/thumb/${thumb}`}
            src="/assets/media/black.jpg"
            alt={title}
          />
          <div className="thumb-overlay">
            <span>{title}</span>
          </div>
        </a>
      </li>
    );
  },
  (before, after) => before.hidden === after.hidden // the rest never changes
);
