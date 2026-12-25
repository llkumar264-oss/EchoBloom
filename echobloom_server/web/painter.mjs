import { paint } from './botany.mjs'
onmessage = ({ data: { id, s, w, h, quality } }) => {
  const canvas = new OffscreenCanvas(w, h)
  paint(canvas, s, 0, quality)
  const img = canvas.transferToImageBitmap()
  postMessage({ id, img }, [img])
}
