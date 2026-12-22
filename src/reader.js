import { GLYPHS } from "./glyphs.js";

// Glyphs are compared as a GRID_W x GRID_H map of how much of each cell is white (0 to 1).
export const GRID_W = 8;
export const GRID_H = 12;

// Digits are about 29px tall at 1080p. The range allows for other UI scaling and the taller slash.
const MIN_HEIGHT = 20;
const MAX_HEIGHT = 44;
// Average difference per cell above which a shape isn't any known glyph.
const MAX_DIFFERENCE = 0.2;
const WHITE = 190;

/** White shapes of about digit size. The game's black outlines keep neighbouring digits apart. */
export function findShapes({ data, width, height }, scale) {
  const white = new Uint8Array(width * height);
  for (let i = 0; i < white.length; i++) {
    white[i] = Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]) >= WHITE ? 1 : 0;
  }
  const label = new Int32Array(width * height);
  const stack = [];
  const shapes = [];
  let next = 0;
  for (let start = 0; start < white.length; start++) {
    if (!white[start] || label[start]) continue;
    const id = ++next;
    let x0 = width, x1 = 0, y0 = height, y1 = 0;
    label[start] = id;
    stack.push(start);
    while (stack.length) {
      const p = stack.pop();
      const x = p % width;
      const y = (p - x) / width;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
      for (const [q, inside] of [[p - 1, x > 0], [p + 1, x < width - 1], [p - width, y > 0], [p + width, y < height - 1]]) {
        if (inside && white[q] && !label[q]) {
          label[q] = id;
          stack.push(q);
        }
      }
    }
    const w = x1 - x0 + 1;
    const h = y1 - y0 + 1;
    if (h < MIN_HEIGHT * scale || h > MAX_HEIGHT * scale || w > h * 1.2 || w < h * 0.2) continue;
    shapes.push({ x: x0, y: y0, w, h, grid: toGrid(label, width, id, x0, y0, w, h) });
  }
  return shapes;
}

function toGrid(label, width, id, x0, y0, w, h) {
  // Sample 4x4 points per cell, so shapes of any size give comparable grids.
  const grid = new Array(GRID_W * GRID_H).fill(0);
  for (let sy = 0; sy < GRID_H * 4; sy++) {
    const y = y0 + Math.floor(((sy + 0.5) * h) / (GRID_H * 4));
    for (let sx = 0; sx < GRID_W * 4; sx++) {
      const x = x0 + Math.floor(((sx + 0.5) * w) / (GRID_W * 4));
      if (label[y * width + x] === id) grid[(sy >> 2) * GRID_W + (sx >> 2)] += 1 / 16;
    }
  }
  return grid;
}

function classify(shape) {
  let best = null;
  let bestDifference = MAX_DIFFERENCE;
  for (const glyph of GLYPHS) {
    let difference = Math.abs(shape.w / shape.h - glyph.aspect) / 2;
    for (let i = 0; i < shape.grid.length; i++) {
      difference += Math.abs(shape.grid[i] - glyph.grid[i]) / shape.grid.length;
    }
    if (difference < bestDifference) {
      best = glyph.char;
      bestDifference = difference;
    }
  }
  return best;
}

/**
 * The round from the "24/100" counter in the top strip of a game frame, or null when it isn't
 * showing. The counter moves left when a tower's panel opens over it, so this looks for the
 * text itself instead of a fixed place. `scale` is the game's size relative to 1080p.
 */
export function readRound(image, scale) {
  const glyphs = findShapes(image, scale)
    .map((shape) => ({ ...shape, char: classify(shape) }))
    .filter((g) => g.char !== null)
    .sort((a, b) => a.x - b.x);

  const besides = (a, b) =>
    b.x - (a.x + a.w) < 14 * scale && Math.abs(a.y + a.h / 2 - (b.y + b.h / 2)) < 8 * scale;

  let text = "";
  const lines = [];
  glyphs.forEach((g, i) => {
    if (i > 0 && !besides(glyphs[i - 1], g)) {
      lines.push(text);
      text = "";
    }
    text += g.char;
  });
  lines.push(text);

  for (const line of lines) {
    const match = /^(\d{1,3})\/100$/.exec(line);
    const round = match ? Number(match[1]) : 0;
    if (round >= 1 && round <= 100) return round;
  }
  return null;
}
