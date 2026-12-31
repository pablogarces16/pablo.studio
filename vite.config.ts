import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'url'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'fs'
import { BUTTONS, PETS } from './src/wellbeings/friends'
import { STORE } from './src/wellbeings/store'

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

// One small page for each kind of pet and each button, so that Messages shows its own picture. They come from two pages with gaps in them
const fill = (html: string, gaps: Record<string, string>) => html.replace(/%(\w+)%/g, (all, gap) => gaps[gap] ?? all)
const leads = STORE ? { store: STORE, get: 'Get it on the App Store' } : { store: '/wellbeings#wait', get: 'Join the waitlist' }
const hello = (id: string) => {
  const pet = PETS.find((p) => p.id === id)
  const tiles = PETS.map((p) => `<li><a href="/wellbeings/hi/${p.id}" style="background: ${p.tint}"${p.id === id ? ' aria-current="page"' : ''}><img src="/wellbeings/${p.id}.webp" alt="${p.kind}" /></a></li>`).join('')
  return pet && { ...pet, ...leads, tiles }
}
const button = (id: string) => (Object.hasOwn(BUTTONS, id) ? { id, name: BUTTONS[id], ...leads, how: STORE ? 'Get the app, then tap the link again. It goes in your button boat.' : 'It’s for your button boat, once the app is out. Coming soon to the App Store.' } : undefined)
const friends = (): Plugin => ({
  name: 'friends',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const [, page_, id] = req.url?.match(/^\/wellbeings\/(hi|button)\/([\w-]+)\/?(?:\?.*)?$/) ?? []
      const gaps = page_ && (page_ === 'hi' ? hello(id) : button(id))
      if (!gaps) return next()
      res.setHeader('Content-Type', 'text/html').end(await server.transformIndexHtml(req.url!, fill(readFileSync(page(`./wellbeings/${page_}/index.html`), 'utf8'), gaps)))
    })
  },
  closeBundle() {
    for (const [kind, ids, gaps] of [['hi', PETS.map((p) => p.id), hello], ['button', Object.keys(BUTTONS), button]] as const) {
      const from = page(`./dist/wellbeings/${kind}/index.html`), html = readFileSync(from, 'utf8')
      for (const id of ids) {
        mkdirSync(page(`./dist/wellbeings/${kind}/${id}`), { recursive: true })
        writeFileSync(page(`./dist/wellbeings/${kind}/${id}/index.html`), fill(html, gaps(id)!))
      }
      rmSync(from)
    }
  },
})

export default defineConfig({
  plugins: [tailwindcss(), react(), friends()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      // Tiny Wellbeings's pages are plain HTML, apart from the portfolio app
      input: {
        main: page('./index.html'),
        wellbeings: page('./wellbeings/index.html'),
        wellbeingsHello: page('./wellbeings/hi/index.html'),
        wellbeingsButton: page('./wellbeings/button/index.html'),
        wellbeingsPrivacy: page('./wellbeings/privacy/index.html'),
        wellbeingsTerms: page('./wellbeings/terms/index.html'),
      },
    },
  },
})
