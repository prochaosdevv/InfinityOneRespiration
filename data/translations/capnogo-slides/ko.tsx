import type { CapnogoSlidesTranslation } from '@/components/capnogo-slides'

// Korean translations for components/capnogo-slides.tsx's own copy.
const ko: CapnogoSlidesTranslation = {
  modulesOverviewTagline: '나만의 CapnoSystem을 구성해 보세요.',
  modulesOverviewParagraph1: (
    <>
      <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware™</strong>는{' '}
      <strong className="text-black">CapnoDatabase™</strong>와 결합하여{' '}
      <strong className="italic text-black">12개의 CapnoGO™ 소프트웨어 애플리케이션 모듈</strong>
      로 구성된 종합 컬렉션을 이루며, 이를 통해 호흡 행동 분석과 CapnoLearning® 교육을 위한
      폭넓은 기능을 제공합니다.
    </>
  ),
  modulesOverviewParagraph2: (
    <>
      <strong className="text-black">CapnoGO Basic</strong>에는 이러한 12개의 애플리케이션
      모듈 중{' '}
      <strong className="italic text-black">Basic</strong>과{' '}
      <strong className="italic text-black">Reports</strong> 모듈 두 가지가 포함되어 있습니다.
      나머지 모듈은 원하는 대로 개별 구매하여 CapnoSystems를 맞춤 구성하거나, E-Sports,
      Advanced, Professional, Group과 같은 권장 시스템 구성으로 구매할 수 있습니다.
    </>
  ),
  labels: {
    applications: '활용 분야',
    systemOptions: 'CapnoSystem 옵션',
    advancedOrProfessional: 'Advanced냐 Professional이냐',
    multipleInstruments: '다중 기기',
  },
}

export default ko
