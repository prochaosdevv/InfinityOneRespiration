import type { CapnogoSlidesTranslation } from '@/components/capnogo-slides'

// Czech translations for components/capnogo-slides.tsx's own copy.
const cs: CapnogoSlidesTranslation = {
  modulesOverviewTagline: 'Nakonfigurujte si svůj vlastní CapnoSystem.',
  modulesOverviewParagraph1: (
    <>
      <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware™</strong> v kombinaci s{' '}
      <strong className="text-black">CapnoDatabase™</strong> tvoří komplexní sbírku{' '}
      <strong className="italic text-black">12 softwarových aplikačních modulů CapnoGO™</strong>,
      které společně poskytují širokou funkčnost pro analýzu dechového chování a vzdělávání v
      rámci CapnoLearning®.
    </>
  ),
  modulesOverviewParagraph2: (
    <>
      <strong className="text-black">CapnoGO Basic</strong> zahrnuje dva z těchto 12 aplikačních
      modulů, moduly <strong className="italic text-black">Basic</strong> a{' '}
      <strong className="italic text-black">Reports</strong>. Zbývající moduly si můžete
      zakoupit jednotlivě a přizpůsobit CapnoSystems svým preferencím, nebo v doporučených
      konfiguracích systému: E-Sports, Advanced, Professional a Group.
    </>
  ),
  labels: {
    applications: 'Aplikace',
    systemOptions: 'Možnosti CapnoSystem',
    advancedOrProfessional: 'Advanced nebo Professional',
    multipleInstruments: 'Více Přístrojů',
  },
}

export default cs
