import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: 'easeOut' as const },
  }),
}

const serviceIds = ['greenTaxonomy', 'edge', 'energyAudit', 'emissions', 'climate'] as const

const serviceIcons: Record<(typeof serviceIds)[number], ReactNode> = {
  greenTaxonomy: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  edge: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  energyAudit: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  emissions: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  climate: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
    </svg>
  ),
}

export function Home() {
  const { t } = useTranslation()

  const stats = [
    { stat: '100%', label: t('home.advantage.statClient') },
    { stat: '20+', label: t('home.advantage.statYears') },
    { stat: '15+', label: t('home.advantage.statIntl') },
    { stat: '9+', label: t('home.advantage.statUnfccc') },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=1600&q=80"
            alt={t('home.alt.wind')}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0d3d24]/90 via-[#1a7a4a]/70 to-[#0d3d24]/85" />
        </div>

        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-white/20"
              style={{ left: `${15 + i * 14}%`, top: `${20 + (i % 3) * 20}%` }}
              animate={{ y: [-20, 20, -20], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20">
          <div className="max-w-3xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white/90 text-sm mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              {t('home.hero.kicker')}
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
            >
              {t('home.hero.titleLine2') ? (
                <>
                  {t('home.hero.titleLine1')}
                  <br />
                  <span className="text-green-300">{t('home.hero.titleLine2')}</span>
                </>
              ) : (
                <span className="text-green-300">{t('home.hero.titleLine1')}</span>
              )}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="text-xl text-white/85 leading-relaxed mb-10 max-w-2xl"
            >
              {t('home.hero.mission')}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/services"
                className="px-8 py-3.5 rounded-full bg-white text-[#0d3d24] font-semibold hover:bg-green-50 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                {t('home.hero.ctaServices')}
              </Link>
              <Link
                to="/contact"
                className="px-8 py-3.5 rounded-full border-2 border-white/60 text-white font-semibold hover:bg-white/10 transition-all duration-200"
              >
                {t('home.hero.ctaContact')}
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-white/50 text-xs tracking-widest uppercase">{t('home.hero.scroll')}</span>
          <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-[#1a7a4a] font-semibold text-sm uppercase tracking-widest">{t('home.services.kicker')}</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0d3d24] mt-3 mb-4">
              {t('home.services.title')}
            </h2>
            <p className="text-[#3d524a] max-w-xl mx-auto text-lg">{t('home.services.intro')}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceIds.map((id, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-hover p-8 rounded-2xl border border-gray-100 bg-white shadow-sm group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-green-50 text-[#1a7a4a] flex items-center justify-center mb-5 group-hover:bg-[#1a7a4a] group-hover:text-white transition-colors duration-300">
                  {serviceIcons[id]}
                </div>
                <h3 className="font-display font-bold text-[#0d3d24] text-xl mb-3">{t(`home.services.${id}.title`)}</h3>
                <p className="text-[#3d524a] text-sm leading-relaxed">{t(`home.services.${id}.desc`)}</p>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: serviceIds.length * 0.08 }}
              className="p-8 rounded-2xl bg-[#0d3d24] text-white flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display font-bold text-2xl mb-3">{t('home.services.ctaCardTitle')}</h3>
                <p className="text-green-200 text-sm leading-relaxed mb-6">{t('home.services.ctaCardBody')}</p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0d3d24] font-semibold text-sm hover:bg-green-100 transition-colors w-fit"
              >
                {t('home.services.ctaCardBtn')}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#f6faf8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-[#1a7a4a] font-semibold text-sm uppercase tracking-widest">{t('home.advantage.kicker')}</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0d3d24] mt-3 mb-6">{t('home.advantage.title')}</h2>
              <p className="text-[#3d524a] text-lg leading-relaxed mb-8">{t('home.advantage.body')}</p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[#1a7a4a] font-semibold hover:gap-3 transition-all"
              >
                {t('home.advantage.meetTeam')}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map(({ stat, label }) => (
                <div key={label} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
                  <div className="font-display text-4xl font-bold text-[#1a7a4a] mb-1">{stat}</div>
                  <div className="text-[#3d524a] text-sm leading-snug">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1600&q=80"
            alt={t('home.alt.solar')}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0d3d24]/80" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">{t('home.workCta.title')}</h2>
            <p className="text-green-200 text-lg mb-10 max-w-2xl mx-auto">{t('home.workCta.body')}</p>
            <Link
              to="/our-work"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#0d3d24] font-semibold hover:bg-green-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              {t('home.workCta.btn')}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
