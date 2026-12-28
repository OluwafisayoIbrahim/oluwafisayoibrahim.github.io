import { createBall } from "./football-ball";

type Point = [number, number];
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const interpolate = (a: Point, b: Point, t: number): Point => [
  mix(a[0], b[0], t),
  mix(a[1], b[1], t),
];
const near: Point = [68, 26],
  far: Point = [126, 12],
  left: Point = [68, 64],
  right: Point = [126, 46];
const backNear: Point = [83, 32],
  backFar: Point = [141, 18],
  backLeft: Point = [89, 73],
  backRight: Point = [147, 54];

export const duration = 1800;
function shot(ms: number) {
  const t = clamp((ms - 300) / 670);
  const flight = t * t * (2.25 - 1.25 * t);
  const impact = Math.max(0, ms - 970);
  const drop = clamp((impact - 60) / 410),
    bounce = clamp((impact - 470) / 245);
  const stretch = Math.sin(impact / 55) * Math.exp(-impact / 165);
  const radius = mix(10, 5.1, flight);
  const x = 19 + 117 * flight + 5 * stretch - 6 * drop - 4 * bounce;
  const ground = 69 - 18 * flight + 4 * drop;
  const y =
    59 -
    33 * flight -
    53 * flight * (1 - flight) +
    2 * stretch +
    24 * drop * drop -
    18 * bounce * (1 - bounce);
  const spin = 10 * flight + 1.2 * drop - 1.1 * bounce;
  return { x, y, ground, radius, spin, impact };
}

export function createPitch(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const ball = createBall();
  // React Strict Mode can initialize the same canvas twice in development.
  ctx.setTransform(canvas.width / 160, 0, 0, canvas.height / 80, 0, 0);
  ctx.lineCap = "round";
  ctx.imageSmoothingQuality = "high";

  function line(
    a: Point,
    b: Point,
    color: string | CanvasGradient,
    width: number,
  ) {
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.lineTo(...b);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  function post(a: Point, b: Point) {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const dx = ((b[1] - a[1]) * 1.5) / length,
      dy = ((a[0] - b[0]) * 1.5) / length;
    const gradient = ctx.createLinearGradient(
      a[0] - dx,
      a[1] - dy,
      a[0] + dx,
      a[1] + dy,
    );
    gradient.addColorStop(0, "#afc1ce");
    gradient.addColorStop(0.35, "white");
    gradient.addColorStop(0.65, "#f7fbff");
    gradient.addColorStop(1, "#8299b0");
    line(a, b, "#728aa1", 3.8);
    line(a, b, gradient, 3);
  }
  function mesh(
    a: Point,
    b: Point,
    c: Point,
    d: Point,
    cols: number,
    rows: number,
    impact = 0,
  ) {
    ctx.beginPath();
    function point(i: number, j: number) {
      const u = i / cols,
        v = j / rows;
      const p = interpolate(interpolate(a, b, u), interpolate(c, d, u), v);
      if (impact && i && j && i < cols && j < rows) {
        const distance = Math.hypot(p[0] - 138, p[1] - 26);
        const time = Math.max(0, impact - distance * 3);
        const pull =
          12 *
          Math.sin(time / 55) *
          Math.exp(-time / 165 - (distance * distance) / 185);
        p[0] += pull;
        p[1] += pull * 0.38;
      }
      return p;
    }
    for (let i = 0; i <= cols; i++) {
      ctx.moveTo(...point(i, 0));
      for (let j = 1; j <= rows; j++) ctx.lineTo(...point(i, j));
    }
    for (let j = 0; j <= rows; j++) {
      ctx.moveTo(...point(0, j));
      for (let i = 1; i <= cols; i++) ctx.lineTo(...point(i, j));
    }
    ctx.strokeStyle = "rgba(86,118,149,.68)";
    ctx.lineWidth = 0.62;
    ctx.stroke();
  }
  function grass() {
    ctx.save();
    ctx.translate(82, 59);
    ctx.rotate(-0.125);
    ctx.scale(1, 0.29);
    const turf = ctx.createRadialGradient(0, 0, 12, 0, 0, 80);
    turf.addColorStop(0, "#a6cdb3");
    turf.addColorStop(0.68, "#bcd9c4");
    turf.addColorStop(1, "rgba(193,222,202,0)");
    ctx.fillStyle = turf;
    ctx.fillRect(-80, -80, 160, 160);
    ctx.restore();
    line([35, 76], [141, 41], "#ffffffcf", 1.15);
    line([35, 76], [10, 63], "#ffffffcf", 1.15);
    line([10, 63], [76, 43], "#ffffffcf", 1.15);
    line(left, backLeft, "#66887870", 2.4);
    line(backLeft, backRight, "#66887870", 2.4);
  }
  return (ms: number) => {
    const { x, y, ground, radius, spin, impact } = shot(ms);
    ctx.clearRect(0, 0, 160, 80);
    grass();
    mesh(backNear, backFar, backLeft, backRight, 15, 10, impact);
    mesh(near, far, backNear, backFar, 15, 4);
    mesh(near, backNear, left, backLeft, 4, 10);
    for (const [a, b] of [
      [backNear, backLeft],
      [backFar, backRight],
      [backLeft, backRight],
      [backNear, backFar],
      [near, backNear],
      [far, backFar],
      [left, backLeft],
      [right, backRight],
    ]) {
      line(a, b, "#829aac", 1.55);
      line(a, b, "#e2edf4", 0.85);
    }
    post(near, left);
    if (x < 110) post(near, far);
    const height = clamp((ground - y - radius) / 30);
    ctx.save();
    ctx.translate(x + 1.5, ground);
    ctx.scale(radius * (1.45 - 0.52 * height), radius * 0.37);
    const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    shade.addColorStop(0, `rgba(23,50,53,${0.52 - 0.39 * height})`);
    shade.addColorStop(1, "rgba(23,50,53,0)");
    ctx.fillStyle = shade;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "#506075";
    ctx.lineWidth = 0.95;
    ctx.stroke();
    ctx.drawImage(ball(spin), x - radius, y - radius, 2 * radius, 2 * radius);
    mesh(far, backFar, right, backRight, 4, 10);
    post(far, right);
    if (x >= 110) post(near, far);
  };
}
