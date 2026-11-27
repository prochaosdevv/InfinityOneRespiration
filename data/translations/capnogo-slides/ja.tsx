import type { CapnogoSlidesTranslation } from '@/components/capnogo-slides'

// Japanese translations for components/capnogo-slides.tsx's own copy.
const ja: CapnogoSlidesTranslation = {
  modulesOverviewTagline: 'あなただけのCapnoSystemを構成しましょう。',
  modulesOverviewParagraph1: (
    <>
      <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware™</strong>は、
      <strong className="text-black">CapnoDatabase™</strong>と組み合わせることで、
      <strong className="italic text-black">12種類のCapnoGO™ソフトウェアアプリケーションモジュール</strong>
      からなる包括的なコレクションを構成し、呼吸行動分析とCapnoLearning®教育のための幅広い機能を提供します。
    </>
  ),
  modulesOverviewParagraph2: (
    <>
      <strong className="text-black">CapnoGO Basic</strong>には、これら12のアプリケーションモジュールのうち
      <strong className="italic text-black">Basic</strong>と
      <strong className="italic text-black">Reports</strong>の2つのモジュールが含まれています。
      残りのモジュールは、お好みに合わせて個別に購入してCapnoSystemsをカスタマイズすることも、
      E-Sports、Advanced、Professional、Groupといった推奨システム構成として購入することもできます。
    </>
  ),
  labels: {
    applications: '活用事例',
    systemOptions: 'CapnoSystemオプション',
    advancedOrProfessional: 'AdvancedかProfessionalか',
    multipleInstruments: '複数の機器',
  },
}

export default ja
