import { useEffect, useRef, useState } from 'react';
import { works } from '@/lib/directory';
import { cx } from './classes';

const AUDIO = /\.(mp3|m4a|wav|ogg)$/i;
const SKIP = 5; // seconds, for the arrow keys

const time = (seconds) => {
  const s = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

/** What to show for a link to a recording: its data-track (or its text), and the project it's from. */
function trackOf(link) {
  const { pathname } = new URL(link.href);
  const project = works[pathname.match(/\/indie\/([^/]+)\//)?.[1]];
  const title = link.closest('[data-track]')?.dataset.track ?? link.textContent.trim();
  return { src: pathname, title: title || project?.title || 'Recording', project };
}

/**
 * Links to audio files play in a bar at the bottom instead of opening the file. It lives outside
 * the pages, so it keeps playing while you look around the site.
 */
export function AudioPlayer() {
  const [track, setTrack] = useState(null);
  const [closing, setClosing] = useState(false);
  const [status, setStatus] = useState('loading'); // loading, playing, paused or error
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [drag, setDrag] = useState(null); // where the knob is held, 0 to 1
  const audioRef = useRef(null);
  const trackRef = useRef(null);

  const play = () => audioRef.current.play().catch((error) => {
    // AbortError: another recording was started before this one could play.
    if (error.name !== 'AbortError') setStatus(error.name === 'NotAllowedError' ? 'paused' : 'error');
  });
  const toggle = () => (audioRef.current.paused ? play() : audioRef.current.pause());

  function open(next) {
    setClosing(false);
    if (trackRef.current?.src === next.src) return toggle();
    trackRef.current = next;
    setTrack(next);
    setStatus('loading');
    setPosition(0);
    setDuration(0);
    setDrag(null);
    audioRef.current.src = next.src;
    play();
  }

  function close() {
    const audio = audioRef.current;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    trackRef.current = null;
    setClosing(true);
  }

  function seek(seconds) {
    const audio = audioRef.current;
    if (!audio.duration) return;
    audio.currentTime = Math.min(audio.duration, Math.max(0, seconds));
    setPosition(audio.currentTime);
  }

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;
    const active = (update) => () => trackRef.current && update();
    const events = {
      playing: active(() => setStatus('playing')),
      waiting: active(() => setStatus('loading')),
      pause: active(() => setStatus('paused')),
      error: active(() => setStatus('error')),
      loadedmetadata: active(() => setDuration(audio.duration)),
      timeupdate: active(() => setPosition(audio.currentTime)),
      ended: active(() => {
        audio.currentTime = 0;
        setStatus('paused');
      }),
    };
    for (const [name, listener] of Object.entries(events)) audio.addEventListener(name, listener);

    function onClick(event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a[href]');
      if (!link || link.hasAttribute('download')) return;
      if (link.origin !== window.location.origin || !AUDIO.test(link.pathname)) return;
      event.preventDefault();
      open(trackOf(link));
    }

    // Space plays and pauses, unless it's meant for something else.
    function onKeyDown(event) {
      if (event.code !== 'Space' || event.repeat || !trackRef.current) return;
      if (event.target.closest?.('input, textarea, select, button, [contenteditable]')) return;
      event.preventDefault();
      toggle();
    }

    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      audio.pause();
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Marks the links to this recording, also on pages opened later.
  const src = closing ? undefined : track?.src;
  useEffect(() => {
    document.documentElement.classList.toggle('has-player', !!src);
    if (!src) return;
    const style = document.createElement('style');
    style.textContent = `
      .fullpage p a[href="${src}"] { background: #eceff1; box-shadow: 0 0 0 .12em #eceff1; color: black; text-decoration: none; }
      .fullpage .source a[href="${src}"] h3 { color: white; }`;
    document.head.append(style);
    return () => style.remove();
  }, [src]);

  // The lock screen and media keys.
  useEffect(() => {
    if (!('mediaSession' in navigator) || !src) return;
    const { title, project } = track;
    navigator.mediaSession.metadata = new MediaMetadata({
      title,
      artist: 'Hızal Çelik',
      album: project?.title ?? '',
      artwork: project ? [{ src: `/assets/media/thumb/${project.thumb}`, sizes: '500x500' }] : [],
    });
    return () => {
      navigator.mediaSession.metadata = null;
    };
  }, [src]);

  if (!track) return null;

  const { title, project } = track;
  const progress = drag ?? (duration ? position / duration : 0);
  const shown = drag === null ? position : drag * duration;
  const playing = status === 'playing';

  const ratio = (event) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    return Math.min(1, Math.max(0, (event.clientX - left) / width));
  };
  const seekKeys = { ArrowLeft: position - SKIP, ArrowRight: position + SKIP, Home: 0, End: duration };

  return (
    <section
      className={cx('audio-player', status, closing && 'closing')}
      aria-label="Audio player"
      onAnimationEnd={(event) => closing && event.target === event.currentTarget && setTrack(null)}
    >
      {project && <img className="audio-art" src={`/assets/media/thumb-s/${project.thumb}`} alt="" />}
      <div className="audio-track">
        <div className="audio-title">{title}</div>
        <div className="audio-from">
          {status === 'error' ? "This recording couldn't be played." : (
            <>
              <span className="audio-small-time">{time(shown)} / {time(duration)}</span>
              {project && <a href={`/${project.id}/`}>{project.title}</a>}
            </>
          )}
        </div>
      </div>
      <button type="button" className="audio-toggle" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d={playing ? 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z' : 'M3.5 1.5v13L14 8z'} />
        </svg>
      </button>
      <span className="audio-time">{time(shown)}</span>
      <div
        className={cx('audio-seek', drag !== null && 'drag')}
        role="slider"
        tabIndex={0}
        aria-label="Position"
        aria-valuemin={0}
        aria-valuemax={Math.round(duration)}
        aria-valuenow={Math.round(shown)}
        aria-valuetext={`${time(shown)} of ${time(duration)}`}
        onPointerDown={(event) => {
          if (!duration || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          setDrag(ratio(event));
        }}
        onPointerMove={(event) => drag !== null && setDrag(ratio(event))}
        onPointerUp={(event) => {
          if (drag === null) return;
          seek(ratio(event) * duration);
          setDrag(null);
        }}
        onPointerCancel={() => setDrag(null)}
        onKeyDown={(event) => {
          if (!(event.key in seekKeys)) return;
          event.preventDefault();
          seek(seekKeys[event.key]);
        }}
      >
        <div className="audio-rail">
          <div className="audio-fill" style={{ width: `${progress * 100}%` }} />
        </div>
        <div className="audio-knob" style={{ left: `${progress * 100}%` }} />
      </div>
      <span className="audio-time">{time(duration)}</span>
      <button type="button" className="audio-close" onClick={close} aria-label="Close the player">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>
    </section>
  );
}
