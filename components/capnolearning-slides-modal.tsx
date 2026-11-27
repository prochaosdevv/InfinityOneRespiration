'use client'

import { useMemo, useState } from 'react'
import { getCapnolearningSlides } from '@/components/capnolearning-slides'
import { PagerFooter } from '@/components/ui/pager-footer'
import { PlainModal } from '@/components/ui/plain-modal'
import { SlideSidebar } from '@/components/ui/slide-sidebar'
import { useLanguage } from '@/context/language-context'

export default function CapnoLearningSlidesModal({ onClose }: { onClose: () => void }) {
  const { t, language } = useLanguage()
  const capnolearningSlides = useMemo(() => getCapnolearningSlides(language), [language])
  const [capnolearningIndex, setCapnolearningIndex] = useState(0)
  const ActiveCapnoLearningSlide = capnolearningSlides[capnolearningIndex].Component

  return (
    <PlainModal
      open
      onClose={onClose}
      maxWidth="max-w-6xl"
      header={<p className="text-sm font-semibold text-black">{t('highlight_capnolearning')}</p>}
      sidebar={
        <SlideSidebar
          items={capnolearningSlides}
          activeIndex={capnolearningIndex}
          onSelect={setCapnolearningIndex}
          titleOnly
        />
      }
      footer={
        <PagerFooter
          index={capnolearningIndex}
          total={capnolearningSlides.length}
          onPrev={() => setCapnolearningIndex((i) => Math.max(0, i - 1))}
          onNext={() => setCapnolearningIndex((i) => Math.min(capnolearningSlides.length - 1, i + 1))}
        />
      }
    >
      <div key={capnolearningSlides[capnolearningIndex].id} className="-mx-6 -mt-6 animate-fadeIn">
        <ActiveCapnoLearningSlide />
      </div>
    </PlainModal>
  )
}
