import * as THREE from "three";

// Lathe profiles as [radius, height] polylines, bottom-centre → outer wall → rim → inner wall → axis.
export const KULHAD = [
  [0, 0], [0.5, 0], [0.57, 0.03], [0.61, 0.14], [0.67, 0.5], [0.76, 1.0], [0.85, 1.5], [0.91, 1.85],
  [0.94, 2.0], [0.93, 2.06], [0.89, 2.09], [0.86, 2.05], [0.85, 1.92], [0.79, 1.48], [0.7, 0.98],
  [0.61, 0.48], [0.53, 0.2], [0.3, 0.15], [0, 0.15],
];

export const CYLINDER = [
  [0, 0], [0.72, 0], [0.75, 0.1], [0.75, 1.7], [0.73, 1.8], [0.62, 1.8], [0.6, 1.7], [0.6, 0.25], [0.3, 0.2], [0, 0.2],
];

export const LUMP = (() => {
  const pts = [[0, 0], [0.85, 0]];
  for (let i = 0; i <= 12; i++) {
    const t = (i / 12) * (Math.PI / 2);
    pts.push([Math.pow(Math.cos(t), 0.7) * 0.98, 0.04 + Math.sin(t) * 1.05]);
  }
  pts.push([0, 1.09]);
  return pts;
})();

/** Resample a polyline to n points evenly spaced along its length, so shapes can be morphed. */
export function resample(pts, n) {
  const seg = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    seg.push(d);
    total += d;
  }
  const out = [];
  for (let k = 0; k < n; k++) {
    let t = (k / (n - 1)) * total;
    let i = 0;
    while (i < seg.length - 1 && t > seg[i]) {
      t -= seg[i];
      i++;
    }
    const f = seg[i] ? Math.min(1, t / seg[i]) : 0;
    out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]);
  }
  return out;
}

export function lerpProfile(a, b, t) {
  return a.map((p, i) => [p[0] + (b[i][0] - p[0]) * t, p[1] + (b[i][1] - p[1]) * t]);
}

export function latheFrom(profile, segments = 64) {
  return new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(Math.max(0, x), y)), segments);
}
