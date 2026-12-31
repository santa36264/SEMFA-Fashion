import express from 'express'
import { createServer as createViteServer } from 'vite'
import type { ViteDevServer } from 'vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const isProd = process.env.NODE_ENV === 'production'
const port = Number(process.env.PORT) || 5173

async function createServer() {
  const app = express()

  let vite: ViteDevServer | undefined
  if (!isProd) {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    })
    app.use(vite.middlewares)
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist/client'), { index: false }))
  }

  app.use(async (req, res) => {
    try {
      const url = req.originalUrl
      let template: string
      let render: (url: string) => Promise<{ html: string; status: number; metadata?: { title: string; description: string; canonical: string } }>
      if (!isProd && vite) {
        template = await vite.transformIndexHtml(url, await (await import('node:fs/promises')).readFile(path.resolve(__dirname, 'index.html'), 'utf-8'))
        const mod = await vite.ssrLoadModule('/src/entry-server.ts')
        render = mod.render
      } else {
        template = await (await import('node:fs/promises')).readFile(path.resolve(__dirname, 'dist/client/index.html'), 'utf-8')
        const { pathToFileURL } = await import('node:url')
        const mod = await import(pathToFileURL(path.resolve(__dirname, 'dist/server/entry-server.js')).href)
        render = mod.render
      }
      const { html, status, metadata } = await render(url)
      let finalHtml = template
        .replace('<!--seo-title-->SEMFA Fashion<!--/seo-title-->', metadata?.title ?? 'SEMFA Fashion')
        .replace('<!--seo-description-->', metadata ? `<meta name="description" content="${metadata.description.replace(/"/g, '&quot;')}">${'\n'}` : '')
        .replace('<!--seo-canonical-->', metadata?.canonical ? `http://localhost:${port}${metadata.canonical}` : `http://localhost:${port}/`)
        .replace('<!--ssr-outlet-->', html)
      res.status(status).set({ 'Content-Type': 'text/html' }).end(finalHtml)
    } catch (e) {
      if (vite) vite.ssrFixStacktrace(e as Error)
      console.error(e)
      res.status(500).end('Internal Server Error')
    }
  })

  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
  })
}

createServer()
