import type { ReactNode } from 'react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const contactRows: {
  icon: ReactNode
  labelKey: string
  value: string
  href?: string
}[] = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
    labelKey: 'contact.info.officeLabel',
    value: '__address__',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
      </svg>
    ),
    labelKey: 'contact.info.phoneLabel',
    value: '+995 577 400094',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
    labelKey: 'contact.info.annaLabel',
    value: 'annasikharulidze@gmail.com',
    href: 'mailto:annasikharulidze@gmail.com',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
    labelKey: 'contact.info.natoLabel',
    value: 'nlnlomidze@gmail.com',
    href: 'mailto:nlnlomidze@gmail.com',
  },
]

const serviceSelectOptions = [
  { value: '', labelKey: '' },
  { value: 'energy-efficiency', labelKey: 'contact.form.svcEnergyEfficiency' },
  { value: 'green-building-edge', labelKey: 'contact.form.svcGreenBuildingEdge' },
  { value: 'energy-climate-modelling', labelKey: 'contact.form.svcEnergyClimateModelling' },
  { value: 'sustainable-advisory', labelKey: 'contact.form.svcSustainableAdvisory' },
  { value: 'green-taxonomy', labelKey: 'contact.form.svcGreenTaxonomy' },
  { value: 'corporate-ghg', labelKey: 'contact.form.svcCorporateGhg' },
  { value: 'other', labelKey: 'contact.form.svcOther' },
] as const

const WEB3FORMS_ACCESS_KEY = 'dfe43644-c1a0-49de-b06c-143acf0ca367'

export function Contact() {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({ name: '', email: '', company: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError(null)

    const serviceOption = serviceSelectOptions.find((opt) => opt.value === formData.service)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          company: formData.company || undefined,
          service: serviceOption?.labelKey ? t(serviceOption.labelKey) : undefined,
          subject: `Contact form — ${formData.name}`,
        }),
      })

      const result = (await response.json()) as { success?: boolean; message?: string }

      if (!response.ok || !result.success) {
        throw new Error(result.message ?? 'Submission failed')
      }

      setSubmitted(true)
    } catch {
      setSubmitError(t('contact.form.submitError'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const serviceList = t('contact.info.serviceList', { returnObjects: true }) as string[]

  return (
    <div className="pt-20">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80"
            alt={t('contact.hero.alt')}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d3d24]/92 to-[#1a7a4a]/72" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="text-green-300 font-semibold text-sm uppercase tracking-widest">{t('contact.hero.kicker')}</span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mt-3 mb-6">{t('contact.hero.title')}</h1>
            <p className="text-white/85 text-lg leading-relaxed">{t('contact.hero.lead')}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-2"
            >
              <span className="text-[#1a7a4a] font-semibold text-sm uppercase tracking-widest">{t('contact.info.kicker')}</span>
              <h2 className="font-display text-3xl font-bold text-[#0d3d24] mt-2 mb-8">{t('contact.info.title')}</h2>

              <div className="space-y-6 mb-10">
                {contactRows.map((item) => {
                  const displayValue = item.value === '__address__' ? t('footer.address') : item.value
                  return (
                    <div key={item.labelKey} className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-green-50 text-[#1a7a4a] flex items-center justify-center flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-[#3d524a] font-semibold uppercase tracking-widest mb-0.5">{t(item.labelKey)}</p>
                        {item.href ? (
                          <a href={item.href} className="text-[#0d3d24] text-sm hover:text-[#1a7a4a] transition-colors">
                            {displayValue}
                          </a>
                        ) : (
                          <p className="text-[#0d3d24] text-sm">{displayValue}</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="p-6 rounded-2xl bg-[#f6faf8] border border-gray-100">
                <h3 className="font-semibold text-[#0d3d24] text-sm mb-4">{t('contact.info.servicesTitle')}</h3>
                <ul className="space-y-2">
                  {serviceList.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-[#3d524a]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1a7a4a] flex-shrink-0" />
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
                  className="h-full flex flex-col items-center justify-center text-center py-20 px-8 rounded-2xl bg-green-50 border border-green-100"
                >
                  <div className="w-16 h-16 rounded-full bg-[#1a7a4a] text-white flex items-center justify-center mb-5">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0d3d24] mb-2">{t('contact.form.successTitle')}</h3>
                  <p className="text-[#3d524a]">{t('contact.form.successBody')}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setSubmitError(null)
                      setFormData({ name: '', email: '', company: '', service: '', message: '' })
                    }}
                    className="mt-8 px-6 py-2.5 rounded-full bg-[#1a7a4a] text-white text-sm font-semibold hover:bg-[#0d5c36] transition-colors"
                  >
                    {t('contact.form.sendAnother')}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-[#3d524a] mb-1.5">
                        {t('contact.form.fullName')} <span className="text-red-400">{t('contact.form.required')}</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData(d => ({ ...d, name: e.target.value }))}
                        placeholder={t('contact.form.placeholderName')}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#0d3d24] placeholder-gray-400 focus:outline-none focus:border-[#1a7a4a] focus:ring-2 focus:ring-[#1a7a4a]/10 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#3d524a] mb-1.5">
                        {t('contact.form.email')} <span className="text-red-400">{t('contact.form.required')}</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={e => setFormData(d => ({ ...d, email: e.target.value }))}
                        placeholder={t('contact.form.placeholderEmail')}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#0d3d24] placeholder-gray-400 focus:outline-none focus:border-[#1a7a4a] focus:ring-2 focus:ring-[#1a7a4a]/10 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#3d524a] mb-1.5">{t('contact.form.company')}</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={e => setFormData(d => ({ ...d, company: e.target.value }))}
                      placeholder={t('contact.form.placeholderCompany')}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#0d3d24] placeholder-gray-400 focus:outline-none focus:border-[#1a7a4a] focus:ring-2 focus:ring-[#1a7a4a]/10 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#3d524a] mb-1.5">{t('contact.form.service')}</label>
                    <select
                      value={formData.service}
                      onChange={e => setFormData(d => ({ ...d, service: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#0d3d24] focus:outline-none focus:border-[#1a7a4a] focus:ring-2 focus:ring-[#1a7a4a]/10 transition-all bg-white"
                    >
                      <option value="">{t('contact.form.selectService')}</option>
                      {serviceSelectOptions.slice(1).map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {t(opt.labelKey)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#3d524a] mb-1.5">
                      {t('contact.form.message')} <span className="text-red-400">{t('contact.form.required')}</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={e => setFormData(d => ({ ...d, message: e.target.value }))}
                      placeholder={t('contact.form.placeholderMessage')}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#0d3d24] placeholder-gray-400 focus:outline-none focus:border-[#1a7a4a] focus:ring-2 focus:ring-[#1a7a4a]/10 transition-all resize-none"
                    />
                  </div>

                  {submitError ? (
                    <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                      {submitError}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-[#1a7a4a] text-white font-semibold hover:bg-[#0d5c36] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {isSubmitting ? t('contact.form.submitting') : t('contact.form.submit')}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>

                  <p className="text-xs text-gray-400 text-center">{t('contact.form.responseNote')}</p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="h-72 bg-[#f6faf8] relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-[#1a7a4a] text-white flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-[#1a7a4a] font-medium hover:underline"
            >
              {t('contact.map.openMaps')}
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
        <div className="absolute inset-0 opacity-5">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="absolute w-1 h-1 rounded-full bg-[#1a7a4a]"
              style={{ left: `${(i * 23) % 100}%`, top: `${(i * 37) % 100}%` }} />
          ))}
        </div>
      </section>
    </div>
  )
}
