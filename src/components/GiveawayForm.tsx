import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { giveawayFormSchema, type GiveawayFormData } from '../lib/schema'
import { ELIGIBILITY_COUNTRY, FORMSUBMIT_EMAIL, USE_NETLIFY_FORMS } from '../config'
import { useT } from '../context/LocaleContext'
import { SuccessModal } from './SuccessModal'

function FormSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-xl border border-white/10 bg-white/5 p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-white mb-4 border-b border-white/10 pb-2">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Label({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-medium text-gray-300 mb-1"
    >
      {children}
      {required && <span className="text-byd-red ml-0.5">*</span>}
    </label>
  )
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="mt-1 text-sm text-red-400" role="alert">{message}</p>
}

const VEHICLE_KEYS: (keyof import('../translations').Translations)[] = [
  'vehicleAtto3',
  'vehicleTang',
  'vehicleDolphin',
  'vehicleYuanPro',
  'vehicleOther',
]

const VEHICLE_VALUES: GiveawayFormData['vehicleModel'][] = [
  'atto3',
  'tang',
  'dolphin',
  'yuanpro',
  'other',
]

export function GiveawayForm() {
  const t = useT()
  const [showSuccess, setShowSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<GiveawayFormData>({
    resolver: zodResolver(giveawayFormSchema),
    defaultValues: {
      preferredContact: undefined,
      isResident: undefined,
      isAdult: undefined,
      previousPromotions: undefined,
      vehicleModel: undefined,
      ownsCar: undefined,
      marketingConsent: undefined,
      confirmAccurate: undefined,
    },
  })

  const vehicleModel = watch('vehicleModel')

  const vehicleLabels = Object.fromEntries(
    VEHICLE_VALUES.map((v, i) => [v, t(VEHICLE_KEYS[i])])
  ) as Record<GiveawayFormData['vehicleModel'], string>

  const onSubmit = async (data: GiveawayFormData) => {
    setSubmitError(null)

    // 1. Netlify Forms (same-origin, no CORS) – when deployed on Netlify
    if (USE_NETLIFY_FORMS) {
      try {
        const formData = new URLSearchParams()
        formData.set('form-name', 'byd-giveaway')
        const fields: [string, string | undefined][] = [
          ['fullName', data.fullName],
          ['email', data.email],
          ['phone', data.phone],
          ['dateOfBirth', data.dateOfBirth],
          ['address', data.address],
          ['preferredContact', data.preferredContact],
          ['isResident', data.isResident],
          ['isAdult', data.isAdult],
          ['previousPromotions', data.previousPromotions],
          ['vehicleModel', data.vehicleModel],
          ['vehicleModelOther', data.vehicleModelOther],
          ['ownsCar', data.ownsCar],
          ['whyWin', data.whyWin],
          ['marketingConsent', data.marketingConsent],
          ['confirmAccurate', data.confirmAccurate],
        ]
        fields.forEach(([name, value]) => {
          if (value != null && value !== '') formData.set(name, value)
        })
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: formData.toString(),
        })
        if (!res.ok) throw new Error('Netlify Forms submit failed')
        setShowSuccess(true)
        reset()
        return
      } catch {
        setSubmitError(t('submitError'))
        return
      }
    }

    // 2. Formsubmit.co (iframe POST) – fallback
    if (!FORMSUBMIT_EMAIL) {
      console.log('Form data (no backend configured):', data)
      setShowSuccess(true)
      reset()
      return
    }
    try {
      const form = document.createElement('form')
      form.action = `https://formsubmit.co/${encodeURIComponent(FORMSUBMIT_EMAIL)}`
      form.method = 'POST'
      form.target = 'formsubmit-iframe'
      form.style.display = 'none'
      const fields: [string, string | undefined][] = [
        ['fullName', data.fullName],
        ['email', data.email],
        ['phone', data.phone],
        ['dateOfBirth', data.dateOfBirth],
        ['address', data.address],
        ['preferredContact', data.preferredContact],
        ['isResident', data.isResident],
        ['isAdult', data.isAdult],
        ['previousPromotions', data.previousPromotions],
        ['vehicleModel', data.vehicleModel],
        ['vehicleModelOther', data.vehicleModelOther],
        ['ownsCar', data.ownsCar],
        ['whyWin', data.whyWin],
        ['marketingConsent', data.marketingConsent],
        ['confirmAccurate', data.confirmAccurate],
      ]
      fields.forEach(([name, value]) => {
        if (value == null || value === '') return
        const input = document.createElement('input')
        input.type = 'hidden'
        input.name = name
        input.value = value
        form.appendChild(input)
      })
      const subject = document.createElement('input')
      subject.type = 'hidden'
      subject.name = '_subject'
      subject.value = 'BYD Giveaway – New entry'
      form.appendChild(subject)
      document.body.appendChild(form)
      form.submit()
      setTimeout(() => {
        if (form.parentNode) form.parentNode.removeChild(form)
      }, 5000)
      setShowSuccess(true)
      reset()
    } catch {
      setSubmitError(t('submitError'))
    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
        noValidate
      >
        <p className="text-gray-400 text-sm mb-4">
          {t('formIntro')} {t('requiredNote')}
        </p>

        <FormSection title={t('personalInfo')}>
          <div className="grid gap-4 sm:grid-cols-1">
            <div>
              <Label htmlFor="fullName" required>{t('fullName')}</Label>
              <input
                id="fullName"
                type="text"
                placeholder={t('fullNamePlaceholder')}
                className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-white placeholder-gray-500 focus:border-byd-red focus:outline-none focus:ring-1 focus:ring-byd-red"
                {...register('fullName')}
              />
              <FieldError message={errors.fullName?.message} />
            </div>
            <div>
              <Label htmlFor="email" required>{t('email')}</Label>
              <input
                id="email"
                type="email"
                placeholder={t('emailPlaceholder')}
                autoComplete="email"
                className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-white placeholder-gray-500 focus:border-byd-red focus:outline-none focus:ring-1 focus:ring-byd-red"
                {...register('email')}
              />
              <FieldError message={errors.email?.message} />
            </div>
            <div>
              <Label htmlFor="phone" required>{t('phone')}</Label>
              <input
                id="phone"
                type="tel"
                placeholder={t('phonePlaceholder')}
                autoComplete="tel"
                className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-white placeholder-gray-500 focus:border-byd-red focus:outline-none focus:ring-1 focus:ring-byd-red"
                {...register('phone')}
              />
              <FieldError message={errors.phone?.message} />
            </div>
            <div>
              <Label htmlFor="dateOfBirth" required>{t('dateOfBirth')}</Label>
              <input
                id="dateOfBirth"
                type="date"
                max={new Date().toISOString().slice(0, 10)}
                className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-white focus:border-byd-red focus:outline-none focus:ring-1 focus:ring-byd-red [color-scheme:dark]"
                {...register('dateOfBirth')}
              />
              <FieldError message={errors.dateOfBirth?.message} />
            </div>
            <div>
              <Label htmlFor="address" required>{t('address')}</Label>
              <input
                id="address"
                type="text"
                placeholder={t('addressPlaceholder')}
                className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-white placeholder-gray-500 focus:border-byd-red focus:outline-none focus:ring-1 focus:ring-byd-red"
                {...register('address')}
              />
              <FieldError message={errors.address?.message} />
            </div>
            <div>
              <Label htmlFor="preferredContact" required>{t('preferredContact')}</Label>
              <select
                id="preferredContact"
                className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-white focus:border-byd-red focus:outline-none focus:ring-1 focus:ring-byd-red"
                {...register('preferredContact')}
              >
                <option value="">{t('selectOne')}</option>
                <option value="email">{t('emailOption')}</option>
                <option value="phone">{t('phoneOption')}</option>
                <option value="both">{t('bothOption')}</option>
              </select>
              <FieldError message={errors.preferredContact?.message} />
            </div>
          </div>
        </FormSection>

        <FormSection title={t('eligibility')}>
          <div className="space-y-4">
            <div>
              <Label htmlFor="isResident" required>
                {t('residentQuestion', { country: ELIGIBILITY_COUNTRY })}
              </Label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="yes"
                    className="rounded-full border-white/20 text-byd-red focus:ring-byd-red"
                    {...register('isResident')}
                  />
                  <span className="text-gray-300">{t('yes')}</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="no"
                    className="rounded-full border-white/20 text-byd-red focus:ring-byd-red"
                    {...register('isResident')}
                  />
                  <span className="text-gray-300">{t('no')}</span>
                </label>
              </div>
              <FieldError message={errors.isResident?.message} />
            </div>
            <div>
              <Label htmlFor="isAdult" required>{t('adultQuestion')}</Label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="yes"
                    className="rounded-full border-white/20 text-byd-red focus:ring-byd-red"
                    {...register('isAdult')}
                  />
                  <span className="text-gray-300">{t('yes')}</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="no"
                    className="rounded-full border-white/20 text-byd-red focus:ring-byd-red"
                    {...register('isAdult')}
                  />
                  <span className="text-gray-300">{t('no')}</span>
                </label>
              </div>
              <FieldError message={errors.isAdult?.message} />
            </div>
            <div>
              <Label htmlFor="previousPromotions">{t('previousPromotions')}</Label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="yes"
                    className="rounded-full border-white/20 text-byd-red focus:ring-byd-red"
                    {...register('previousPromotions')}
                  />
                  <span className="text-gray-300">{t('yes')}</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="no"
                    className="rounded-full border-white/20 text-byd-red focus:ring-byd-red"
                    {...register('previousPromotions')}
                  />
                  <span className="text-gray-300">{t('no')}</span>
                </label>
              </div>
            </div>
          </div>
        </FormSection>

        <FormSection title={t('vehiclePreferences')}>
          <div className="space-y-4">
            <div>
              <Label htmlFor="vehicleModel" required>{t('whichModel')}</Label>
              <select
                id="vehicleModel"
                className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-white focus:border-byd-red focus:outline-none focus:ring-1 focus:ring-byd-red"
                {...register('vehicleModel')}
              >
                <option value="">{t('selectOne')}</option>
                {(Object.entries(vehicleLabels) as [GiveawayFormData['vehicleModel'], string][]).map(
                  ([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  )
                )}
              </select>
              <FieldError message={errors.vehicleModel?.message} />
            </div>
            {vehicleModel === 'other' && (
              <div>
                <Label htmlFor="vehicleModelOther" required>{t('otherSpecify')}</Label>
                <input
                  id="vehicleModelOther"
                  type="text"
                  placeholder={t('modelPlaceholder')}
                  className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-white placeholder-gray-500 focus:border-byd-red focus:outline-none focus:ring-1 focus:ring-byd-red"
                  {...register('vehicleModelOther')}
                />
                <FieldError message={errors.vehicleModelOther?.message} />
              </div>
            )}
            <div>
              <Label htmlFor="ownsCar">{t('ownCar')}</Label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="yes"
                    className="rounded-full border-white/20 text-byd-red focus:ring-byd-red"
                    {...register('ownsCar')}
                  />
                  <span className="text-gray-300">{t('yes')}</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="no"
                    className="rounded-full border-white/20 text-byd-red focus:ring-byd-red"
                    {...register('ownsCar')}
                  />
                  <span className="text-gray-300">{t('no')}</span>
                </label>
              </div>
            </div>
            <div>
              <Label htmlFor="whyWin">{t('whyWin')}</Label>
              <textarea
                id="whyWin"
                rows={3}
                placeholder={t('whyWinPlaceholder')}
                maxLength={300}
                className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-white placeholder-gray-500 focus:border-byd-red focus:outline-none focus:ring-1 focus:ring-byd-red resize-none"
                {...register('whyWin')}
              />
              <FieldError message={errors.whyWin?.message} />
            </div>
          </div>
        </FormSection>

        <FormSection title={t('termsConditions')}>
          <p className="text-gray-400 text-sm mb-4">
            {t('termsParagraph')}
          </p>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="mt-1 rounded border-white/20 text-byd-red focus:ring-byd-red"
              {...register('agreeTerms')}
            />
            <span className="text-gray-300 text-sm">
              {t('termsCheckbox')}
            </span>
          </label>
          <FieldError message={errors.agreeTerms?.message} />
        </FormSection>

        <FormSection title={t('consentConfirmation')}>
          <div className="space-y-4">
            <div>
              <Label htmlFor="marketingConsent">{t('marketingConsent')}</Label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="yes"
                    className="rounded-full border-white/20 text-byd-red focus:ring-byd-red"
                    {...register('marketingConsent')}
                  />
                  <span className="text-gray-300">{t('yes')}</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="no"
                    className="rounded-full border-white/20 text-byd-red focus:ring-byd-red"
                    {...register('marketingConsent')}
                  />
                  <span className="text-gray-300">{t('no')}</span>
                </label>
              </div>
            </div>
            <div>
              <Label htmlFor="confirmAccurate" required>{t('confirmAccurate')}</Label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="yes"
                    className="rounded-full border-white/20 text-byd-red focus:ring-byd-red"
                    {...register('confirmAccurate')}
                  />
                  <span className="text-gray-300">{t('yes')}</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="no"
                    className="rounded-full border-white/20 text-byd-red focus:ring-byd-red"
                    {...register('confirmAccurate')}
                  />
                  <span className="text-gray-300">{t('no')}</span>
                </label>
              </div>
              <FieldError message={errors.confirmAccurate?.message} />
            </div>
          </div>
        </FormSection>

        {submitError && (
          <div className="rounded-lg bg-red-500/20 border border-red-500/30 px-4 py-3 text-red-400 text-sm">
            {submitError}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
          <p className="text-gray-500 text-xs">
            {t('requiredFieldsNote')}
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto rounded-lg bg-byd-red px-8 py-3 font-semibold text-white transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-byd-red focus:ring-offset-2 focus:ring-offset-byd-dark disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? t('submitting') : t('submitButton')}
          </button>
        </div>
      </form>

      {/* Hidden iframe for Formsubmit.co (no fetch = no CORS) */}
      <iframe
        name="formsubmit-iframe"
        title="Form submit"
        className="hidden"
        tabIndex={-1}
        aria-hidden
      />

      <SuccessModal
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
        title={t('successTitle')}
        message={t('successMessage')}
        closeLabel={t('close')}
      />
    </>
  )
}
