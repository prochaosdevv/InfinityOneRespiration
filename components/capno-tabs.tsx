'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Modal } from '@/components/ui/modal'
import { PagerFooter } from '@/components/ui/pager-footer'
import { DISTRIBUTOR_URL, getModules, getSystems } from '@/lib/capno-data'
import { useLanguage, type Language } from '@/context/language-context'
import {
  HeadsetContent,
  SoftwareContent,
  DatabaseContent,
  ModulesContent,
  ModuleDetail,
  SystemsContent,
  SystemDetail,
  SensorsContent,
  InstrumentsContent,
  SubscriptionContent,
  UpgradesContent,
} from '@/components/capnogo-content-blocks'

import es from '@/data/translations/capno-tabs/es'
import fr from '@/data/translations/capno-tabs/fr'
import de from '@/data/translations/capno-tabs/de'
import it from '@/data/translations/capno-tabs/it'
import pt from '@/data/translations/capno-tabs/pt'
import ptBR from '@/data/translations/capno-tabs/pt-BR'
import nl from '@/data/translations/capno-tabs/nl'
import pl from '@/data/translations/capno-tabs/pl'
import ru from '@/data/translations/capno-tabs/ru'
import ja from '@/data/translations/capno-tabs/ja'
import zhHans from '@/data/translations/capno-tabs/zh-Hans'
import zhHant from '@/data/translations/capno-tabs/zh-Hant'
import ko from '@/data/translations/capno-tabs/ko'
import ar from '@/data/translations/capno-tabs/ar'
import he from '@/data/translations/capno-tabs/he'
import tr from '@/data/translations/capno-tabs/tr'
import th from '@/data/translations/capno-tabs/th'
import vi from '@/data/translations/capno-tabs/vi'
import id from '@/data/translations/capno-tabs/id'
import fil from '@/data/translations/capno-tabs/fil'
import sv from '@/data/translations/capno-tabs/sv'
import no from '@/data/translations/capno-tabs/no'
import da from '@/data/translations/capno-tabs/da'
import fi from '@/data/translations/capno-tabs/fi'
import cs from '@/data/translations/capno-tabs/cs'
import hu from '@/data/translations/capno-tabs/hu'
import ro from '@/data/translations/capno-tabs/ro'
import bg from '@/data/translations/capno-tabs/bg'
import hr from '@/data/translations/capno-tabs/hr'
import el from '@/data/translations/capno-tabs/el'
import sk from '@/data/translations/capno-tabs/sk'
import sl from '@/data/translations/capno-tabs/sl'

// This file's own hardcoded English copy (a few tab names, the Back button,
// the Distributor link, and the footer disclaimer) is translated the same
// way as lib/capno-data.ts: an English base plus per-language overrides in
// data/translations/capno-tabs/*, merged by getCapnoTabsText(). Brand names
// (CapnoHeadset™, CapnoSoftware™, etc.) are never translated.
export interface CapnoTabsTranslation {
  tabs?: {
    instruments?: string
    subscription?: string
    upgrades?: string
  }
  back?: string
  distributor?: string
  disclaimer?: string
}

const EN_CAPNO_TABS_TEXT: Required<Omit<CapnoTabsTranslation, 'tabs'>> & { tabs: Required<NonNullable<CapnoTabsTranslation['tabs']>> } = {
  tabs: {
    instruments: 'Multiple Instruments',
    subscription: 'Annual Subscription',
    upgrades: 'Upgrades & Accessories',
  },
  back: 'Back',
  distributor: 'Distributor',
  disclaimer:
    'Intended for general wellness, educational, and training purposes only. NOT intended for the diagnosis, treatment, or prevention of any disease.',
}

const CAPNO_TABS_TRANSLATIONS: Partial<Record<Language, CapnoTabsTranslation>> = {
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

function getCapnoTabsText(language: Language) {
  const t = CAPNO_TABS_TRANSLATIONS[language]
  if (!t) return EN_CAPNO_TABS_TEXT
  return {
    tabs: { ...EN_CAPNO_TABS_TEXT.tabs, ...t.tabs },
    back: t.back ?? EN_CAPNO_TABS_TEXT.back,
    distributor: t.distributor ?? EN_CAPNO_TABS_TEXT.distributor,
    disclaimer: t.disclaimer ?? EN_CAPNO_TABS_TEXT.disclaimer,
  }
}

type TabId =
  | 'headset'
  | 'software'
  | 'database'
  | 'modules'
  | 'systems'
  | 'sensors'
  | 'instruments'
  | 'subscription'
  | 'upgrades'

interface TabDef {
  id: TabId
  name: string
}

export default function CapnoTabs() {
  const { language } = useLanguage()
  const modules = getModules(language)
  const systems = getSystems(language)
  const text = getCapnoTabsText(language)

  const tabs: TabDef[] = [
    { id: 'headset', name: 'CapnoHeadset™' },
    { id: 'software', name: 'CapnoSoftware™' },
    { id: 'database', name: 'CapnoDatabase™' },
    { id: 'modules', name: 'CapnoModules™' },
    { id: 'systems', name: 'CapnoSystems™' },
    { id: 'sensors', name: 'CapnoSensors™' },
    { id: 'instruments', name: text.tabs.instruments },
    { id: 'subscription', name: text.tabs.subscription },
    { id: 'upgrades', name: text.tabs.upgrades },
  ]

  const [activeTab, setActiveTab] = useState<TabId>('headset')
  const [activeModuleIndex, setActiveModuleIndex] = useState<number | null>(null)
  const [activeSystemIndex, setActiveSystemIndex] = useState<number | null>(null)

  const activeModule = activeModuleIndex !== null ? modules[activeModuleIndex] : null
  const activeSystem = activeSystemIndex !== null ? systems[activeSystemIndex] : null

  return (
    <section id="explore" className="pt-25 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-sm border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 hover:text-black hover:border-purple-200 transition mb-6 leading-none"
        >
          <ArrowLeft className="size-4" />
          {text.back}
        </Link>



        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-3 rounded-lg text-xs sm:text-sm font-semibold text-center transition cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-black text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-purple-50 hover:text-black'
              }`}
            >
              {tab.name}
            </button>
          ))}

          <a
            href={DISTRIBUTOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-3 rounded-lg text-sm font-semibold text-center transition bg-gray-100 text-gray-700 hover:bg-purple-50 hover:text-black"
          >
            {text.distributor} ↗
          </a>
        </div>

        <div className="animate-fadeIn">
          {activeTab === 'headset' && <HeadsetContent />}
          {activeTab === 'software' && <SoftwareContent />}
          {activeTab === 'database' && <DatabaseContent />}
          {activeTab === 'modules' && (
            <ModulesContent onSelect={(m) => setActiveModuleIndex(modules.findIndex((x) => x.id === m.id))} />
          )}
          {activeTab === 'systems' && (
            <SystemsContent onSelect={(s) => setActiveSystemIndex(systems.findIndex((x) => x.id === s.id))} />
          )}
          {activeTab === 'sensors' && <SensorsContent />}
          {activeTab === 'instruments' && <InstrumentsContent />}
          {activeTab === 'subscription' && <SubscriptionContent />}
          {activeTab === 'upgrades' && <UpgradesContent />}
        </div>

        <p className="mt-16 text-center text-xs text-gray-400 border-t border-gray-100 pt-6">
          {text.disclaimer}
        </p>
      </div>

      <Modal
        open={activeModule !== null}
        onClose={() => setActiveModuleIndex(null)}
        title={activeModule?.name ?? ''}
        footer={
          activeModuleIndex !== null && (
            <PagerFooter
              index={activeModuleIndex}
              total={modules.length}
              onPrev={() => setActiveModuleIndex((i) => Math.max(0, (i ?? 0) - 1))}
              onNext={() => setActiveModuleIndex((i) => Math.min(modules.length - 1, (i ?? 0) + 1))}
            />
          )
        }
      >
        {activeModule && <ModuleDetail module={activeModule} />}
      </Modal>

      <Modal
        open={activeSystem !== null}
        onClose={() => setActiveSystemIndex(null)}
        title={activeSystem?.name ?? ''}
        footer={
          activeSystemIndex !== null && (
            <PagerFooter
              index={activeSystemIndex}
              total={systems.length}
              onPrev={() => setActiveSystemIndex((i) => Math.max(0, (i ?? 0) - 1))}
              onNext={() => setActiveSystemIndex((i) => Math.min(systems.length - 1, (i ?? 0) + 1))}
            />
          )
        }
      >
        {activeSystem && <SystemDetail system={activeSystem} />}
      </Modal>
    </section>
  )
}
