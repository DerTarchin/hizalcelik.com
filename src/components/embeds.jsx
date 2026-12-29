import { cx } from './classes';

/** 16:9 box around an iframe. ratio="2.35:1" or "2.4:1" makes it widescreen. */
function Frame({ spaced, ratio, anchor, id = anchor, className, style, children }) {
  return (
    <div className={cx('responsive-embed', spaced && 'spaced', className)} data-ratio={ratio} id={id} style={style}>
      {children}
    </div>
  );
}

/** Any page in an iframe. */
export function Embed({ src, lazy, ...frame }) {
  return (
    <Frame {...frame}>
      <iframe
        className="b-lazy"
        {...(lazy ? { 'data-src': src } : { src })}
        frameBorder="0"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </Frame>
  );
}

/** `autoplay` also loops. */
export function Vimeo({ id, autoplay, muted, showTitle, showAuthor, ...frame }) {
  const params = [
    autoplay && 'autoplay=1&loop=1',
    'color=ffffff',
    !showTitle && 'title=0',
    !showAuthor && 'byline=0&portrait=0',
    muted && 'muted=1',
  ];
  return (
    <Frame {...frame}>
      <iframe
        className="b-lazy"
        data-src={`https://player.vimeo.com/video/${id}?${params.filter(Boolean).join('&')}`}
        frameBorder="0"
        webkitallowfullscreen=""
        mozallowfullscreen=""
        allowFullScreen
      />
    </Frame>
  );
}

/** `autoplay` is always muted, or browsers would block it. */
export function YouTube({ id, autoplay, loop, related, ...frame }) {
  const params = [
    loop && 'version=3',
    !related && 'rel=0&showinfo=0',
    autoplay && 'autoplay=1&mute=1',
    loop && `loop=1&playlist=${id}`,
  ].filter(Boolean);
  const src = `https://www.youtube.com/embed/${id}${params.length ? '?' : ''}${params.join('&')}`;
  return <Embed src={src} {...frame} />;
}

/** A 3D model. */
export function Sketchfab({ id }) {
  return (
    <div className="spaced">
      <iframe
        title="A 3D model"
        width="100%"
        height="300"
        src={`https://sketchfab.com/models/${id}/embed`}
        frameBorder="0"
        allow="autoplay; fullscreen; vr"
        mozallowfullscreen="true"
        webkitallowfullscreen="true"
      />
    </div>
  );
}
