import { useEffect, useRef, useState } from 'react';
import { onOtherSound, soundStarted } from '@/lib/sound';
import { attachStream, MEDIA } from '@/lib/stream';
import { cx } from './classes';
import { useProjectId } from './ProjectContext';
import { SeekBar, time } from './SeekBar';

const ICONS = {
  play: 'M3.5 1.5v13L14 8z',
  pause: 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z',
};
const HIDE_AFTER = 2500; // ms without moving, for the controls

/**
 * A video in the site's own player. Convert it first: npm run video -- <project> <name> <file>
 * prints the line to use.
 * autoplay  plays without sound while it's on the screen, and repeats
 * silent    the video has no sound, so there's no sound button
 */
export function Video({ name, ratio, autoplay, silent, title, spaced, id, style }) {
  const base = `${MEDIA}/${useProjectId()}/${name}`;
  const root = useRef(null);
  const videoRef = useRef(null);
  const stream = useRef(null); // a promise of { start, stop }, once the video is attached
  const wanted = useRef(false); // whether it should play when it's on the screen
  const hideTimer = useRef(null);
  const [started, setStarted] = useState(false);
  const [status, setStatus] = useState('paused'); // loading, playing, paused or error
  const [muted, setMuted] = useState(!!autoplay);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [drag, setDrag] = useState(null);
  const [active, setActive] = useState(false); // the controls are showing
  const [full, setFull] = useState(false);

  /** Loads the first seconds. */
  const attach = () =>
    (stream.current ??= attachStream(videoRef.current, `${base}/video.m3u8`, () => setStatus('error')));

  async function play() {
    wanted.current = true;
    setStatus('loading');
    (await attach()).start();
    try {
      await videoRef.current?.play();
    } catch (error) {
      // NotAllowedError: the browser wants a click first, like iPhones saving power.
      if (error.name === 'NotAllowedError') {
        wanted.current = false;
        setStatus('paused');
      }
    }
  }

  function pause() {
    wanted.current = false;
    videoRef.current.pause();
  }

  const toggle = () => (videoRef.current.paused ? play() : pause());

  function seek(seconds) {
    const video = videoRef.current;
    if (!video.duration) return;
    video.currentTime = Math.min(video.duration, Math.max(0, seconds));
    setPosition(video.currentTime);
  }

  function toggleSound() {
    const video = videoRef.current;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted) soundStarted(video);
  }

  function toggleFull() {
    const video = videoRef.current;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (root.current.requestFullscreen) root.current.requestFullscreen().catch(() => {});
    else video.webkitEnterFullscreen?.(); // iPhones only do this with their own player
  }

  function showControls() {
    setActive(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setActive(false), HIDE_AFTER);
  }

  useEffect(() => {
    const video = videoRef.current;
    video.muted = !!autoplay;
    const saveData = navigator.connection?.saveData;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || saveData;
    let firstTime = !!autoplay && !still;

    // The first seconds load when the video is almost on the screen, and it only plays while it's there.
    const nearby = new IntersectionObserver(([{ isIntersecting }]) => isIntersecting && !saveData && attach(), {
      rootMargin: '300px',
    });
    const onScreen = new IntersectionObserver(
      ([{ intersectionRatio }]) => {
        if (intersectionRatio >= 0.4 && (wanted.current || firstTime) && video.paused) {
          firstTime = false;
          play();
        } else if (intersectionRatio === 0 && !video.paused) video.pause(); // still wanted, so it resumes
      },
      { threshold: [0, 0.4] }
    );
    nearby.observe(root.current);
    onScreen.observe(root.current);

    const onFullscreen = () => setFull(document.fullscreenElement === root.current);
    document.addEventListener('fullscreenchange', onFullscreen);
    const stopListening = onOtherSound(video, () => !video.muted && !video.paused && pause());
    return () => {
      nearby.disconnect();
      onScreen.disconnect();
      document.removeEventListener('fullscreenchange', onFullscreen);
      stopListening();
      clearTimeout(hideTimer.current);
      stream.current?.then(({ stop }) => stop());
    };
  }, []);

  const playing = status === 'playing' || status === 'loading';
  const shown = drag ?? position;
  const [width, height] = (ratio ?? '16/9').split('/').map(Number);
  const label = title ? `Video: ${title}` : 'Video';

  function onKeyDown(event) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const onButton = event.target.closest('button');
    const actions = { k: toggle, m: silent ? null : toggleSound, f: toggleFull, ' ': onButton ? null : toggle };
    const keys = { ArrowLeft: position - 5, ArrowRight: position + 5 };
    if (event.key === ' ') event.stopPropagation(); // or the audio player would react too
    const action = actions[event.key] ?? (event.key in keys && (() => seek(keys[event.key])));
    if (!action) return;
    event.preventDefault();
    showControls();
    action();
  }

  return (
    <div
      ref={root}
      id={id}
      className={cx('video-player', status, started && 'started', active && 'active', spaced && 'spaced', full && 'full', height > width && 'portrait')}
      style={{ ...style, '--ratio': ratio }}
      role="region"
      aria-label={label}
      onKeyDown={onKeyDown}
      onPointerMove={(event) => event.pointerType === 'mouse' && showControls()}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setActive(false)}
      onFocusCapture={showControls}
    >
      <video
        ref={videoRef}
        poster={`${base}/poster.jpg`}
        playsInline
        muted={autoplay}
        loop={autoplay}
        preload="none"
        onPointerUp={(event) => {
          if (event.button !== 0) return;
          // A tap shows the controls first; a click plays and pauses.
          if (event.pointerType === 'mouse' || !started) toggle();
          else if (active) setActive(false);
          else showControls();
        }}
        onPlaying={(event) => {
          setStarted(true);
          setStatus('playing');
          if (!event.currentTarget.muted) soundStarted(event.currentTarget);
        }}
        onWaiting={() => setStatus('loading')}
        onPause={() => setStatus('paused')}
        onError={() => stream.current && setStatus('error')}
        onEnded={() => (wanted.current = false)}
        onDurationChange={({ currentTarget: { duration: d } }) => Number.isFinite(d) && setDuration(d)}
        onTimeUpdate={({ currentTarget }) => setPosition(currentTarget.currentTime)}
        onProgress={({ currentTarget: { buffered: ranges } }) =>
          setBuffered(ranges.length ? ranges.end(ranges.length - 1) : 0)
        }
      />

      {status === 'error' ? (
        <div className="video-message">This video couldn't be loaded.</div>
      ) : (
        !started && (
          <button type="button" className="video-start" onClick={toggle} aria-label={`Play ${title ?? 'video'}`}>
            {status === 'loading' ? (
              <span className="video-spinner" />
            ) : (
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d={ICONS.play} />
              </svg>
            )}
          </button>
        )
      )}
      {started && status === 'loading' && <span className="video-spinner" />}

      {started && status !== 'error' && (
        <div className="video-controls">
          <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d={playing ? ICONS.pause : ICONS.play} />
            </svg>
          </button>
          <span className="video-time">{time(shown)}</span>
          <SeekBar position={position} duration={duration} buffered={buffered} onSeek={seek} onDrag={setDrag} />
          <span className="video-time">{time(duration)}</span>
          {!silent && (
            <button type="button" onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>
              <svg className="lines" viewBox="0 0 16 16" aria-hidden="true">
                <path className="solid" d="M1.5 5.5h3L8 2.5v11l-3.5-3h-3z" />
                <path d={muted ? 'M10.5 6l4 4M14.5 6l-4 4' : 'M10.5 5.5a3.5 3.5 0 010 5M12.5 3.5a6.4 6.4 0 010 9'} />
              </svg>
            </button>
          )}
          <button type="button" onClick={toggleFull} aria-label={full ? 'Exit full screen' : 'Full screen'}>
            <svg className="lines" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d={full ? 'M6 2v4H2M10 2v4h4M6 14v-4H2M10 14v-4h4' : 'M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4'}
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
