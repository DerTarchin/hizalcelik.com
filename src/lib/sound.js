// One thing with sound at a time: starting a video pauses the audio player, and the other way around.

const EVENT = 'sound-started';

export const soundStarted = (source) => window.dispatchEvent(new CustomEvent(EVENT, { detail: source }));

/** Calls `pause` when something other than `source` starts making sound. */
export function onOtherSound(source, pause) {
  const listener = ({ detail }) => detail !== source && pause();
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
