'use client'

import HomeHighlights from '@/components/home-highlights'
import HomeBottomMenu from '@/components/home-bottom-menu'
import ProductGallery from '@/components/product-gallery'
import PicturesCarousel from '@/components/pictures-carousel'
import { useLanguage } from '@/context/language-context'

export default function HomeBanner() {
  const { t } = useLanguage()

  return (
    <section className="relative flex min-h-screen flex-col">
      <div className="relative flex flex-1 pt-[calc(var(--site-header-height,84px))] pb-2">
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-4 lg:gap-6 items-start">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[rgb(77,0,77)]">{t('hero_title')}</h1>
              <p className="mt-1 text-sm text-black">
                {t('hero_desc_line1')}
                <br/>
                {t('hero_desc_line2')}
              </p>
              <p className="mt-1 italic font-semibold text-black">{t('hero_years_in_development')}</p>

              <div className="mt-3 md:w-fit  rounded-md bg-white/10 p-4 text-sm text-black leading-snug ring-1 ring-black/15 backdrop-blur-sm">
                <p>{t('hero_promo_line1')}</p>
                <p>{t('hero_promo_line2')}</p>
                <p>{t('hero_promo_line3')}</p>
                <p className="mt-2">{t('hero_promo_line4')}</p>
                <p>{t('hero_promo_line5')}</p>
                <p>{t('hero_promo_line6')}</p>
              </div>
            </div>

            <div className="relative flex justify-center md:justify-end items-center">
              <ProductGallery />
            </div>
          </div>

          <div className="mt-1">
            <HomeHighlights />
          </div>

          <div className="mt-5 mb-5">
            <HomeBottomMenu />
          </div>

          <div className="mt-5">
            <PicturesCarousel />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-black/20 to-transparent" />

      <div className="relative shrink-0 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-1.5">
        <div className="text-center text-[11px] text-black/70 border-t border-black/20 pt-1.5">
          <p>{t('footer_copyright')}</p>
        </div>
      </div>
    </section>
  )
}
