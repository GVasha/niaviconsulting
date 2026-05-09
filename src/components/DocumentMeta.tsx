import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

/** Syncs document title and meta description with i18n (html lang is set in i18n.ts). */
export function DocumentMeta() {
  const { t, i18n } = useTranslation()

  useEffect(() => {
    document.title = t('meta.title')
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', t('meta.description'))
  }, [t, i18n.language])

  return null
}
