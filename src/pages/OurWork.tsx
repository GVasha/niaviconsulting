import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const projectIds = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9'] as const

const partners = [
  { name: 'Finance in Motion', logo: '/images/partners/finance-in-motion.png', logoClass: 'max-h-[7.875rem]' },
  { name: 'Green for Growth Fund', logo: '/images/partners/green-for-growth-fund.png', logoClass: 'max-h-[2.8rem]' },
  { name: 'IG Development', logo: '/images/partners/ig-development.png', logoClass: 'max-h-[4.55rem]' },
  { name: 'TBC Bank', logo: '/images/partners/tbc.png', logoClass: 'max-h-[4.55rem]' },
  { name: 'Galt & Taggart', logo: '/images/partners/galt-taggart.png' },
  { name: 'İşbank', logo: '/images/partners/isbank.png' },
] as const

const projectMeta: Record<
  (typeof projectIds)[number],
  { image: string; accent: string }
> = {
  p1: {
    image: '/images/our-work/p1-green-growth-fund.png',
    accent: '#1a7a4a',
  },
  p2: {
    image: '/images/our-work/p2-tbc-bank.png',
    accent: '#0d6e3f',
  },
  p3: {
    image: '/images/our-work/p3-access-bank.png',
    accent: '#205a38',
  },
  p4: {
    image: '/images/our-work/p4-nbg-green-taxonomy.png',
    accent: '#157a47',
  },
  p5: {
    image: '/images/our-work/p5-galt-taggart-city-mall.png',
    accent: '#0f5c36',
  },
  p6: {
    image: '/images/our-work/p6-giz-climate-action.png',
    accent: '#1a7a4a',
  },
  p7: {
    image: '/images/our-work/p7-ggf-building-baselines.png',
    accent: '#0d6e3f',
  },
  p8: {
    image: '/images/our-work/p8-world-bank.png',
    accent: '#205a38',
  },
  p9: {
    image: '/images/our-work/p9-udabno-ghg.png',
    accent: '#157a47',
  },
}

export function OurWork() {
  const { t } = useTranslation()

  const stats = [
    { stat: '100%', label: t('ourWork.stats.satisfaction') },
    { stat: '20+', label: t('ourWork.stats.projects') },
    { stat: '5', label: t('ourWork.stats.areas') },
    { stat: '15+', label: t('ourWork.stats.years') },
  ]

  return (
    <div className="pt-20">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1600&q=80"
            alt={t('ourWork.hero.alt')}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d3d24]/92 to-[#1a7a4a]/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <span className="text-green-300 font-semibold text-sm uppercase tracking-widest">{t('ourWork.hero.kicker')}</span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mt-3 mb-6">{t('ourWork.hero.title')}</h1>
            <p className="text-white/85 text-lg leading-relaxed">{t('ourWork.hero.lead')}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {projectIds.map((pid, i) => {
              const title = t(`ourWork.projects.${pid}.title`)
              const statusKey = t(`ourWork.projects.${pid}.status`) as 'ongoing' | 'completed'
              const highlight = t(`ourWork.projects.${pid}.highlight`, { defaultValue: '' })
              const meta = projectMeta[pid]
              const statusStyle =
                statusKey === 'ongoing'
                  ? 'bg-amber-500 text-white'
                  : 'bg-[#1a7a4a] text-white'

              return (
                <motion.article
                  key={pid}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.4) }}
                  className="group rounded-2xl overflow-hidden border border-gray-100 shadow-sm card-hover bg-white flex flex-col h-full"
                >
                  <div className="relative h-52 overflow-hidden shrink-0">
                    <img
                      src={meta.image}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span
                      className="absolute top-3 left-3 px-3 py-1 rounded-full text-white text-xs font-semibold max-w-[85%] truncate"
                      style={{ backgroundColor: meta.accent }}
                      title={t(`ourWork.projects.${pid}.category`)}
                    >
                      {t(`ourWork.projects.${pid}.category`)}
                    </span>
                    <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${statusStyle}`}>
                      {t(`ourWork.status.${statusKey}`)}
                    </span>
                  </div>

                  <div className="flex flex-col flex-1 p-6">
                    <h3 className="font-display font-bold text-[#0d3d24] text-lg mb-3 leading-snug">{title}</h3>
                    <p className="text-[#3d524a] text-sm leading-relaxed mb-4">{t(`ourWork.projects.${pid}.description`)}</p>
                    {highlight ? (
                      <p className="text-[#3d524a] text-sm leading-relaxed mt-auto pt-4 border-t border-gray-100 italic">
                        {highlight}
                      </p>
                    ) : null}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f6faf8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ stat, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center py-8 px-4 rounded-2xl bg-white border border-gray-100 shadow-sm"
              >
                <div className="font-display text-4xl font-bold text-[#1a7a4a] mb-1">{stat}</div>
                <div className="text-[#3d524a] text-sm">{label}</div>
              </motion.div>
            ))}
          </div>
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
            <h2 className="font-display text-4xl font-bold text-white mb-5">{t('ourWork.cta.title')}</h2>
            <p className="text-green-200 text-lg mb-8">{t('ourWork.cta.body')}</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#0d3d24] font-semibold hover:bg-green-100 transition-all shadow-lg hover:-translate-y-0.5"
            >
              {t('ourWork.cta.btn')}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-[#f6faf8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#1a7a4a] font-semibold text-sm uppercase tracking-widest">{t('ourWork.partners.kicker')}</span>
            <h2 className="font-display text-3xl font-bold text-[#0d3d24] mt-2 mb-12">{t('ourWork.partners.title')}</h2>
            <div className="mx-auto grid max-w-4xl grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-6">
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="flex h-24 items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-sm"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className={`w-full object-contain ${'logoClass' in partner ? partner.logoClass : 'max-h-14'}`}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
