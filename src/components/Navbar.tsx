import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { LanguageSwitcher } from './LanguageSwitcher'

const navKeys = [
  { key: 'about', to: '/about' },
  { key: 'services', to: '/services' },
  { key: 'ourWork', to: '/our-work' },
  { key: 'contact', to: '/contact' },
] as const

export function Navbar() {
  const { t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-100/80 bg-white shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo — Niavi & GreenStream wordmarks */}
        <Link to="/" className="flex shrink-0 items-center rounded-lg bg-transparent px-2 py-1.5 transition-colors">
          <img
            src="/logo-niavi-greenstream.png"
            alt={t('nav.logoAlt')}
            className="h-8 sm:h-9 md:h-10 w-auto max-w-[min(52vw,260px)] object-contain object-left"
            width={260}
            height={48}
            decoding="async"
          />
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <nav className="flex items-center gap-1">
            {navKeys.map(({ key, to }) => {
              const active = pathname === to
              return (
                <Link
                  key={to}
                  to={to}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[#1a7a4a] text-white'
                      : 'text-[#3d524a] hover:bg-green-50 hover:text-[#1a7a4a]'
                  }`}
                >
                  {t(`nav.${key}`)}
                </Link>
              )
            })}
          </nav>
          <LanguageSwitcher />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            className="p-2 text-[#0d3d24] transition-colors"
            onClick={() => setMenuOpen(v => !v)}
            aria-label={t('nav.toggleMenu')}
          >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`block h-0.5 bg-current transition-all duration-300 origin-center ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
            <span className={`block h-0.5 bg-current transition-all duration-300 origin-center ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-4 gap-1">
              {navKeys.map(({ key, to }) => (
                <Link
                  key={to}
                  to={to}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    pathname === to
                      ? 'bg-[#1a7a4a] text-white'
                      : 'text-[#3d524a] hover:bg-green-50 hover:text-[#1a7a4a]'
                  }`}
                >
                  {t(`nav.${key}`)}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
