import './landing.css'
import heads from './head.json' // where the top of the pet's head is in each picture of each film, from 0 to 1

type Mood = keyof typeof heads
const MOODS: Record<Mood, string> = { tired: 'Tired', content: 'Content', thriving: 'Thriving' }
const moodAt = (h: number): Mood => (h < 5 ? 'tired' : h < 7.5 ? 'content' : 'thriving')
const heartsAt = (h: number) => Math.min(5, Math.round((46 + (h - 3) * 9.8) / 10) / 2)

// The app's words for a night like that: up to and including so many hours, then lines that take turns.
// Only ones that fit on one line on a small phone, where a second line would run into the hearts
const LINES: [number, ...string[]][] = [
  [4.25, 'Is it morning? Already?', 'My eyelids weigh a lot.', 'Carry me.'],
  [5.75, 'I yawned, but only twice.', 'I’ll be fine by lunch.'],
  [6.75, 'Nearly full.', 'That’ll do nicely.'],
  [7.75, 'Oh, hello. I feel nice.', 'I dreamt about soup.'],
  [99, 'I feel enormous.', 'I could lift a house.'],
]

const HEART = 'M14 24.4C8.6 20.3 2.8 16 2.8 10.2 2.8 6.4 5.6 3.8 8.8 3.8c2.3 0 4.2 1.3 5.3 3.3 1-2 2.9-3.3 5.2-3.3 3.2 0 5.9 2.6 5.9 6.4 0 5.8-5.8 10.1-11.2 14.2z'
const hearts = (n: number) =>
  [0, 1, 2, 3, 4]
    .map((i) => {
      const w = Math.max(0, Math.min(1, n - i)) * 28
      return `<svg viewBox="0 0 28 28" aria-hidden="true"><path d="${HEART}" fill="#fffaf0"/><svg width="${w}" height="28" viewBox="0 0 ${w || 1} 28" style="overflow:hidden">${w ? `<path d="${HEART}" fill="#f0567a"/>` : ''}</svg><path d="${HEART}" fill="none" stroke="#1d1110" stroke-width="2.3" stroke-linejoin="round"/></svg>`
    })
    .join('')
const setHearts = (el: HTMLElement) => {
  el.innerHTML = hearts(Number(el.dataset.hearts))
  el.setAttribute('aria-label', `${el.dataset.hearts} of 5 hearts`)
}
document.querySelectorAll<HTMLElement>('.hearts').forEach(setHearts)

const get = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const slider = get<HTMLInputElement>('sleep'), card = get('card'), value = get('hours'), mood = get('mood'), row = get('hearts'), bubble = get('bubble')
const scene = document.querySelector<HTMLElement>('.scene')!, slide = slider.parentElement!, panel = row.parentElement!
const films = [...document.querySelectorAll<HTMLVideoElement>('.scene video')]
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const MIN = Number(slider.min), MAX = Number(slider.max)
let film = films[0]!, hours = '', said = 4
const turn = [0, 0, 0, 0, 1] // the page opens on the first line of the last

function run() {
  for (const v of films) {
    if (v === film && !calm.matches) v.play().catch(() => {}) // without autoplay its first picture stays
    else v.pause()
  }
}
function show() {
  const exact = Number(slider.value), h = Math.round(exact * 4) / 4, m = moodAt(h)
  slide.style.setProperty('--v', String((exact - MIN) / (MAX - MIN)))
  const text = `${Math.floor(h)}h ${String((h % 1) * 60).padStart(2, '0')}`
  if (text === hours) return
  hours = text
  value.textContent = text
  slider.setAttribute('aria-valuetext', `${text}, ${MOODS[m]}`)
  const n = String(heartsAt(h))
  if (row.dataset.hearts !== n) {
    row.dataset.hearts = n
    setHearts(row)
  }
  mood.textContent = MOODS[m]
  const at = LINES.findIndex(([top]) => h <= top)
  if (at !== said) {
    said = at
    const [, ...lines] = LINES[at]!
    bubble.textContent = lines[turn[at]!++ % lines.length]!
    size = null
  }
  if (film.dataset.mood !== m) {
    film = films.find((v) => v.dataset.mood === m)!
    for (const v of films) v.classList.toggle('on', v === film)
    run()
  }
}

// ---------- the bubble stays over the pet's head ----------
let size: { w: number; h: number; W: number; H: number; up: number; top: number } | null = null
let x = 0, y = 0, before = 0
new ResizeObserver(() => (size = null)).observe(scene)
document.fonts.ready.then(() => (size = null))
function follow(now: number) {
  requestAnimationFrame(follow)
  const jump = !before || calm.matches
  size ??= { w: bubble.offsetWidth, h: bubble.offsetHeight, W: scene.clientWidth, H: scene.clientHeight, up: parseFloat(getComputedStyle(film).objectPosition.split(' ')[1]!) || 0, top: panel.offsetTop + panel.offsetHeight + 8 }
  const { w, h, W, H, up, top } = size
  const path = heads[film.dataset.mood as Mood] as [number, number][], [hx, hy] = path[Math.min(path.length - 1, Math.floor(film.currentTime * 24))]!
  const fw = Math.max(W, H * 0.8), fh = fw * 1.25 // the film fills the scene, cut as in landing.css
  const tx = (W - fw) * 0.5 + hx * fw, ty = up + hy * fh
  const k = jump ? 1 : 1 - Math.exp(-Math.min(100, now - before) / 70)
  before = now
  x += (tx - x) * k
  y += (ty - y) * k
  const left = Math.max(12, Math.min(W - w - 12, x - w / 2))
  bubble.style.transform = `translate(${left.toFixed(1)}px, ${Math.max(top, y - h - 18).toFixed(1)}px)`
  bubble.style.setProperty('--tail', `${Math.max(26, Math.min(w - 26, x - left)).toFixed(1)}px`)
}
requestAnimationFrame(follow)

// ---------- it drags itself down and up again, until somebody takes over ----------
const HIGH = 8, LOW = 3.5
const STEPS: [number, number][] = [[HIGH, 1100], [LOW, 1500], [LOW, 2400], [HIGH, 1500], [HIGH, 1700]] // to here, in so many milliseconds
let playing = 0
function demo(rounds: number) {
  let i = 0, from = HIGH, spent = 0, last = 0
  card.classList.add('showing')
  const tick = (now: number) => {
    spent += last ? Math.min(100, now - last) : 0 // a tab in the background waits
    last = now
    const [to, ms] = STEPS[i % STEPS.length]!, u = Math.min(1, spent / ms)
    slider.value = String(from + (to - from) * (u * u * (3 - 2 * u)))
    show()
    if (u === 1) {
      from = to
      spent = 0
      if (++i === STEPS.length * rounds) return rest()
    }
    playing = requestAnimationFrame(tick)
  }
  const rest = () => {
    card.classList.remove('showing')
    card.classList.add('waiting')
  }
  playing = requestAnimationFrame(tick)
}
function takeOver() {
  cancelAnimationFrame(playing)
  card.classList.remove('showing', 'waiting')
}

// ---------- dragging: anywhere on the card moves the handle along ----------
let grab: { x: number; from: number } | null = null
card.addEventListener('pointerdown', (e) => {
  if (e.button) return
  takeOver()
  const r = slider.getBoundingClientRect(), knob = 56, span = r.width - knob
  // on the track the handle comes to the finger; elsewhere it moves as far as the finger does
  if (e.target === slider) {
    const at = MIN + ((e.clientX - r.left - knob / 2) / span) * (MAX - MIN)
    if (Math.abs(at - Number(slider.value)) > (knob / 2 / span) * (MAX - MIN)) slider.value = String(at)
  }
  grab = { x: e.clientX, from: Number(slider.value) }
  card.setPointerCapture(e.pointerId)
  card.classList.add('held', 'touched')
  slider.focus({ preventScroll: true })
  e.preventDefault()
  show()
})
card.addEventListener('pointermove', (e) => {
  if (!grab) return
  slider.value = String(grab.from + ((e.clientX - grab.x) / (slider.getBoundingClientRect().width - 56)) * (MAX - MIN))
  show()
})
for (const end of ['pointerup', 'pointercancel', 'lostpointercapture'])
  card.addEventListener(end, () => {
    grab = null
    card.classList.remove('held')
  })
slider.addEventListener('input', () => {
  takeOver()
  show()
})
slider.addEventListener('keydown', (e) => {
  card.classList.remove('touched')
  const by = { ArrowLeft: -0.25, ArrowDown: -0.25, ArrowRight: 0.25, ArrowUp: 0.25 }[e.key]
  if (!by) return
  e.preventDefault()
  takeOver()
  slider.value = String(Math.round(Number(slider.value) * 4) / 4 + by)
  show()
})
calm.addEventListener('change', () => {
  if (calm.matches) takeOver()
  run()
})
slider.value = String(HIGH)
show()
run()
if (!calm.matches) demo(2)

// the other two days come once the first one is there
const rest = () => {
  for (const v of films) {
    if (v.poster) continue
    v.poster = `/wellbeings/${v.dataset.mood}.webp`
    if (!calm.matches) v.preload = 'auto'
  }
}
if (document.readyState === 'complete') rest()
else addEventListener('load', rest)

// ---------- the waitlist: only the address goes to Supabase. The key is public and can add an address, never read one ----------
const wait = get<HTMLFormElement>('wait'), email = get<HTMLInputElement>('email'), told = get('told'), join = wait.querySelector('button')!
wait.addEventListener('submit', async (e) => {
  e.preventDefault()
  join.disabled = true
  told.textContent = ''
  try {
    const answer = await fetch('https://pwgzfnpmddeajmufdgjm.supabase.co/rest/v1/rpc/join_waitlist', {
      method: 'POST',
      headers: { apikey: 'sb_publishable_CjmcSRo1KDQZcuuxhisRZQ__NZNFG8f', 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value }),
      signal: AbortSignal.timeout(15000),
    })
    if (answer.ok) {
      wait.classList.add('done')
      told.textContent = 'You’re on the list!'
    } else {
      const { code } = await answer.json().catch(() => ({ code: '' }))
      told.textContent = code === '23514' ? 'Is that email right?' : 'That didn’t work. Please try again.' // 23514: the database says it is no address
    }
  } catch {
    told.textContent = 'That didn’t work. Please try again.'
  }
  join.disabled = false
})
