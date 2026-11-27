'use client'

import { useMemo, useState } from 'react'
import { PlainModal } from '@/components/ui/plain-modal'
import { PagerFooter } from '@/components/ui/pager-footer'
import { SlideSidebar } from '@/components/ui/slide-sidebar'
import { getAboutCompanySlides } from '@/components/about-company-slides'
import CapnoLearningSlidesModal from '@/components/capnolearning-slides-modal'
import { getCapnogoSlides, getCapnogoModuleSlides, getCapnogoSystemSlides } from '@/components/capnogo-slides'
import { getProductsSlides } from '@/components/products-slides'
import { useLanguage } from '@/context/language-context'

type HighlightKey = 'company' | 'capnolearning' | 'capnogo' | 'capnogo-modules' | 'capnogo-systems' | 'products'

const highlights: { key: HighlightKey; titleKey: string }[] = [
  { key: 'company', titleKey: 'highlight_company' },
  { key: 'capnolearning', titleKey: 'highlight_capnolearning' },
  { key: 'capnogo', titleKey: 'highlight_capnogo' },
  { key: 'capnogo-modules', titleKey: 'highlight_capnogo_modules' },
  { key: 'capnogo-systems', titleKey: 'highlight_capnogo_systems' },
  { key: 'products', titleKey: 'highlight_products' },
]

export default function HomeHighlights() {
  const { t, language } = useLanguage()

  const highlightTitle = (key: HighlightKey) => t(highlights.find((h) => h.key === key)!.titleKey)

  const capnogoSlides = useMemo(() => getCapnogoSlides(language), [language])
  const capnogoModuleSlides = useMemo(() => getCapnogoModuleSlides(language), [language])
  const capnogoSystemSlides = useMemo(() => getCapnogoSystemSlides(language), [language])
  const productsSlides = useMemo(() => getProductsSlides(language), [language])
  const [openModal, setOpenModal] = useState<HighlightKey | null>(null)
  const [companyIndex, setCompanyIndex] = useState(0)
  const [capnogoIndex, setCapnogoIndex] = useState(0)
  const [capnogoModuleIndex, setCapnogoModuleIndex] = useState(0)
  const [capnogoSystemIndex, setCapnogoSystemIndex] = useState(0)
  const [productsIndex, setProductsIndex] = useState(0)

  const aboutCompanySlides = useMemo(() => getAboutCompanySlides(language), [language])

  const closeModal = () => {
    setOpenModal(null)
    setCompanyIndex(0)
    setCapnogoIndex(0)
    setCapnogoModuleIndex(0)
    setCapnogoSystemIndex(0)
    setProductsIndex(0)
  }

  const ActiveCompanySlide = aboutCompanySlides[companyIndex].Component
  const ActiveCapnoGoSlide = capnogoSlides[capnogoIndex].Component
  const ActiveCapnoGoModuleSlide = capnogoModuleSlides[capnogoModuleIndex].Component
  const ActiveCapnoGoSystemSlide = capnogoSystemSlides[capnogoSystemIndex].Component
  const ActiveProductsSlide = productsSlides[productsIndex].Component

  return (
    <div>
      <p className="text-xl font-bold text-[rgb(77,0,77)] mb-2">{t('slide_shows')}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 items-stretch gap-2">
        {highlights.map((h) => (
          <button
            key={h.key}
            onClick={() => setOpenModal(h.key)}
            className="rounded-md bg-white/10 px-4 py-2.5 text-left font-semibold text-black shadow-lg ring-1 ring-white/15 backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/15 hover:shadow-xl cursor-pointer"
          >
            {t(h.titleKey)}
          </button>
        ))}
      </div>

      {openModal === 'capnolearning' && <CapnoLearningSlidesModal onClose={closeModal} />}

      <PlainModal
        open={openModal === 'capnogo'}
        onClose={closeModal}
        maxWidth="max-w-6xl"
        header={<p className="text-sm font-semibold text-black">{highlightTitle('capnogo')}</p>}
        sidebar={<SlideSidebar items={capnogoSlides} activeIndex={capnogoIndex} onSelect={setCapnogoIndex} titleOnly />}
        footer={
          <PagerFooter
            index={capnogoIndex}
            total={capnogoSlides.length}
            onPrev={() => setCapnogoIndex((i) => Math.max(0, i - 1))}
            onNext={() => setCapnogoIndex((i) => Math.min(capnogoSlides.length - 1, i + 1))}
          />
        }
      >
        <div key={capnogoSlides[capnogoIndex].id} className="-mx-6 -mt-6 animate-fadeIn">
          <ActiveCapnoGoSlide />
        </div>
      </PlainModal>

      <PlainModal
        open={openModal === 'capnogo-modules'}
        onClose={closeModal}
        maxWidth="max-w-6xl"
        header={<p className="text-sm font-semibold text-black">{highlightTitle('capnogo-modules')}</p>}
        sidebar={
          <SlideSidebar
            items={capnogoModuleSlides}
            activeIndex={capnogoModuleIndex}
            onSelect={setCapnogoModuleIndex}
            titleOnly
          />
        }
        footer={
          <PagerFooter
            index={capnogoModuleIndex}
            total={capnogoModuleSlides.length}
            onPrev={() => setCapnogoModuleIndex((i) => Math.max(0, i - 1))}
            onNext={() => setCapnogoModuleIndex((i) => Math.min(capnogoModuleSlides.length - 1, i + 1))}
          />
        }
      >
        <div key={capnogoModuleSlides[capnogoModuleIndex].id} className="-mx-6 -mt-6 animate-fadeIn">
          <ActiveCapnoGoModuleSlide />
        </div>
      </PlainModal>

      <PlainModal
        open={openModal === 'capnogo-systems'}
        onClose={closeModal}
        maxWidth="max-w-6xl"
        header={<p className="text-sm font-semibold text-black">{highlightTitle('capnogo-systems')}</p>}
        sidebar={
          <SlideSidebar
            items={capnogoSystemSlides}
            activeIndex={capnogoSystemIndex}
            onSelect={setCapnogoSystemIndex}
            titleOnly
          />
        }
        footer={
          <PagerFooter
            index={capnogoSystemIndex}
            total={capnogoSystemSlides.length}
            onPrev={() => setCapnogoSystemIndex((i) => Math.max(0, i - 1))}
            onNext={() => setCapnogoSystemIndex((i) => Math.min(capnogoSystemSlides.length - 1, i + 1))}
          />
        }
      >
        <div key={capnogoSystemSlides[capnogoSystemIndex].id} className="-mx-6 -mt-6 animate-fadeIn">
          <ActiveCapnoGoSystemSlide />
        </div>
      </PlainModal>

      <PlainModal
        open={openModal === 'products'}
        onClose={closeModal}
        maxWidth="max-w-6xl"
        header={<p className="text-sm font-semibold text-black">{highlightTitle('products')}</p>}
        sidebar={<SlideSidebar items={productsSlides} activeIndex={productsIndex} onSelect={setProductsIndex} titleOnly />}
        footer={
          <PagerFooter
            index={productsIndex}
            total={productsSlides.length}
            onPrev={() => setProductsIndex((i) => Math.max(0, i - 1))}
            onNext={() => setProductsIndex((i) => Math.min(productsSlides.length - 1, i + 1))}
          />
        }
      >
        <div key={productsSlides[productsIndex].id} className="-mx-6 -mt-6 animate-fadeIn">
          <ActiveProductsSlide />
        </div>
      </PlainModal>

      <PlainModal
        open={openModal === 'company'}
        onClose={closeModal}
        maxWidth="max-w-6xl"
        header={<p className="text-sm font-semibold text-black">{highlightTitle('company')}</p>}
        sidebar={
          <SlideSidebar
            items={aboutCompanySlides}
            activeIndex={companyIndex}
            onSelect={setCompanyIndex}
            titleOnly
            maxHeightClass="max-h-60"
          />
        }
        footer={
          <PagerFooter
            index={companyIndex}
            total={aboutCompanySlides.length}
            onPrev={() => setCompanyIndex((i) => Math.max(0, i - 1))}
            onNext={() => setCompanyIndex((i) => Math.min(aboutCompanySlides.length - 1, i + 1))}
          />
        }
      >
        <div key={aboutCompanySlides[companyIndex].id} className="-mx-6 -mt-6 animate-fadeIn">
          <ActiveCompanySlide />
        </div>
      </PlainModal>
    </div>
  )
}
