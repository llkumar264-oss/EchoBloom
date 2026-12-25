import { test } from 'node:test'
import assert from 'node:assert/strict'
import { features, summarize } from '../web/listen.mjs'
function tone(f, amp = 0.16) {
  const samples = Float32Array.from(
    { length: 2048 },
    (_, i) => amp * Math.sin((i * f * Math.PI * 2) / 48000),
  )
  const bins = new Uint8Array(1024)
  bins[Math.round((f * 2048) / 48000)] = 250
  return features(samples, bins, 48000)
}
test('silence cannot fill the garden', () =>
  assert.equal(summarize([tone(0)]), null))
test('a high note changes color, level changes width', () => {
  const low = tone(165),
    high = tone(440)
  assert.ok(Math.abs(low.hz - 165) < 2)
  assert.ok(Math.abs(high.hz - 440) < 4)
  assert.ok(summarize([high])[0] > summarize([low])[0])
  assert.ok(tone(165, 0.5).level > low.level)
})
test('a pulse train gives more petals than a held tone', () => {
  const pulses = Array.from({ length: 90 }, (_, i) =>
    tone(i % 8 === 0 ? 220 : 0),
  )
  const hum = Array.from({ length: 90 }, () => tone(220))
  assert.ok(summarize(pulses)[2] > summarize(hum)[2])
})
