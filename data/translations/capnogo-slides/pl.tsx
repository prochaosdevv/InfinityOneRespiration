import type { CapnogoSlidesTranslation } from '@/components/capnogo-slides'

// Polish translations for components/capnogo-slides.tsx's own copy.
const pl: CapnogoSlidesTranslation = {
  modulesOverviewTagline: 'Skonfiguruj własny CapnoSystem.',
  modulesOverviewParagraph1: (
    <>
      <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware™</strong>, w połączeniu z{' '}
      <strong className="text-black">CapnoDatabase™</strong>, tworzy kompleksowy zbiór{' '}
      <strong className="italic text-black">12 Modułów oprogramowania aplikacyjnego CapnoGO™</strong>{' '}
      które razem zapewniają szeroką funkcjonalność do analizy zachowań oddechowych i edukacji
      CapnoLearning®.
    </>
  ),
  modulesOverviewParagraph2: (
    <>
      <strong className="text-black">CapnoGO Basic</strong> zawiera dwa z tych 12 Modułów
      Aplikacyjnych, Moduły <strong className="italic text-black">Basic</strong> i{' '}
      <strong className="italic text-black">Reports</strong>. Pozostałe Moduły możesz kupić
      osobno, aby dostosować CapnoSystems do własnych preferencji, lub w zalecanych
      konfiguracjach Systemowych: E-Sports, Advanced, Professional i Group.
    </>
  ),
  labels: {
    applications: 'Zastosowania',
    systemOptions: 'Opcje CapnoSystem',
    advancedOrProfessional: 'Advanced czy Professional',
    multipleInstruments: 'Wiele Instrumentów',
  },
}

export default pl
