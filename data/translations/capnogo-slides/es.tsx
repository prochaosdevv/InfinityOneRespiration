import type { CapnogoSlidesTranslation } from '@/components/capnogo-slides'

// Spanish translations for components/capnogo-slides.tsx's own copy
// (ModulesOverview heading/paragraphs and sidebar nav labels).
const es: CapnogoSlidesTranslation = {
  modulesOverviewTagline: 'Configura tu propio CapnoSystem.',
  modulesOverviewParagraph1: (
    <>
      <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware™</strong>, en combinación
      con la <strong className="text-black">CapnoDatabase™</strong>, conforma una colección
      integral de{' '}
      <strong className="italic text-black">12 Módulos de aplicación de software CapnoGO™</strong>{' '}
      que juntos ofrecen una funcionalidad de amplio alcance para el análisis del comportamiento
      respiratorio y la educación en CapnoLearning®.
    </>
  ),
  modulesOverviewParagraph2: (
    <>
      El <strong className="text-black">CapnoGO Basic</strong> incluye dos de estos 12 Módulos
      de Aplicación, los Módulos <strong className="italic text-black">Basic</strong> y{' '}
      <strong className="italic text-black">Reports</strong>. Puedes comprar los Módulos
      restantes de forma individual para personalizar tus CapnoSystems según tus preferencias, o
      en configuraciones de Sistema recomendadas: E-Sports, Advanced, Professional y Group.
    </>
  ),
  labels: {
    applications: 'Aplicaciones',
    systemOptions: 'Opciones de CapnoSystem',
    advancedOrProfessional: 'Avanzado o Profesional',
    multipleInstruments: 'Múltiples Instrumentos',
  },
}

export default es
