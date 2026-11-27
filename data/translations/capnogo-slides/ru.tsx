import type { CapnogoSlidesTranslation } from '@/components/capnogo-slides'

// Russian translations for components/capnogo-slides.tsx's own copy.
const ru: CapnogoSlidesTranslation = {
  modulesOverviewTagline: 'Настройте собственный CapnoSystem.',
  modulesOverviewParagraph1: (
    <>
      <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware™</strong> в сочетании с{' '}
      <strong className="text-black">CapnoDatabase™</strong> образует комплексный набор из{' '}
      <strong className="italic text-black">12 программных модулей приложений CapnoGO™</strong>,
      которые вместе обеспечивают широкий функционал для анализа дыхательного поведения и
      обучения CapnoLearning®.
    </>
  ),
  modulesOverviewParagraph2: (
    <>
      <strong className="text-black">CapnoGO Basic</strong> включает два из этих 12 Модулей
      приложений — Модули <strong className="italic text-black">Basic</strong> и{' '}
      <strong className="italic text-black">Reports</strong>. Остальные Модули можно приобрести
      по отдельности, чтобы настроить CapnoSystems по своему усмотрению, либо в рекомендуемых
      конфигурациях Систем: E-Sports, Advanced, Professional и Group.
    </>
  ),
  labels: {
    applications: 'Применение',
    systemOptions: 'Варианты CapnoSystem',
    advancedOrProfessional: 'Advanced или Professional',
    multipleInstruments: 'Несколько инструментов',
  },
}

export default ru
