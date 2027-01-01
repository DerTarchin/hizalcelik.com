// Video files live in Cloudflare R2, made by scripts/video.js.
export const MEDIA = import.meta.env.VITE_MEDIA_URL ?? 'https://media.hiz.al';

const HLS = 'application/vnd.apple.mpegurl';
// How many seconds to have ready: before someone presses play, and while it plays.
const HEAD_START = 6;
const AHEAD = 30;

/**
 * Loads a playlist into a <video>, in the quality that suits the connection and the size of the player.
 * Safari does that itself; other browsers download hls.js the first time there's a video.
 * It loads only the first seconds, so that play starts right away, until start() is called.
 * @returns {{ start: Function, stop: Function }}
 */
export async function attachStream(video, url, onError) {
  if (/Apple/.test(navigator.vendor) && video.canPlayType(HLS)) {
    video.preload = 'auto'; // Safari decides how much that is
    video.src = url;
    return {
      start() {},
      stop() {
        video.removeAttribute('src');
        video.load();
      },
    };
  }
  const { default: Hls } = await import('hls.js/light');
  if (!Hls.isSupported()) {
    video.src = url;
    return { start() {}, stop: () => video.removeAttribute('src') };
  }
  const hls = new Hls({
    capLevelToPlayerSize: true,
    maxBufferLength: HEAD_START,
    maxMaxBufferLength: HEAD_START,
    backBufferLength: 30,
    abrEwmaDefaultEstimate: 2_500_000, // the first guess, in bit/s
  });
  let recovered = false;
  hls.on(Hls.Events.ERROR, (event, { fatal, type }) => {
    if (!fatal) return;
    if (type === Hls.ErrorTypes.MEDIA_ERROR && !recovered) {
      recovered = true;
      hls.recoverMediaError();
    } else onError();
  });
  hls.loadSource(url);
  hls.attachMedia(video);
  return {
    start() {
      hls.config.maxBufferLength = AHEAD;
      hls.config.maxMaxBufferLength = AHEAD * 2;
    },
    stop: () => hls.destroy(),
  };
}
