import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from '../locales/en.json'
import ka from '../locales/ka.json'

export const LANG_STORAGE_KEY = 'niavi-lang'

function storedLng(): string {
  try {
    const s = localStorage.getItem(LANG_STORAGE_KEY)
    if (s === 'ka' || s === 'en') return s
  } catch {
    /* ignore */
  }
  return 'en'
}

function applyHtmlLang(lng: string) {
  document.documentElement.lang = lng === 'ka' ? 'ka' : 'en'
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ka: { translation: ka },
  },
  lng: storedLng(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

applyHtmlLang(i18n.language)

i18n.on('languageChanged', (lng) => {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lng)
  } catch {
    /* ignore */
  }
  applyHtmlLang(lng)
})

export default i18n
