import type { Language } from '@/context/language-context'
import {
  TextSlide,
  JournalCitation,
  type CapnoLearningSlideId,
  type CapnoLearningSlideData,
  type CapnoLearningSlideOverrides,
} from '@/data/translations/capnolearning-slides/_shared'
import it from '@/data/translations/capnolearning-slides/it'
import es from '@/data/translations/capnolearning-slides/es'
import fr from '@/data/translations/capnolearning-slides/fr'
import de from '@/data/translations/capnolearning-slides/de'
import pt from '@/data/translations/capnolearning-slides/pt'
import ptBR from '@/data/translations/capnolearning-slides/pt-BR'
import nl from '@/data/translations/capnolearning-slides/nl'
import pl from '@/data/translations/capnolearning-slides/pl'
import ru from '@/data/translations/capnolearning-slides/ru'
import ja from '@/data/translations/capnolearning-slides/ja'
import zhHans from '@/data/translations/capnolearning-slides/zh-Hans'
import zhHant from '@/data/translations/capnolearning-slides/zh-Hant'
import ko from '@/data/translations/capnolearning-slides/ko'
import ar from '@/data/translations/capnolearning-slides/ar'
import he from '@/data/translations/capnolearning-slides/he'
import tr from '@/data/translations/capnolearning-slides/tr'
import th from '@/data/translations/capnolearning-slides/th'
import vi from '@/data/translations/capnolearning-slides/vi'
import id from '@/data/translations/capnolearning-slides/id'
import fil from '@/data/translations/capnolearning-slides/fil'
import sv from '@/data/translations/capnolearning-slides/sv'
import no from '@/data/translations/capnolearning-slides/no'
import da from '@/data/translations/capnolearning-slides/da'
import fi from '@/data/translations/capnolearning-slides/fi'
import cs from '@/data/translations/capnolearning-slides/cs'
import hu from '@/data/translations/capnolearning-slides/hu'
import ro from '@/data/translations/capnolearning-slides/ro'
import bg from '@/data/translations/capnolearning-slides/bg'
import hr from '@/data/translations/capnolearning-slides/hr'
import el from '@/data/translations/capnolearning-slides/el'
import sk from '@/data/translations/capnolearning-slides/sk'
import sl from '@/data/translations/capnolearning-slides/sl'

const hypocapniaEffects: [string, string][] = [
  ['Abdominal', 'nausea, vomiting, cramping, bloating'],
  ['Autonomic-stress', 'acute fatigue, chronic fatigue, headache, muscle pain, weakness'],
  ['Cardiovascular', 'palpitations, tachycardia, arrhythmias, angina symptoms, ECG abnormalities'],
  ['Cognitive', 'attention deficit, learning deficits, poor memory, brain fog, inability to think'],
  ['Consciousness', 'dissociation, state change, dizziness, fainting, confusion, hallucinations'],
  ['Emotional', 'anxiety, anger, fear, panic, phobia, apprehension, worry, crying, low mood'],
  ['Movement', 'diminished coordination, reaction time, balance, perceptual judgment'],
  ['Performance', 'sleep apnea, insomnia, anxiety, rehearsal, focus, endurance, muscle function, fatigue, pain'],
  ['Peripheral', 'tingling, numbness, trembling, twitching, shivering, coldness, sweatiness'],
  ['Psychological', 'shifts in personality, self-esteem, memory, emotion, thought'],
  ['Respiratory', 'shortness of breath, airway resistance, bronchial constriction, asthma symptoms'],
  ['Sensory', 'blurred vision, sound seems distant, reduced pain threshold, dishabituation, dry mouth'],
  ['Skeletal muscles', 'tetany, hyperreflexia, spasm, weakness, fatigue, pain, difficulty swallowing'],
  ['Smooth muscles', 'cerebral, coronary, bronchial, gut, ocular, splanchnic, and placental vasoconstriction'],
]

// English is the base/fallback content for every language. Per-language
// overrides live in data/translations/capnolearning-slides/*.tsx — a
// language only needs to supply the slide ids it has translated; anything
// missing falls back to English automatically via getCapnolearningSlides().
const EN_CAPNOLEARNING_SLIDES: Record<CapnoLearningSlideId, CapnoLearningSlideData> = {
  'breathing-behavior': {
    label: 'Breathing Behavior',
    body: (
      <TextSlide
        title="Breathing Behavior"
        paragraphs={[
          'Breathing is a much bigger subject than you might have ever imagined. It is about much more than simple mechanics, which are good or not so good, e.g., breathing with the diaphragm or not. It is about much more than oxygen in and carbon dioxide out. Focusing only on breathing techniques to feel better, e.g., slow breathing for relaxation, overlooks the enormous role of breathing as behavior in health and performance.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Breathing Habits',
    body: (
      <TextSlide
        title="Breathing Habits"
        italicBody
        citation="journal"
        paragraphs={[
          'We all have breathing habits, some of which may compromise respiration, where breathing mechanics become misaligned with respiratory chemistry. Their effects on physiology can be profound, resulting in debilitating physical symptoms, psychological changes, and performance deficits. Unfortunately, habits that compromise respiration are rarely identified, their effects mistakenly attributed to other causes, and their resolutions prescriptive in nature where focus is on symptoms rather than on causes, e.g., relaxation techniques. Understanding breathing as behavior governed by both physiological and behavioral principles puts these shortcomings into perspective and offers solutions based on breathing behavior analysis.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Good, Bad Habits',
    body: (
      <TextSlide
        title="Good, Bad Habits"
        italicBody
        citation="book"
        paragraphs={[
          'Breathing is behavior and is driven psychologically, not just physically. This means that we all learn breathing habits, bad ones and good ones. Good breathing optimizes respiration and balances acid-base physiology. It requires precision reflex management of CO₂ in the blood (and elsewhere) that regulates body pH from moment to moment. Bad breathing habits compromise this physiology and can trigger insidiously debilitating outcomes, e.g., a panic attack. Good breathing habits can optimize this physiology and enhance health and performance both immediately and in the long term, e.g., a successful public presentation.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Compromised Respiration',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Compromised Respiration</h2>
        <div className="space-y-4">
          <p>
            Statistics suggest that tens of millions of people worldwide suffer from the profound
            and misunderstood symptoms and deficits of breathing habits that compromise
            respiration.
          </p>
          <p>
            This compromise is primarily the result of{' '}
            <strong className="italic text-[rgb(77,0,77)]">behavioral hypocapnia</strong>, a carbon
            dioxide (CO₂) deficit brought about by vicious-circle breathing habits.
          </p>
          <p>
            Survey data suggest it accounts for 60% of ambulance runs in major USA cities and for
            unexplained symptoms and deficits in as much as 25% of the USA population.
          </p>
          <p>
            Unfortunately, these habits are rarely identified by practitioners, their effects
            mistakenly attributed to other causes, and their resolutions mostly prescriptive in
            nature, with a focus on symptoms rather than causes.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Behavioral Hypocapnia',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Behavioral Hypocapnia</h2>
        <p className="font-bold text-gray-900 mb-3">Effects on Health and Performance</p>
        <ul className="space-y-1.5 text-sm text-left">
          {hypocapniaEffects.map(([label, text]) => (
            <li key={label}>
              • {label}: {text}
            </li>
          ))}
        </ul>
        <JournalCitation />
      </div>
    ),
  },
  'breathing-psychophysiology': {
    label: 'Breathing Psychophysiology',
    body: (
      <TextSlide
        title="Breathing Psychophysiology"
        italicBody
        citation="journal"
        paragraphs={[
          'The relationship between breathing and respiration, mechanics and chemistry, cannot be fully appreciated without understanding the psychological nature of physiology itself. Breathing, like any other behavior, is motivated and changes as a function of its outcomes. Breathing isn’t simply a mindless automation of physiology to be somehow consciously manipulated in the name of self-help. It is truly so much more than this. Simply manipulating breathing physiology for well-intended purposes, without regard to its psychological nature, does not do justice to the richness and complexity of breathing.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Breathing & Respiration',
    body: (
      <TextSlide
        title="Breathing & Respiration"
        italicBody
        citation="book"
        paragraphs={[
          'Breathing and respiration are not the same thing. Breathing is behavior. Respiration is reflexive. Breathing habits operate based on their triggers, motivation, and psychological outcomes. When these habits are not aligned with respiratory chemistry, there is trouble - lots of it. Are your habits working for you, or against you? How are they affecting you? What can you do about them? Unfortunately, there are many misunderstandings about how breathing and respiration are related that give rise to misguided breathing self-help techniques practiced everywhere.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Breathing Behavior Analysis',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Breathing Behavior Analysis</h2>
        <p>
          <strong className="italic text-gray-900">Breathing behavior analysis</strong> brings
          together physiology, psychology, and technology to create powerful tools for identifying
          good and bad breathing habits, for learning to disengage habits that compromise physical
          and mental competence, and for learning new breathing habits that promote health and
          performance. Understanding breathing as behavior makes this possible.
        </p>
      </div>
    ),
  },
  capnolearning: {
    label: 'CapnoLearning®',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold italic text-[rgb(77,0,77)] mb-6 text-center">CapnoLearning®</h2>
        <p>
          <strong className="italic text-gray-900">CapnoLearning</strong> integrates breathing
          behavior analysis principles with CO₂ biofeedback to identify, edit, manage, unlearn, and
          learn breathing habits that{' '}
          <strong className="italic text-gray-900">affect respiration</strong>. It offers behavioral
          solutions for learning self-regulation breathing habits that address respiration,
          behavioral hypocapnia, and their effects on optimizing respiration and performance.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Education',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Education</h2>

        <h4 className="font-bold text-gray-900 mb-3">Personal Applications</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Book:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">A PDF version is provided with the CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Software:</strong> CapnoGO™ Module:{' '}
            <strong className="text-gray-900">Practicums</strong>, one of 10 modules available for
            purchase from Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Use the Module in combination with the book.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Academic course:</strong>{' '}
            <em>CapnoLearning®</em>, an automated online course offered by the Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Go to{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              to register.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Professional Applications</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certification:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, offered by the Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Go to{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              to register.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Professional Diploma:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, offered by the Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Go to{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              to find out more.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

const SLIDE_ORDER: CapnoLearningSlideId[] = [
  'breathing-behavior',
  'breathing-habits',
  'good-bad-habits',
  'compromised-respiration',
  'behavioral-hypocapnia',
  'breathing-psychophysiology',
  'breathing-respiration',
  'breathing-behavior-analysis',
  'capnolearning',
  'education',
]

// Per-language slide overrides. Populate a language's entry with only the
// slide ids that have been translated for it — anything not listed here
// (including entire languages) falls back to EN_CAPNOLEARNING_SLIDES.
const TRANSLATED_CAPNOLEARNING_SLIDES: Partial<Record<Language, CapnoLearningSlideOverrides>> = {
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

export interface CapnoLearningSlideDef {
  id: CapnoLearningSlideId
  label: string
  Component: () => React.ReactElement
}

function withPadding(Component: () => React.ReactElement): () => React.ReactElement {
  return function Padded() {
    return (
      <div className="p-4 sm:p-6">
        <Component />
      </div>
    )
  }
}

export function getCapnolearningSlides(language: Language): CapnoLearningSlideDef[] {
  const overrides = TRANSLATED_CAPNOLEARNING_SLIDES[language]
  const merged: Record<CapnoLearningSlideId, CapnoLearningSlideData> = overrides
    ? ({ ...EN_CAPNOLEARNING_SLIDES, ...overrides } as Record<CapnoLearningSlideId, CapnoLearningSlideData>)
    : EN_CAPNOLEARNING_SLIDES

  return SLIDE_ORDER.map((id) => {
    const data = merged[id]
    return {
      id,
      label: data.label,
      Component: withPadding(() => data.body),
    }
  })
}
