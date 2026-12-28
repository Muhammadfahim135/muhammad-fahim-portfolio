/**
 * Runs after `vite build`. Renders each page to HTML so the content is in the
 * file itself: it shows before any JavaScript loads and is readable by crawlers.
 */
import { readFile, rm, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const PAGES = { 'index.html': 'home', 'resume.html': 'resume', '404.html': 'not-found' }
const SLOT = '<div id="root"></div>'

const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true },
  cacheDir: 'node_modules/.vite-prerender',
})

try {
  const { render } = await server.ssrLoadModule('/src/entries/server.tsx')
  for (const [file, page] of Object.entries(PAGES)) {
    // In dev mode assets resolve to /src/...; point them at the hashed build output.
    const markup = render(page).replace(/\/src\/assets\/[\w.-]+/g, (source) => {
      const built = manifest[source.slice(1)]
      if (!built) throw new Error(`${source} is not in the build manifest`)
      return `/${built.file}`
    })
    const html = await readFile(`dist/${file}`, 'utf8')
    if (!html.includes(SLOT)) throw new Error(`dist/${file} has no empty #root to fill`)
    await writeFile(`dist/${file}`, html.replace(SLOT, () => `<div id="root">${markup}</div>`))
    console.log(`prerendered dist/${file}`)
  }
  // Only needed for the lookup above, so it does not get deployed.
  await rm('dist/.vite', { recursive: true })
} finally {
  await server.close()
}
