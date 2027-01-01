import { useState } from 'react';
import { cx } from './classes';

const SKIP = 5; // seconds, for the arrow keys

export const time = (seconds) => {
  const s = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

/** The line to drag in the audio and video players. onDrag gets the time under the finger, or null. */
export function SeekBar({ position, duration, buffered = 0, onSeek, onDrag }) {
  const [drag, setDragState] = useState(null); // where the knob is held, 0 to 1
  const shown = drag === null ? position : drag * duration;
  const progress = duration ? Math.min(1, shown / duration) : 0;

  function setDrag(ratio) {
    setDragState(ratio);
    onDrag?.(ratio === null ? null : ratio * duration);
  }
  const ratio = (event) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    return Math.min(1, Math.max(0, (event.clientX - left) / width));
  };
  const keys = { ArrowLeft: position - SKIP, ArrowRight: position + SKIP, Home: 0, End: duration };

  return (
    <div
      className={cx('seek', drag !== null && 'drag')}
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
        onSeek(ratio(event) * duration);
        setDrag(null);
      }}
      onPointerCancel={() => setDrag(null)}
      onKeyDown={(event) => {
        if (!(event.key in keys)) return;
        event.preventDefault();
        event.stopPropagation();
        onSeek(keys[event.key]);
      }}
    >
      <div className="seek-rail">
        {buffered > 0 && <div className="seek-buffer" style={{ width: `${Math.min(1, buffered / duration) * 100}%` }} />}
        <div className="seek-fill" style={{ width: `${progress * 100}%` }} />
      </div>
      <div className="seek-knob" style={{ left: `${progress * 100}%` }} />
    </div>
  );
}
