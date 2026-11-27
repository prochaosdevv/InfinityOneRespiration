'use client'

import { useLanguage } from '@/context/language-context'

const offices = [
  { nameKey: 'contact_office_corporate', locationKey: 'contact_office_corporate_location' },
  { nameKey: 'contact_office_santafe', locationKey: 'contact_office_santafe_location' },
]

const emails = [
  { labelKey: 'contact_email_customer_support', email: 'admin@betterphysiology.com' },
  { labelKey: 'contact_email_technical_support', email: 'tech@betterphysiology.com' },
  { labelKey: 'contact_email_sales', email: 'instruments@betterphysiology.com' },
  { labelKey: 'contact_email_breathing_learning', email: 'sr@bp.edu' },
  { labelKey: 'contact_email_professional_education', email: 'education@bp.edu' },
]

export default function ContactContent() {
  const { t } = useLanguage()

  return (
    <div className="md:mb-20">


      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="space-y-6">
          {offices.map((o) => (
            <div key={o.nameKey}>
              <p className="font-bold text-gray-900">{t(o.nameKey)}</p>
              <p className="text-gray-700">{t(o.locationKey)}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <p className="text-gray-700">
            {t('contact_choose_option')}{' '}
            <a href="tel:+18008509795" className="font-semibold text-black hover:underline">
              +1.800.850.9795
            </a>
          </p>
          {emails.map((e) => (
            <p key={e.email} className="text-gray-700">
              {t(e.labelKey)}:{' '}
              <a href={`mailto:${e.email}`} className="font-semibold text-black hover:underline">
                {e.email}
              </a>
            </p>
          ))}
          <p className="text-gray-700">{t('contact_fax')} +1.505.213.0351</p>
        </div>
      </div>
    </div>
  )
}
