'use client'

import { useState } from 'react'
import Image from 'next/image'

const galleryImages = [
  { src: '/capno_img_1.png', alt: 'The CapnoGO Headset, angle 1', fit: 'cover' as const, bg: 'bg-white/40', logo: false },
  { src: '/capno_img_2.png', alt: 'The CapnoGO Headset, angle 2', fit: 'cover' as const, bg: 'bg-white/40', logo: false },
  { src: '/2.png', alt: 'The CapnoGO Headset', fit: 'cover' as const, bg: 'bg-[#ceccca]', logo: true },
  { src: '/image_2.png', alt: 'Women wearing CapnoGO Headset', fit: 'cover' as const, bg: 'bg-[#ceccca]', logo: true },
  { src: '/image_4.png', alt: 'Man wearing CapnoGO Headset', fit: 'cover' as const, bg: 'bg-[#ceccca]', logo: true },
]

interface ProductGalleryProps {
  maxWidthClassName?: string
  mainAspectClassName?: string
}

export default function ProductGallery({
  maxWidthClassName = 'sm:max-w-md md:max-w-xl lg:max-w-2xl',
  mainAspectClassName = 'aspect-[16/10]',
}: ProductGalleryProps) {
  const [active, setActive] = useState(0)

  return (
    <div className={`flex w-full flex-col sm:flex-row gap-2.5 sm:gap-3 ${maxWidthClassName}`}>
      <div className="order-2 flex shrink-0 flex-row justify-center gap-2.5 sm:order-1 sm:flex-col sm:justify-start">
        {galleryImages.map((img, idx) => (
          <button
            key={img.src}
            onClick={() => setActive(idx)}
            aria-label={`Show ${img.alt}`}
            className={`relative aspect-[16/9] w-16 sm:w-20 lg:w-24 sm:shrink-0 overflow-hidden rounded-md ${img.bg} ring-2 transition cursor-pointer ${
              active === idx ? 'ring-[var(--teal,rgb(77,0,77))]' : 'ring-black/10 hover:ring-black/30'
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className={img.fit === 'cover' ? 'object-cover' : 'object-contain'}
            />
          </button>
        ))}
      </div>

      <div
        className={`order-1 relative ${mainAspectClassName} min-w-0 flex-1 overflow-hidden rounded-lg ${galleryImages[active].bg} ring-2 ring-black/10 sm:order-2`}
      >
        <Image
          key={galleryImages[active].src}
          src={galleryImages[active].src}
          alt={galleryImages[active].alt}
          fill
          priority
          className={`animate-fadeIn ${galleryImages[active].fit === 'cover' ? 'object-cover' : 'object-contain p-10'}`}
        />
        {/* {galleryImages[active].logo && (
          <Image
            src="/logo_nobg.png"
            alt="CapnoGO logo"
            width={120}
            height={28}
            className="absolute bottom-1 right-1 h-7 w-[40%] object-contain"
          />
        )} */}
      </div>
    </div>
  )
}
