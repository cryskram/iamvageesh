import type { SectionId } from "./site";

export type Rect = [x: number, y: number, w: number, h: number];
/** A door in a wall: hinge at (x, y), opening `len` along the wall, swinging to side `s`. */
export type Door = {
  x: number;
  y: number;
  len: number;
  o: "h" | "v";
  s: 1 | -1;
};

// 100 units = 1 m, so room areas read as real dimensions.
export const plans = {
  wide: {
    w: 1200,
    h: 640,
    outer: [60, 60, 1080, 500] as Rect,
    rooms: {
      work: [60, 60, 460, 260],
      orbit: [520, 60, 340, 260],
      stack: [860, 60, 280, 260],
      about: [60, 320, 380, 240],
      contact: [440, 320, 420, 240],
      experience: [860, 320, 280, 240],
    } as Record<SectionId, Rect>,
    doors: [
      { x: 440, y: 400, len: 56, o: "v", s: 1 },
      { x: 456, y: 320, len: 56, o: "h", s: 1 },
      { x: 620, y: 320, len: 56, o: "h", s: 1 },
      { x: 860, y: 420, len: 56, o: "v", s: -1 },
      { x: 860, y: 170, len: 56, o: "v", s: -1 },
      { x: 616, y: 560, len: 64, o: "h", s: -1 },
    ] as Door[],
  },
  tall: {
    w: 600,
    h: 880,
    outer: [40, 40, 520, 780] as Rect,
    rooms: {
      work: [40, 40, 520, 200],
      orbit: [40, 240, 260, 200],
      stack: [300, 240, 260, 200],
      about: [40, 440, 260, 200],
      experience: [300, 440, 260, 200],
      contact: [40, 640, 520, 180],
    } as Record<SectionId, Rect>,
    doors: [
      { x: 120, y: 240, len: 50, o: "h", s: 1 },
      { x: 300, y: 300, len: 50, o: "v", s: 1 },
      { x: 120, y: 440, len: 50, o: "h", s: 1 },
      { x: 400, y: 440, len: 50, o: "h", s: 1 },
      { x: 120, y: 640, len: 50, o: "h", s: 1 },
      { x: 400, y: 640, len: 50, o: "h", s: 1 },
      { x: 270, y: 820, len: 60, o: "h", s: -1 },
    ] as Door[],
  },
};

/** Door leaf plus swing arc, centred on the hinge. */
export function doorPath({ x, y, len, o, s }: Door) {
  const leaf = o === "h" ? [x, y + s * len] : [x + s * len, y];
  const end = o === "h" ? [x + len, y] : [x, y + len];
  const sweep = o === "h" ? (s === -1 ? 1 : 0) : s === 1 ? 1 : 0;
  return `M${x} ${y} L${leaf[0]} ${leaf[1]} A${len} ${len} 0 0 ${sweep} ${end[0]} ${end[1]}`;
}

export const gap = ({ x, y, len, o }: Door) =>
  o === "h"
    ? { x1: x, y1: y, x2: x + len, y2: y }
    : { x1: x, y1: y, x2: x, y2: y + len };
