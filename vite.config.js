import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ROUTE_SEO, SITE_URL } from './src/seo.js'

const ROUTES = ROUTE_SEO.filter(r => r.slug)

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function buildRouteHtml(template, route) {
  const url = `${SITE_URL}/${route.slug}`
  const title = escapeHtml(route.title)
  const desc = escapeHtml(route.description)

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${desc}" />`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${url}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${title}" />`,
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${desc}" />`,
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${url}" />`,
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${title}" />`,
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${desc}" />`,
    )
}

function staticRoutesPlugin() {
  return {
    name: 'static-routes-for-gh-pages',
    closeBundle() {
      const distDir = path.resolve('dist')
      const indexPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexPath)) return

      const template = fs.readFileSync(indexPath, 'utf8')

      for (const route of ROUTES) {
        const html = buildRouteHtml(template, route)
        fs.writeFileSync(path.join(distDir, `${route.slug}.html`), html)
        const dir = path.join(distDir, route.slug)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), html)
      }

      const notFoundHtml = template.replace(
        /<meta name="robots" content="[^"]*"\s*\/>/,
        '<meta name="robots" content="noindex, nofollow" />',
      )
      fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml)
      fs.writeFileSync(path.join(distDir, '.nojekyll'), '')
    },
  }
}

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react(), staticRoutesPlugin()],
})
