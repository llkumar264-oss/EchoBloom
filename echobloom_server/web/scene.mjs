import { random, paint } from './botany.mjs'
export function sky(canvas) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight
  const d = Math.min(2, devicePixelRatio),
    ctx = canvas.getContext('2d')
  canvas.width = w * d
  canvas.height = h * d
  ctx.scale(d, d)
  const r = random(2122)
  for (let i = 0; i < w * 0.42; i++) {
    const x = w * r(),
      y = h * r(),
      alpha = r() ** 3 * (x < w * 0.45 ? 0.25 : 0.86)
    ctx.fillStyle = 'rgba(222,195,255,' + alpha + ')'
    ctx.beginPath()
    ctx.arc(x, y, 0.25 + r() * 0.98, 0, 7)
    ctx.fill()
    if (i % 25 === 0) {
      const rad = r() * 4 + 2
      ctx.beginPath()
      ctx.moveTo(x - rad, y)
      ctx.lineTo(x, y - 0.5)
      ctx.lineTo(x, y - rad * 1.3)
      ctx.lineTo(x + 0.55, y)
      ctx.lineTo(x + rad, y)
      ctx.lineTo(x, y + 0.6)
      ctx.lineTo(x, y + rad * 1.3)
      ctx.lineTo(x - 0.6, y)
      ctx.fill()
    }
  }
  for (let i = 0; i < 42; i++) {
    const g = ctx.createLinearGradient(0, 0, w, 0)
    g.addColorStop(0, '#8c63ff1f')
    g.addColorStop(0.24, '#926bff01')
    g.addColorStop(0.44, '#a271ff1c')
    g.addColorStop(0.73, '#ff76d909')
    g.addColorStop(1, '#e692ff30')
    ctx.strokeStyle = g
    ctx.lineWidth = 0.65
    ctx.beginPath()
    for (let x = 0; x <= w; x += 3) {
      const t = x / w,
        v = i / 42
      const y =
        0.65 +
        0.08 * Math.sin(t * 10 - 1 + v * 2) +
        0.07 * Math.cos(t * 21 + v * 3) +
        0.045 * Math.sin(t * 17 + v) +
        0.15 * v -
        0.25 * t
      ctx.lineTo(x, w > 740 ? h * y : w * y * 0.75)
    }
    ctx.stroke()
  }
}
let worker
const queue = new Map()
let seq = 0
if (window.OffscreenCanvas && window.Worker) {
  worker = new Worker('/assets/painter.mjs', { type: 'module' })
  worker.onmessage = ({ data: { id, img } }) => {
    const job = queue.get(id)
    if (job && job.c.job === id) {
      const x = job.c.getContext('2d')
      x.clearRect(0, 0, job.c.width, job.c.height)
      x.drawImage(img, 0, 0)
    }
    img.close()
    job?.resolve()
    queue.delete(id)
  }
  worker.onerror = () => {
    worker.terminate()
    worker = null
    for (let job of queue.values()) job.fallback()
    queue.clear()
  }
}
export function draw(c, s, quality = 1) {
  const id = (c.job = ++seq)
  return new Promise((resolve) => {
    function fallback() {
      if (c.job === id) paint(c, s, 0, quality)
      resolve()
    }
    if (!worker) return fallback()
    queue.set(id, { c, resolve, fallback })
    worker.postMessage({ id, s, w: c.width, h: c.height, quality })
  })
}
