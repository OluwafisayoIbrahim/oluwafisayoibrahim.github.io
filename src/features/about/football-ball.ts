// Project the faces of a truncated icosahedron onto a sphere. The first
// plane a ray meets determines its panel; the runner-up gives the seam.
const phi = (1 + Math.sqrt(5)) / 2;
const planes: number[][] = [];
for (const a of [-1, 1]) {
  for (const b of [-1, 1]) {
    for (const v of [
      [0, a, b * phi],
      [a, b * phi, 0],
      [b * phi, 0, a],
    ]) {
      planes.push(v.map((n) => n / (phi + 4 / 3)));
    }
  }
}
const pentagons = planes.slice();
for (const [i, a] of pentagons.entries()) {
  const neighbours = pentagons.slice(i + 1).filter((b) => adjacent(a, b));
  for (const [j, b] of neighbours.entries()) {
    for (const c of neighbours.slice(j + 1)) {
      if (adjacent(b, c))
        planes.push(
          a.map((n, k) => ((n + b[k] + c[k]) * (phi + 4 / 3)) / (3 * phi + 2)),
        );
    }
  }
}
function adjacent(a: number[], b: number[]) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 0.7;
}

export function createBall() {
  const canvas = document.createElement("canvas");
  const size = 64;
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(size, size);
  return (angle: number) => {
    const cos = Math.cos(angle),
      sin = Math.sin(angle);
    const tilt = 0.46 * angle + 0.55;
    const ct = Math.cos(tilt),
      st = Math.sin(tilt);
    for (let i = 0; i < size * size; i++) {
      const x = (2 * (i % size) + 1) / size - 1,
        y = (2 * Math.floor(i / size) + 1) / size - 1;
      const r2 = x * x + y * y;
      if (r2 > 1) continue;
      const z = Math.sqrt(1 - r2);
      const u = x * cos + y * sin,
        v = y * cos - x * sin;
      const px = u * ct - z * st,
        pz = u * st + z * ct;
      let first = 0,
        second = 0,
        face = 0;
      for (let j = 0; j < planes.length; j++) {
        const p = planes[j];
        const score = p[0] * px + p[1] * v + p[2] * pz;
        if (score > first) {
          second = first;
          first = score;
          face = j;
        } else if (score > second) second = score;
      }
      const light = Math.max(0, 0.76 * z - 0.4 * x - 0.51 * y);
      const seam = Math.min(1, (first - second) * 85);
      const tone =
        (face < 12
          ? 15 + 24 * light
          : (163 + 99 * light) * (0.55 + 0.45 * seam)) +
        32 * light ** 18;
      image.data[4 * i] = tone - 6;
      image.data[4 * i + 1] = tone;
      image.data[4 * i + 2] = tone + 10;
      image.data[4 * i + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
  };
}
