import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const serviceIds = [
  'energyEfficiency',
  'greenBuildingEdge',
  'energyClimateModelling',
  'sustainableDevelopmentAdvisory',
  'alignmentGreenTaxonomy',
  'corporateGhgInventory',
] as const

const serviceImages: Record<(typeof serviceIds)[number], string> = {
  energyEfficiency: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&q=80',
  greenBuildingEdge: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
  energyClimateModelling: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80',
  sustainableDevelopmentAdvisory: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&q=80',
  alignmentGreenTaxonomy: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80',
  corporateGhgInventory: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&q=80',
}

const serviceIcons: Record<(typeof serviceIds)[number], ReactNode> = {
  energyEfficiency: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  greenBuildingEdge: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  energyClimateModelling: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  sustainableDevelopmentAdvisory: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  alignmentGreenTaxonomy: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  corporateGhgInventory: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
    </svg>
  ),
}

export function Services() {
  const { t } = useTranslation()

  return (
    <div className="pt-20">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=1600&q=80"
            alt={t('servicesPage.hero.alt')}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d3d24]/92 to-[#1a7a4a]/75" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="text-green-300 font-semibold text-sm uppercase tracking-widest">{t('servicesPage.hero.kicker')}</span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mt-3 mb-6">{t('servicesPage.hero.title')}</h1>
            <p className="text-white/85 text-lg leading-relaxed">{t('servicesPage.hero.lead')}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-20">
          {serviceIds.map((sid, i) => {
            const title = t(`servicesPage.${sid}.title`)
            const rawDetails = t(`servicesPage.${sid}.details`, { returnObjects: true })
            const details = Array.isArray(rawDetails) ? (rawDetails as string[]).filter(Boolean) : []
            return (
              <motion.div
                key={sid}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                    <img src={serviceImages[sid]} alt={title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0d3d24]/20 to-transparent" />
                    <div className="absolute top-4 left-4 w-14 h-14 rounded-xl bg-[#1a7a4a] text-white flex items-center justify-center shadow-lg">
                      {serviceIcons[sid]}
                    </div>
                  </div>
                </div>

                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <span className="text-[#1a7a4a] font-semibold text-sm uppercase tracking-widest">
                    {t(`servicesPage.${sid}.subtitle`)}
                  </span>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0d3d24] mt-2 mb-4">{title}</h2>
                  <p className="text-[#3d524a] leading-relaxed mb-6">{t(`servicesPage.${sid}.description`)}</p>
                  {details.length > 0 ? (
                    <ul className="space-y-2.5">
                      {details.map((detail) => (
                        <li key={detail} className="flex gap-3 text-sm text-[#3d524a]">
                          <span className="w-5 h-5 rounded-full bg-green-100 text-[#1a7a4a] flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                            ✓
                          </span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      <section className="py-20 bg-[#0d3d24]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl font-bold text-white mb-5">{t('servicesPage.cta.title')}</h2>
            <p className="text-green-200 text-lg mb-8">{t('servicesPage.cta.body')}</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#0d3d24] font-semibold hover:bg-green-100 transition-all shadow-lg hover:-translate-y-0.5"
            >
              {t('servicesPage.cta.btn')}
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
