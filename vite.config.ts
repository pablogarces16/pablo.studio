import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'url'

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [tailwindcss(), react()],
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
        tinyWellbeings: page('./tiny-wellbeings/index.html'),
        tinyWellbeingsPrivacy: page('./tiny-wellbeings/privacy/index.html'),
        tinyWellbeingsTerms: page('./tiny-wellbeings/terms/index.html'),
      },
    },
  },
})
