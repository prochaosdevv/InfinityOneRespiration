import type { Language } from '@/context/language-context'
import es from '@/data/translations/quick-answers-slides/es'
import fr from '@/data/translations/quick-answers-slides/fr'
import de from '@/data/translations/quick-answers-slides/de'
import it from '@/data/translations/quick-answers-slides/it'
import pt from '@/data/translations/quick-answers-slides/pt'
import ptBR from '@/data/translations/quick-answers-slides/pt-BR'
import nl from '@/data/translations/quick-answers-slides/nl'
import pl from '@/data/translations/quick-answers-slides/pl'
import ru from '@/data/translations/quick-answers-slides/ru'
import ja from '@/data/translations/quick-answers-slides/ja'
import zhHans from '@/data/translations/quick-answers-slides/zh-Hans'
import zhHant from '@/data/translations/quick-answers-slides/zh-Hant'
import ko from '@/data/translations/quick-answers-slides/ko'
import ar from '@/data/translations/quick-answers-slides/ar'
import he from '@/data/translations/quick-answers-slides/he'
import tr from '@/data/translations/quick-answers-slides/tr'
import th from '@/data/translations/quick-answers-slides/th'
import vi from '@/data/translations/quick-answers-slides/vi'
import id from '@/data/translations/quick-answers-slides/id'
import fil from '@/data/translations/quick-answers-slides/fil'
import sv from '@/data/translations/quick-answers-slides/sv'
import no from '@/data/translations/quick-answers-slides/no'
import da from '@/data/translations/quick-answers-slides/da'
import fi from '@/data/translations/quick-answers-slides/fi'
import cs from '@/data/translations/quick-answers-slides/cs'
import hu from '@/data/translations/quick-answers-slides/hu'
import ro from '@/data/translations/quick-answers-slides/ro'
import bg from '@/data/translations/quick-answers-slides/bg'
import hr from '@/data/translations/quick-answers-slides/hr'
import el from '@/data/translations/quick-answers-slides/el'
import sk from '@/data/translations/quick-answers-slides/sk'
import sl from '@/data/translations/quick-answers-slides/sl'

export interface QuickAnswerContent {
  question: string
  paragraphs: string[]
}

// English is the base/fallback content for every language. Per-language
// overrides live in data/translations/quick-answers-slides/ — a language
// only needs to supply the ids it has translated; anything missing falls
// back to English automatically via getQuickAnswerSlides().
const EN_QUICK_ANSWERS: Record<string, QuickAnswerContent> = {
  capnolearning: {
    question: 'What is CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® is a breathing behavior analysis learning program that brings together respiratory physiology, educational capnography, and behavioral science for learning breathing behaviors and habits that optimize respiration.',
    ],
  },
  capnogo: {
    question: 'What is the CapnoGO™?',
    paragraphs: [
      'The CapnoGO™ is revolutionary wearable technology - hardware and software together - that makes CapnoLearning® possible during a wide range of diverse life circumstances and activities, mental and physical. It provides a uniquely powerful toolbox for identifying, editing, managing, and learning breathing habits, including unlearning bad habits that compromise respiration and have immediate, profound, subtle, long-term, and often insidious effects on health and performance.',
      'It consists of the CapnoHeadset™ with its electronic CapnoSensor, the CapnoSoftware™ (computers, cellphones, tablets), and the CapnoDatabase™ (in the Cloud). It does much more than simply provide interesting and important information about breathing; it provides real-time behavioral solutions for learning breathing habits and behaviors that optimize respiration.',
    ],
  },
  'who-for': {
    question: 'Who is the CapnoGO™ for?',
    paragraphs: [
      'The CapnoGO™ includes personal, professional, and organizational applications for a wide range of educated audiences with a serious interest in breathing science including both practitioners AND their clients, together and independently: athletic coaches, corporate trainers, counselors, first responders, fitness trainers, health educators, healthcare practitioners, human service providers, mental health professionals, performance consultants, personal trainers, self-help specialists (e.g., yoga, meditation), and teachers.',
    ],
  },
  module: {
    question: 'What is a CapnoGO™ Module?',
    paragraphs: [
      'CapnoSoftware™, in combination with the CapnoDatabase™, consists of a comprehensive and customizable collection of 12 software Application Modules for use with PC and Apple computers, tablets, and cell phones that together provide numerous wide-ranging capabilities for breathing behavior analysis and CapnoLearning® education.',
    ],
  },
  system: {
    question: 'What is a CapnoSystem™?',
    paragraphs: [
      'Specific CapnoSoftware™ Module configurations are CapnoSystems™. Systems can be customized by customers or purchased as preconfigured Systems as follows:',
      'CapnoGO™ Basic: $995.00 — for anyone interested in their own breathing, including learning breathing self-Awareness, self-Exploration, and self-Regulation (AER)',
      'CapnoSystem™ Advanced: $1,745.00 — for solo practitioners and users wanting more utility, including providing breathing learning services for helping others',
      'CapnoSystem™ Professional System: $2,495.00 — for organizations offering breathing learning services, where managing people, activities, and technology is essential',
      'CapnoSystem™ Group (2 to 6 instruments): $1,745 each — for simultaneous observation of up to six clients during training, learning, and demonstration sessions',
    ],
  },
  'right-system': {
    question: 'What is the right CapnoSystem™ for me?',
    paragraphs: [
      'If any number of the following features/functions ring true for you, we recommend a CapnoSystem™ Professional.',
      '• A comprehensive system for managing breathing services sounds ideal.',
      '• We plan to use multiple instruments in our business, e.g., in a fitness center.',
      '• More than one practitioner will be using the CapnoGO™.',
      '• We plan to collect data in the field, not just onsite.',
      '• Clients will need their own logins to see their data and reports.',
      '• We plan to rent CapnoGO™ instruments to clients.',
      '• Customizing and automating data reports is important to us.',
      '• It is essential that we can create data reports offline, not just in the Cloud.',
      '• Built-in Interview Forms for clients and trainers would be helpful to us.',
      '• We will be using the CapnoGO™ for research purposes.',
      '• Multimodality work, i.e., EMG and HRV, is basic to our services.',
      '• Group Work with multiple clients and instruments fits our service model.',
    ],
  },
  sensor: {
    question: 'What is the CapnoSensor™?',
    paragraphs: [
      'The CapnoSensor is a disposable microsensor. This CapnoSensor™ connects to the CapnoHeadset™ with a narrow and flexible flat wire by magnet and is replaceable, when necessary or desired, in seconds. If your instrument is out of calibration or the CO₂ signal seems to be reading incorrectly, discard the sensor and replace it with another one.',
    ],
  },
  warranty: {
    question: 'What is the CapnoGO™ warranty?',
    paragraphs: [
      'Warranties are for the CapnoGO Headset™. Warranties do NOT include CapnoSensors™, which are considered to be consumables and not part of the instrument.',
      'The standard CapnoGO warranty is for a one-year period and includes parts, labor, and return shipment if required by the manufacturer, Better Physiology Ltd. The Warranty is activated on the CapnoGO shipment date.',
      'An Extended Warranty program is also available for $145.00.',
    ],
  },
  'customer-help': {
    question: 'How do I get help as a customer?',
    paragraphs: [
      'We provide a customer service website (www.capno.us) just for you!',
      'We provide you with access to services ranging from multilingual AI and news reports to training programs and personal consulting sessions.',
    ],
  },
  'learn-capnolearning': {
    question: 'How do I learn to do CapnoLearning®?',
    paragraphs: [
      'If you are a personal user, a PDF version of the book, CapnoLearning: An Introductory Guide, is provided to all customers.',
      'If you are a practitioner providing breathing services, go to www.bp.edu or click here for a brochure. The Professional School of Behavioral Health Sciences offers a certification program in CapnoLearning®.',
    ],
  },
}

// Display order of the slides (mirrors the original faqs array order).
const QUICK_ANSWERS_ORDER = [
  'capnolearning',
  'capnogo',
  'who-for',
  'module',
  'system',
  'right-system',
  'sensor',
  'warranty',
  'customer-help',
  'learn-capnolearning',
]

const TRANSLATED_QUICK_ANSWERS: Partial<Record<Language, Partial<Record<string, QuickAnswerContent>>>> = {
  es,
  fr,
  de,
  it,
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

function FaqSlide({ question, paragraphs }: { question: string; paragraphs: string[] }) {
  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-2xl font-bold text-black mb-6 text-center">{question}</h2>
      <div className="space-y-3">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-gray-700 leading-relaxed">
            {p}
          </p>
        ))}
      </div>
    </div>
  )
}

export interface QuickAnswerSlide {
  id: string
  label: string
  Component: () => React.ReactElement
}

export function getQuickAnswerSlides(language: Language): QuickAnswerSlide[] {
  const overrides = TRANSLATED_QUICK_ANSWERS[language]
  const content: Partial<Record<string, QuickAnswerContent>> = overrides
    ? { ...EN_QUICK_ANSWERS, ...overrides }
    : EN_QUICK_ANSWERS

  return QUICK_ANSWERS_ORDER.map((id) => {
    const { question, paragraphs } = content[id] ?? EN_QUICK_ANSWERS[id]
    return {
      id,
      label: question,
      Component: () => <FaqSlide question={question} paragraphs={paragraphs} />,
    }
  })
}
