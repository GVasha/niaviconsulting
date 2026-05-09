import { useEffect, useMemo } from 'react'
import type { TFunction } from 'i18next'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { absoluteUrl, getSiteUrl } from '../config/site'

const PATH_TO_ROUTE: Record<string, 'home' | 'about' | 'services' | 'ourWork' | 'contact'> = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/our-work': 'ourWork',
  '/contact': 'contact',
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel: string, href: string, extra?: Record<string, string>) {
  if (!href) return
  const selector =
    extra?.hreflang != null
      ? `link[rel="${rel}"][hreflang="${extra.hreflang}"]`
      : `link[rel="${rel}"]:not([hreflang])`
  let el = document.head.querySelector(selector) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (extra?.hreflang != null) el.setAttribute('hreflang', extra.hreflang)
    if (extra?.type != null) el.setAttribute('type', extra.type)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

type RouteMeta = { title?: string; description?: string }

function resolveRouteMeta(t: TFunction, pathname: string) {
  const routeKey = PATH_TO_ROUTE[pathname] ?? 'home'
  const bundle = t(`meta.routes.${routeKey}`, { returnObjects: true })
  const route =
    bundle && typeof bundle === 'object' && !Array.isArray(bundle) ? (bundle as RouteMeta) : {}
  const title = (route.title as string) || (t('meta.title') as string)
  const description = (route.description as string) || (t('meta.description') as string)
  return { title, description }
}

/** Title, description, Open Graph, Twitter, geo hints, canonical & Organization JSON-LD — tuned for EN/KA. */
export function DocumentMeta() {
  const { t, i18n } = useTranslation()
  const { pathname } = useLocation()

  const { title, description } = resolveRouteMeta(t, pathname)

  const siteUrl = getSiteUrl()
  const canonical = useMemo(() => absoluteUrl(pathname || '/'), [pathname, siteUrl, i18n.language])

  const ogLocale = i18n.language.startsWith('ka') ? 'ka_GE' : 'en_US'
  const ogLocaleAlternate = i18n.language.startsWith('ka') ? 'en_US' : 'ka_GE'

  const shareImage = t('meta.shareImage') as string
  const shareImageAlt = t('meta.shareImageAlt') as string
  const siteName = t('meta.siteName') as string
  const twitterSite = (t('meta.twitterSite') as string)?.trim()

  const organizationJson = useMemo(() => {
    const url = getSiteUrl()
    const logoUrl = url ? `${url}/favicon.svg` : '/favicon.svg'
    const sameAs: string[] = []
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: t('meta.organizationLegalName'),
      alternateName: ['Niavi Consulting', 'GreenStream Consulting', 'ნიავი კონსალტინგი'],
      url: url ? `${url}/` : undefined,
      logo: logoUrl.startsWith('http') ? logoUrl : absoluteUrl('/favicon.svg'),
      image: shareImage,
      description,
      telephone: '+995-577-400094',
      email: 'nlnlomidze@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '14a Elguja Amashukeli Street',
        addressLocality: 'Tbilisi',
        postalCode: '0186',
        addressCountry: 'GE',
      },
      areaServed: { '@type': 'Country', name: 'Georgia', identifier: 'GE' },
      knowsLanguage: ['English', 'Georgian'],
      ...(sameAs.length ? { sameAs } : {}),
    })
  }, [t, description, shareImage, i18n.language])

  useEffect(() => {
    document.title = title

    setMeta('name', 'description', description)
    setMeta('name', 'keywords', t('meta.keywords') as string)

    setMeta('name', 'geo.region', t('meta.geoRegion') as string)
    setMeta('name', 'geo.placename', t('meta.geoPlacename') as string)
    setMeta('name', 'geo.position', t('meta.geoPosition') as string)
    setMeta('name', 'ICBM', t('meta.icbm') as string)

    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:site_name', siteName)
    setMeta('property', 'og:image', shareImage)
    setMeta('property', 'og:image:alt', shareImageAlt)
    setMeta('property', 'og:locale', ogLocale)
    setMeta('property', 'og:locale:alternate', ogLocaleAlternate)

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', shareImage)
    if (twitterSite) setMeta('name', 'twitter:site', twitterSite)

    setLink('canonical', canonical)

    let schemaEl = document.getElementById('niavi-organization-schema')
    if (!schemaEl) {
      schemaEl = document.createElement('script')
      schemaEl.id = 'niavi-organization-schema'
      schemaEl.setAttribute('type', 'application/ld+json')
      document.head.appendChild(schemaEl)
    }
    schemaEl.textContent = organizationJson
  }, [
    title,
    description,
    canonical,
    t,
    i18n.language,
    ogLocale,
    ogLocaleAlternate,
    shareImage,
    shareImageAlt,
    siteName,
    twitterSite,
    organizationJson,
  ])

  return null
}
