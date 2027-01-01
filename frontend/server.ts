import express from 'express'
import { createServer as createViteServer } from 'vite'
import type { ViteDevServer } from 'vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const isProd = process.env.NODE_ENV === 'production'
const port = Number(process.env.PORT) || 5173

interface RenderResult {
  html: string
  status: number
  metadata?: { title: string; description: string; canonical: string }
  ogMetadata?: { type: string; title: string; description: string; image: string }
  jsonLd?: string
  piniaState?: string
}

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
      let render: (url: string) => Promise<RenderResult>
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
      const { html, status, metadata, ogMetadata, jsonLd, piniaState } = await render(url)
      const origin = `${req.protocol}://${req.get('host') ?? `localhost:${port}`}`
      const escapeHtmlAttribute = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
      const replaceAll = (input: string, marker: string, value: string) => input.split(marker).join(value)
      let finalHtml = template
      finalHtml = finalHtml.replace(/<title[^>]*>[\s\S]*?<\/title>/, `<title>${escapeHtmlAttribute(metadata?.title ?? 'SEMFA Fashion')}</title>`)
      finalHtml = replaceAll(finalHtml, '<!--seo-description-->', escapeHtmlAttribute(metadata?.description ?? 'The Art of Modern Style.'))
      finalHtml = replaceAll(finalHtml, '<!--seo-canonical-->', escapeHtmlAttribute(metadata?.canonical ? `${origin}${metadata.canonical}` : `${origin}/`))
      finalHtml = replaceAll(finalHtml, '<!--og-type-->', escapeHtmlAttribute(ogMetadata?.type ?? 'website'))
      finalHtml = replaceAll(finalHtml, '<!--og-title-->', escapeHtmlAttribute(ogMetadata?.title ?? metadata?.title ?? 'SEMFA Fashion'))
      finalHtml = replaceAll(finalHtml, '<!--og-description-->', escapeHtmlAttribute(ogMetadata?.description ?? metadata?.description ?? 'The Art of Modern Style.'))
      finalHtml = replaceAll(
        finalHtml,
        '<!--og-image-->',
        escapeHtmlAttribute(ogMetadata?.image?.startsWith('/') ? `${origin}${ogMetadata.image}` : (ogMetadata?.image ?? `${origin}/favicon.svg`)),
      )
      finalHtml = replaceAll(finalHtml, '<!--structured-data-->', jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : '')
      finalHtml = replaceAll(finalHtml, '<!--ssr-outlet-->', html)
      finalHtml = replaceAll(finalHtml, '<!--pinia-state-->', piniaState ? `<script>window.__PINIA_STATE__=${piniaState}</script>` : '')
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
