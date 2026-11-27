'use client'

import type { ReactNode } from 'react'
import type { Language } from '@/context/language-context'
import {
  TheCapnoGoContent,
  ApplicationsContent,
  CapnoSystemsOverviewContent,
  HeadsetContent,
  SensorsContent,
  SoftwareContent,
  DatabaseContent,
  ModuleDetail,
  CapnoSystemOptionsContent,
  SystemDetail,
  WhichSystemContent,
  InstrumentsContent,
} from '@/components/capnogo-content-blocks'
import { type CapnoModule, getModules, getSystems } from '@/lib/capno-data'

import es from '@/data/translations/capnogo-slides/es'
import fr from '@/data/translations/capnogo-slides/fr'
import de from '@/data/translations/capnogo-slides/de'
import it from '@/data/translations/capnogo-slides/it'
import pt from '@/data/translations/capnogo-slides/pt'
import ptBR from '@/data/translations/capnogo-slides/pt-BR'
import nl from '@/data/translations/capnogo-slides/nl'
import pl from '@/data/translations/capnogo-slides/pl'
import ru from '@/data/translations/capnogo-slides/ru'
import ja from '@/data/translations/capnogo-slides/ja'
import zhHans from '@/data/translations/capnogo-slides/zh-Hans'
import zhHant from '@/data/translations/capnogo-slides/zh-Hant'
import ko from '@/data/translations/capnogo-slides/ko'
import ar from '@/data/translations/capnogo-slides/ar'
import he from '@/data/translations/capnogo-slides/he'
import tr from '@/data/translations/capnogo-slides/tr'
import th from '@/data/translations/capnogo-slides/th'
import vi from '@/data/translations/capnogo-slides/vi'
import id from '@/data/translations/capnogo-slides/id'
import fil from '@/data/translations/capnogo-slides/fil'
import sv from '@/data/translations/capnogo-slides/sv'
import no from '@/data/translations/capnogo-slides/no'
import da from '@/data/translations/capnogo-slides/da'
import fi from '@/data/translations/capnogo-slides/fi'
import cs from '@/data/translations/capnogo-slides/cs'
import hu from '@/data/translations/capnogo-slides/hu'
import ro from '@/data/translations/capnogo-slides/ro'
import bg from '@/data/translations/capnogo-slides/bg'
import hr from '@/data/translations/capnogo-slides/hr'
import el from '@/data/translations/capnogo-slides/el'
import sk from '@/data/translations/capnogo-slides/sk'
import sl from '@/data/translations/capnogo-slides/sl'

// This file's own hardcoded English copy — the ModulesOverview() heading/
// paragraphs and the sidebar nav `label`s below — is translated the same
// way lib/capno-data.ts translates modules/systems: an English base plus
// per-language overrides in data/translations/capnogo-slides/*, merged by
// getCapnogoSlidesTranslation(). Brand/product names (CapnoGO™,
// CapnoModules™, CapnoHeadset™, etc.) are never translated.
export interface CapnogoSlidesTranslation {
  modulesOverviewTagline?: string
  modulesOverviewParagraph1?: ReactNode
  modulesOverviewParagraph2?: ReactNode
  labels?: {
    applications?: string
    systemOptions?: string
    advancedOrProfessional?: string
    multipleInstruments?: string
  }
}

const EN_CAPNOGO_SLIDES_TEXT: Required<CapnogoSlidesTranslation> = {
  modulesOverviewTagline: 'Configure your own CapnoSystem.',
  modulesOverviewParagraph1: (
    <>
      <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware™</strong>, in combination
      with the <strong className="text-black">CapnoDatabase™</strong>, comprises a
      comprehensive collection of{' '}
      <strong className="italic text-black">12 CapnoGO™ software application Modules</strong>{' '}
      that together provide wide-ranging functionality for breathing behavior analysis and
      CapnoLearning® education.
    </>
  ),
  modulesOverviewParagraph2: (
    <>
      The <strong className="text-black">CapnoGO Basic</strong> includes two of these 12
      Application Modules, the <strong className="italic text-black">Basic</strong> and{' '}
      <strong className="italic text-black">Reports Modules</strong>. You can purchase the
      remaining Modules individually to customize CapnoSystems to your preferences or in
      recommended System configurations: E-Sports, Advanced, Professional, and Group.
    </>
  ),
  labels: {
    applications: 'Applications',
    systemOptions: 'CapnoSystem Options',
    advancedOrProfessional: 'Advanced or Professional',
    multipleInstruments: 'Multiple Instruments',
  },
}

const CAPNOGO_SLIDES_TRANSLATIONS: Partial<Record<Language, CapnogoSlidesTranslation>> = {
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

function getCapnogoSlidesText(language: Language): Required<CapnogoSlidesTranslation> {
  const t = CAPNOGO_SLIDES_TRANSLATIONS[language]
  if (!t) return EN_CAPNOGO_SLIDES_TEXT
  return {
    modulesOverviewTagline: t.modulesOverviewTagline ?? EN_CAPNOGO_SLIDES_TEXT.modulesOverviewTagline,
    modulesOverviewParagraph1: t.modulesOverviewParagraph1 ?? EN_CAPNOGO_SLIDES_TEXT.modulesOverviewParagraph1,
    modulesOverviewParagraph2: t.modulesOverviewParagraph2 ?? EN_CAPNOGO_SLIDES_TEXT.modulesOverviewParagraph2,
    labels: { ...EN_CAPNOGO_SLIDES_TEXT.labels, ...t.labels },
  }
}

function ModulesOverview({ language, modules }: { language: Language; modules: CapnoModule[] }) {
  const text = getCapnogoSlidesText(language)
  return (
    <div className="space-y-2 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoModules™</h2>
      <p className="font-semibold text-gray-900">{text.modulesOverviewTagline}</p>
      <p>{text.modulesOverviewParagraph1}</p>
      <p>{text.modulesOverviewParagraph2}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
        {modules.map((m) => (
          <div key={m.id} className="rounded-sm border border-gray-100 bg-gray-50 px-3 py-2">
            <p className="font-semibold text-gray-900 text-sm">{m.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

const moduleOrder = [
  'advanced-features',
  'cellphone',
  'clients',
  'basic',
  'esports',
  'groupwork',
  'hrv',
  'management',
  'muscles',
  'practicums',
  'reports',
  'trainers',
]

const systemOrder = ['basic', 'esports', 'advanced', 'professional', 'group']

export interface CapnoGoSlide {
  id: string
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

function padSlides(slides: CapnoGoSlide[]): CapnoGoSlide[] {
  return slides.map((slide) => ({ ...slide, Component: withPadding(slide.Component) }))
}

function buildProductSlides(language: Language): CapnoGoSlide[] {
  const text = getCapnogoSlidesText(language)
  return [
    { id: 'the-capnogo', label: 'The CapnoGO™', Component: TheCapnoGoContent },
    { id: 'applications', label: text.labels.applications!, Component: ApplicationsContent },
    { id: 'capnosystems-overview', label: 'CapnoSystems™', Component: CapnoSystemsOverviewContent },
    { id: 'headset', label: 'CapnoHeadset™', Component: HeadsetContent },
    { id: 'sensor', label: 'The CapnoSensor™', Component: SensorsContent },
    { id: 'software', label: 'CapnoSoftware™', Component: SoftwareContent },
    { id: 'database', label: 'CapnoDatabase™', Component: DatabaseContent },
  ]
}

function buildModuleSlides(language: Language): CapnoGoSlide[] {
  const mods = getModules(language)
  const orderedModules = moduleOrder.map((id) => mods.find((m) => m.id === id)!)
  return [
    { id: 'modules-overview', label: 'Overview', Component: () => <ModulesOverview language={language} modules={mods} /> },
    ...orderedModules.map((m) => ({
      id: `module-${m.id}`,
      label: m.name,
      Component: () => <ModuleDetail module={m} />,
    })),
  ]
}

function buildSystemSlides(language: Language): CapnoGoSlide[] {
  const sys = getSystems(language)
  const text = getCapnogoSlidesText(language)
  const bySystemId = (id: string) => sys.find((s) => s.id === id)!
  return [
    { id: 'system-options', label: text.labels.systemOptions!, Component: CapnoSystemOptionsContent },
    ...systemOrder.map((id) => ({
      id: `system-${id}`,
      label: bySystemId(id).name,
      Component: () => <SystemDetail system={bySystemId(id)} />,
    })),
    { id: 'advanced-or-professional', label: text.labels.advancedOrProfessional!, Component: WhichSystemContent },
    { id: 'instruments', label: text.labels.multipleInstruments!, Component: InstrumentsContent },
  ]
}

export function getCapnogoSlides(language: Language): CapnoGoSlide[] {
  return padSlides(buildProductSlides(language))
}

export function getCapnogoModuleSlides(language: Language): CapnoGoSlide[] {
  return padSlides(buildModuleSlides(language))
}

export function getCapnogoSystemSlides(language: Language): CapnoGoSlide[] {
  return padSlides(buildSystemSlides(language))
}
