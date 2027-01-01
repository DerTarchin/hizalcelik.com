import { useEffect, useRef, useState } from 'react';
import { cx } from '@/components/classes';
import { Navigation } from '@/components/Navigation';
import { categories } from '@/lib/directory';
import { isMobile } from '@/lib/environment';
import { createGalleryController, initialView } from '@/lib/gallery-controller';
import anime from '@/vendor/anime';

/** The gallery: intro slideshow, one project at a time per category, and pages opened on top. */
export default function Home() {
  const [view, setView] = useState(initialView);
  const elements = { view: useRef(null), gallery: useRef(null), info: useRef(null) };
  const controller = useRef(null);

  useEffect(() => {
    controller.current = createGalleryController(setView, elements);
    return () => controller.current.destroy();
  }, []);

  // Links without a real address (see Panel) open on top of the gallery.
  function onClick(event) {
    const link = event.target.closest('a');
    if (!link || link.hasAttribute('href')) return;
    event.preventDefault();
    const url = link.getAttribute('url');
    if (url) controller.current.openPage(url);
  }

  const { category, frames, panel, overlay, galleryHidden, galleryClass } = view;

  return (
    <>
      <Navigation page="home" category={category} onCategory={(name) => controller.current.showCategory(name)} />

      <section
        id="gallery-view"
        className={cx('gallery-view', galleryClass)}
        ref={elements.view}
        style={galleryHidden ? { display: 'none' } : undefined}
        onClick={onClick}
      >
        <div className="gallery" id="gallery" ref={elements.gallery}>
          {frames.map(({ key, ...frame }) => (
            <Frame key={key} {...frame} />
          ))}
        </div>

        <PanelOverlay panel={panel} />

        <div className="gallery-info" id="gallery-info" ref={elements.info}>
          {panel?.showInfo && <Caption key={panel.key} work={panel.work} />}
        </div>

        <Arrow side="prev" onClick={() => controller.current.previous()} />
        <Arrow side="next" onClick={() => controller.current.next()} />
      </section>

      {overlay && (
        <overlay.route.Component key={overlay.key} project={overlay.route.project} overlay={overlay} />
      )}
    </>
  );
}

/** A project's pictures, cut into shards. The shapes are the .style-1 to .style-5 rules in main.css. */
function Frame({ work, state, hidden, title }) {
  return (
    <div
      className={cx('frame', `style-${work.style}`, state)}
      id={`frame-${work.id}`}
      style={hidden ? { display: 'none' } : undefined}
    >
      {title && <div className="overlay-title">{title}</div>}
      {work.img.map((img, i) => (
        <div key={i} className={`shard shard-${i + 1}`}>
          <div
            className="img b-lazy"
            data-src-s={`/assets/media/gallery-s/${img}`}
            data-src-m={`/assets/media/gallery-m/${img}`}
            data-src={`/assets/media/gallery-l/${img}`}
            style={{ backgroundImage: `url('/assets/media/gallery-xs/${img}')` }}
          />
        </div>
      ))}
    </div>
  );
}

/** The button and tags that appear over the pictures. */
function PanelOverlay({ panel }) {
  const tags = panel?.work.tags?.split(', ').filter((tag) => !categories.includes(tag)) ?? [];
  return (
    <div className="gallery-overlay" id="overlay">
      <a className="overlay-btn anim-btn doors" id="overlay-btn" target="_blank" {...panel?.button}>
        <span id="overlay-btn-txt">{panel?.work.btn}</span>
        <span className="line-left" />
        <span className="line-top" />
        <span className="line-right" />
        <span className="line-bottom" />
      </a>
      <div className="overlay-tags-wrapper">
        <ul className="overlay-tags doors" id="overlay-tags">
          {tags.map((tag) => (
            <li key={tag}>
              <a url={`/search/?k=${tag.toLowerCase()}`}>{tag}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Caption({ work }) {
  return (
    <span>
      <span className="title">
        <Letters text={work.title} />
      </span> <span className="description">
        <Letters text={work.info} />
      </span> <span className="year">{work.year}</span>
    </span>
  );
}

/** Wraps every letter so they can drop in one by one. */
const Letters = ({ text = '' }) =>
  [...text].map((letter, i) =>
    letter === ' ' ? (
      ' '
    ) : (
      <span key={i} className="letter">
        {letter}
      </span>
    )
  );

const ARROW = { dormant: '25 5 50 45 25 45 0 45', active: '25 5 50 45 25 30 0 45' };

function Arrow({ side, onClick }) {
  const shape = useRef(null);
  function animate(points) {
    if (isMobile()) return;
    anime.remove(shape.current);
    anime({ targets: shape.current, points, duration: 700, elasticity: 600 });
  }
  return (
    <div
      className={`nav-arrow-container nav-arrow-container-${side}`}
      onClick={onClick}
      onMouseEnter={() => animate(ARROW.active)}
      onMouseLeave={() => animate(ARROW.dormant)}
    >
      <svg className={`nav-arrow nav-arrow-${side}`} id={side} viewBox="0 0 50 50" preserveAspectRatio="none">
        <polygon ref={shape} points="25,5 50,45 25,45 0,45" />
        {/* the outline inside the arrow, on phones */}
        <polygon className="nav-arrow-line" points="25,13.8 41.4,40 8.6,40" pathLength="1" />
      </svg>
    </div>
  );
}
