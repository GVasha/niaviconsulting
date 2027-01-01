import type { ReactNode } from 'react'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function TurningPotentialVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' })

  const leaves = [
    { cx: 200, cy: 118, rx: 22.9, ry: 13.5, rotate: -18, delay: 0.9 },
    { cx: 168, cy: 138, rx: 20.8, ry: 12.5, rotate: -55, delay: 1.0 },
    { cx: 232, cy: 138, rx: 20.8, ry: 12.5, rotate: 55, delay: 1.05 },
    { cx: 152, cy: 172, rx: 19.8, ry: 11.4, rotate: -85, delay: 1.15 },
    { cx: 248, cy: 172, rx: 19.8, ry: 11.4, rotate: 85, delay: 1.2 },
    { cx: 178, cy: 160, rx: 18.7, ry: 11.4, rotate: -30, delay: 1.3 },
    { cx: 222, cy: 160, rx: 18.7, ry: 11.4, rotate: 30, delay: 1.35 },
    { cx: 200, cy: 150, rx: 20.8, ry: 12.5, rotate: 0, delay: 1.4 },
    { cx: 150, cy: 242, rx: 20.5, ry: 12.5, rotate: -70, delay: 1.45 },
    { cx: 244, cy: 240, rx: 22.1, ry: 13, rotate: 70, delay: 1.5 },
    { cx: 138, cy: 192, rx: 20.8, ry: 13, rotate: -95, delay: 1.55 },
    { cx: 262, cy: 192, rx: 20.8, ry: 13, rotate: 95, delay: 1.6 },
    { cx: 165, cy: 210, rx: 19.5, ry: 11.7, rotate: -60, delay: 1.65 },
    { cx: 235, cy: 210, rx: 19.5, ry: 11.7, rotate: 60, delay: 1.7 },
    { cx: 190, cy: 188, rx: 22.1, ry: 13, rotate: -15, delay: 1.75 },
    { cx: 210, cy: 188, rx: 22.1, ry: 13, rotate: 15, delay: 1.8 },
    { cx: 200, cy: 215, rx: 20.8, ry: 13, rotate: 0, delay: 1.85 },
    { cx: 148, cy: 225, rx: 18.2, ry: 11.7, rotate: -75, delay: 1.9 },
    { cx: 252, cy: 220, rx: 18.2, ry: 11.7, rotate: 75, delay: 1.95 },
    { cx: 175, cy: 235, rx: 16.9, ry: 10.4, rotate: -40, delay: 2.0 },
    { cx: 225, cy: 228, rx: 16.9, ry: 10.4, rotate: 45, delay: 2.05 },
    { cx: 200, cy: 245, rx: 16.9, ry: 10.4, rotate: 0, delay: 2.1 },
    { cx: 165, cy: 255, rx: 18, ry: 11.3, rotate: -50, delay: 2.15 },
    { cx: 232, cy: 258, rx: 18, ry: 11.3, rotate: 50, delay: 2.2 },
    { cx: 190, cy: 268, rx: 16.5, ry: 10.5, rotate: -20, delay: 2.25 },
    { cx: 212, cy: 270, rx: 16.5, ry: 10.5, rotate: 20, delay: 2.3 },
  ]

  const birds = [
    { top: '18%', left: '68%', delay: 2.2, duration: 9 },
    { top: '28%', left: '78%', delay: 3.6, duration: 11 },
  ]

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl lg:max-w-none">
      <div className="absolute inset-0 bg-gradient-to-b from-[#eaf6f0] via-[#f3f9f4] to-[#fbfdf9]" />

      <motion.div
        className="absolute h-24 w-24 rounded-full"
        style={{
          top: '10%',
          right: '14%',
          background: 'radial-gradient(circle, rgba(200,168,75,0.55) 0%, rgba(200,168,75,0) 70%)',
        }}
        animate={isInView ? { opacity: [0.5, 0.85, 0.5], scale: [1, 1.08, 1] } : { opacity: 0 }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute h-10 w-10 rounded-full bg-[#c8a84b]"
        style={{ top: '13%', right: '17%' }}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={isInView ? { opacity: 0.9, scale: 1 } : { opacity: 0, scale: 0.7 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      />

      {[
        { top: '16%', left: '10%', width: 64, delay: 0.3, duration: 22 },
        { top: '9%', left: '52%', width: 46, delay: 3, duration: 26 },
      ].map((cloud, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/70"
          style={{ top: cloud.top, left: cloud.left, width: cloud.width, height: cloud.width * 0.4 }}
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 0.8, x: [0, 16, 0] } : { opacity: 0 }}
          transition={{
            opacity: { duration: 1, delay: cloud.delay },
            x: { duration: cloud.duration, repeat: Infinity, ease: 'easeInOut', delay: cloud.delay },
          }}
        />
      ))}

      {birds.map((bird, i) => (
        <motion.svg
          key={i}
          className="absolute h-3.5 w-5 text-[#0d3d24]/50"
          style={{ top: bird.top, left: bird.left }}
          viewBox="0 0 24 12"
          fill="none"
          stroke="currentColor"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: [0, 0.7, 0.7, 0], x: [-30, 40, 110, 170] } : { opacity: 0 }}
          transition={{ duration: bird.duration, repeat: Infinity, ease: 'easeInOut', delay: bird.delay }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M1 8c3-6 7-6 11-1 4-5 8-5 11 1-4-1-7 0-11 4-4-4-7-5-11-4z" />
        </motion.svg>
      ))}

      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400" fill="none" aria-hidden>
        <path d="M0 320 C 90 288, 170 340, 260 300 C 320 274, 370 300, 400 288 L400 400 L0 400 Z" fill="#1a7a4a" fillOpacity="0.14" />
        <path d="M0 350 C 100 322, 190 366, 290 336 C 340 320, 380 340, 400 332 L400 400 L0 400 Z" fill="#1a7a4a" fillOpacity="0.22" />

        <motion.path
          d="M200 340 C 200 300, 200 260, 200 232"
          stroke="#0d3d24"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        />
        <motion.path
          d="M200 300 C 182 288, 168 278, 158 262"
          stroke="#0d3d24"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.7 }}
        />
        <motion.path
          d="M200 280 C 218 266, 232 256, 244 240"
          stroke="#0d3d24"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.8 }}
        />

        {leaves.map((leaf, i) => (
          <motion.ellipse
            key={i}
            cx={leaf.cx}
            cy={leaf.cy}
            rx={leaf.rx}
            ry={leaf.ry}
            fill="#1a7a4a"
            transform={`rotate(${leaf.rotate} ${leaf.cx} ${leaf.cy})`}
            initial={{ scale: 0, opacity: 0 }}
            animate={
              isInView
                ? { scale: 1, opacity: 1, y: [0, -4, 0] }
                : { scale: 0, opacity: 0 }
            }
            transition={{
              scale: { duration: 0.5, delay: leaf.delay, ease: 'backOut' },
              opacity: { duration: 0.4, delay: leaf.delay },
              y: { duration: 3.4 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: leaf.delay + 0.6 },
            }}
            style={{ transformOrigin: `${leaf.cx}px ${leaf.cy}px` }}
          />
        ))}
      </svg>

      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-white/60"
          style={{ left: `${30 + i * 20}%`, top: '78%' }}
          animate={isInView ? { y: [0, -60, -110], opacity: [0, 0.7, 0], x: [0, 8, 18] } : {}}
          transition={{ duration: 4.5 + i * 0.6, repeat: Infinity, ease: 'easeOut', delay: 1.8 + i * 0.9 }}
        />
      ))}
    </div>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: 'easeOut' as const },
  }),
}

const advantageIds = ['proven', 'tailored', 'deep', 'team'] as const

const advantageIcons: Record<(typeof advantageIds)[number], ReactNode> = {
  proven: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 8v8m-4-5v5m-4-2v2M3 20h18M5 20V9l7-4 7 4v11" />
    </svg>
  ),
  tailored: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>
  ),
  deep: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ),
  team: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
}

export function Home() {
  const { t } = useTranslation()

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

      <section className="py-24 bg-[#f6faf8] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0d3d24] mb-6 text-balance">
                {t('home.turningPotential.title')}
              </h2>
              <p className="text-[#3d524a] text-lg leading-relaxed">
                {t('home.turningPotential.body')}
              </p>
              <Link
                to="/our-work"
                className="mt-8 inline-flex px-8 py-3.5 rounded-full bg-[#0d3d24] text-white font-semibold hover:bg-[#1a7a4a] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                {t('nav.ourWork')}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <TurningPotentialVisual />
            </motion.div>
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
            className="mb-14"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0d3d24]">
              {t('about.advantageSection.kicker')}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 mb-14">
            {advantageIds.map((id, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex gap-5 border-t border-gray-100 pt-8"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#1a7a4a]/20 text-[#1a7a4a]">
                  {advantageIcons[id]}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#0d3d24] mb-2">
                    {t(`about.advantages.${id}.title`)}
                  </h3>
                  <p className="text-[#3d524a] text-sm leading-relaxed">
                    {t(`about.advantages.${id}.desc`)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.32 }}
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
      </section>
    </div>
  )
}
