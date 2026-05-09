import { useTranslation } from 'react-i18next'

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const active: 'en' | 'ka' = i18n.language.startsWith('ka') ? 'ka' : 'en'

  const setLang = (lng: 'en' | 'ka') => {
    void i18n.changeLanguage(lng)
  }

  return (
    <div
      className="flex items-center gap-0.5 rounded-full border border-gray-200 bg-gray-50/90 p-0.5 text-xs font-semibold shadow-sm"
      role="group"
      aria-label={t('nav.language')}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`rounded-full px-2.5 py-1.5 transition-colors ${
          active === 'en' ? 'bg-white text-[#0d3d24] shadow-sm' : 'text-[#3d524a] hover:text-[#0d3d24]'
        }`}
        aria-pressed={active === 'en'}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ka')}
        className={`rounded-full px-2.5 py-1.5 transition-colors ${
          active === 'ka' ? 'bg-white text-[#0d3d24] shadow-sm' : 'text-[#3d524a] hover:text-[#0d3d24]'
        }`}
        aria-pressed={active === 'ka'}
      >
        ქართ
      </button>
    </div>
  )
}
