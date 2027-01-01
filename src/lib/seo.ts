export const SITE_NAME = 'Niavi Consulting | GreenStream Consulting'
export const DEFAULT_OG_IMAGE = '/og-image.png'

export function getSiteUrl(): string {
  const url = import.meta.env.VITE_SITE_URL as string | undefined
  return url?.replace(/\/$/, '') ?? ''
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl()
  const normalized = path.startsWith('/') ? path : `/${path}`
  return base ? `${base}${normalized}` : normalized
}

type RouteKey = 'home' | 'about' | 'services' | 'ourWork' | 'contact'

const pathToRoute: Record<string, RouteKey> = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/our-work': 'ourWork',
  '/contact': 'contact',
}

export function routeKeyFromPath(pathname: string): RouteKey {
  return pathToRoute[pathname] ?? 'home'
}

export function upsertMetaTag(selector: string, attributes: Record<string, string>) {
  let element = document.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null
  if (!element) {
    const isLink = selector.startsWith('link')
    element = document.createElement(isLink ? 'link' : 'meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => {
    element!.setAttribute(key, value)
  })
}
