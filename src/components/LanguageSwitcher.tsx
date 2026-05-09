import { useTranslation } from 'react-i18next'

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { i18n } = useTranslation()
  const lng = i18n.language.startsWith('ka') ? 'ka' : 'en'

  const btn =
    'min-w-[2.25rem] rounded-full px-2.5 py-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a7a4a]/40'

  return (
    <div
      className={`flex shrink-0 items-center rounded-full border border-gray-200 bg-gray-50 p-0.5 text-xs font-semibold ${className}`}
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        className={`${btn} ${lng === 'en' ? 'bg-white text-[#0d3d24] shadow-sm' : 'text-[#3d524a] hover:text-[#0d3d24]'}`}
        onClick={() => void i18n.changeLanguage('en')}
      >
        EN
      </button>
      <button
        type="button"
        className={`${btn} ${lng === 'ka' ? 'bg-white text-[#0d3d24] shadow-sm' : 'text-[#3d524a] hover:text-[#0d3d24]'}`}
        onClick={() => void i18n.changeLanguage('ka')}
      >
        KA
      </button>
    </div>
  )
}
