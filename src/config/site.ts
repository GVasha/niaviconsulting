/** Production canonical origin — set `VITE_SITE_URL` (e.g. https://example.com) for stable OG URLs & sitemap. */
export function getSiteUrl(): string {
  const raw = import.meta.env.VITE_SITE_URL as string | undefined
  if (raw?.trim()) return raw.trim().replace(/\/$/, '')
  if (typeof window !== 'undefined') return window.location.origin
  return ''
}

export function absoluteUrl(path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`
  const base = getSiteUrl()
  if (base) return `${base}${p}`
  if (typeof window !== 'undefined') return `${window.location.origin}${p}`
  return p
}
