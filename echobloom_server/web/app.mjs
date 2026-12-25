import icons from './icons.mjs'
import { sky, draw } from './scene.mjs'
import { traits, paint } from './botany.mjs'
import { microphone, summarize } from './listen.mjs'

const $ = (q) => document.querySelector(q),
  all = (q) => [...document.querySelectorAll(q)]
const intro = $('#intro'),
  stage = $('#bloom'),
  select = $('.select'),
  dialog = $('dialog')
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
  icons[k] +
  '</svg>'
const btn = (act, k, name, cl = 'btn') =>
  '<button type="button" data-action="' +
  act +
  '" class="' +
  cl +
  '" aria-label="' +
  esc(name) +
  '" title="' +
  esc(name) +
  '">' +
  icon(k) +
  (cl.includes('round') ? '' : name) +
  '</button>'
const round = (act, k, name) => btn(act, k, name, 'round')
const title = (t) =>
  '<div class="eyebrow">' + icon('audio-lines') + t + '</div>'
all('[data-icon]').forEach((i) => (i.outerHTML = icon(i.dataset.icon)))
const read = (k) => JSON.parse(localStorage.getItem('echo:' + k) || '[]'),
  save = (k, v) => localStorage.setItem('echo:' + k, JSON.stringify(v))
let artist = localStorage.getItem('echo:name') || 'Guest',
  mine = read('mine'),
  loved = read('loved')
function profile() {
  $('.avatar').textContent =
    artist === 'Guest' ? 'G' : Array.from(artist)[0].toUpperCase()
}
profile()
const samples = [
  ['Soft hum', [38, 66, 38, 60, 243]],
  ['Hand claps', [8, 55, 88, 24, 3242]],
  ['High whistle', [68, 65, 11, 28, 2223]],
]
const examples = [
  ['Ocean Whisper', 'Mira', [9, 58, 57, 41, 1201]],
  ['Ember Song', 'Kabir', [66, 71, 32, 47, 312]],
  ['Violet Hour', 'Noor', [28, 84, 50, 26, 597]],
  ['Mint Echo', 'Aria', [1, 77, 22, 42, 341]],
  ['Amber Haze', 'Mira', [78, 71, 51, 36, 342]],
  ['Pink Nebula', 'Ira', [47, 50, 75, 62, 1755]],
  ['Blue Hour', 'Adi', [16, 71, 86, 94, 424]],
  ['Wild Honey', 'Zoya', [73, 56, 29, 60, 862]],
].map(([name, artist, signature], i) => ({
  title: name,
  artist,
  signature,
  id: 'e' + i,
  source: 'Example',
}))
let page,
  mode,
  idx = 0,
  latest = [],
  older = [],
  hasMore = false,
  filter = 'All',
  selected,
  parentBloom,
  run = 0,
  stop,
  toastTimer
const base = location.hostname.endsWith('.serverpod.space')
  ? location.origin.replace('.serverpod.space', '.api.serverpod.space')
  : location.protocol + '//' + location.hostname + ':8080'
async function api(method, body = {}) {
  const response = await fetch(base + '/garden/' + method, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw Error('Serverpod returned ' + response.status)
  return response.json()
}
function notify(msg) {
  const box = $('#toast')
  box.textContent = msg
  box.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => box.classList.remove('show'), 3200)
}
function popup(content) {
  $('#content').innerHTML = content
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
}
function status(ok) {
  $('#status').className = ok ? '' : 'off'
  $('#status').textContent = ok ? 'Live' : 'Offline'
}
function stopCapture() {
  run++
  stop?.()
  stop = null
}
function newFlower(s) {
  draw(stage, s)
  stage.animate?.(
    [
      { opacity: 0.4, scale: '.83' },
      { opacity: 1, scale: '1' },
    ],
    { duration: 650, easing: 'ease-out' },
  )
}
function preview(delta = 0) {
  idx = (idx + samples.length + delta) % samples.length
  newFlower(samples[idx][1])
  select.innerHTML =
    round('prev', 'chevron-left', 'Previous sample') +
    '<span class="sound">' +
    icon('audio-lines') +
    samples[idx][0] +
    '</span>' +
    round('next', 'chevron-right', 'Next sample')
}
function idle(message = '') {
  stopCapture()
  mode = 'idle'
  parentBloom = null
  intro.innerHTML =
    title('Sound to art') +
    '<h1>Turn sound <br>into <em>flowers.</em></h1><p class="desc">Hum, sing, or clap into your mic. Watch your sound grow into a unique digital flower.</p><div class="actions">' +
    btn('mic', 'mic', 'Start recording', 'btn primary') +
    btn('sample', 'play', 'Try a sample') +
    '</div><div class="privacy">' +
    icon('shield-check') +
    'Audio stays on your device</div>' +
    (message ? '<p class="note">' + esc(message) + '</p>' : '')
  preview()
}
function measures(sig) {
  const t = traits(sig)
  return (
    '<div class="metric">' +
    ['Pitch', 'Volume', 'Rhythm', 'Texture']
      .map(
        (name, i) =>
          '<div>' +
          name +
          '<strong>' +
          [
            Math.floor(t.hue) + '° hue',
            sig[1] + '%',
            t.petals + ' petals',
            sig[3] + '%',
          ][i] +
          '</strong><b style="--p:' +
          sig[i] +
          '%"></b></div>',
      )
      .join('') +
    '</div>'
  )
}
async function capture(demo) {
  stopCapture()
  const token = run
  mode = 'listen'
  let mic
  select.innerHTML = ''
  if (!demo) {
    intro.innerHTML =
      title('Microphone') +
      '<h2>Ready to listen</h2><p class="desc">Allow microphone access for six seconds. Only flower traits can be shared. We never save your audio.</p>' +
      btn('reset', 'x', 'Cancel')
    try {
      mic = await microphone()
    } catch (e) {
      if (token === run)
        idle(
          e.name === 'NotAllowedError'
            ? 'Mic permission blocked. Allow access in your browser or try a sample.'
            : e.name === 'Error'
              ? e.message
              : 'No microphone available. Connect a mic or try a sample.',
        )
      return
    }
    if (token !== run) {
      mic.stop()
      return
    }
    stop = mic.stop
  }
  const sample = samples[idx]
  intro.innerHTML =
    title(demo ? 'Sample · ' + sample[0] : 'Microphone live') +
    '<h2>' +
    (demo ? 'Growing a sample' : 'Listening…') +
    '</h2><p class="desc">' +
    (demo
      ? 'Simulated sound readings. Your microphone is off.'
      : 'Hum a note, say your name, or clap a rhythm.') +
    '</p><div id="meter">' +
    '<span></span>'.repeat(38) +
    '</div><div class="actions">' +
    btn('reset', 'x', 'Cancel') +
    '<span id="time"></span></div>'
  const bars = all('#meter span'),
    frames = [],
    start = performance.now(),
    ms = demo ? 3200 : 6000
  let busy = false,
    last = -1
  function tick() {
    if (token !== run) return
    const now = performance.now(),
      progress = Math.min(1, (now - start) / ms)
    const frame = demo
      ? {
          level: Math.round(
            40 + 23 * Math.sin(progress * 25) + 12 * Math.sin(progress * 107),
          ),
        }
      : mic.read()
    frames.push(frame)
    bars.forEach((b, i) => {
      b.style.height =
        4 + (frames.at(i - bars.length)?.level || 0) * 0.78 + 'px'
    })
    $('#time').textContent = ((ms * (1 - progress)) / 1000).toFixed(1) + 's'
    const sig = demo ? sample[1] : summarize(frames)
    stage.style.scale = String(
      0.16 + 0.78 * Math.sqrt(progress) + frame.level * 0.001,
    )
    stage.style.opacity = sig ? 1 : 0.23
    if (sig && !busy && progress - last > 0.14) {
      last = progress
      busy = true
      draw(
        stage,
        [sig[0], sig[1], sig[2], sig[3], demo ? sig[4] : 243],
        0.38,
      ).then(() => (busy = false))
    }
    if (progress < 1) setTimeout(tick, 65)
    else {
      stopCapture()
      stage.style.scale = ''
      stage.style.opacity = ''
      if (!sig || (!demo && frames.filter((f) => f.level).length < 2)) {
        idle(
          'Too quiet to grow a flower. Move closer to the mic and try again.',
        )
        return
      }
      result(sig, demo, parentBloom)
    }
  }
  tick()
}
let raw, source, current
function result(signature, demo, parent = null) {
  mode = 'result'
  parentBloom = parent
  raw = signature
  source = demo ? 'Sample' : 'Microphone'
  const a = parent?.signature,
    b = signature
  current = a
    ? [
        Math.round(0.65 * a[0] + 0.35 * b[0]),
        b[1],
        a[2],
        b[3],
        ((a[4] * 31 + b[4]) % 9999999) + 1,
      ]
    : b
  const [p, l, r, t, seed] = current
  const name =
    ['Tidal', 'Arctic', 'Indigo', 'Velvet', 'Rose', 'Coral', 'Golden', 'Solar'][
      Math.floor(p / 13)
    ] +
    ' ' +
    ['Iris', 'Echo', 'Halo', 'Lily', 'Nova', 'Lotus', 'Pulse', 'Dream'][
      seed % 8
    ]
  newFlower(current)
  select.innerHTML =
    round('download', 'download', 'Download flower') +
    '<span class="sound">' +
    icon('audio-lines') +
    (demo ? samples[idx][0] + ' · Sample' : 'Microphone') +
    '</span>'
  intro.innerHTML =
    title(parent ? 'Hybrid · ' + esc(parent.title) : 'Your sound signature') +
    '<h2>' +
    (parent ? 'Two sounds, one bloom' : 'Your bloom is ready') +
    '</h2>' +
    measures(current) +
    '<form id="publish"><div class="row form"><label>Flower name<input required maxlength="32" name="title" value="' +
    name +
    '"></label><label>Display name<input required maxlength="20" name="artist" value="' +
    esc(artist) +
    '"></label></div><div class="actions"><button class="btn primary">' +
    icon('sprout') +
    'Plant in garden</button>' +
    btn('reset', 'rotate-ccw', 'Start over') +
    '</div><p class="privacy">' +
    icon('shield-check') +
    'Shares the flower and display name publicly.</p><p class="note" role="alert"></p></form>'
  if (parent) $('#publish').before(family(parent, current))
}
function setName(value) {
  artist = value
  localStorage.setItem('echo:name', artist)
  profile()
}
function valid(s) {
  return /^[\p{L}\p{M}\p{N} .!_'’-]+$/u.test(s)
}
document.addEventListener('submit', async (e) => {
  e.preventDefault()
  const form = e.target,
    data = Object.fromEntries(new FormData(form))
  const error = form.querySelector('.note')
  for (let key in data) {
    data[key] = data[key].trim()
    if (!valid(data[key])) {
      error.textContent = 'Use letters, numbers, spaces or simple punctuation.'
      return
    }
  }
  setName(data.artist)
  if (form.id === 'profile') {
    dialog.close()
    if ($('#publish')) $('#publish input[name=artist]').value = artist
    notify('Display name saved')
    return
  }
  const submit = form.querySelector('button')
  submit.disabled = true
  error.textContent = 'Planting…'
  try {
    const flower = await api('plant', {
      ...data,
      signature: raw,
      source,
      parentId: parentBloom?.id ?? null,
    })
    mine.unshift(flower)
    save('mine', mine)
    latest = [flower, ...latest.filter((f) => f.id !== flower.id)]
    status(true)
    renderGrid()
    if (form.isConnected) {
      idle()
      detail(flower, true)
    } else notify('Planted in the community garden')
  } catch {
    submit.disabled = false
    error.textContent =
      'Could not plant. Check the server and retry. Your preview is still here.'
  }
})
function heart(f) {
  const yes = loved.some((x) => x.id === f.id)
  return btn(
    'love',
    'heart',
    yes ? 'Remove favorite' : 'Save favorite',
    'round save' + (yes ? ' saved' : ''),
  )
}
function collection() {
  const pool =
    page === 'mine'
      ? filter === 'Favorites'
        ? loved
        : mine
      : [...latest, ...older, ...examples]
  const unique = [...new Map(pool.map((f) => [f.id, f])).values()]
  if (page === 'studio') return unique.slice(0, 4)
  if (page === 'mine' || filter === 'All') return unique
  return unique.filter((f) =>
    filter === 'Hybrids'
      ? f.parentId
      : filter === 'Samples'
        ? ['Sample', 'Example'].includes(f.source)
        : f.source === 'Microphone',
  )
}
function renderGrid() {
  const home = page === 'studio',
    personal = page === 'mine'
  $('#label').textContent = personal ? 'My blooms' : 'Community garden'
  $('#status').hidden = personal
  $('#more').hidden = !home
  const filters = home
    ? []
    : personal
      ? ['Planted', 'Favorites']
      : ['All', 'Microphone', 'Hybrids', 'Samples']
  $('#filters').innerHTML = filters
    .map(
      (v) =>
        '<button class="chip ' +
        (filter === v ? 'active' : '') +
        '" data-filter="' +
        v +
        '">' +
        v +
        '</button>',
    )
    .join('')
  const list = collection(),
    grid = $('.grid')
  const existing = new Map(all('.card').map((el) => [el.dataset.id, el]))
  if (!list.length)
    grid.innerHTML =
      '<div class="empty"><h2>' +
      (filter === 'Favorites'
        ? 'No favorites yet'
        : 'Nothing growing here yet') +
      '</h2><p>' +
      (filter === 'Favorites'
        ? 'Tap the heart on any bloom to save it here.'
        : 'Create a flower in the studio or explore the garden.') +
      '</p>' +
      btn(
        filter === 'Favorites' ? 'garden' : 'studio',
        'sprout',
        filter === 'Favorites' ? 'Explore garden' : 'Open studio',
      ) +
      '</div>'
  else
    grid.replaceChildren(
      ...list.map((f) => {
        let el = existing.get(String(f.id))
        if (!el) {
          el = document.createElement('article')
          el.className = 'card'
          el.dataset.id = f.id
          el.style.setProperty('--h', traits(f.signature).hue)
          el.innerHTML =
            '<button class="tile" data-action="detail"><canvas width="600" height="510"></canvas><h3>' +
            esc(f.title) +
            '</h3><span class="meta">' +
            icon(
              f.parentId
                ? 'blend'
                : f.source === 'Microphone'
                  ? 'mic'
                  : 'audio-lines',
            ) +
            esc(f.artist) +
            ' · ' +
            (f.parentId ? 'Hybrid' : f.source) +
            '</span></button>'
          draw(el.querySelector('canvas'), f.signature, 0.68)
        }
        el.querySelector('.save')?.remove()
        el.insertAdjacentHTML('beforeend', heart(f))
        return el
      }),
    )
  $('#pagination').innerHTML =
    page === 'garden' && hasMore ? btn('load', 'plus', 'Load more') : ''
}
let refreshing = false
async function refresh() {
  if (refreshing) return
  refreshing = true
  try {
    const flowers = await api('latest', { before: null })
    status(true)
    if (latest[0]?.id !== flowers[0]?.id || latest.length !== flowers.length) {
      if (older.length)
        older = [
          ...latest.filter((f) => !flowers.some((x) => x.id === f.id)),
          ...older,
        ]
      latest = flowers
      hasMore = older.length ? hasMore : flowers.length === 32
      renderGrid()
    }
  } catch {
    status(false)
  } finally {
    refreshing = false
  }
}
function family(parent, child) {
  const block = document.createElement('div')
  block.className = 'family'
  block.innerHTML =
    '<canvas width="225" height="202"></canvas><div><strong>' +
    esc(parent.title) +
    '</strong><br>Passed on ' +
    traits(child).petals +
    ' outer petals</div>' +
    icon('arrow-right') +
    '<canvas width="225" height="202"></canvas>'
  const [a, b] = block.querySelectorAll('canvas')
  draw(a, parent.signature, 0.55)
  draw(b, child, 0.55)
  return block
}
function detail(f, planted = false) {
  selected = f
  popup(
    title(
      planted
        ? 'Planted in the garden'
        : f.parentId
          ? 'Hybrid'
          : f.source === 'Example'
            ? 'Studio example'
            : f.source,
    ) +
      '<canvas width="900" height="770"></canvas><h2>' +
      esc(f.title) +
      '</h2><p class="small">By ' +
      esc(f.artist) +
      (f.created
        ? ' · ' + new Date(f.created).toLocaleString()
        : ' · Illustrative sample') +
      '</p>' +
      measures(f.signature) +
      (f.parentId ? btn('parent', 'sprout', 'See parent bloom', 'back') : '') +
      '<div class="actions">' +
      btn('mix', 'blend', 'Cross-pollinate', 'btn primary') +
      round('download', 'download', 'Download PNG') +
      round('share', 'link', 'Copy link') +
      '</div><p class="note"></p>',
  )
  draw($('dialog canvas'), f.signature)
  if (f.parentId)
    api('find', { id: f.parentId })
      .then((p) => {
        if (p && selected === f && $('dialog .back'))
          $('dialog .back').before(family(p, f.signature))
      })
      .catch(() => {})
}
function download() {
  const f = dialog.open
    ? selected
    : { signature: current, title: $('#publish input').value }
  const c = document.createElement('canvas')
  c.width = 1800
  c.height = 1600
  paint(c, f.signature)
  const ctx = c.getContext('2d')
  ctx.resetTransform()
  ctx.globalCompositeOperation = 'destination-over'
  ctx.fillStyle = '#0e0b1b'
  ctx.fillRect(0, 0, c.width, c.height)
  const a = document.createElement('a')
  a.download = f.title + '.png'
  a.href = c.toDataURL()
  a.click()
}
function help() {
  popup(
    title('EchoBloom') +
      '<h2>How it works</h2>' +
      [
        [
          'mic',
          'Make a sound',
          'Record six seconds of humming, singing or clapping. Try a sample to see simulated readings without the mic.',
        ],
        [
          'audio-lines',
          'See your sound',
          'Pitch shifts the hue. Volume opens the petals. Beats set their count and bright frequencies curl their edges. The meters show relative values.',
        ],
        [
          'sprout',
          'Plant a flower',
          'Share a name and five numbers with the public Serverpod garden. Audio never leaves your device. Hearts and your own collection stay in this browser.',
        ],
        [
          'blend',
          'Cross-pollinate',
          'Open a flower and mix in your own sound. The hybrid inherits its parent’s petal count and part of its color.',
        ],
      ]
        .map(
          ([k, label, text]) =>
            '<div class="step">' +
            icon(k) +
            '<div><strong>' +
            label +
            '</strong><p>' +
            text +
            '</p></div></div>',
        )
        .join('') +
      '<div class="actions">' +
      btn('close', 'check', 'Got it', 'btn primary') +
      '</div>',
  )
}
function route() {
  stopCapture()
  dialog.close()
  const hash = location.hash.slice(1)
  page = ['garden', 'mine'].includes(hash) ? hash : 'studio'
  filter = page === 'mine' ? 'Planted' : 'All'
  all('nav a').forEach((a) => a.classList.toggle('on', a.hash === '#' + page))
  $('#studio').hidden = page !== 'studio'
  if (page === 'studio') {
    sky($('#sky'))
    stage.removeAttribute('style')
    idle()
  }
  renderGrid()
  window.scrollTo(0, 0)
  if (hash.startsWith('bloom-')) {
    const id = hash.slice(6),
      f = examples.find((x) => x.id === id)
    if (f) detail(f)
    else
      api('find', { id: Number(id) })
        .then((x) => {
          if (!x) throw Error()
          detail(x)
        })
        .catch(() => notify('Bloom unavailable'))
  }
}
async function action(act, f) {
  switch (act) {
    case 'help':
      help()
      break
    case 'profile':
      popup(
        title('Local profile') +
          '<h2>Your display name</h2><p>This name appears on new flowers you plant. Choose a nickname, not personal information.</p><form id="profile"><label>Display name<input required name="artist" maxlength="20" value="' +
          esc(artist) +
          '"></label><p class="note"></p><button class="btn primary">Save name</button></form>',
      )
      break
    case 'close':
      dialog.close()
      break
    case 'prev':
    case 'next':
      preview(act === 'next' ? 1 : -1)
      break
    case 'sample':
    case 'mic':
      await capture(act === 'sample')
      break
    case 'reset':
      stage.removeAttribute('style')
      idle()
      break
    case 'garden':
    case 'studio':
      location.hash = act
      break
    case 'detail':
      if (mode === 'listen') {
        stage.removeAttribute('style')
        idle()
      }
      detail(f)
      break
    case 'download':
      download()
      break
    case 'share': {
      const url = location.origin + '/#bloom-' + selected.id
      const note = $('dialog .note')
      try {
        await navigator.clipboard.writeText(url)
        note.textContent =
          'Link copied' +
          (location.hostname === 'localhost' ? ' · Local to this computer' : '')
      } catch {
        note.textContent = url
      }
      break
    }
    case 'mix': {
      dialog.close()
      const parent = selected
      if (page !== 'studio') {
        history.pushState(null, '', '#studio')
        route()
      }
      window.scrollTo(0, 0)
      if (parent.source === 'Example') {
        popup(
          title('Studio example') +
            '<h2>Plant this sample first</h2><p>To preserve the family tree, a parent needs to be in the shared garden. Publish this example as a sample, then choose Cross-pollinate.</p>' +
            btn('use', 'sprout', 'Use this example', 'btn primary'),
        )
      } else {
        stopCapture()
        stage.removeAttribute('style')
        mode = 'mix'
        newFlower(parent.signature)
        select.innerHTML =
          '<span class="sound">' +
          icon('sprout') +
          esc(parent.title) +
          '</span>'
        intro.innerHTML =
          title('Cross-pollination') +
          '<h2>Add your sound</h2><p class="desc">Keep the petals of ' +
          esc(parent.title) +
          ' and mix its color with your voice.</p><div class="actions">' +
          btn('duet', 'mic', 'Record hybrid', 'btn primary') +
          btn('duetSample', 'play', 'Use sample') +
          '</div><div class="privacy">' +
          icon('shield-check') +
          'Audio stays on your device</div>' +
          btn('reset', 'arrow-left', 'Cancel', 'back')
        parentBloom = parent
      }
      break
    }
    case 'use':
      dialog.close()
      result(selected.signature, true)
      $('#publish input').value = selected.title
      select.innerHTML =
        round('download', 'download', 'Download flower') +
        '<span class="sound">Example</span>'
      break
    case 'duet':
    case 'duetSample':
      if (act === 'duetSample') idx = parentBloom.signature[0] < 36 ? 2 : 1
      await capture(act === 'duetSample')
      break
    case 'parent':
      detail(await api('find', { id: selected.parentId }))
      break
    case 'love': {
      const yes = loved.some((x) => x.id === f.id)
      loved = yes ? loved.filter((x) => x.id !== f.id) : [f, ...loved]
      save('loved', loved)
      renderGrid()
      notify(yes ? 'Removed from favorites' : 'Saved to My blooms')
      break
    }
    case 'load': {
      const batch = await api('latest', {
        before: (older.at(-1) || latest.at(-1)).id,
      })
      older.push(...batch)
      hasMore = batch.length === 32
      renderGrid()
      break
    }
  }
}
document.addEventListener('click', (e) => {
  const button = e.target.closest('button')
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect()
    if (
      e.clientY < r.top ||
      e.clientY > r.bottom ||
      e.clientX < r.left ||
      e.clientX > r.right
    )
      dialog.close()
  }
  if (!button) return
  if (
    mode === 'listen' &&
    ['profile', 'help'].includes(button.dataset.action)
  ) {
    stage.removeAttribute('style')
    idle()
  }
  if (button.dataset.filter) {
    filter = button.dataset.filter
    renderGrid()
    return
  }
  const id = button.closest('.card')?.dataset.id
  if (button.dataset.action)
    action(
      button.dataset.action,
      collection().find((f) => String(f.id) === id),
    ).catch((err) => {
      console.error(err)
      if (dialog.open && $('dialog .note'))
        $('dialog .note').textContent = 'Please retry.'
      else notify('Please retry.')
    })
})
window.addEventListener('resize', () => {
  if (page === 'studio') sky($('#sky'))
})
window.addEventListener('hashchange', route)
window.addEventListener('pagehide', stopCapture)
document.addEventListener('visibilitychange', () => {
  if (document.hidden && mode === 'listen') {
    stage.removeAttribute('style')
    idle('Recording stopped when you left the tab.')
  }
  if (!document.hidden) refresh()
})
route()
refresh()
setInterval(() => {
  if (!document.hidden) refresh()
}, 3200)
