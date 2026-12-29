// The button and tags over the gallery open like barn doors, along the line between two
// pictures behind them. This finds that line and hands it to the .doors rules in main.css.

/** The lines between a frame's pictures, as [x1, y1, x2, y2] on screen. */
function dividingLines(frame) {
  const frameBox = frame.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = frame;
  const lines = [];
  for (const shard of frame.querySelectorAll('.shard')) {
    const shape = getComputedStyle(shard).clipPath.match(/^polygon\((.*)\)$/)?.[1];
    if (!shape) continue;
    const points = shape
      .replace(/^(nonzero|evenodd),/, '')
      .split(',')
      .map((point) => point.trim().split(/\s+/).map(parseFloat))
      .map(([x, y]) => [
        shard.offsetLeft + (x / 100) * shard.offsetWidth,
        shard.offsetTop + (y / 100) * shard.offsetHeight,
      ]);
    points.forEach(([x1, y1], i) => {
      const [x2, y2] = points[(i + 1) % points.length];
      const onEdge = (a, b, end) => Math.max(a, b) <= end * 0.01 || Math.min(a, b) >= end * 0.99;
      if (onEdge(x1, x2, width) || onEdge(y1, y2, height)) return;
      if (Math.hypot(x2 - x1, y2 - y1) < 20) return;
      lines.push([x1 + frameBox.left, y1 + frameBox.top, x2 + frameBox.left, y2 + frameBox.top]);
    });
  }
  return lines;
}

function distance([x1, y1, x2, y2], x, y) {
  const [dx, dy] = [x2 - x1, y2 - y1];
  const along = ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy);
  const t = Math.min(1, Math.max(0, along));
  return Math.hypot(x1 + t * dx - x, y1 + t * dy - y);
}

/** Lines the doors up with whichever dividing line is closest to the middle of each element. */
export function aimDoors(frame, elements) {
  const lines = frame ? dividingLines(frame) : [];
  if (!lines.length) return;
  for (const element of elements) {
    const box = element.getBoundingClientRect();
    if (!box.width) continue;
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const [x1, y1, x2, y2] = lines.reduce((a, b) => (distance(b, x, y) < distance(a, x, y) ? b : a));
    // How far the line moves sideways for every pixel down. Capped, for lines that are nearly flat.
    const lean = Math.max(-4, Math.min(4, (x2 - x1) / (y2 - y1 || 0.01)));
    // Open from where the line crosses. If that's near an end, or beyond it, from the middle.
    const crossing = (x1 + (y - y1) * lean - box.left) / box.width;
    const seam = (crossing > 0.2 && crossing < 0.8 ? crossing : 0.5) * box.width;
    element.style.setProperty('--seam', `${seam.toFixed(1)}px`);
    element.style.setProperty('--lean', `${((lean * box.height) / 2).toFixed(1)}px`);
  }
}
