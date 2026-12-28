import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('mf-theme')}catch(e){}
var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
document.documentElement.classList.toggle('dark',d)})()`

/** Public URL of the deployed site. Vercel provides its production domain at build time. */
function siteUrl(env) {
  const url = env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`)
  return url ? url.replace(/\/+$/, '') : ''
}

/** Fills in the <head> the three pages share, writes the sitemap and serves the 404 page locally. */
export function sitePages(env) {
  const origin = siteUrl(env)
  let base = '/'

  const serveNotFound = (server, dir, read) => {
    server.middlewares.use(async (req, res, next) => {
      if (!req.headers.accept?.includes('text/html')) return next()
      // By this point Vite has rewritten URLs that map to a page, e.g. /resume to /resume.html.
      const { pathname } = new URL(req.url, 'http://localhost')
      if (pathname.endsWith('.html') && existsSync(join(dir, pathname))) return next()
      res.statusCode = 404
      res.setHeader('Content-Type', 'text/html')
      res.end(await read(req.originalUrl))
    })
  }

  return {
    name: 'site-pages',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, { path, bundle }) {
        // Vite escapes attribute values itself, so undo the escaping in the source HTML first.
        const read = (pattern) => html.match(pattern)?.[1].replaceAll('&amp;', '&')
        const title = read(/<title>(.*?)<\/title>/s)
        const description = read(/<meta name="description" content="(.*?)"/s)
        const pagePath = path === '/index.html' ? '/' : path.replace(/\.html$/, '')
        const image = `${origin}/og-image.jpg`
        const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })

        const tags = [
          { tag: 'script', children: THEME_SCRIPT, injectTo: 'head-prepend' },
          { tag: 'link', attrs: { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }, injectTo: 'head' },
          { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }, injectTo: 'head' },
          meta({ name: 'theme-color', content: '#f4f6f8', media: '(prefers-color-scheme: light)' }),
          meta({ name: 'theme-color', content: '#0b131f', media: '(prefers-color-scheme: dark)' }),
        ]

        const font = Object.keys(bundle ?? {}).find((f) => /schibsted-grotesk-latin-wght-normal.*\.woff2$/.test(f))
        if (font) {
          tags.push({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: base + font, crossorigin: '' },
            injectTo: 'head-prepend',
          })
        }

        if (description) {
          tags.push(
            meta({ property: 'og:type', content: 'profile' }),
            meta({ property: 'og:site_name', content: 'Muhammad Fahim' }),
            meta({ property: 'og:title', content: title }),
            meta({ property: 'og:description', content: description }),
            meta({ property: 'og:image', content: image }),
            meta({ property: 'og:image:width', content: '1200' }),
            meta({ property: 'og:image:height', content: '630' }),
            meta({ property: 'og:image:alt', content: 'Muhammad Fahim, Software Engineer' }),
            meta({ name: 'twitter:card', content: 'summary_large_image' }),
          )
          if (origin) {
            tags.push(
              meta({ property: 'og:url', content: origin + pagePath }),
              { tag: 'link', attrs: { rel: 'canonical', href: origin + pagePath }, injectTo: 'head' },
            )
          }
        }
        return { html, tags }
      },
    },
    generateBundle() {
      const lines = ['User-agent: *', 'Allow: /']
      if (origin) {
        const urls = ['/', '/resume'].map((p) => `  <url><loc>${origin}${p}</loc></url>`).join('\n')
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        })
        lines.push(`Sitemap: ${origin}/sitemap.xml`)
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${lines.join('\n')}\n` })
    },
    configureServer(server) {
      return () =>
        serveNotFound(server, '.', async (url) =>
          server.transformIndexHtml('/404.html', await readFile('404.html', 'utf8'), url),
        )
    },
    configurePreviewServer(server) {
      return () => serveNotFound(server, 'dist', () => readFile('dist/404.html', 'utf8'))
    },
  }
}
