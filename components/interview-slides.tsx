import type { Language } from '@/context/language-context'
import it from '@/data/translations/interview-slides/it'
import es from '@/data/translations/interview-slides/es'
import fr from '@/data/translations/interview-slides/fr'
import de from '@/data/translations/interview-slides/de'
import pt from '@/data/translations/interview-slides/pt'
import ptBR from '@/data/translations/interview-slides/pt-BR'
import nl from '@/data/translations/interview-slides/nl'
import pl from '@/data/translations/interview-slides/pl'
import ru from '@/data/translations/interview-slides/ru'
import ja from '@/data/translations/interview-slides/ja'
import zhHans from '@/data/translations/interview-slides/zh-Hans'
import zhHant from '@/data/translations/interview-slides/zh-Hant'
import ko from '@/data/translations/interview-slides/ko'
import ar from '@/data/translations/interview-slides/ar'
import he from '@/data/translations/interview-slides/he'
import tr from '@/data/translations/interview-slides/tr'
import th from '@/data/translations/interview-slides/th'
import vi from '@/data/translations/interview-slides/vi'
import id from '@/data/translations/interview-slides/id'
import fil from '@/data/translations/interview-slides/fil'
import sv from '@/data/translations/interview-slides/sv'
import no from '@/data/translations/interview-slides/no'
import da from '@/data/translations/interview-slides/da'
import fi from '@/data/translations/interview-slides/fi'
import cs from '@/data/translations/interview-slides/cs'
import hu from '@/data/translations/interview-slides/hu'
import ro from '@/data/translations/interview-slides/ro'
import bg from '@/data/translations/interview-slides/bg'
import hr from '@/data/translations/interview-slides/hr'
import el from '@/data/translations/interview-slides/el'
import sk from '@/data/translations/interview-slides/sk'
import sl from '@/data/translations/interview-slides/sl'

// Video URLs never change with language — only the surrounding descriptive
// text (headings, intros, clip captions, button labels) is translatable.
export interface InterviewClipMeta {
  title: string
  duration: string
}

export interface InterviewMercolaContent {
  label: string
  heading: string
  intro: string
  /** Same length/order as mercolaClipUrls below. */
  clips: InterviewClipMeta[]
}

export interface InterviewSingleContent {
  label: string
  title: string
  description: string
}

export interface InterviewSlidesContent {
  /** Label of the "watch this clip" call-to-action button. */
  watchCta: string
  mercola: InterviewMercolaContent
  sandyAbrams: InterviewSingleContent
  deniseCampbell: InterviewSingleContent
}

export type InterviewSlidesOverrides = Partial<InterviewSlidesContent>

const mercolaClipUrls: string[] = [
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip1+-+Dr+Mercola+introduces+Dr+Litchfield.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip2+-+Dr+Mercola+-+CO2+is+vital+to+good+health+.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip3+-+Dr+Mercola+-+CO2+is+a+critical+missing+link.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip4+-+Dr+Mercola+-+Capnolearning+Technology.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip5+-+Dr+Litchfield+-+Breathing+Habit+Triggers.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip6+-+Dr+Mercola+and+Dr+Litchfield+talk+about+the+CapnoTrainer.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip7+-+Dr+Litchfield+explains+symptom+misinterpretations.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip8+-+Dr+Litchfield+and+Dr+Mercola+discuss+the+role+of+trust+in+breathing.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip9+-+Dr+Mercola+-+The+CapnoTrainer+and+my+bad+breathing+habit.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip10+-+Dr+Litchfield+-+Mechanical+vs+behavioral+explanations+of+breathing+technique+outcomes.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip11+-+Dr+Mercola+and+Dr+Litchfield+discuss+Buteyko+Breathing.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip12+-+Dr+Mercola+hypocapnia+is+a+very+serious+issue.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip13+-+Dr+Mercola+introduces+breathing+behavioral+analysis.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip14+-+Dr+Litchfield+describes+breathing+behavioral+analysis.mp4',
  'https://better-physiology-videos.s3.amazonaws.com/marcola-interviews/clip15+-+Dr+Litchfield+-+Physiology+is+a+learning+system.mp4',
]

const sandyAbramsUrl = 'https://better-physiology-videos.s3.amazonaws.com/Interview-with-Sandy-Abrams-Nov-8-2021.mp4'
const deniseCampbellUrl = 'https://better-physiology-videos.s3.amazonaws.com/Denise-Campbell-2-cases.mp4'

// English is the base/fallback content for every language. Per-language
// overrides live in data/translations/interview-slides/*.tsx.
const EN_INTERVIEW_CONTENT: InterviewSlidesContent = {
  watchCta: 'Click here to watch',
  mercola: {
    label: 'Dr. Mercola interviews Dr. Litchfield',
    heading: 'Dr. Mercola interviews Dr. Litchfield',
    intro:
      'Choose and view short clips of Dr. Litchfield being interviewed by Dr. Mercola. Click on a clip name to watch it.',
    clips: [
      { title: 'Dr Mercola introduces Dr Litchfield', duration: '58 sec' },
      { title: 'Dr Mercola - CO₂ is vital to good health', duration: '58 sec' },
      { title: 'Dr Mercola - CO₂ is a critical missing link', duration: '1 min 43 sec' },
      { title: 'Dr Mercola - Capnolearning Technology', duration: '42 sec' },
      { title: 'Dr Litchfield - Breathing Habit Triggers', duration: '2 min 20 sec' },
      { title: 'Dr Mercola and Dr Litchfield talk about the CapnoTrainer', duration: '3 min 05 sec' },
      { title: 'Dr Litchfield explains symptom misinterpretations', duration: '24 sec' },
      { title: 'Dr Litchfield and Dr Mercola discuss the role of trust in breathing', duration: '2 min 06 sec' },
      { title: 'Dr Mercola - The CapnoTrainer and my bad breathing habit', duration: '1 min 24 sec' },
      {
        title: 'Dr Litchfield - Mechanical vs behavioral explanations of breathing technique outcomes',
        duration: '58 sec',
      },
      { title: 'Dr Mercola and Dr Litchfield discuss Buteyko Breathing', duration: '6 min 18 sec' },
      { title: 'Dr Mercola hypocapnia is a very serious issue', duration: '24 sec' },
      { title: 'Dr Mercola introduces breathing behavioral analysis', duration: '1 min 36 sec' },
      { title: 'Dr Litchfield describes breathing behavioral analysis', duration: '6 min 32 sec' },
      { title: 'Dr Litchfield - Physiology is a learning system', duration: '1 min 11 sec' },
    ],
  },
  sandyAbrams: {
    label: 'Sandy Abrams interviews Dr. Litchfield',
    title: 'Sandy Abrams interviews Dr. Litchfield',
    description:
      'An interview with Peter Litchfield and Sandy Abrams regarding breathing misconceptions, myths, and pseudoscience.',
  },
  deniseCampbell: {
    label: 'Dr. Litchfield interviews Denise Campbell',
    title: 'Dr. Litchfield interviews Denise Campbell',
    description:
      'An interview with Peter Litchfield and Denise Campbell regarding a breathing behavior analysis of two clients.',
  },
}

// Per-language overrides — a language only needs to supply the top-level
// keys it has translated; anything missing falls back to English
// automatically via getInterviewContent()/createInterviewSlides().
const TRANSLATED_INTERVIEW_CONTENT: Partial<Record<Language, InterviewSlidesOverrides>> = {
  it,
  es,
  fr,
  de,
  pt,
  'pt-BR': ptBR,
  nl,
  pl,
  ru,
  ja,
  'zh-Hans': zhHans,
  'zh-Hant': zhHant,
  ko,
  ar,
  he,
  tr,
  th,
  vi,
  id,
  fil,
  sv,
  no,
  da,
  fi,
  cs,
  hu,
  ro,
  bg,
  hr,
  el,
  sk,
  sl,
}

function getInterviewContent(language: Language): InterviewSlidesContent {
  const overrides = TRANSLATED_INTERVIEW_CONTENT[language]
  if (!overrides) return EN_INTERVIEW_CONTENT
  return { ...EN_INTERVIEW_CONTENT, ...overrides }
}

type PlayHandler = (title: string, url: string) => void

function ClipListSlide({ content, onPlay }: { content: InterviewMercolaContent; onPlay: PlayHandler }) {
  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-2xl font-bold text-black mb-4 text-center">{content.heading}</h2>
      <p className="text-gray-700 leading-relaxed mb-6">{content.intro}</p>
      <ol className="space-y-2">
        {mercolaClipUrls.map((url, i) => {
          const clip = content.clips[i]
          return (
            <li key={url} className="text-gray-700 leading-relaxed">
              {i + 1}){' '}
              <button
                onClick={() => onPlay(clip.title, url)}
                className="text-black font-semibold underline hover:no-underline cursor-pointer"
              >
                {clip.title}
              </button>{' '}
              <span className="text-gray-500">({clip.duration})</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function SingleInterviewSlide({
  content,
  url,
  watchCta,
  onPlay,
}: {
  content: InterviewSingleContent
  url: string
  watchCta: string
  onPlay: PlayHandler
}) {
  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-2xl font-bold text-black mb-4 text-center">{content.title}</h2>
      <p className="text-gray-700 leading-relaxed">
        {content.description}{' '}
        <button
          onClick={() => onPlay(content.title, url)}
          className="text-black font-semibold underline hover:no-underline cursor-pointer"
        >
          {watchCta}
        </button>
        .
      </p>
    </div>
  )
}

export interface InterviewSlide {
  id: string
  label: string
  Component: () => React.ReactElement
}

export function createInterviewSlides(language: Language, onPlay: PlayHandler): InterviewSlide[] {
  const content = getInterviewContent(language)

  return [
    {
      id: 'mercola',
      label: content.mercola.label,
      Component: () => <ClipListSlide content={content.mercola} onPlay={onPlay} />,
    },
    {
      id: 'sandy-abrams',
      label: content.sandyAbrams.label,
      Component: () => (
        <SingleInterviewSlide
          content={content.sandyAbrams}
          url={sandyAbramsUrl}
          watchCta={content.watchCta}
          onPlay={onPlay}
        />
      ),
    },
    {
      id: 'denise-campbell',
      label: content.deniseCampbell.label,
      Component: () => (
        <SingleInterviewSlide
          content={content.deniseCampbell}
          url={deniseCampbellUrl}
          watchCta={content.watchCta}
          onPlay={onPlay}
        />
      ),
    },
  ]
}
