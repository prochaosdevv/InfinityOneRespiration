import type { Language } from '@/context/language-context'
import es from '@/data/translations/about-company-slides/es'
import fr from '@/data/translations/about-company-slides/fr'
import de from '@/data/translations/about-company-slides/de'
import it from '@/data/translations/about-company-slides/it'
import pt from '@/data/translations/about-company-slides/pt'
import ptBR from '@/data/translations/about-company-slides/pt-BR'
import nl from '@/data/translations/about-company-slides/nl'
import pl from '@/data/translations/about-company-slides/pl'
import ru from '@/data/translations/about-company-slides/ru'
import ja from '@/data/translations/about-company-slides/ja'
import zhHans from '@/data/translations/about-company-slides/zh-Hans'
import zhHant from '@/data/translations/about-company-slides/zh-Hant'
import ko from '@/data/translations/about-company-slides/ko'
import ar from '@/data/translations/about-company-slides/ar'
import he from '@/data/translations/about-company-slides/he'
import tr from '@/data/translations/about-company-slides/tr'
import th from '@/data/translations/about-company-slides/th'
import vi from '@/data/translations/about-company-slides/vi'
import id from '@/data/translations/about-company-slides/id'
import fil from '@/data/translations/about-company-slides/fil'
import sv from '@/data/translations/about-company-slides/sv'
import no from '@/data/translations/about-company-slides/no'
import da from '@/data/translations/about-company-slides/da'
import fi from '@/data/translations/about-company-slides/fi'
import cs from '@/data/translations/about-company-slides/cs'
import hu from '@/data/translations/about-company-slides/hu'
import ro from '@/data/translations/about-company-slides/ro'
import bg from '@/data/translations/about-company-slides/bg'
import hr from '@/data/translations/about-company-slides/hr'
import el from '@/data/translations/about-company-slides/el'
import sk from '@/data/translations/about-company-slides/sk'
import sl from '@/data/translations/about-company-slides/sl'

export interface AboutCompanyContent {
  question: string
  answer: string
}

// English is the base/fallback content for every language. Per-language
// overrides live in data/translations/about-company-slides/ — a language
// only needs to supply the ids it has translated; anything missing falls
// back to English automatically via getAboutCompanySlides(). The 'mission'
// id doubles as the (non-FAQ) Company Mission slide, reusing the same
// question/answer shape so it can be translated the same way as the FAQs.
const EN_ABOUT_COMPANY: Record<string, AboutCompanyContent> = {
  mission: {
    question: 'Company Mission',
    answer:
      'Our mission is to bring together physiology, psychology, and technology to create powerful learning tools for identifying good and bad breathing habits, for learning to disengage bad ones that compromise physical and mental competence, and for learning new ones that promote health and performance.',
  },
  founded: {
    question: 'When did we establish our Company?',
    answer:
      "Better Physiology, Ltd. was incorporated in May of 2000 in Colorado. It is currently a privately held Wyoming corporation owned by 52 stockholders from around the world, all of whom subscribe to the Company's important mission.",
  },
  why: {
    question: 'Why did we create our Company?',
    answer:
      'The Company was founded based on statistics suggesting that millions of people worldwide suffer from the profound and misunderstood symptoms and deficits of learned dysfunctional breathing habits. Unfortunately, these habits are rarely identified by practitioners, their effects are mistakenly attributed to other causes, and their resolutions are prescriptive in nature, focusing on symptoms rather than causes.',
  },
  product: {
    question: 'What is our product?',
    answer:
      'We created the CapnoTrainer® and its latest version, the CapnoGO, to identify, explore, and unlearn dysfunctional breathing habits and learn new ones that optimize respiration based on the principles of behavioral analysis.',
  },
  customers: {
    question: 'Who are our customers?',
    answer:
      'Users include (1) people interested in learning about their own breathing habits and their effects on personal health and performance; (2) practitioners from a wide range of health, human service, and performance training professions; and (3) organizations such as athletic clubs, clinics, consulting firms, large corporations, first responder organizations (e.g., police), fitness centers, government agencies, hospitals, military institutions, private practices, schools, universities, and yoga centers.',
  },
  'customer-locations': {
    question: 'Where are our customers?',
    answer:
      'Customers are from more than 60 countries, including every continent on the planet (even Antarctica), and span a wide range of health, human service, and performance training professions.',
  },
  distributors: {
    question: 'Where are our distributors?',
    answer:
      'Distributors are located in Asia, Australia, Europe, North America, and South America, some of whom also provide training and expertise in breathing behavior analysis and CapnoLearning®.',
  },
}

// Display order of the slides (mirrors the original mission-then-faqs order).
const ABOUT_COMPANY_ORDER = ['mission', 'founded', 'why', 'product', 'customers', 'customer-locations', 'distributors']

const TRANSLATED_ABOUT_COMPANY: Partial<Record<Language, Partial<Record<string, AboutCompanyContent>>>> = {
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

function FaqSlide({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-2xl font-bold text-black mb-6 text-center">{question}</h2>
      <p className="text-gray-700 leading-relaxed">{answer}</p>
    </div>
  )
}

export interface AboutCompanySlide {
  id: string
  label: string
  Component: () => React.ReactElement
}

export function getAboutCompanySlides(language: Language): AboutCompanySlide[] {
  const overrides = TRANSLATED_ABOUT_COMPANY[language]
  const content: Partial<Record<string, AboutCompanyContent>> = overrides
    ? { ...EN_ABOUT_COMPANY, ...overrides }
    : EN_ABOUT_COMPANY

  return ABOUT_COMPANY_ORDER.map((id) => {
    const { question, answer } = content[id] ?? EN_ABOUT_COMPANY[id]
    return {
      id,
      label: question,
      Component: () => <FaqSlide question={question} answer={answer} />,
    }
  })
}
