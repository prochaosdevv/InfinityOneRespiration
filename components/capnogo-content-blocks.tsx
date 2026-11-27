'use client'

import {
  type CapnoModule,
  type CapnoSystem,
  modules,
  systems,
} from '@/lib/capno-data'
import { useLanguage } from '@/context/language-context'
import { getContentBlocks } from '@/data/translations/capnogo-content-blocks'

export function CapnoComponentsOverview() {
  return (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoGO™ Components</h2>
      <p className="font-semibold text-gray-900">The CapnoGO™ includes the following three components:</p>
      <p>
        (1) the <strong className="text-black">CapnoHeadset™</strong> consisting of new
        innovative hardware technology (patent pending), wearable anywhere anytime for live CO₂
        biofeedback, observing, and data recording, e.g., during athletic activity;
      </p>
      <p>
        (2) the <strong className="text-black">CapnoSoftware™</strong>, consisting of a
        comprehensive and customizable collection of 12 software Application Modules for use with
        PC and Apple computers, tablets, and cell phones, and
      </p>
      <p>
        (3) the <strong className="text-black">CapnoDatabase™</strong>, consisting of two
        HIPAA-compliant data analysis programs for creating, editing, and managing breathing and
        related physiology data reports.
      </p>
    </div>
  )
}

export function TheCapnoGoContent() {
  const { language } = useLanguage()
  return <>{getContentBlocks(language)['the-capnogo']}</>
}

export function ApplicationsContent() {
  const { language } = useLanguage()
  return <>{getContentBlocks(language).applications}</>
}

export function CapnoSystemsOverviewContent() {
  const { language } = useLanguage()
  return <>{getContentBlocks(language)['capnosystems-overview']}</>
}

export function CapnoSystemOptionsContent() {
  const { language } = useLanguage()
  return <>{getContentBlocks(language)['system-options']}</>
}

export function ProductsPricingContent() {
  const { language } = useLanguage()
  return <>{getContentBlocks(language).products}</>
}

export function HeadsetContent() {
  const { language } = useLanguage()
  return <>{getContentBlocks(language).headset}</>
}

export function SoftwareContent() {
  const { language } = useLanguage()
  return <>{getContentBlocks(language).software}</>
}

export function DatabaseContent() {
  const { language } = useLanguage()
  return <>{getContentBlocks(language).database}</>
}

export function ModulesContent({ onSelect }: { onSelect: (m: CapnoModule) => void }) {
  return (
    <div>
      <div className="space-y-4 text-gray-700 leading-relaxed mb-8">
        <p>
          <strong className="text-black">CapnoSoftware™</strong> in combination with the{' '}
          <strong className="text-black">CapnoDatabase™</strong> comprise a comprehensive
          collection of{' '}
          <strong className="italic">12 different CapnoGO™ software-application Modules</strong>{' '}
          that together provide very significant functionality with numerous and wide-ranging
          capabilities for doing breathing behavior analysis and CapnoLearning® education.
        </p>
        <p>
          The CapnoGO includes two of these 12 Application Modules, the{' '}
          <strong className="italic">Computer</strong> and <strong className="italic">Reports Modules</strong>.
          The remaining Modules are purchased individually ($250.00 each) for personal
          customization of breathing behavior learning systems or in{' '}
          <strong className="italic">
            recommended configurations, that is, <span className="text-black">CapnoSystems™</span>{' '}
            (Advanced, Professional, and Group)
          </strong>
          . Select a Module below to view details.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {modules.map((module) => (
          <button
            key={module.id}
            onClick={() => onSelect(module)}
            className="rounded-sm border border-gray-100 bg-white px-3 py-2 text-left hover:bg-purple-50 hover:border-purple-200 transition cursor-pointer"
          >
            <p className="font-semibold text-gray-900 text-sm">{module.name}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

function renderWithRedSpans(text: string) {
  const parts = text.split('§')
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="italic text-red-600">
        {part}
      </strong>
    ) : (
      part
    )
  )
}

export function ModuleDetail({ module }: { module: CapnoModule }) {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-black mb-4 text-center">{module.name}</h2>
      <p className="text-sm font-bold text-gray-900 text-center whitespace-pre-line">{module.tagline}</p>
      {module.paragraphs.map((p, idx) => (
        <p key={idx} className="text-gray-700 leading-relaxed text-sm">
          {renderWithRedSpans(p)}
        </p>
      ))}
      {module.requires && (
        <p
          className={`text-sm font-bold italic text-center ${
            module.requiresColor === 'red' ? 'text-red-600' : 'text-[rgb(77,0,77)]'
          }`}
        >
          {module.requires}
        </p>
      )}
    </div>
  )
}

export function WhichSystemContent() {
  const { language } = useLanguage()
  return <>{getContentBlocks(language)['advanced-or-professional']}</>
}

export function SystemsContent({ onSelect }: { onSelect: (s: CapnoSystem) => void }) {
  return (
    <div>
      <p className="text-gray-700 leading-relaxed mb-8">
        Modules are configured into recommended CapnoSystems™. Purchasing a System includes the
        Advanced Features Module for free. Select a System below to view details.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-12">
        {systems.map((system) => (
          <button
            key={system.id}
            onClick={() => onSelect(system)}
            className="rounded-sm border border-gray-100 bg-white px-3 py-2 text-left hover:bg-purple-50 hover:border-purple-200 transition cursor-pointer"
          >
            <p className="font-semibold text-gray-900 text-sm">{system.name}</p>
          </button>
        ))}
      </div>

      <WhichSystemContent />
    </div>
  )
}

export function SystemDetail({ system }: { system: CapnoSystem }) {
  const { language } = useLanguage()
  const labels = getContentBlocks(language)['system-detail']
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">{system.name}</h2>
      <p className="text-sm font-bold text-gray-900 text-center whitespace-pre-line">{system.subtitle}</p>
      <p className="text-sm font-medium text-gray-500 text-center">{labels.price}: {system.price}</p>

      <div>
        <h4 className="font-bold text-gray-900 mb-3">{labels.includes}:</h4>
        <ul className="space-y-2">
          {system.includes.map((item, idx) => (
            <li key={idx} className={`text-gray-700 text-sm ${item.startsWith('—') ? 'pl-4' : 'font-medium'}`}>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-purple-50 rounded-lg p-4 space-y-1">
        {system.subscriptions.map((s) => (
          <p key={s} className="text-sm font-medium text-black">
            {s}
          </p>
        ))}
      </div>

      {system.note && (
        <p className="text-sm font-bold italic text-black text-center border-t border-gray-100 pt-4">
          {system.note}
        </p>
      )}
    </div>
  )
}

export function SensorsContent() {
  const { language } = useLanguage()
  return <>{getContentBlocks(language).sensor}</>
}

export function InstrumentsContent() {
  const { language } = useLanguage()
  return <>{getContentBlocks(language).instruments}</>
}

export function SubscriptionContent() {
  const { language } = useLanguage()
  return <>{getContentBlocks(language)['annual-subscriptions']}</>
}

export function UpgradesContent() {
  return (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Upgrades &amp; Accessories</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-gray-50 rounded-lg shadow p-6">
          <h4 className="font-bold text-lg text-gray-900 mb-4">System Upgrades</h4>
          <div className="space-y-2 text-gray-700 text-sm">
            <p>Basic → Advanced System: <span className="font-bold">$750.00</span></p>
            <p>Basic → Professional System: <span className="font-bold">$1,500.00</span></p>
            <p>Advanced → Professional System: <span className="font-bold">$750.00</span></p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg shadow p-6">
          <h4 className="font-bold text-lg text-gray-900 mb-4">CapnoSensors™</h4>
          <div className="space-y-2 text-gray-700 text-sm">
            <p>Single: <span className="font-bold">$69.00</span></p>
            <p>Five: <span className="font-bold">$295.00</span> ($59.00 each)</p>
            <p>Ten: <span className="font-bold">$550.00</span> ($55.00 each)</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg shadow p-6">
          <h4 className="font-bold text-lg text-gray-900 mb-4">Extended Warranty</h4>
          <p className="text-gray-700 mb-2 text-sm">Must be purchased with CapnoGO</p>
          <p className="text-sm font-bold text-black">$145.00</p>
          <p className="text-sm text-gray-600 mt-2">Two years · Accidental damage · Excludes disposable CapnoSensor</p>
        </div>
      </div>
    </div>
  )
}
