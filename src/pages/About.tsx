import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const TEAM_PORTRAIT_H_DEFAULT = 'h-[180px] sm:h-[200px] md:h-[210px]'
const TEAM_PORTRAIT_H_TALL = 'h-[360px] sm:h-[400px] md:h-[420px]'

const teamPortraitGradient =
  'pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/[0.35] to-transparent'
const teamPortraitGradientTall =
  'pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/[0.35] to-transparent'

const teamCardClass =
  'flex flex-col overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-[0_1px_3px_rgba(15,31,26,0.06)] ring-1 ring-black/[0.04]'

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

const leadershipKeys = ['anna', 'nato'] as const
const leadershipImages: Record<(typeof leadershipKeys)[number], string> = {
  anna: '/team-anna-sikharulidze.png',
  nato: '/team-nato-lomidze.png',
}

const adminKeys = ['anuki', 'zizi'] as const
const adminImages: Record<(typeof adminKeys)[number], string> = {
  anuki: '/team-anuki-tkeshelashvili.png',
  zizi: '/team-zizi-chkhaidze.png',
}

const technicalKeys = ['luka', 'alina', 'david', 'nodar'] as const
const technicalImages: Record<(typeof technicalKeys)[number], string> = {
  luka: '/team-nodar-kevkhishvili.png',
  alina: '/team-alina-akopian.png',
  david: '/team-luka-vashakidze.png',
  nodar: '/team-david-kuchukhidze.png',
}

export function About() {
  const { t } = useTranslation()

  return (
    <div className="pt-20">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1600&q=80"
            alt={t('about.hero.alt')}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d3d24]/90 to-[#1a7a4a]/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="text-green-300 font-semibold text-sm uppercase tracking-widest">{t('about.hero.kicker')}</span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mt-3 mb-6">{t('about.hero.title')}</h1>
            <p className="text-white/85 text-lg leading-relaxed">{t('about.hero.lead')}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-[#f6faf8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <span className="text-[#1a7a4a] font-semibold text-sm uppercase tracking-widest">{t('about.leadership.kicker')}</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0d3d24] mt-3">{t('about.leadership.title')}</h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            {leadershipKeys.map((key, i) => {
              const expertise = t(`about.${key}.expertise`, { returnObjects: true }) as string[]
              const name = t(`about.${key}.name`)
              const role = t(`about.${key}.role`)
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className={`${teamCardClass} card-hover`}
                >
                  <TeamPortraitImg
                    src={leadershipImages[key]}
                    alt={`${name}, ${role}`}
                    sizes="(max-width:1024px) 100vw, 50vw"
                    tall
                  />
                  <TeamMetaBand
                    name={name}
                    credentials={key === 'anna' ? t('about.anna.credentials') : undefined}
                    role={role}
                  />

                  <div className="border-t border-gray-100/90 bg-white px-5 pb-6 pt-5 sm:px-6">
                    <p className="text-sm leading-relaxed text-[#3d524a]">{t(`about.${key}.bio`)}</p>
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

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-12 max-w-2xl text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0d3d24]">{t('about.admin.title')}</h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
            {adminKeys.map((memberKey, i) => {
              const name = t(`about.admin.${memberKey}.name`)
              const role = t(`about.admin.${memberKey}.role`)
              return (
                <motion.div
                  key={memberKey}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`${teamCardClass} card-hover ${i === 0 ? 'lg:col-start-2' : ''}`}
                >
                  <TeamPortraitImg
                    src={adminImages[memberKey]}
                    alt={`${name}, ${role}`}
                    sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                  />
                  <TeamMetaBand name={name} role={role} />
                </motion.div>
              )
            })}
          </div>

          <div className="mt-20 pt-20 border-t border-gray-200">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-10 text-center"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0d3d24]">{t('about.technical.title')}</h2>
            </motion.div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
              {technicalKeys.map((memberKey, i) => {
                const name = t(`about.technical.${memberKey}.name`)
                const role = t(`about.technical.${memberKey}.role`)
                return (
                  <motion.div
                    key={memberKey}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className={`${teamCardClass} card-hover`}
                  >
                    <TeamPortraitImg
                      src={technicalImages[memberKey]}
                      alt={`${name}, ${role}`}
                      sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                    />
                    <TeamMetaBand name={name} role={role} />
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
