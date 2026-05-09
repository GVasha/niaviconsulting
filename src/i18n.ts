import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en/index'
import ka from './locales/ka/index'

export const LANG_STORAGE_KEY = 'niavi-lang'

function initialLang(): string {
  if (typeof window === 'undefined') return 'en'
  const stored = localStorage.getItem(LANG_STORAGE_KEY)
  if (stored === 'ka' || stored === 'en') return stored
  return 'en'
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ka: { translation: ka },
  },
  lng: initialLang(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

i18n.on('languageChanged', (lng) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lng.startsWith('ka') ? 'ka' : 'en'
  }
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(LANG_STORAGE_KEY, lng.startsWith('ka') ? 'ka' : 'en')
  }
})

if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.language.startsWith('ka') ? 'ka' : 'en'
}

export default i18n
