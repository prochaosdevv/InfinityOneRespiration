'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { PlainModal } from '@/components/ui/plain-modal'
import { PagerFooter } from '@/components/ui/pager-footer'
import { SlideSidebar } from '@/components/ui/slide-sidebar'
import { VideoModal } from '@/components/ui/video-modal'
import { createInterviewSlides } from '@/components/interview-slides'
import { getQuickAnswerSlides } from '@/components/quick-answers-slides'
import { useLanguage } from '@/context/language-context'
import { Mic } from 'lucide-react'

const PILL_BUTTON_CLASS =
  'rounded-md bg-white/10 px-4 py-2.5 text-left font-semibold text-black shadow-lg ring-1 ring-white/15 backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/15 hover:shadow-xl cursor-pointer'

type BottomMenuKey = 'interviews' | 'quick-answers' | 'podcasts'

export default function HomeBottomMenu() {
  const { t, language } = useLanguage()
  const [openModal, setOpenModal] = useState<BottomMenuKey | null>(null)
  const [interviewIndex, setInterviewIndex] = useState(0)
  const [quickAnswerIndex, setQuickAnswerIndex] = useState(0)
  const [activeVideo, setActiveVideo] = useState<{ title: string; url: string } | null>(null)

  const interviewSlides = useMemo(
    () => createInterviewSlides(language, (title, url) => setActiveVideo({ title, url })),
    [language]
  )
  const quickAnswerSlides = useMemo(() => getQuickAnswerSlides(language), [language])

  const closeModal = () => {
    setOpenModal(null)
    setInterviewIndex(0)
    setQuickAnswerIndex(0)
  }

  const ActiveInterviewSlide = interviewSlides[interviewIndex].Component
  const ActiveQuickAnswerSlide = quickAnswerSlides[quickAnswerIndex].Component

  return (
    <div className="flex flex-col sm:flex-row items-center lg:items-end justify-between gap-2 pb-1 border-t border-black/20 pt-2">
      <div className="flex items-center gap-2">
        <button
          onClick={() => setOpenModal('quick-answers')}
          className={PILL_BUTTON_CLASS}
        >
          {t('common_questions')}
        </button>
        <Link href="/testimonials" className={PILL_BUTTON_CLASS}>
          {t('testimonials')}
        </Link>
        <button
          onClick={() => setOpenModal('interviews')}
          className={PILL_BUTTON_CLASS}
        >
          {t('interviews')}
        </button>
      </div>

      <button
        onClick={() => setOpenModal('podcasts')}
        className="font-semibold text-[rgb(77,0,77)] text-lg hover:text-[rgb(77,0,77)]/80 transition cursor-pointer border-b border-black/20 pb-2"
      >
        <p className="text-sm font-semibold text-black">
          {t('podcast_label')}{' '}
          <a
            href="https://www.thebsj.org/breathing-science-inc-podcasts"
            target="_blank"
            rel="noopener noreferrer"
            className="neon-text-flash"
          >
            <Mic className="size-3.5" /> {t('on_the_air')}
          </a>
        </p>
      </button>

      <PlainModal
        open={openModal === 'interviews'}
        onClose={closeModal}
        maxWidth="max-w-6xl"
        header={<p className="text-sm font-semibold text-black">{t('interviews')}</p>}
        sidebar={<SlideSidebar items={interviewSlides} activeIndex={interviewIndex} onSelect={setInterviewIndex} titleOnly />}
        footer={
          <PagerFooter
            index={interviewIndex}
            total={interviewSlides.length}
            onPrev={() => setInterviewIndex((i) => Math.max(0, i - 1))}
            onNext={() => setInterviewIndex((i) => Math.min(interviewSlides.length - 1, i + 1))}
          />
        }
      >
        <div key={interviewSlides[interviewIndex].id} className="-mx-6 -mt-6 animate-fadeIn">
          <ActiveInterviewSlide />
        </div>
      </PlainModal>

      <PlainModal
        open={openModal === 'quick-answers'}
        onClose={closeModal}
        maxWidth="max-w-6xl"
        header={<p className="text-sm font-semibold text-black">{t('quick_answers')}</p>}
        sidebar={
          <SlideSidebar
            items={quickAnswerSlides}
            activeIndex={quickAnswerIndex}
            onSelect={setQuickAnswerIndex}
            titleOnly
          />
        }
        footer={
          <PagerFooter
            index={quickAnswerIndex}
            total={quickAnswerSlides.length}
            onPrev={() => setQuickAnswerIndex((i) => Math.max(0, i - 1))}
            onNext={() => setQuickAnswerIndex((i) => Math.min(quickAnswerSlides.length - 1, i + 1))}
          />
        }
      >
        <div key={quickAnswerSlides[quickAnswerIndex].id} className="-mx-6 -mt-6 animate-fadeIn">
          <ActiveQuickAnswerSlide />
        </div>
      </PlainModal>

      <PlainModal
        open={openModal === 'podcasts'}
        onClose={closeModal}
        maxWidth="max-w-2xl"
        header={
          <p className="text-sm font-semibold text-black">
            {t('podcast_label')}{' '}
            <a
              href="https://www.thebsj.org/breathing-science-inc-podcasts"
              target="_blank"
              rel="noopener noreferrer"
              className="neon-text-flash"
            >
              <Mic className="size-3.5" /> {t('on_the_air')}
            </a>
          </p>
        }
      >
        <p className="pb-1.5 text-sm font-semibold leading-5 text-left">
          {t('podcast_subscribe')}
        </p>

        <p className="pb-1.5 text-sm leading-5 text-left">
          {t('podcast_description')}
        </p>

        <p className="pb-2 text-sm leading-5 text-left">
          {t('podcast_schedule')}
        </p>
      </PlainModal>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  )
}
