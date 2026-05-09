import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const projectIds = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'] as const

const projectMeta: Record<
  (typeof projectIds)[number],
  { image: string; accent: string }
> = {
  p1: {
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    accent: '#1a7a4a',
  },
  p2: {
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    accent: '#0d6e3f',
  },
  p3: {
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80',
    accent: '#205a38',
  },
  p4: {
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80',
    accent: '#157a47',
  },
  p5: {
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80',
    accent: '#0f5c36',
  },
  p6: {
    image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&q=80',
    accent: '#1a7a4a',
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
            src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1600&q=80"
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
            className="max-w-2xl"
          >
            <span className="text-green-300 font-semibold text-sm uppercase tracking-widest">{t('ourWork.hero.kicker')}</span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mt-3 mb-6">{t('ourWork.hero.title')}</h1>
            <p className="text-white/85 text-lg leading-relaxed">{t('ourWork.hero.lead')}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectIds.map((pid, i) => {
              const title = t(`ourWork.projects.${pid}.title`)
              const tags = t(`ourWork.projects.${pid}.tags`, { returnObjects: true }) as string[]
              const meta = projectMeta[pid]
              return (
                <motion.div
                  key={pid}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group rounded-2xl overflow-hidden border border-gray-100 shadow-sm card-hover bg-white flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={meta.image}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span
                      className="absolute top-3 left-3 px-3 py-1 rounded-full text-white text-xs font-semibold"
                      style={{ backgroundColor: meta.accent }}
                    >
                      {t(`ourWork.projects.${pid}.category`)}
                    </span>
                  </div>

                  <div className="flex flex-col flex-1 p-6">
                    <h3 className="font-display font-bold text-[#0d3d24] text-lg mb-2 leading-snug">{title}</h3>
                    <p className="text-[#3d524a] text-sm leading-relaxed flex-1 mb-4">{t(`ourWork.projects.${pid}.description`)}</p>
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-green-50 text-[#1a7a4a] text-xs font-medium border border-green-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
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
    </div>
  )
}
