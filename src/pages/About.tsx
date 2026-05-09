import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' as const },
  }),
}

const TEAM_PORTRAIT_H_DEFAULT = 'h-[180px] sm:h-[200px] md:h-[210px]'
const TEAM_PORTRAIT_H_TALL = 'h-[360px] sm:h-[400px] md:h-[420px]'

const teamPortraitGradient =
  'pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/[0.35] to-transparent'
const teamPortraitGradientTall =
  'pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/[0.35] to-transparent'

const teamCardClass =
  'flex flex-col overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-[0_1px_3px_rgba(15,31,26,0.06)] ring-1 ring-black/[0.04]'

const ADVANTAGE_KEYS = ['proven', 'tailored', 'deep', 'dedicated'] as const

const advantageIcons = [
  (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
    </svg>
  ),
  (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
]

type RoleKey = 'greenBusinessExpert' | 'seniorEnergyConsultant' | 'administrativeManager' | 'legalAdvisor'

const leadershipSlugs = ['anna', 'nato'] as const

const leadershipImages: Record<(typeof leadershipSlugs)[number], string> = {
  anna: '/team-anna-sikharulidze.png',
  nato: '/team-nato-lomidze.png',
}

const adminTeam: Array<{ nameKey: 'anuki' | 'zizi'; roleKey: RoleKey; image: string }> = [
  { nameKey: 'anuki', roleKey: 'administrativeManager', image: '/team-anuki-tkeshelashvili.png' },
  { nameKey: 'zizi', roleKey: 'legalAdvisor', image: '/team-zizi-chkhaidze.png' },
]

/** Intentional image/name mismatches preserved per site requirements */
const technicalTeam: Array<{ name: string; roleKey: RoleKey; image: string }> = [
  { name: 'Luka Vashakidze', roleKey: 'greenBusinessExpert', image: '/team-nodar-kevkhishvili.png' },
  { name: 'Alina Akopian', roleKey: 'greenBusinessExpert', image: '/team-alina-akopian.png' },
  { name: 'David Kuchukhidze', roleKey: 'greenBusinessExpert', image: '/team-luka-vashakidze.png' },
  { name: 'Nodar Kevkhishvili', roleKey: 'seniorEnergyConsultant', image: '/team-david-kuchukhidze.png' },
]

function TeamPortraitImg({
  src,
  alt,
  sizes,
  tall = false,
}: {
  src: string
  alt: string
  sizes: string
  tall?: boolean
}) {
  const hClass = tall ? TEAM_PORTRAIT_H_TALL : TEAM_PORTRAIT_H_DEFAULT
  return (
    <div className={`relative w-full ${hClass} shrink-0 overflow-hidden rounded-t-2xl bg-gray-100`}>
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
        sizes={sizes}
        loading="lazy"
        decoding="async"
      />
      <div className={tall ? teamPortraitGradientTall : teamPortraitGradient} />
    </div>
  )
}

function TeamMetaBand({
  name,
  credentials,
  role,
}: {
  name: string
  credentials?: string
  role: string
}) {
  return (
    <div className="border-t border-gray-100 bg-[#fafdfb] px-5 py-5 sm:px-6">
      <h3 className="font-display text-lg font-bold tracking-tight text-[#0d3d24] sm:text-xl">{name}</h3>
      {credentials ? (
        <p className="mt-1.5 text-sm font-semibold text-[#1a7a4a]">{credentials}</p>
      ) : null}
      <p className={`text-sm leading-snug text-[#3d524a] ${credentials ? 'mt-1.5' : 'mt-2'}`}>{role}</p>
    </div>
  )
}

export function About() {
  const { t } = useTranslation()

  const partnerItems = t('about.partners.items', { returnObjects: true }) as string[]

  return (
    <div className="pt-20">
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1600&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d3d24]/90 to-[#1a7a4a]/70" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-green-300">{t('about.hero.kicker')}</span>
            <h1 className="font-display mt-3 mb-6 text-5xl font-bold text-white md:text-6xl">{t('about.hero.title')}</h1>
            <p className="text-lg leading-relaxed text-white/85">{t('about.hero.lead')}</p>
          </motion.div>
        </div>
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
            <span className="text-sm font-semibold uppercase tracking-widest text-[#1a7a4a]">{t('about.advantages.kicker')}</span>
            <h2 className="font-display mt-3 text-4xl font-bold text-[#0d3d24] md:text-5xl">{t('about.advantages.title')}</h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {ADVANTAGE_KEYS.map((key, i) => (
              <motion.div
                key={key}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i}
                className="card-hover flex gap-5 rounded-2xl border border-gray-100 bg-[#f6faf8] p-8"
              >
                <div className="mt-0.5 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#1a7a4a] text-white">
                  {advantageIcons[i]}
                </div>
                <div>
                  <h3 className="font-display mb-2 text-xl font-bold text-[#0d3d24]">{t(`about.advantages.${key}.title`)}</h3>
                  <p className="text-sm leading-relaxed text-[#3d524a]">{t(`about.advantages.${key}.desc`)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f6faf8] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-[#1a7a4a]">{t('about.leadership.kicker')}</span>
            <h2 className="font-display mt-3 text-4xl font-bold text-[#0d3d24] md:text-5xl">{t('about.leadership.title')}</h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            {leadershipSlugs.map((slug, i) => {
              const name = t(`about.${slug}.name`)
              const role = t(`about.${slug}.role`)
              const bio = t(`about.${slug}.bio`)
              const credentials = slug === 'anna' ? t('about.anna.credentials') : undefined
              const expertise = t(`about.${slug}.expertise`, { returnObjects: true }) as string[]

              return (
                <motion.div
                  key={slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className={`${teamCardClass} card-hover`}
                >
                  <TeamPortraitImg
                    src={leadershipImages[slug]}
                    alt={`${name}, ${role}`}
                    sizes="(max-width:1024px) 100vw, 50vw"
                    tall
                  />
                  <TeamMetaBand name={name} credentials={credentials} role={role} />

                  <div className="border-t border-gray-100/90 bg-white px-5 pb-6 pt-5 sm:px-6">
                    <p className="text-sm leading-relaxed text-[#3d524a]">{bio}</p>
                    <ul className="mt-5 space-y-2.5 border-t border-gray-100 pt-5">
                      {expertise.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm text-[#3d524a]">
                          <span className="mt-0.5 flex-shrink-0 font-medium text-[#1a7a4a]">✓</span>
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-12 max-w-2xl text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-[#1a7a4a]">{t('about.admin.kicker')}</span>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#0d3d24] md:text-4xl">{t('about.admin.title')}</h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
            {adminTeam.map((m, i) => {
              const displayName = t(`about.admin.${m.nameKey}`)
              const displayRole = t(`roles.${m.roleKey}`)
              return (
                <motion.div
                  key={m.nameKey}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`${teamCardClass} card-hover ${i === 0 ? 'lg:col-start-2' : ''}`}
                >
                  <TeamPortraitImg
                    src={m.image}
                    alt={`${displayName}, ${displayRole}`}
                    sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                  />
                  <TeamMetaBand name={displayName} role={displayRole} />
                </motion.div>
              )
            })}
          </div>

          <div className="mt-20 border-t border-gray-200 pt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-10 text-center"
            >
              <span className="text-sm font-semibold uppercase tracking-widest text-[#1a7a4a]">{t('about.technical.kicker')}</span>
              <h2 className="font-display mt-2 text-3xl font-bold text-[#0d3d24] md:text-4xl">{t('about.technical.title')}</h2>
            </motion.div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
              {technicalTeam.map((m, i) => {
                const displayRole = t(`roles.${m.roleKey}`)
                return (
                  <motion.div
                    key={m.name}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className={`${teamCardClass} card-hover`}
                  >
                    <TeamPortraitImg
                      src={m.image}
                      alt={`${m.name}, ${displayRole}`}
                      sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                    />
                    <TeamMetaBand name={m.name} role={displayRole} />
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f6faf8] py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-[#1a7a4a]">{t('about.partners.kicker')}</span>
            <h2 className="font-display mt-2 mb-12 text-3xl font-bold text-[#0d3d24]">{t('about.partners.title')}</h2>
            <div className="flex flex-wrap items-center justify-center gap-10">
              {partnerItems.map((partner) => (
                <div
                  key={partner}
                  className="rounded-full border-2 border-green-200 bg-white px-6 py-3 text-sm font-medium text-[#3d524a]"
                >
                  {partner}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
