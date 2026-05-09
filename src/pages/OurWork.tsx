import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

type ProjectCopy = {
  category: string
  title: string
  description: string
  tags: string[]
}

const PROJECT_IMAGES = [
  'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
  'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
  'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80',
  'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80',
  'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80',
  'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&q=80',
]

const PROJECT_ACCENTS = ['#1a7a4a', '#0d6e3f', '#205a38', '#157a47', '#0f5c36', '#1a7a4a']

const STATS = [
  { stat: '100%', key: 'satisfaction' as const },
  { stat: '20+', key: 'projects' as const },
  { stat: '5', key: 'areas' as const },
  { stat: '15+', key: 'expertise' as const },
]

export function OurWork() {
  const { t } = useTranslation()
  const projects = t('ourWork.projects', { returnObjects: true }) as ProjectCopy[]

  return (
    <div className="pt-20">
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1600&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d3d24]/92 to-[#1a7a4a]/70" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-green-300">{t('ourWork.hero.kicker')}</span>
            <h1 className="font-display mt-3 mb-6 text-5xl font-bold text-white md:text-6xl">{t('ourWork.hero.title')}</h1>
            <p className="text-lg leading-relaxed text-white/85">{t('ourWork.hero.lead')}</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm card-hover"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={PROJECT_IMAGES[i]}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span
                    className="absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white"
                    style={{ backgroundColor: PROJECT_ACCENTS[i] }}
                  >
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display mb-2 text-lg font-bold leading-snug text-[#0d3d24]">{project.title}</h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-[#3d524a]">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-green-100 bg-green-50 px-2.5 py-0.5 text-xs font-medium text-[#1a7a4a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f6faf8] py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {STATS.map(({ stat, key }, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-gray-100 bg-white px-4 py-8 text-center shadow-sm"
              >
                <div className="font-display mb-1 text-4xl font-bold text-[#1a7a4a]">{stat}</div>
                <div className="text-sm text-[#3d524a]">{t(`ourWork.stats.${key}`)}</div>
              </motion.div>
            ))}
          </div>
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
            <h2 className="font-display mb-5 text-4xl font-bold text-white">{t('ourWork.cta.title')}</h2>
            <p className="mb-8 text-lg text-green-200">{t('ourWork.cta.body')}</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-[#0d3d24] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-green-100"
            >
              {t('ourWork.cta.button')}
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
