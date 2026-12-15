import { getStroke } from "perfect-freehand";

export interface OrganicStrokeOptions {
  size?: number;
  thinning?: number;
  smoothing?: number;
  streamline?: number;
  taperStart?: number;
  taperEnd?: number;
}

/**
 * Convert `perfect-freehand` polygon outline points into a smooth closed SVG path
 * using quadratic Bézier curves (`Q`), eliminating rigid polyline corners.
 */
export function getSvgPathFromStrokePoints(stroke: number[][]): string {
  if (!stroke.length) return "";
  const d: (string | number)[] = ["M", stroke[0][0].toFixed(2), stroke[0][1].toFixed(2), "Q"];
  for (let i = 0; i < stroke.length; i++) {
    const [x0, y0] = stroke[i];
    const [x1, y1] = stroke[(i + 1) % stroke.length];
    d.push(
      x0.toFixed(2),
      y0.toFixed(2),
      ((x0 + x1) / 2).toFixed(2),
      ((y0 + y1) / 2).toFixed(2),
    );
  }
  d.push("Z");
  return d.join(" ");
}

/**
 * Sample an SVG `M / L / Z` polyline path into evenly spaced `[x, y, pressure]` points
 * with deterministic chisel-pressure modulation (SSR-safe, zero Math.random).
 */
function sampleSvgPolyline(pathD: string, stepPx = 3.5): Array<[number, number, number]> {
  const tokens = pathD.match(/[MLZ]|-?\d+(?:\.\d+)?/g) ?? [];
  const vertices: Array<[number, number]> = [];
  let i = 0;
  while (i < tokens.length) {
    const cmd = tokens[i];
    if (cmd === "M" || cmd === "L") {
      const x = Number.parseFloat(tokens[i + 1]);
      const y = Number.parseFloat(tokens[i + 2]);
      if (Number.isFinite(x) && Number.isFinite(y)) {
        vertices.push([x, y]);
      }
      i += 3;
    } else if (cmd === "Z") {
      if (vertices.length > 0) {
        vertices.push([vertices[0][0], vertices[0][1]]);
      }
      i += 1;
    } else {
      i += 1;
    }
  }

  if (vertices.length < 2) return vertices.map(([x, y]) => [x, y, 0.55]);

  const sampled: Array<[number, number, number]> = [];
  for (let seg = 0; seg < vertices.length - 1; seg++) {
    const [x1, y1] = vertices[seg];
    const [x2, y2] = vertices[seg + 1];
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(2, Math.ceil(dist / stepPx));
    for (let s = 0; s <= steps; s++) {
      if (seg > 0 && s === 0) continue;
      const t = s / steps;
      const x = x1 + (x2 - x1) * t;
      const y = y1 + (y2 - y1) * t;
      // Deterministic chisel pressure: firmer at entry/mid, subtle lift at tips
      const edgeTaper = Math.sin(t * Math.PI);
      const microRipple = 0.04 * Math.sin((x + y) * 0.28 + seg);
      const pressure = Math.min(0.95, Math.max(0.28, 0.48 + 0.34 * edgeTaper + microRipple));
      sampled.push([x, y, pressure]);
    }
  }
  return sampled;
}

/**
 * Transform rigid `M/L` Elder Futhark SVG paths into organic, variable-width
 * hand-carved chisel outlines powered by `perfect-freehand`.
 */
export function buildCarvedRuneOutlines(
  svgPaths: string[],
  options: OrganicStrokeOptions = {},
): string[] {
  const {
    size = 4.2,
    thinning = 0.42,
    smoothing = 0.45,
    streamline = 0.35,
    taperStart = 3.2,
    taperEnd = 3.2,
  } = options;

  return svgPaths
    .map((d) => {
      const pts = sampleSvgPolyline(d, 3.2);
      if (pts.length < 2) return "";
      const outline = getStroke(pts, {
        size,
        thinning,
        smoothing,
        streamline,
        simulatePressure: false,
        start: { taper: taperStart, cap: true },
        end: { taper: taperEnd, cap: true },
      });
      return getSvgPathFromStrokePoints(outline);
    })
    .filter(Boolean);
}
