// Arranges a grid of images in rows that fill the width exactly, like Flickr: images in a row
// have the same height, nothing is cropped, and the order stays as written.
//
// Each image gets its width for five sizes of grid, as CSS variables that indie.css picks from.
// So the browser needs no script to lay a grid out, and nothing moves while the page loads.

/** Space between images. Also in indie.css, under .img-grid. */
const GAP = 10;

/** For grids of about `width` pixels: the row height to aim for, and that for `small` grids. */
const PLANS = [
  { name: '--xl', width: 1180, height: 250, small: 115 },
  { name: '--l', width: 880, height: 220, small: 95 },
  { name: '--m', width: 660, height: 190, small: 80 },
  { name: '--s', width: 480, height: 150, small: 65 },
  { name: '--xs', width: 345, height: 120, small: 55 },
];

/** Wider images than this are cropped to it, or they'd be slivers. */
const WIDEST = 4.5;

/** How much rows that differ from each other count, compared with rows that miss the height. */
const EVENNESS = 3;

/** Splits images into rows. Returns the number of images in each. */
function rowsFor(ratios, width, target) {
  const count = ratios.length;
  // Log of the height of a row with images `from` up to `to`, so twice and half are equally far off.
  const logHeight = (from, to, sum) => Math.log((width - GAP * (to - from - 1)) / sum);
  let best = { cost: Infinity };
  // Rows should be alike as well as near the target, so try a range of heights to be alike at.
  for (let step = -12; step <= 12; step++) {
    const offset = step * 0.08;
    const goal = Math.log(target) + offset;
    const costs = [0];
    const starts = [0];
    for (let to = 1; to <= count; to++) {
      costs[to] = Infinity;
      let sum = 0;
      for (let from = to - 1; from >= 0; from--) {
        sum += ratios[from];
        if (width <= GAP * (to - from)) break;
        const cost = costs[from] + (to - from) * EVENNESS * (logHeight(from, to, sum) - goal) ** 2;
        // Between equally good options, the larger rows come first.
        if (cost < costs[to] - 1e-9) [costs[to], starts[to]] = [cost, from];
      }
    }
    const cost = costs[count] + count * offset ** 2;
    if (cost < best.cost - 1e-9) best = { cost, starts };
  }
  const rows = [];
  for (let to = count; to > 0; to = best.starts[to]) rows.unshift(to - best.starts[to]);
  return rows;
}

/** `ratios` are width / height. Returns a style for each image. */
export function justify(ratios, small) {
  const shapes = ratios.map((ratio) => Math.min(ratio, WIDEST));
  const styles = shapes.map((ratio) => ({ '--ratio': +ratio.toFixed(4) }));
  for (const plan of PLANS) {
    let from = 0;
    for (const size of rowsFor(shapes, plan.width, small ? plan.small : plan.height)) {
      const row = shapes.slice(from, from + size);
      const sum = row.reduce((a, b) => a + b);
      row.forEach((ratio, i) => {
        const share = ratio / sum;
        styles[from + i][plan.name] = `calc(${+(share * 100).toFixed(3)}% - ${+(share * GAP * (size - 1)).toFixed(2)}px)`;
      });
      from += size;
    }
  }
  return styles;
}
