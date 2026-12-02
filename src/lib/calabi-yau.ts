// The figure on the home page: a two-dimensional cross-section of the Fermat
// Calabi-Yau  z1^n + z2^n = 1  (n = 5 is the quintic), drawn in three dimensions
// following A. J. Hanson, "A construction for computer visualization of certain
// complex curves", Notices of the AMS 41 (1994) 1156.
//
// The surface is covered by n*n patches, labelled by two integers (k1, k2):
//
//   z1 = exp(2 pi i k1 / n) * cosh(xi + i theta)^(2/n)
//   z2 = exp(2 pi i k2 / n) * (sinh(xi + i theta) / i)^(2/n)
//
// with  -1 <= xi <= 1  and  0 <= theta <= pi/2.  A point (z1, z2) has four real
// coordinates; we keep Re z1 and Re z2 and mix the two imaginary parts with an
// angle alpha:   (x, y, z) = (Re z1, Re z2, cos(alpha) Im z1 + sin(alpha) Im z2).
//
// This file is used twice: in the browser for the live figure, and at build time
// to draw the still picture that stands in when WebGL is unavailable.

export interface Surface {
  positions: Float32Array; // 3 per vertex
  normals: Float32Array; // 3 per vertex
  colors: Float32Array; // 3 per vertex, 0..1
  uvs: Float32Array; // 2 per vertex, 0..1 across each patch
  indices: Uint32Array; // 3 per triangle
  patches: number;
  grid: number;
}

export const XI_MAX = 1;
export const SCALE = 0.62; // brings the surface into roughly the unit ball
export const DEFAULT_ALPHA = Math.PI / 4;

/** The view the figure opens on: a row-major 3x3 rotation. */
export function initialRotation(): number[] {
  return multiply(rotX(-1.05), rotZ(0.5));
}

export function rotX(a: number): number[] {
  const c = Math.cos(a), s = Math.sin(a);
  return [1, 0, 0, 0, c, -s, 0, s, c];
}

export function rotY(a: number): number[] {
  const c = Math.cos(a), s = Math.sin(a);
  return [c, 0, s, 0, 1, 0, -s, 0, c];
}

export function rotZ(a: number): number[] {
  const c = Math.cos(a), s = Math.sin(a);
  return [c, -s, 0, s, c, 0, 0, 0, 1];
}

export function multiply(a: number[], b: number[]): number[] {
  const out = new Array<number>(9);
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++)
      out[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c];
  return out;
}

/** Principal branch of (re + i im)^p. */
function cpow(re: number, im: number, p: number): [number, number] {
  const r = Math.hypot(re, im);
  if (r === 0) return [0, 0];
  const m = Math.pow(r, p);
  const a = Math.atan2(im, re) * p;
  return [m * Math.cos(a), m * Math.sin(a)];
}

/** One point of patch (k1, k2). */
export function point(n: number, k1: number, k2: number, xi: number, theta: number, alpha: number): [number, number, number] {
  const ch = Math.cosh(xi), sh = Math.sinh(xi);
  const c = Math.cos(theta), s = Math.sin(theta);
  // cosh(xi + i theta) and sinh(xi + i theta) / i; both have a non-negative real part.
  const [a1, b1] = cpow(ch * c, sh * s, 2 / n);
  const [a2, b2] = cpow(ch * s, -sh * c, 2 / n);
  const p1 = (2 * Math.PI * k1) / n, p2 = (2 * Math.PI * k2) / n;
  const re1 = a1 * Math.cos(p1) - b1 * Math.sin(p1), im1 = a1 * Math.sin(p1) + b1 * Math.cos(p1);
  const re2 = a2 * Math.cos(p2) - b2 * Math.sin(p2), im2 = a2 * Math.sin(p2) + b2 * Math.cos(p2);
  return [SCALE * re1, SCALE * re2, SCALE * (Math.cos(alpha) * im1 + Math.sin(alpha) * im2)];
}

// Three stops: the first phase index runs teal -> ochre -> vermilion,
// the second makes the patch lighter or darker.
const STOPS: [number, number, number][] = [
  [0.07, 0.5, 0.5],
  [0.86, 0.68, 0.3],
  [0.8, 0.27, 0.15],
];

export function patchColor(n: number, k1: number, k2: number): [number, number, number] {
  const t = n > 1 ? (k1 / (n - 1)) * 2 : 0;
  const i = Math.min(1, Math.floor(t)), f = t - i;
  const shade = 0.8 + 0.36 * (n > 1 ? k2 / (n - 1) : 0.5);
  return [0, 1, 2].map((j) => Math.min(1, (STOPS[i][j] * (1 - f) + STOPS[i + 1][j] * f) * shade)) as [number, number, number];
}

/** Build the whole surface. `grid` is the number of cells along each side of a patch. */
export function buildSurface(n: number, alpha: number, grid: number): Surface {
  const side = grid + 1;
  const perPatch = side * side;
  const patches = n * n;
  const positions = new Float32Array(patches * perPatch * 3);
  const normals = new Float32Array(patches * perPatch * 3);
  const colors = new Float32Array(patches * perPatch * 3);
  const uvs = new Float32Array(patches * perPatch * 2);
  const indices = new Uint32Array(patches * grid * grid * 6);

  let patch = 0, ii = 0;
  for (let k1 = 0; k1 < n; k1++) {
    for (let k2 = 0; k2 < n; k2++, patch++) {
      const base = patch * perPatch;
      const [r, g, b] = patchColor(n, k1, k2);
      for (let i = 0; i < side; i++) {
        for (let j = 0; j < side; j++) {
          const v = base + i * side + j;
          const xi = -XI_MAX + (2 * XI_MAX * i) / grid;
          const theta = ((Math.PI / 2) * j) / grid;
          positions.set(point(n, k1, k2, xi, theta, alpha), v * 3);
          colors.set([r, g, b], v * 3);
          uvs.set([i / grid, j / grid], v * 2);
        }
      }
      for (let i = 0; i < grid; i++) {
        for (let j = 0; j < grid; j++) {
          const a = base + i * side + j, b2 = a + 1, c = a + side, d = c + 1;
          indices.set([a, c, b2, b2, c, d], ii);
          ii += 6;
        }
      }
    }
  }
  computeNormals(positions, normals, patches, side);
  return { positions, normals, colors, uvs, indices, patches, grid };
}

/** Move an existing surface to a new projection angle without rebuilding its topology. */
export function reproject(surface: Surface, n: number, alpha: number): void {
  const { grid, positions } = surface;
  const side = grid + 1;
  let v = 0;
  for (let k1 = 0; k1 < n; k1++)
    for (let k2 = 0; k2 < n; k2++)
      for (let i = 0; i < side; i++)
        for (let j = 0; j < side; j++, v++)
          positions.set(point(n, k1, k2, -XI_MAX + (2 * XI_MAX * i) / grid, ((Math.PI / 2) * j) / grid, alpha), v * 3);
  computeNormals(positions, surface.normals, surface.patches, side);
}

/** Normals from differences along the two grid directions of each patch. */
function computeNormals(p: Float32Array, out: Float32Array, patches: number, side: number): void {
  for (let patch = 0; patch < patches; patch++) {
    const base = patch * side * side;
    for (let i = 0; i < side; i++) {
      for (let j = 0; j < side; j++) {
        const v = base + i * side + j;
        const i0 = base + Math.max(i - 1, 0) * side + j, i1 = base + Math.min(i + 1, side - 1) * side + j;
        const j0 = base + i * side + Math.max(j - 1, 0), j1 = base + i * side + Math.min(j + 1, side - 1);
        const ux = p[i1 * 3] - p[i0 * 3], uy = p[i1 * 3 + 1] - p[i0 * 3 + 1], uz = p[i1 * 3 + 2] - p[i0 * 3 + 2];
        const vx = p[j1 * 3] - p[j0 * 3], vy = p[j1 * 3 + 1] - p[j0 * 3 + 1], vz = p[j1 * 3 + 2] - p[j0 * 3 + 2];
        let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const len = Math.hypot(nx, ny, nz) || 1;
        nx /= len; ny /= len; nz /= len;
        out[v * 3] = nx; out[v * 3 + 1] = ny; out[v * 3 + 2] = nz;
      }
    }
  }
}

// ---------- the still picture ----------

// Shared with the live figure, so the still and the canvas line up.
export const CAMERA_DISTANCE = 4.2;
export const LIGHT: [number, number, number] = [0.35, 0.55, 0.76];

/** An SVG drawing of the surface, sorted back to front. Used when WebGL is unavailable. */
export function renderSvg(n = 5, alpha = DEFAULT_ALPHA, grid = 7, size = 1000): string {
  const s = buildSurface(n, alpha, grid);
  const R = initialRotation();
  const count = s.positions.length / 3;
  const view = new Float32Array(count * 3);
  for (let v = 0; v < count; v++) {
    const x = s.positions[v * 3], y = s.positions[v * 3 + 1], z = s.positions[v * 3 + 2];
    view[v * 3] = R[0] * x + R[1] * y + R[2] * z;
    view[v * 3 + 1] = R[3] * x + R[4] * y + R[5] * z;
    view[v * 3 + 2] = R[6] * x + R[7] * y + R[8] * z;
  }
  const half = size / 2;
  const px = (v: number) => {
    const k = (CAMERA_DISTANCE / (CAMERA_DISTANCE - view[v * 3 + 2])) * half;
    return [half + view[v * 3] * k, half - view[v * 3 + 1] * k];
  };

  const side = grid + 1;
  const quads: { depth: number; d: string; fill: string }[] = [];
  for (let patch = 0; patch < s.patches; patch++) {
    const base = patch * side * side;
    for (let i = 0; i < grid; i++) {
      for (let j = 0; j < grid; j++) {
        const a = base + i * side + j, b = a + 1, c = a + side, d = c + 1;
        const corners = [a, b, d, c];
        // Face normal in view space, for the shading.
        const e1 = [0, 1, 2].map((k) => view[d * 3 + k] - view[a * 3 + k]);
        const e2 = [0, 1, 2].map((k) => view[b * 3 + k] - view[c * 3 + k]);
        let nx = e1[1] * e2[2] - e1[2] * e2[1], ny = e1[2] * e2[0] - e1[0] * e2[2], nz = e1[0] * e2[1] - e1[1] * e2[0];
        const len = Math.hypot(nx, ny, nz) || 1;
        nx /= len; ny /= len; nz /= len;
        const back = nz < 0;
        if (back) { nx = -nx; ny = -ny; nz = -nz; }
        const diffuse = Math.max(0, nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]);
        const light = (0.5 + 0.62 * diffuse) * (back ? 0.78 : 1);
        const rgb = [0, 1, 2].map((k) => Math.round(255 * Math.min(1, s.colors[a * 3 + k] * light)));
        const pts = corners.map(px);
        quads.push({
          depth: corners.reduce((sum, v) => sum + view[v * 3 + 2], 0),
          d: 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z',
          fill: '#' + rgb.map((x) => x.toString(16).padStart(2, '0')).join(''),
        });
      }
    }
  }
  quads.sort((p, q) => p.depth - q.depth);
  const paths = quads.map((q) => `<path d="${q.d}" fill="${q.fill}" stroke="${q.fill}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" stroke-width="0.8" stroke-linejoin="round">${paths}</svg>`;
}
