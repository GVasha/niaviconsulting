import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const contactIcons = [
  (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>
  ),
  (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
    </svg>
  ),
  (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
    </svg>
  ),
  (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
    </svg>
  ),
]

const ADDRESS_LINE = '14a Elguja Amashukeli Street, 0186, Tbilisi, Georgia'
const PHONE = '+995 577 400094'

export function Contact() {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({ name: '', email: '', company: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const contactRows: Array<{ label: string; value: string; href?: string }> = [
    { label: t('contact.info.officeAddress'), value: ADDRESS_LINE },
    { label: t('contact.info.phone'), value: PHONE },
    { label: t('contact.info.emailAnna'), value: 'annasikharulidze@gmail.com', href: 'mailto:annasikharulidze@gmail.com' },
    { label: t('contact.info.emailNato'), value: 'nlnlomidze@gmail.com', href: 'mailto:nlnlomidze@gmail.com' },
  ]

  const serviceList = t('contact.info.serviceList', { returnObjects: true }) as string[]
  const serviceOptions = [...serviceList, t('contact.form.serviceOther')]

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="pt-20">
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d3d24]/92 to-[#1a7a4a]/72" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-green-300">{t('contact.hero.kicker')}</span>
            <h1 className="font-display mt-3 mb-6 text-5xl font-bold text-white md:text-6xl">{t('contact.hero.title')}</h1>
            <p className="text-lg leading-relaxed text-white/85">{t('contact.hero.lead')}</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-2"
            >
              <span className="text-sm font-semibold uppercase tracking-widest text-[#1a7a4a]">{t('contact.info.kicker')}</span>
              <h2 className="font-display mt-2 mb-8 text-3xl font-bold text-[#0d3d24]">{t('contact.info.title')}</h2>

              <div className="mb-10 space-y-6">
                {contactRows.map((item, idx) => (
                  <div key={item.label} className="flex gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-green-50 text-[#1a7a4a]">
                      {contactIcons[idx]}
                    </div>
                    <div>
                      <p className="mb-0.5 text-xs font-semibold uppercase tracking-widest text-[#3d524a]">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-sm text-[#0d3d24] transition-colors hover:text-[#1a7a4a]">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm text-[#0d3d24]">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-gray-100 bg-[#f6faf8] p-6">
                <h3 className="mb-4 text-sm font-semibold text-[#0d3d24]">{t('contact.info.servicesTitle')}</h3>
                <ul className="space-y-2">
                  {serviceList.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-[#3d524a]">
                      <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#1a7a4a]" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-3"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center rounded-2xl border border-green-100 bg-green-50 px-8 py-20 text-center"
                >
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#1a7a4a] text-white">
                    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display mb-2 text-2xl font-bold text-[#0d3d24]">{t('contact.form.successTitle')}</h3>
                  <p className="text-[#3d524a]">{t('contact.form.successBody')}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({ name: '', email: '', company: '', service: '', message: '' })
                    }}
                    className="mt-8 rounded-full bg-[#1a7a4a] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0d5c36]"
                  >
                    {t('contact.form.sendAnother')}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#3d524a]">
                        {t('contact.form.fullName')} <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))}
                        placeholder={t('contact.form.namePlaceholder')}
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-[#0d3d24] placeholder-gray-400 transition-all focus:border-[#1a7a4a] focus:outline-none focus:ring-2 focus:ring-[#1a7a4a]/10"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#3d524a]">
                        {t('contact.form.email')} <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData((d) => ({ ...d, email: e.target.value }))}
                        placeholder="your@email.com"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-[#0d3d24] placeholder-gray-400 transition-all focus:border-[#1a7a4a] focus:outline-none focus:ring-2 focus:ring-[#1a7a4a]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#3d524a]">{t('contact.form.company')}</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData((d) => ({ ...d, company: e.target.value }))}
                      placeholder={t('contact.form.companyPlaceholder')}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-[#0d3d24] placeholder-gray-400 transition-all focus:border-[#1a7a4a] focus:outline-none focus:ring-2 focus:ring-[#1a7a4a]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#3d524a]">{t('contact.form.service')}</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData((d) => ({ ...d, service: e.target.value }))}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#0d3d24] transition-all focus:border-[#1a7a4a] focus:outline-none focus:ring-2 focus:ring-[#1a7a4a]/10"
                    >
                      <option value="">{t('contact.form.servicePlaceholder')}</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#3d524a]">
                      {t('contact.form.message')} <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData((d) => ({ ...d, message: e.target.value }))}
                      placeholder={t('contact.form.messagePlaceholder')}
                      className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm text-[#0d3d24] placeholder-gray-400 transition-all focus:border-[#1a7a4a] focus:outline-none focus:ring-2 focus:ring-[#1a7a4a]/10"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1a7a4a] py-4 font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#0d5c36] hover:shadow-lg"
                  >
                    {t('contact.form.submit')}
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>

                  <p className="text-center text-xs text-gray-400">{t('contact.form.responseNote')}</p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative h-72 overflow-hidden bg-[#f6faf8]">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#1a7a4a] text-white">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
            </div>
            <p className="font-semibold text-[#0d3d24]">{t('contact.map.city')}</p>
            <p className="text-sm text-[#3d524a]">{t('contact.map.street')}</p>
            <a
              href="https://maps.google.com/?q=14a+Elguja+Amashukeli+Street+Tbilisi+Georgia"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#1a7a4a] hover:underline"
            >
              {t('contact.map.openMaps')}
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
        <div className="absolute inset-0 opacity-5">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-[#1a7a4a]"
              style={{ left: `${(i * 23) % 100}%`, top: `${(i * 37) % 100}%` }}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
