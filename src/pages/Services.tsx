import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { ReactNode } from 'react'

const SERVICE_ORDER = ['green-taxonomy', 'edge', 'energy-audit', 'emissions', 'climate'] as const

type ServiceId = (typeof SERVICE_ORDER)[number]

const serviceIcons: Record<ServiceId, ReactNode> = {
  'green-taxonomy': (
    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  edge: (
    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  'energy-audit': (
    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  emissions: (
    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  climate: (
    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
    </svg>
  ),
}

const serviceImages: Record<ServiceId, string> = {
  'green-taxonomy': 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80',
  edge: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
  'energy-audit': 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&q=80',
  emissions: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80',
  climate: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80',
}

export function Services() {
  const { t } = useTranslation()

  return (
    <div className="pt-20">
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=1600&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d3d24]/92 to-[#1a7a4a]/75" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-green-300">{t('servicesPage.hero.kicker')}</span>
            <h1 className="font-display mt-3 mb-6 text-5xl font-bold text-white md:text-6xl">{t('servicesPage.hero.title')}</h1>
            <p className="text-lg leading-relaxed text-white/85">{t('servicesPage.hero.lead')}</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-6 lg:px-12">
          {SERVICE_ORDER.map((id, i) => {
            const details = t(`servicesPage.items.${id}.details`, { returnObjects: true }) as string[]
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`grid grid-cols-1 items-center gap-12 lg:grid-cols-2 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <img src={serviceImages[id]} alt="" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0d3d24]/20 to-transparent" />
                    <div className="absolute left-4 top-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#1a7a4a] text-white shadow-lg">
                      {serviceIcons[id]}
                    </div>
                  </div>
                </div>

                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <span className="text-sm font-semibold uppercase tracking-widest text-[#1a7a4a]">
                    {t(`servicesPage.items.${id}.subtitle`)}
                  </span>
                  <h2 className="font-display mt-2 mb-4 text-3xl font-bold text-[#0d3d24] md:text-4xl">{t(`servicesPage.items.${id}.title`)}</h2>
                  <p className="mb-6 leading-relaxed text-[#3d524a]">{t(`servicesPage.items.${id}.description`)}</p>
                  <ul className="space-y-2.5">
                    {details.map((detail) => (
                      <li key={detail} className="flex gap-3 text-sm text-[#3d524a]">
                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-[#1a7a4a]">✓</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      <section className="bg-[#0d3d24] py-20">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display mb-5 text-4xl font-bold text-white">{t('servicesPage.cta.title')}</h2>
            <p className="mb-8 text-lg text-green-200">{t('servicesPage.cta.body')}</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-[#0d3d24] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-green-100"
            >
              {t('servicesPage.cta.button')}
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
