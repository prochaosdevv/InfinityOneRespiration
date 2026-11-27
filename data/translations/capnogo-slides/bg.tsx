import type { CapnogoSlidesTranslation } from '@/components/capnogo-slides'

// Bulgarian translations for components/capnogo-slides.tsx's own copy.
const bg: CapnogoSlidesTranslation = {
  modulesOverviewTagline: 'Конфигурирайте своя собствен CapnoSystem.',
  modulesOverviewParagraph1: (
    <>
      <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware™</strong>, в комбинация с{' '}
      <strong className="text-black">CapnoDatabase™</strong>, представлява цялостна колекция от{' '}
      <strong className="italic text-black">12 софтуерни приложни модула CapnoGO™</strong>,
      които заедно осигуряват широкообхватна функционалност за анализ на поведението при дишане
      и обучение по CapnoLearning®.
    </>
  ),
  modulesOverviewParagraph2: (
    <>
      <strong className="text-black">CapnoGO Basic</strong> включва два от тези 12 приложни
      модула, модулите <strong className="italic text-black">Basic</strong> и{' '}
      <strong className="italic text-black">Reports</strong>. Останалите модули можете да
      закупите поотделно, за да персонализирате CapnoSystems според предпочитанията си, или в
      препоръчани конфигурации на системата: E-Sports, Advanced, Professional и Group.
    </>
  ),
  labels: {
    applications: 'Приложения',
    systemOptions: 'Опции за CapnoSystem',
    advancedOrProfessional: 'Advanced или Professional',
    multipleInstruments: 'Множество Инструменти',
  },
}

export default bg
