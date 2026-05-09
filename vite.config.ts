import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/$/, '')

  return {
    plugins: [
      tailwindcss(),
      react(),
      {
        name: 'niavi-seo-files',
        closeBundle() {
          if (!siteUrl) return
          const outDir = path.resolve(__dirname, 'dist')
          const urls = ['/', '/about', '/services', '/our-work', '/contact']
          const lastmod = new Date().toISOString().split('T')[0]
          const body = urls
            .map((p) => {
              const loc = `${siteUrl}${p}`
              const priority = p === '/' ? '1.0' : '0.8'
              return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
            })
            .join('\n')
          const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
          fs.writeFileSync(path.join(outDir, 'sitemap.xml'), xml, 'utf8')
          fs.writeFileSync(
            path.join(outDir, 'robots.txt'),
            `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
            'utf8',
          )
        },
      },
    ],
  }
})
