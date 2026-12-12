import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const SITE_URL = 'https://ana-transportation.us.com'

const ROUTES = [
  {
    path: 'about',
    title: 'About | ANA Transportation Inc.',
    description:
      'Learn about ANA Transportation Inc. (USDOT 4302389, MC 1675753), a US trucking company with its own dispatch team hiring company drivers and owner-operators.',
  },
  {
    path: 'drivers',
    title: 'Company Drivers | ANA Transportation Inc.',
    description:
      'Explore company driver pay ($0.75 per mile or 32% of gross), solo and team weekly gross estimates, and upfront costs at ANA Transportation Inc.',
  },
  {
    path: 'owner-operators',
    title: 'Owner-Operators | ANA Transportation Inc.',
    description:
      'Partner with ANA Transportation Inc. as an owner-operator: 10% gross dispatch fee, street loads and dedicated lanes, and transparent monthly costs.',
  },
  {
    path: 'contact',
    title: 'Contact | ANA Transportation Inc.',
    description:
      'Contact the ANA Transportation Inc. team with questions about company driver pay, owner-operator dispatch terms, or the onboarding process.',
  },
  {
    path: 'apply',
    title: 'Apply | ANA Transportation Inc.',
    description:
      'Apply online for company driver or owner-operator opportunities with ANA Transportation Inc. (USDOT 4302389, MC 1675753).',
  },
]

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function buildRouteHtml(template, route) {
  const url = `${SITE_URL}/${route.path}`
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
        fs.writeFileSync(path.join(distDir, `${route.path}.html`), html)
        const dir = path.join(distDir, route.path)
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
