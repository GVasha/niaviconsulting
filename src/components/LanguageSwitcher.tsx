import { useId } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { GEORGIAN_ENABLED } from '../i18n/i18n'

const languages = [
  { code: 'en' as const, label: 'EN' },
  { code: 'ka' as const, label: 'KA' },
]

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { i18n } = useTranslation()
  const pillLayoutId = useId()

  if (!GEORGIAN_ENABLED) return null
  const lng = i18n.language.startsWith('ka') ? 'ka' : 'en'

  return (
    <div
      className={`relative flex shrink-0 items-center rounded-full border border-gray-200 bg-[#f6faf8] p-0.5 text-xs font-semibold ${className}`}
      role="group"
      aria-label="Language"
    >
      {languages.map(({ code, label }) => {
        const isActive = lng === code
        return (
          <button
            key={code}
            type="button"
            aria-pressed={isActive}
            className={`relative z-10 min-w-[2.25rem] rounded-full px-2.5 py-1.5 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a7a4a]/40 ${
              isActive ? 'text-white' : 'text-[#3d524a] hover:text-[#1a7a4a]'
            }`}
            onClick={() => void i18n.changeLanguage(code)}
          >
            {isActive ? (
              <motion.span
                layoutId={pillLayoutId}
                className="absolute inset-0 rounded-full bg-[#1a7a4a] shadow-[0_2px_8px_rgba(26,122,74,0.35)]"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            ) : null}
            <span className="relative z-10">{label}</span>
          </button>
        )
      })}
    </div>
  )
}
