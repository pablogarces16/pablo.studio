import './landing.css'
import heads from './head.json' // where the top of the pet's head is, for each of its steps and each picture of the film

const moodAt = (h: number) => (h < 5 ? 'Tired' : h < 7.5 ? 'Content' : 'Thriving')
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
const words = bubble.querySelector('span')!, scene = document.querySelector<HTMLElement>('.scene')!, slide = slider.parentElement!, panel = row.parentElement!
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const MIN = Number(slider.min), MAX = Number(slider.max)
let hours = '', said = 4
const turn = [0, 0, 0, 0, 1] // the page opens on the first line of the last

function show() {
  const exact = Number(slider.value), h = Math.round(exact * 4) / 4, m = moodAt(h)
  slide.style.setProperty('--v', String((exact - MIN) / (MAX - MIN)))
  const text = `${Math.floor(h)}h ${String((h % 1) * 60).padStart(2, '0')}`
  if (text === hours) return
  hours = text
  value.textContent = text
  slider.setAttribute('aria-valuetext', `${text}, ${m}`)
  const n = String(heartsAt(h))
  if (row.dataset.hearts !== n) {
    row.dataset.hearts = n
    setHearts(row)
  }
  mood.textContent = m
  const at = LINES.findIndex(([top]) => h <= top)
  if (at !== said) {
    said = at
    const [, ...lines] = LINES[at]!
    words.textContent = lines[turn[at]!++ % lines.length]!
  }
}

// ---------- the scene: one film with the island on top and, below it, the pet in 14 small steps from tired to thriving, all in time with each other.
// The slider only says which step is shown, so it is always the same pet, and nothing round it changes ----------
const film = get<HTMLVideoElement>('film'), stage = get<HTMLCanvasElement>('stage'), pen = stage.getContext('2d', { alpha: false })!
const WIDE = 1200, TALL = 520, SHARP = 2 // the island in its own units, and how many dots of the film each has
const PET = { x: 500, y: 176, w: 200, h: 170, row: 6 }, COUNT = heads.length, REST = 9, BACK = 196 // where the top of its back is, which the bubble leaves free; the step in which it feels neither good nor bad
const stepAt = (h: number) => (h < 6.5 ? Math.max(0, h - 3.5) * (REST / 3) : REST + Math.min(1, (h - 6.5) / 1.5) * (COUNT - 1 - REST))
const cut = document.createElement('canvas'), knife = cut.getContext('2d')!, soft = document.createElement('canvas')
cut.width = soft.width = PET.w * SHARP
cut.height = soft.height = PET.h * SHARP
{
  // the pet's piece fades out over its last few dots, where it is the same as the island under it
  const c = soft.getContext('2d')!, b = 16
  for (let i = 0; i < b; i++) {
    c.globalAlpha = 1 / (b - i)
    c.fillRect(i, i, soft.width - 2 * i, soft.height - 2 * i)
  }
}
let from: HTMLVideoElement | HTMLImageElement | null = null, seen = true, step = stepAt(Number(slider.value)), drawn = ''
let size: { W: number; H: number; k: number; left: number; up: number; top: number } | null = null
function measure() {
  const W = scene.clientWidth, H = scene.clientHeight, k = Math.max(W / WIDE, (Number(getComputedStyle(scene).getPropertyValue('--zoom')) * H) / TALL), d = Math.min(2, devicePixelRatio || 1) // the same as for the still in landing.css
  stage.width = Math.round(W * d)
  stage.height = Math.round(H * d)
  drawn = ''
  return { W, H, k, left: (W - WIDE * k) / 2, up: 0.3 * (H - TALL * k), top: panel.offsetTop + panel.offsetHeight + 8 }
}
function paint(s: NonNullable<typeof size>) {
  if (!from) return
  const a = Math.floor(step), f = step - a, now = `${from === film ? film.currentTime : 0} ${step.toFixed(3)}`
  if (now === drawn) return
  drawn = now
  const d = stage.width / s.W, piece = (n: number) => knife.drawImage(from!, (n % PET.row) * cut.width, TALL * SHARP + Math.floor(n / PET.row) * cut.height, cut.width, cut.height, 0, 0, cut.width, cut.height)
  pen.drawImage(from, 0, 0, WIDE * SHARP, TALL * SHARP, s.left * d, s.up * d, WIDE * s.k * d, TALL * s.k * d)
  knife.globalCompositeOperation = 'copy'
  piece(a)
  if (f > 0.01) {
    knife.globalCompositeOperation = 'source-over'
    knife.globalAlpha = f
    piece(a + 1)
    knife.globalAlpha = 1
  }
  knife.globalCompositeOperation = 'destination-in'
  knife.drawImage(soft, 0, 0)
  pen.drawImage(cut, (s.left + PET.x * s.k) * d, (s.up + PET.y * s.k) * d, PET.w * s.k * d, PET.h * s.k * d)
}
/** Without a moving film (somebody wants less motion, or the phone saves power) its first picture does, and the slider still works. */
function hold() {
  if (from) return
  const i = new Image()
  i.onload = () => {
    if (from) return
    from = i
    begin()
  }
  i.src = '/wellbeings/top.webp'
}
function run() {
  if (calm.matches || !seen) film.pause()
  else film.play().catch(hold)
  if (calm.matches) hold()
}
film.addEventListener('playing', () => {
  from = film
  begin()
})
film.addEventListener('error', hold)
document.addEventListener('visibilitychange', () => document.hidden || run())
new IntersectionObserver(([e]) => {
  seen = e!.isIntersecting
  run()
}).observe(scene)
new ResizeObserver(() => (size = null)).observe(scene)
document.fonts.ready.then(() => {
  size = null
  wide = 0
})

// ---------- one bubble, which stays over the pet's head and grows and shrinks with its words ----------
let x = 0, y = 0, wide = 0, before = 0
function follow(now: number) {
  requestAnimationFrame(follow)
  if (!seen && before) return
  size ??= measure()
  const s = size, slow = (ms: number) => (!before || calm.matches ? 1 : 1 - Math.exp(-Math.min(100, now - before) / ms)), goal = Math.round(stepAt(Number(slider.value))) // it only blends two steps on the way
  step += (goal - step) * slow(110)
  if (Math.abs(goal - step) < 0.004) step = goal
  paint(s)
  const n = from === film ? Math.floor(film.currentTime * 24) % heads[0]!.length : 0, a = heads[Math.floor(step)]![n]!, b = heads[Math.ceil(step)]![n]!, f = step % 1
  const tx = s.left + (a[0]! + (b[0]! - a[0]!) * f) * s.k, ty = s.up + Math.min(BACK, a[1]! + (b[1]! - a[1]!) * f) * s.k, need = words.offsetWidth
  x += (tx - x) * slow(70)
  y += (ty - y) * slow(70)
  wide = wide ? wide + (need - wide) * slow(70) : need
  before = now
  const left = Math.max(12, Math.min(s.W - wide - 12, x - wide / 2))
  bubble.style.width = `${wide.toFixed(1)}px`
  bubble.style.transform = `translate(${left.toFixed(1)}px, ${Math.max(s.top, y - bubble.offsetHeight - 14).toFixed(1)}px)`
  bubble.style.setProperty('--tail', `${Math.max(26, Math.min(wide - 26, x - left)).toFixed(1)}px`)
}

// ---------- it drags itself down and up again, until somebody takes over ----------
const HIGH = 8, LOW = 3.5
const STEPS: [number, number][] = [[HIGH, 1100], [LOW, 1500], [LOW, 2400], [HIGH, 1500], [HIGH, 1700]] // to here, in so many milliseconds
let playing = 0, taken = false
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
  taken = true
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
step = Math.round(stepAt(HIGH))
show()
run()
requestAnimationFrame(follow)
let begun = false
/** Once there is a pet that can move, the slider shows how. */
function begin() {
  if (begun) return
  begun = true
  stage.classList.add('on')
  if (!calm.matches && !taken) demo(2)
}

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
