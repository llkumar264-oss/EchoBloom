// A bloom is a reproducible 3D surface sampled with translucent threads.
// Each petal grows along t, with v sweeping across its curved width.
const { PI, sin, cos, pow, abs, sqrt } = Math,
  tau = 2 * PI
export function random(seed) {
  return () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
export function traits(s) {
  const [pitch, level, beats, texture, seed] = s
  return {
    pitch,
    level,
    beats,
    texture,
    seed,
    hue: (146 + pitch * 2.78) % 360,
    petals: 5 + Math.round(beats * 0.085),
    curl: 0.1 + texture * 0.005,
  }
}
export function paint(canvas, s, angle = 0, quality = 1) {
  const { pitch, level, beats, texture, seed, hue: h, petals, curl } = traits(s)
  const ctx = canvas.getContext('2d'),
    r = random(seed),
    scale = canvas.width / 1200
  const color = (hue, l, a = 1) => 'hsla(' + hue + ',100%,' + l + '%,' + a + ')'
  ctx.setTransform(scale, 0, 0, scale, canvas.width * 0.5, canvas.height * 0.53)
  ctx.clearRect(-610, -700, 1220, 1450)
  ctx.lineCap = 'round'
  function path(pts, style, w = 1, fill = false) {
    ctx.beginPath()
    for (let p of pts) ctx.lineTo(...p)
    if (fill) {
      ctx.fillStyle = style
      ctx.fill()
    } else {
      ctx.strokeStyle = style
      ctx.lineWidth = w
      ctx.stroke()
    }
  }
  function glow(x, y, rad, hue, l, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad)
    g.addColorStop(0, color(hue, l, alpha))
    g.addColorStop(0.36, color(hue, l, 0.36 * alpha))
    g.addColorStop(1, color(hue, l, 0))
    ctx.fillStyle = g
    ctx.fillRect(x - rad, y - rad, 2 * rad, 2 * rad)
  }
  function dust(x, y, rad, hue, l, a) {
    ctx.fillStyle = color(hue, l, a)
    ctx.beginPath()
    ctx.arc(x, y, rad, 0, tau)
    ctx.fill()
  }
  function gradient(x, y, stops) {
    const g = ctx.createLinearGradient(0, 0, x, y)
    for (const [t, hue, l, a] of stops) g.addColorStop(t, color(hue, l, a))
    return g
  }
  ctx.globalCompositeOperation = 'lighter'
  glow(0, -40, 510, h, 42, 0.14)
  glow(40, -60, 330, h + 56, 50, 0.17)
  for (let i = 0; i < 950 * quality; i++) {
    const a = r() * tau,
      d = 100 + 460 * r(),
      x = d * cos(a),
      y = 0.8 * d * sin(a) - 45
    if (abs(y) > 425) continue
    const br = pow(r(), 6)
    dust(
      x,
      y,
      0.45 + br * 1.8,
      h + r() * 105,
      79,
      (0.2 + r() * 0.65) * (1 - d / 680),
    )
    if (br > 0.75) glow(x, y, 10, h + 60, 62, 0.32)
  }
  // Stem and two narrow, folded leaves.
  for (let j = 0; j < 65 * quality; j++) {
    let q = r() - 0.5
    let pts = Array.from({ length: 70 }, (_, i) => {
      const t = i / 69
      return [
        54 * sin(t * 4.8) -
          t * 26 +
          q * (17 + 25 * t) +
          5 * sin(t * 10 + q * 6),
        t * 510,
      ]
    })
    path(
      pts,
      gradient(0, 465, [
        [0, h + 22, 66, 0.086],
        [0.52, h, 55, 0.044],
        [1, h, 52, 0],
      ]),
      1.5 / quality,
    )
  }
  for (let side of [-1, 1]) {
    for (let i = 0; i < 72 * quality; i++) {
      const v = r(),
        pts = []
      for (let j = 0; j <= 50; j++) {
        const t = j / 50
        pts.push([
          30 + side * (t * 265 + sin(t * PI) * v * 22),
          345 +
            side * 37 -
            t * 194 +
            (v - 0.5) * 105 * sin(t * PI) +
            32 * sin(t * 6),
        ])
      }
      path(pts, color(h - 15 + v * 39, 56, 0.055 / quality), 1.3)
    }
  }
  const tilt = 0.49 + level * 0.0016,
    roll = -0.14 + sin(seed) * 0.12
  const project = (x, y, z) => [
    x * cos(roll) - (y * tilt - z) * sin(roll),
    x * sin(roll) + (y * tilt - z) * cos(roll),
  ]
  const layers = [1, 0.78, 0.54]
  for (let layer = 0; layer < 3; layer++) {
    const n = petals - layer
    const ring = Array.from({ length: n }, (_, i) => {
      const a = (tau * (i + 0.24)) / n + layer * 2.4 + angle
      return {
        a,
        len: layers[layer] * (389 + 90 * r()),
        bend: r() - 0.5,
        twist: r() - 0.5,
        extra: r(),
        flute: r() * 4,
      }
    }).sort((a, b) => sin(a.a) - sin(b.a))
    for (const { a, len, bend, twist, extra, flute } of ring) {
      const width =
        Math.min(0.68, 3.65 / n) * (0.57 + level * 0.004 + extra * 0.21)
      const rise = 0.15 + 0.28 * extra + 0.25 * layer
      function point(t, v) {
        const arch = pow(
          Math.max(0, sin(PI * pow(t, 1.32))),
          0.45 + texture * 0.002,
        )
        const w = width * v * arch
        const u = a + bend * t * 0.55 + curl * 0.36 * sin(t * 4)
        const d = t * (1 - 0.1 * v * v * arch) + 0.024 * v * sin(t * PI)
        const z =
          rise * t +
          0.23 * sin(t * PI * 1.5) +
          arch * (0.31 * v * v + twist * v * 0.52) +
          curl * (0.069 * sin(v * 8 + flute + t * 5) + 0.15 * v) * t * arch
        return project(
          len * (cos(u) * d - sin(u) * w),
          len * (sin(u) * d + cos(u) * w),
          len * z,
        )
      }
      const [x, y] = point(1, 0),
        tone = h + layer * 40 + twist * 32 + extra * 13
      const edge = tone + (layer === 0 ? -15 : 12)
      const steps = quality < 0.6 ? 35 : 64
      const trace = (v) =>
        Array.from({ length: steps + 1 }, (_, i) => point(i / steps, v))
      ctx.globalCompositeOperation = 'source-over'
      path(
        [...trace(-1), ...trace(1).reverse()],
        gradient(x, y, [
          [0, h + 63, 33, 0.37],
          [0.6, tone, 21, 0.37],
          [1, edge, 36, 0.18],
        ]),
        1,
        true,
      )
      ctx.globalCompositeOperation = 'lighter'
      const count = Math.ceil(130 * quality)
      for (let i = 0; i <= count; i++) {
        let v = -cos((PI * i) / count)
        const along = trace(v),
          light = (0.051 + pow(r(), 4) * 0.24) / quality
        const g = gradient(x, y, [
          [0, h + 74, 65, 0.026],
          [0.42, tone + 27, 59, light * 0.73],
          [0.82, tone, 59, light],
          [1, edge, 75, light * 0.64],
        ])
        path(along, g, 1.25)
        if (i % 3 === 0) {
          for (let k = 0; k < 8; k++) {
            const [px, py] = along[Math.floor((0.19 + 0.81 * r()) * steps)]
            dust(
              px + r() * 3,
              py + r() * 3,
              r() * 1.3 + 0.35,
              tone + 18,
              75,
              0.16 + r() * 0.56,
            )
          }
        }
      }
      for (let side of [-1, 1]) path(trace(side), color(edge, 77, 0.42), 1.45)
      for (let i = 0; i < 22 * quality; i++) {
        const side = r() > 0.5 ? 1 : -1
        const pts = trace(side * (1 + r() * 0.19))
        path(pts, color(edge, 66, 0.06), 0.95)
        const [px, py] = pts[Math.floor(steps * (0.48 + 0.48 * r()))]
        dust(px, py, r() * 2.2, edge, 85, 0.7)
      }
    }
  }
  glow(0, 0, 175, h + 80, 56, 0.48)
  glow(0, 0, 88, 26, 56, 0.64)
  for (let i = 0; i < 155 * quality; i++) {
    const a = tau * r(),
      d = 20 + 116 * r(),
      z = 25 + r() * 105
    const pts = Array.from({ length: 18 }, (_, j) => {
      const t = j / 17
      return project(d * cos(a) * t * t, d * sin(a) * t * t, z * t)
    })
    const [x, y] = pts[17],
      size = 1 + r() * 3
    path(pts, color(22, 68, 0.35), 1.3)
    glow(x, y, size * 4, 19, 60, 0.48)
    dust(x, y, size, 35 + r() * 15, 75, 0.97)
  }
  glow(0, -17, 54, 42, 76, 0.87)
  ctx.globalCompositeOperation = 'source-over'
}
