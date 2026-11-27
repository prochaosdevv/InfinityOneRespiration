'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useLanguage } from '@/context/language-context'

const pictures = [
  { src: '/pictures/01_Music.png', label: 'Music' },
  { src: '/pictures/02_Theatre.png', label: 'Theatre' },
  { src: '/pictures/03_Athletics.png', label: 'Athletics' },
  { src: '/pictures/04_Race_Car_Driving.png', label: 'Race Car Driving' },
  { src: '/pictures/05_Piloting.png', label: 'Piloting' },
  { src: '/pictures/06_Test_Taking.png', label: 'Test Taking' },
  { src: '/pictures/07_Public_Speaking.png', label: 'Public Speaking' },
  { src: '/pictures/08_Socializing.png', label: 'Socializing' },
  { src: '/pictures/09_Learning.png', label: 'Learning' },
  { src: '/pictures/10_Professional.png', label: 'Professional' },
  { src: '/pictures/11_Interviewing.png', label: 'Interviewing' },
  { src: '/pictures/12_Gaming_Esports.png', label: 'Gaming / Esports' },
  { src: '/pictures/13_Teaching.png', label: 'Teaching' },
  { src: '/pictures/14_Creative_Work.png', label: 'Creative Work' },
  { src: '/pictures/15_High_Stakes_Decision_Making.png', label: 'High-Stakes Decision Making' },
  { src: '/pictures/16_Pregnancy_.png', label: 'Pregnancy' },
]

const GAP_PX = 12 // matches Tailwind's gap-3
const SPEED_PX_PER_SEC = 40
const NUDGE_DURATION_MS = 400

const BREAKPOINTS = [
  { minWidth: 1024, count: 5 },
  { minWidth: 768, count: 4 },
  { minWidth: 640, count: 3 },
  { minWidth: 0, count: 2 },
]

const SIZE_SCALE = 0.8 // shrinks picture size by 30%

function getItemsPerView(width: number) {
  return BREAKPOINTS.find((b) => width >= b.minWidth)!.count
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

function PictureItem({
  pic,
  width,
}: {
  pic: { src: string; label: string }
  width: number
}) {
  return (
    <div className="min-w-0 flex-none" style={{ width: width || undefined }}>
      <div className="relative aspect-[325/292] w-full overflow-hidden rounded-md bg-white/40">
        <Image
          src={pic.src}
          alt={pic.label}
          fill
          sizes="230px"
          className="object-cover pointer-events-none"
          draggable={false}
        />
      </div>
    </div>
  )
}

export default function PicturesCarousel() {
  const { t } = useLanguage()
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const firstSetRef = useRef<HTMLDivElement>(null)
  const positionRef = useRef(0)
  const shiftRef = useRef(0)

  const isPlayingRef = useRef(true)
  const hoverRef = useRef(false)
  const draggingRef = useRef(false)
  const tweeningRef = useRef(false)
  const dragStateRef = useRef<{ startX: number; startPos: number } | null>(null)

  const [itemWidth, setItemWidth] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isDragging, setIsDragging] = useState(false)

  useEffect(() => {
    isPlayingRef.current = isPlaying
  }, [isPlaying])

  useEffect(() => {
    const recompute = () => {
      const containerWidth = containerRef.current?.clientWidth ?? 0
      const itemsPerView = getItemsPerView(window.innerWidth)
      const width = (containerWidth - GAP_PX * (itemsPerView - 1)) / itemsPerView
      setItemWidth(width * SIZE_SCALE)
    }

    recompute()

    const resizeObserver = new ResizeObserver(recompute)
    if (containerRef.current) resizeObserver.observe(containerRef.current)
    window.addEventListener('resize', recompute)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', recompute)
    }
  }, [])

  const wrapPosition = () => {
    if (shiftRef.current > 0) {
      positionRef.current =
        ((positionRef.current % shiftRef.current) + shiftRef.current) % shiftRef.current
    }
  }

  const applyTransform = () => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${positionRef.current}px)`
    }
  }

  useEffect(() => {
    const measureShift = () => {
      if (firstSetRef.current) {
        shiftRef.current = firstSetRef.current.getBoundingClientRect().width + GAP_PX
      }
    }
    measureShift()

    let frameId: number
    let lastTime = performance.now()

    const step = (time: number) => {
      const dt = time - lastTime
      lastTime = time
      const shouldAutoPlay =
        isPlayingRef.current && !hoverRef.current && !draggingRef.current && !tweeningRef.current
      if (shouldAutoPlay && shiftRef.current > 0) {
        positionRef.current += (SPEED_PX_PER_SEC * dt) / 1000
        wrapPosition()
        applyTransform()
      }
      frameId = requestAnimationFrame(step)
    }
    frameId = requestAnimationFrame(step)

    return () => cancelAnimationFrame(frameId)
  }, [itemWidth])

  const nudge = (dir: 1 | -1) => {
    const step = itemWidth + GAP_PX
    if (step <= 0 || shiftRef.current <= 0 || tweeningRef.current) return

    tweeningRef.current = true
    const startPos = positionRef.current
    const endPos = startPos + dir * step
    const startTime = performance.now()

    const animate = (time: number) => {
      const t = Math.min((time - startTime) / NUDGE_DURATION_MS, 1)
      positionRef.current = startPos + (endPos - startPos) * easeOutCubic(t)
      wrapPosition()
      applyTransform()
      if (t < 1) {
        requestAnimationFrame(animate)
      } else {
        tweeningRef.current = false
      }
    }
    requestAnimationFrame(animate)
  }

  const onPointerDown = (e: React.PointerEvent) => {
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    draggingRef.current = true
    setIsDragging(true)
    dragStateRef.current = { startX: e.clientX, startPos: positionRef.current }
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragStateRef.current) return
    const delta = e.clientX - dragStateRef.current.startX
    positionRef.current = dragStateRef.current.startPos - delta
    wrapPosition()
    applyTransform()
  }

  const endDrag = () => {
    draggingRef.current = false
    dragStateRef.current = null
    setIsDragging(false)
  }

  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <p className="text-xl font-bold text-[rgb(77,0,77)] pb-1">{t('applications')}</p>
        <div className="flex gap-1.5">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="rounded-full bg-white p-1 shadow-md ring-1 ring-black/10 transition hover:bg-gray-50 cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="size-4 text-black" />
            ) : (
              <Play className="size-4 text-black" />
            )}
          </button>
          <button
            onClick={() => nudge(-1)}
            aria-label="Previous"
            className="rounded-full bg-white p-1 shadow-md ring-1 ring-black/10 transition hover:bg-gray-50 cursor-pointer"
          >
            <ChevronLeft className="size-4 text-black" />
          </button>
          <button
            onClick={() => nudge(1)}
            aria-label="Next"
            className="rounded-full bg-white p-1 shadow-md ring-1 ring-black/10 transition hover:bg-gray-50 cursor-pointer"
          >
            <ChevronRight className="size-4 text-black" />
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className={`overflow-hidden select-none touch-pan-y ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseEnter={() => {
          hoverRef.current = true
        }}
        onMouseLeave={() => {
          hoverRef.current = false
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={trackRef} className="flex gap-3 will-change-transform">
          <div ref={firstSetRef} className="flex gap-3">
            {pictures.map((pic) => (
              <PictureItem key={`a-${pic.src}`} pic={pic} width={itemWidth} />
            ))}
          </div>
          <div className="flex gap-3" aria-hidden="true">
            {pictures.map((pic) => (
              <PictureItem key={`b-${pic.src}`} pic={pic} width={itemWidth} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
