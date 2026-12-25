const clamp = (v) => Math.min(100, Math.max(0, Math.round(v)))
// Normalized autocorrelation. The first strong local peak avoids octave jumps.
export function features(wave, bins, rate) {
  let power = 0,
    total = 0,
    moment = 0
  for (const f of wave) power += f * f
  const rms = Math.sqrt(power / wave.length)
  const level = clamp(20 * Math.log10(rms + 0.000001) * 1.65 + 100)
  if (rms < 0.0025) return { level: 0, hz: 0, texture: 0 }
  for (let i = 1; i < bins.length; i++) {
    const weight = bins[i] ** 2
    moment += ((i * rate) / wave.length) * weight
    total += weight
  }
  const texture = clamp(moment / (total || 1) / 35)
  let prev = 0,
    best = 0.45,
    hz = 0
  for (
    let lag = Math.floor(rate / 1100);
    lag < Math.min(rate / 73, wave.length / 2);
    lag++
  ) {
    let cross = 0,
      energy = 0
    for (let i = 0; i < wave.length - lag; i += 4) {
      const a = wave[i],
        b = wave[i + lag]
      cross += a * b
      energy += a * a + b * b
    }
    const score = (2 * cross) / (energy + 1e-8)
    if (score < prev && prev > best) {
      hz = rate / (lag - 1)
      best = prev
      if (best > 0.86) break
    }
    prev = score
  }
  return { level, hz, texture }
}
export function summarize(frames) {
  const active = frames.filter((f) => f.level > 0)
  if (!active.length) return null
  const pitches = active
    .map((f) => f.hz)
    .filter(Boolean)
    .sort((a, b) => a - b)
  const hz = pitches[Math.floor(pitches.length / 2)]
  const mean = (k) => active.reduce((n, f) => n + f[k], 0) / active.length
  let beats = 0,
    base = 0,
    last = -4,
    seed = 137
  frames.forEach(({ level, hz, texture }, i) => {
    if (level > base + 12 && i - last >= 3) {
      beats++
      last = i
    }
    base = base * 0.55 + level * 0.45
    seed = (seed * 167 + level * 7 + Math.round(hz) * 17 + texture) % 9999998
  })
  return [
    clamp(hz ? Math.log2(hz / 75) * 26 : mean('texture')),
    clamp(mean('level') * 1.13),
    clamp(beats * 8),
    clamp(mean('texture')),
    seed + 1,
  ]
}
export async function microphone() {
  if (!navigator.mediaDevices?.getUserMedia)
    throw Error('Open on localhost or HTTPS to use the microphone.')
  const ctx = new (window.AudioContext || window.webkitAudioContext)()
  let stream
  const stop = () => {
    stream?.getTracks().forEach((t) => t.stop())
    ctx.close().catch(() => {})
  }
  try {
    await ctx.resume()
    stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
    })
    const input = ctx.createMediaStreamSource(stream),
      analyser = ctx.createAnalyser()
    analyser.fftSize = 2048
    analyser.smoothingTimeConstant = 0.2
    input.connect(analyser)
    const wave = new Float32Array(2048),
      bins = new Uint8Array(1024)
    return {
      stop,
      read() {
        analyser.getFloatTimeDomainData(wave)
        analyser.getByteFrequencyData(bins)
        return features(wave, bins, ctx.sampleRate)
      },
    }
  } catch (e) {
    stop()
    throw e
  }
}
