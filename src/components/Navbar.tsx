import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { LanguageSwitcher } from './LanguageSwitcher'

const routes = [
  { labelKey: 'about', to: '/about' },
  { labelKey: 'services', to: '/services' },
  { labelKey: 'ourWork', to: '/our-work' },
  { labelKey: 'contact', to: '/contact' },
] as const

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const { t } = useTranslation()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-100/80 bg-white/95 shadow-sm backdrop-blur-md transition-all duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-6 lg:px-12">
        <Link to="/" className="flex min-w-0 shrink items-center rounded-lg bg-transparent px-2 py-1.5 transition-colors">
          <img
            src="/logo-niavi-greenstream.png"
            alt="Niavi Consulting and GreenStream Consulting"
            className="h-8 w-auto max-w-[min(42vw,260px)] object-contain object-left sm:h-9 md:h-10"
            width={260}
            height={48}
            decoding="async"
          />
        </Link>

        <div className="flex items-center gap-2 md:gap-3">
          <LanguageSwitcher />

          <nav className="hidden items-center gap-1 md:flex">
            {routes.map(({ labelKey, to }) => {
              const active = pathname === to
              return (
                <Link
                  key={to}
                  to={to}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    active ? 'bg-[#1a7a4a] text-white' : 'text-[#3d524a] hover:bg-green-50 hover:text-[#1a7a4a]'
                  }`}
                >
                  {t(`nav.${labelKey}`)}
                </Link>
              )
            })}
          </nav>

          <button
            type="button"
            className="p-2 text-[#0d3d24] md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <div className="flex w-6 flex-col gap-1.5">
              <span
                className={`block h-0.5 origin-center bg-current transition-all duration-300 ${menuOpen ? 'translate-y-2 rotate-45' : ''}`}
              />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'scale-x-0 opacity-0' : ''}`} />
              <span
                className={`block h-0.5 origin-center bg-current transition-all duration-300 ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`}
              />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-gray-100 bg-white md:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 py-4">
              <Link
                to="/"
                className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  pathname === '/' ? 'bg-[#1a7a4a] text-white' : 'text-[#3d524a] hover:bg-green-50 hover:text-[#1a7a4a]'
                }`}
              >
                {t('nav.home')}
              </Link>
              {routes.map(({ labelKey, to }) => (
                <Link
                  key={to}
                  to={to}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    pathname === to ? 'bg-[#1a7a4a] text-white' : 'text-[#3d524a] hover:bg-green-50 hover:text-[#1a7a4a]'
                  }`}
                >
                  {t(`nav.${labelKey}`)}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
