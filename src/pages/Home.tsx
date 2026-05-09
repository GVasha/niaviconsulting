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

const HOME_SERVICE_KEYS = ['greenTaxonomy', 'edge', 'energyAudit', 'emissions', 'climate'] as const

const svcIcons = [
  (
    <svg key="i0" className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  (
    <svg key="i1" className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  (
    <svg key="i2" className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  (
    <svg key="i3" className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  (
    <svg key="i4" className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
    </svg>
  ),
]

const STATS = [
  { stat: '100%', labelKey: 'statClient' as const },
  { stat: '20+', labelKey: 'statYearsCombined' as const },
  { stat: '15+', labelKey: 'statYearsIntl' as const },
  { stat: '9+', labelKey: 'statUnfccc' as const },
]

export function Home() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen">
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=1600&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0d3d24]/90 via-[#1a7a4a]/70 to-[#0d3d24]/85" />
        </div>

        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-2 w-2 rounded-full bg-white/20"
              style={{ left: `${15 + i * 14}%`, top: `${20 + (i % 3) * 20}%` }}
              animate={{ y: [-20, 20, -20], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-32 lg:px-12">
          <div className="max-w-3xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-sm text-white/90 backdrop-blur-sm"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              {t('home.hero.badge')}
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="font-display mb-6 text-5xl font-bold leading-tight text-white md:text-7xl"
            >
              {t('home.hero.title1')}
              <br />
              <span className="text-green-300">{t('home.hero.title2')}</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mb-10 max-w-2xl text-xl leading-relaxed text-white/85"
            >
              {t('home.hero.mission')}
            </motion.p>

            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3} className="flex flex-wrap gap-4">
              <Link
                to="/services"
                className="rounded-full bg-white px-8 py-3.5 font-semibold text-[#0d3d24] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-green-50 hover:shadow-xl"
              >
                {t('home.hero.ctaServices')}
              </Link>
              <Link
                to="/contact"
                className="rounded-full border-2 border-white/60 px-8 py-3.5 font-semibold text-white transition-all duration-200 hover:bg-white/10"
              >
                {t('home.hero.ctaContact')}
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-xs tracking-widest text-white/50 uppercase">{t('home.hero.scroll')}</span>
          <svg className="h-4 w-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-[#1a7a4a]">{t('home.servicesStrip.kicker')}</span>
            <h2 className="font-display mt-3 mb-4 text-4xl font-bold text-[#0d3d24] md:text-5xl">{t('home.servicesStrip.title')}</h2>
            <p className="mx-auto max-w-xl text-lg text-[#3d524a]">{t('home.servicesStrip.lead')}</p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {HOME_SERVICE_KEYS.map((key, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-hover group cursor-default rounded-2xl border border-gray-100 bg-white p-8 shadow-sm"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-[#1a7a4a] transition-colors duration-300 group-hover:bg-[#1a7a4a] group-hover:text-white">
                  {svcIcons[i]}
                </div>
                <h3 className="font-display mb-3 text-xl font-bold text-[#0d3d24]">{t(`home.servicesStrip.${key}.title`)}</h3>
                <p className="text-sm leading-relaxed text-[#3d524a]">{t(`home.servicesStrip.${key}.desc`)}</p>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: HOME_SERVICE_KEYS.length * 0.08 }}
              className="flex flex-col justify-between rounded-2xl bg-[#0d3d24] p-8 text-white"
            >
              <div>
                <h3 className="font-display mb-3 text-2xl font-bold">{t('home.servicesStrip.ctaCard.title')}</h3>
                <p className="mb-6 text-sm leading-relaxed text-green-200">{t('home.servicesStrip.ctaCard.body')}</p>
              </div>
              <Link
                to="/contact"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0d3d24] transition-colors hover:bg-green-100"
              >
                {t('home.servicesStrip.ctaCard.button')}
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-[#f6faf8] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-sm font-semibold uppercase tracking-widest text-[#1a7a4a]">{t('home.advantage.kicker')}</span>
              <h2 className="font-display mt-3 mb-6 text-4xl font-bold text-[#0d3d24] md:text-5xl">{t('home.advantage.title')}</h2>
              <p className="mb-8 text-lg leading-relaxed text-[#3d524a]">{t('home.advantage.body')}</p>
              <Link to="/about" className="inline-flex items-center gap-2 font-semibold text-[#1a7a4a] transition-all hover:gap-3">
                {t('home.advantage.meetTeam')}
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              {STATS.map(({ stat, labelKey }) => (
                <div key={labelKey} className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm">
                  <div className="font-display mb-1 text-4xl font-bold text-[#1a7a4a]">{stat}</div>
                  <div className="text-sm leading-snug text-[#3d524a]">{t(`home.advantage.${labelKey}`)}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1600&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0d3d24]/80" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display mb-6 text-4xl font-bold text-white md:text-5xl">{t('home.workCta.title')}</h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-green-200">{t('home.workCta.body')}</p>
            <Link
              to="/our-work"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-[#0d3d24] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-green-100 hover:shadow-xl"
            >
              {t('home.workCta.button')}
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
