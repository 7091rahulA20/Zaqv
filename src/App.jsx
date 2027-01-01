import { useEffect, useMemo, useState } from 'react'
import AboutPage from './components/AboutPage.jsx'
import { TopLeftLeaf } from './components/BotanicalLeaves.jsx'
import CaseStudy from './components/CaseStudy.jsx'
import ContactPage from './components/ContactPage.jsx'
import GuidesPage from './components/GuidesPage.jsx'
import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import LegalPage from './components/LegalPage.jsx'
import NotFoundPage from './components/NotFoundPage.jsx'
import ProjectGrid from './components/ProjectGrid.jsx'
import SeoHead from './components/SeoHead.jsx'
import ShowcaseFooter from './components/ShowcaseFooter.jsx'
import StatisticsBar from './components/StatisticsBar.jsx'
import ToolDetailPage from './components/ToolDetailPage.jsx'
import { guides } from './data/guides.js'
import { getToolSeo, pageSeo, SITE_NAME, SITE_URL } from './data/seoConfig.js'
import { categories, tools } from './data/tools.js'
import { initAnalytics, trackPageView } from './utils/analytics.js'

const PAGE_LABELS = {
  home: '01 / HOME',
  tools: '02 / TOOLS',
  toolDetail: '02 / TOOL',
  about: '03 / ABOUT',
  contact: '04 / CONTACT',
  guides: '05 / GUIDES',
  guideDetail: '05 / GUIDE',
  privacy: 'LEGAL / PRIVACY',
  terms: 'LEGAL / TERMS',
  notFound: '404 / NOT FOUND',
}

function parseRoute() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  if (pathname === '/') return { page: 'home', slug: null }
  if (pathname === '/tools') return { page: 'tools', slug: null }
  if (pathname === '/about') return { page: 'about', slug: null }
  if (pathname === '/contact') return { page: 'contact', slug: null }
  if (pathname === '/guides') return { page: 'guides', slug: null }
  if (pathname === '/privacy-policy') return { page: 'privacy', slug: null }
  if (pathname === '/terms') return { page: 'terms', slug: null }
  if (pathname.startsWith('/tools/')) {
    const slug = pathname.slice('/tools/'.length)
    const matched = tools.find((item) => item.id === slug)
    if (matched) return { page: 'toolDetail', slug: matched.id }
    return { page: 'notFound', slug: null }
  }
  if (pathname.startsWith('/guides/')) {
    const slug = pathname.slice('/guides/'.length)
    const matched = guides.find((item) => item.slug === slug)
    if (matched) return { page: 'guideDetail', slug: matched.slug }
    return { page: 'notFound', slug: null }
  }
  return { page: 'notFound', slug: null }
}

function getInitialQuery() {
  const params = new URLSearchParams(window.location.search)
  return params.get('q') || ''
}

export default function App() {
  const [route, setRoute] = useState(parseRoute)
  const [query, setQuery] = useState(getInitialQuery)
  const [activeCategory, setActiveCategory] = useState('All tools')

  useEffect(() => {
    initAnalytics()
    const onPopState = () => setRoute(parseRoute())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigatePath = (path) => {
    const normalized = path || '/'
    if (window.location.pathname !== normalized) {
      window.history.pushState(null, '', normalized)
    }
    setRoute(parseRoute())
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const activeTool = useMemo(() => {
    if (route.page !== 'toolDetail' || !route.slug) return null
    return tools.find((item) => item.id === route.slug) || null
  }, [route])

  const activeGuide = useMemo(() => {
    if (route.page !== 'guideDetail' || !route.slug) return null
    return guides.find((item) => item.slug === route.slug) || null
  }, [route])

  const matchingTools = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return tools.filter((tool) => {
      const matchesCategory =
        activeCategory === 'All tools' || tool.category === activeCategory
      const matchesQuery =
        !normalized ||
        tool.name.toLowerCase().includes(normalized) ||
        tool.description.toLowerCase().includes(normalized) ||
        tool.category.toLowerCase().includes(normalized)
      return matchesCategory && matchesQuery
    })
  }, [activeCategory, query])

  const platformStats = useMemo(
    () => [
      {
        id: 'tools-count',
        value: `${tools.length}`,
        label: 'Curated Tools',
        icon: 'briefcase',
      },
      {
        id: 'categories-count',
        value: `${categories.length - 1}`,
        label: 'Tool Categories',
        icon: 'users',
      },
      {
        id: 'hub-access',
        value: '1 Hub',
        label: 'All-in-One Access',
        icon: 'award',
      },
      {
        id: 'instant',
        value: '24/7',
        label: 'Instant Online Access',
        icon: 'clock',
      },
    ],
    [],
  )

  const seoData = useMemo(() => {
    const organizationSchema = {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    }

    const websiteSchema = {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      publisher: { '@id': `${SITE_URL}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    }

    if (route.page === 'notFound') {
      return {
        title: `404 — Page Not Found | ${SITE_NAME}`,
        description:
          'The requested page could not be found on ZAQV. Explore our curated online tools directory.',
        path: window.location.pathname || '/404',
        robots: 'noindex, follow',
        jsonLd: [organizationSchema, websiteSchema],
      }
    }

    if (route.page === 'toolDetail' && activeTool) {
      const toolSeo = getToolSeo(activeTool)
      const canonical = `${SITE_URL}${toolSeo.path}`
      const graph = [
        organizationSchema,
        websiteSchema,
        {
          '@type': 'WebPage',
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: toolSeo.title,
          description: toolSeo.description,
          isPartOf: { '@id': `${SITE_URL}/#website` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Explore Tools',
              item: `${SITE_URL}/tools`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: activeTool.name,
              item: canonical,
            },
          ],
        },
        {
          '@type': 'SoftwareApplication',
          name: activeTool.name,
          applicationCategory: activeTool.category,
          operatingSystem: 'Web',
          url: activeTool.link,
          description: activeTool.description,
        },
      ]

      if (toolSeo.faqs && toolSeo.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: toolSeo.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a,
            },
          })),
        })
      }

      return {
        title: toolSeo.title,
        description: toolSeo.description,
        path: toolSeo.path,
        robots: 'index, follow',
        jsonLd: graph,
      }
    }

    if (route.page === 'guideDetail' && activeGuide) {
      const path = `/guides/${activeGuide.slug}`
      const canonical = `${SITE_URL}${path}`
      const title = `${activeGuide.title} | ${SITE_NAME}`
      return {
        title,
        description: activeGuide.summary,
        path,
        robots: 'index, follow',
        ogType: 'article',
        jsonLd: [
          organizationSchema,
          websiteSchema,
          {
            '@type': 'WebPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description: activeGuide.summary,
            isPartOf: { '@id': `${SITE_URL}/#website` },
          },
          {
            '@type': 'Article',
            headline: activeGuide.title,
            description: activeGuide.summary,
            mainEntityOfPage: canonical,
            author: { '@id': `${SITE_URL}/#organization` },
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
              { '@type': 'ListItem', position: 3, name: activeGuide.title, item: canonical },
            ],
          },
        ],
      }
    }

    const meta = pageSeo[route.page] || pageSeo.home
    const canonical = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`
    const breadcrumbs = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    ]
    if (route.page !== 'home') {
      breadcrumbs.push({
        '@type': 'ListItem',
        position: 2,
        name: meta.title.split(' | ')[0],
        item: canonical,
      })
    }

    return {
      ...meta,
      jsonLd: [
        organizationSchema,
        websiteSchema,
        {
          '@type': 'WebPage',
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: meta.title,
          description: meta.description,
          isPartOf: { '@id': `${SITE_URL}/#website` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs,
        },
      ],
    }
  }, [route.page, activeTool, activeGuide])

  useEffect(() => {
    trackPageView(seoData.path, seoData.title)
  }, [seoData.path, seoData.title])

  useEffect(() => {
    const targets = document.querySelectorAll('.reveal-section, .reveal-card')
    if (!targets.length) return undefined

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px -12px 0px' },
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [route.page, route.slug, query, activeCategory])

  const handleSearchSubmit = () => {
    document
      .getElementById('tools-collection')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F8F1DF] text-[#17251F]">
      <SeoHead
        title={seoData.title}
        description={seoData.description}
        path={seoData.path}
        robots={seoData.robots}
        ogType={seoData.ogType}
        jsonLd={seoData.jsonLd}
      />

      <TopLeftLeaf />

      <Header
        brandLogo="ZAQV."
        pageIndicator={PAGE_LABELS[route.page] || PAGE_LABELS.home}
        currentPage={route.page === 'toolDetail' ? 'tools' : route.page}
        onNavigatePath={navigatePath}
      />

      <main>
        {route.page === 'home' && (
          <>
            <HeroSection
              query={query}
              onSearchChange={setQuery}
              onClearSearch={() => setQuery('')}
              onSearchSubmit={handleSearchSubmit}
              toolCount={tools.length}
              categoryCount={categories.length - 1}
              onExplore={() => navigatePath('/tools')}
            />
            <StatisticsBar stats={platformStats} />
            <ProjectGrid
              tools={matchingTools}
              categories={categories}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              query={query}
              onSearchChange={setQuery}
              onClearSearch={() => setQuery('')}
              onNavigatePath={navigatePath}
            />
            <CaseStudy
              onExploreTools={() => navigatePath('/tools')}
              onAbout={() => navigatePath('/about')}
            />
          </>
        )}

        {route.page === 'tools' && (
          <div className="pt-4 sm:pt-6">
            <ProjectGrid
              tools={matchingTools}
              categories={categories}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              query={query}
              onSearchChange={setQuery}
              onClearSearch={() => setQuery('')}
              onNavigatePath={navigatePath}
              showStandaloneSearch
            />
          </div>
        )}

        {route.page === 'toolDetail' && activeTool && (
          <ToolDetailPage tool={activeTool} onNavigatePath={navigatePath} />
        )}

        {(route.page === 'guides' || route.page === 'guideDetail') && (
          <GuidesPage
            activeSlug={route.page === 'guideDetail' ? route.slug : null}
            onNavigatePath={navigatePath}
          />
        )}

        {route.page === 'about' && (
          <AboutPage
            onExploreTools={() => navigatePath('/tools')}
            onContact={() => navigatePath('/contact')}
          />
        )}

        {route.page === 'contact' && <ContactPage />}

        {(route.page === 'privacy' || route.page === 'terms') && (
          <LegalPage type={route.page} onNavigatePath={navigatePath} />
        )}

        {route.page === 'notFound' && (
          <NotFoundPage onNavigatePath={navigatePath} />
        )}
      </main>

      <ShowcaseFooter
        toolCount={tools.length}
        categories={categories}
        onNavigatePath={navigatePath}
      />
    </div>
  )
}
