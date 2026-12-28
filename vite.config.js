import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { sitePages } from './scripts/site-pages.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    // Three real HTML pages, so each has its own metadata and unknown URLs get a true 404.
    appType: 'mpa',
    plugins: [react(), sitePages(env)],
    build: {
      manifest: true,
      // Images stay as files so the prerendered HTML and the bundle agree on their URLs.
      assetsInlineLimit: 0,
      rollupOptions: {
        input: { index: 'index.html', resume: 'resume.html', 404: '404.html' },
      },
    },
  }
})
