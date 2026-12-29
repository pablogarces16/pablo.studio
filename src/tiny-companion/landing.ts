import './landing.css'

// What the app would say after a night like that
const MOODS = {
  tired: { title: 'Tired', line: 'I’m awake. I’m mostly awake.' },
  content: { title: 'Content', line: 'All fine down here.' },
  thriving: { title: 'Thriving', line: 'Everything is working today.' },
}
type Mood = keyof typeof MOODS
const night = (h: number): [Mood, number] => (h < 5 ? ['tired', h - 2] : h < 7.5 ? ['content', Math.min(4.5, h - 2)] : ['thriving', 5])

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
const slider = get<HTMLInputElement>('sleep'), value = get('hours'), mood = get('mood'), row = get('hearts'), bubble = get('bubble')
const films = [...document.querySelectorAll<HTMLVideoElement>('.scene video')]
const calm = matchMedia('(prefers-reduced-motion: reduce)')

function run() {
  for (const v of films) {
    if (v.classList.contains('on') && !calm.matches) v.play().catch(() => {}) // without autoplay its first picture stays
    else v.pause()
  }
}
function show() {
  const h = Number(slider.value), [m, n] = night(h), text = `${Math.floor(h)}h ${h % 1 ? '30' : '00'}`
  value.textContent = text
  slider.setAttribute('aria-valuetext', `${text}, ${MOODS[m].title}`)
  slider.style.setProperty('--at', `${((h - Number(slider.min)) / (Number(slider.max) - Number(slider.min))) * 100}%`)
  row.dataset.hearts = String(n)
  setHearts(row)
  mood.textContent = MOODS[m].title
  bubble.textContent = MOODS[m].line
  for (const v of films) v.classList.toggle('on', v.dataset.mood === m)
  run()
}
slider.addEventListener('input', show)
calm.addEventListener('change', run)
show()

// the other two days come once the first one is there
const rest = () => {
  for (const v of films) {
    if (v.poster) continue
    v.poster = `/tiny-companion/${v.dataset.mood}.webp`
    if (!calm.matches) v.preload = 'auto'
  }
}
if (document.readyState === 'complete') rest()
else addEventListener('load', rest)
