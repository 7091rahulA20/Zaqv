import fs from 'node:fs'
import path from 'node:path'

const siteUrl = (process.env.VITE_SITE_URL || 'https://zaqv.vercel.app').replace(/\/+$/, '')
const lastmod = new Date().toISOString().split('T')[0]

// Extract tool IDs and guide slugs directly from source data
const toolsSource = fs.readFileSync(path.resolve('src/data/tools.js'), 'utf8')
const toolIds = [...toolsSource.matchAll(/id:\s*'([^']+)'/g)].map((m) => m[1])

const guidesSource = fs.readFileSync(path.resolve('src/data/guides.js'), 'utf8')
const guideSlugs = [...guidesSource.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])

const staticRoutes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/tools', changefreq: 'weekly', priority: '0.9' },
  { path: '/guides', changefreq: 'weekly', priority: '0.8' },
  { path: '/about', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', changefreq: 'monthly', priority: '0.7' },
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.4' },
  { path: '/terms', changefreq: 'yearly', priority: '0.4' },
]

const toolRoutes = toolIds.map((id) => ({
  path: `/tools/${id}`,
  changefreq: 'monthly',
  priority: '0.8',
}))

const guideRoutes = guideSlugs.map((slug) => ({
  path: `/guides/${slug}`,
  changefreq: 'monthly',
  priority: '0.7',
}))

const allRoutes = [...staticRoutes, ...toolRoutes, ...guideRoutes]

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (route) => `  <url>
    <loc>${siteUrl}${route.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`

const robotsTxt = `# Search & AI Search Crawlers (Indexing & Answer Retrieval)
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

# Default rule for all crawlers
User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`

const publicDir = path.resolve('public')
fs.mkdirSync(publicDir, { recursive: true })
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8')
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8')

console.log(
  `Generated sitemap.xml (${allRoutes.length} URLs) and robots.txt for ${siteUrl}`,
)
