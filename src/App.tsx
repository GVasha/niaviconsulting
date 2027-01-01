import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Services } from './pages/Services'
import { OurWork } from './pages/OurWork'
import { Contact } from './pages/Contact'
import {
  absoluteUrl,
  DEFAULT_OG_IMAGE,
  getSiteUrl,
  routeKeyFromPath,
  SITE_NAME,
  upsertMetaTag,
} from './lib/seo'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function DocumentMeta() {
  const { pathname } = useLocation()
  const { i18n, t } = useTranslation()
  const routeKey = routeKeyFromPath(pathname)

  useEffect(() => {
    document.documentElement.lang = i18n.language === 'ka' ? 'ka' : 'en'

    const title = t(`meta.pages.${routeKey}.title`)
    const description = t(`meta.pages.${routeKey}.description`)
    const pageUrl = absoluteUrl(pathname)
    const imageUrl = absoluteUrl(DEFAULT_OG_IMAGE)

    document.title = title

    upsertMetaTag('meta[name="description"]', { name: 'description', content: description })
    upsertMetaTag('meta[property="og:title"]', { property: 'og:title', content: title })
    upsertMetaTag('meta[property="og:description"]', { property: 'og:description', content: description })
    upsertMetaTag('meta[property="og:url"]', { property: 'og:url', content: pageUrl })
    upsertMetaTag('meta[property="og:image"]', { property: 'og:image', content: imageUrl })
    upsertMetaTag('meta[property="og:locale"]', {
      property: 'og:locale',
      content: i18n.language === 'ka' ? 'ka_GE' : 'en_US',
    })
    upsertMetaTag('meta[name="twitter:title"]', { name: 'twitter:title', content: title })
    upsertMetaTag('meta[name="twitter:description"]', { name: 'twitter:description', content: description })
    upsertMetaTag('meta[name="twitter:image"]', { name: 'twitter:image', content: imageUrl })
    upsertMetaTag('link[rel="canonical"]', { rel: 'canonical', href: pageUrl })

    const existing = document.getElementById('niavi-jsonld')
    existing?.remove()

    const siteUrl = getSiteUrl()
    if (!siteUrl) return

    const script = document.createElement('script')
    script.id = 'niavi-jsonld'
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: SITE_NAME,
      url: siteUrl,
      logo: absoluteUrl('/logo-niavi-greenstream.png'),
      image: imageUrl,
      description: t('meta.description'),
      address: {
        '@type': 'PostalAddress',
        streetAddress: '14a Elguja Amashukeli Street',
        addressLocality: 'Tbilisi',
        postalCode: '0186',
        addressCountry: 'GE',
      },
      areaServed: 'Georgia',
      email: ['annasikharulidze@gmail.com', 'nlnlomidze@gmail.com'],
      telephone: '+995577400094',
      sameAs: [],
    })
    document.head.appendChild(script)
  }, [i18n.language, pathname, routeKey, t])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <DocumentMeta />
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/our-work" element={<OurWork />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
