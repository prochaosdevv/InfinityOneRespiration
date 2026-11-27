import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// Czech translations. Only ids present here override the English base — see
// getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const cs: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Co je CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® je vzdělávací program pro analýzu dechového chování, který propojuje dechovou fyziologii, výukovou kapnografii a behaviorální vědu za účelem osvojení dechových vzorců a návyků optimalizujících dýchání.',
    ],
  },
  capnogo: {
    question: 'Co je CapnoGO™?',
    paragraphs: [
      'CapnoGO™ je revoluční nositelná technologie — hardware a software dohromady — která umožňuje CapnoLearning® v celé řadě různých životních okolností a činností, mentálních i fyzických. Poskytuje jedinečně účinnou sadu nástrojů pro rozpoznávání, úpravu, správu a osvojování dechových návyků, včetně odnaučení se špatným návykům, které narušují dýchání a mají okamžité, hluboké, jemné, dlouhodobé a často zákeřné účinky na zdraví a výkonnost.',
      'Skládá se z CapnoHeadset™u s jeho elektronickým CapnoSensorem, CapnoSoftware™u (počítače, mobilní telefony, tablety) a CapnoDatabase™ (v cloudu). Dělá mnohem víc než jen poskytuje zajímavé a důležité informace o dýchání; nabízí behaviorální řešení v reálném čase pro osvojení dechových návyků a chování, které optimalizují dýchání.',
    ],
  },
  'who-for': {
    question: 'Pro koho je CapnoGO™ určen?',
    paragraphs: [
      'CapnoGO™ zahrnuje osobní, profesní a organizační využití pro širokou škálu vzdělaného publika se seriózním zájmem o vědu o dýchání, včetně odborníků I jejich klientů, společně i nezávisle: sportovní trenéři, firemní lektoři, poradci, záchranáři, osobní trenéři, zdravotní pedagogové, zdravotničtí pracovníci, poskytovatelé sociálních služeb, odborníci na duševní zdraví, konzultanti výkonnosti, specialisté na svépomoc (např. jóga, meditace) a učitelé.',
    ],
  },
  module: {
    question: 'Co je modul CapnoGO™?',
    paragraphs: [
      'CapnoSoftware™ v kombinaci s CapnoDatabase™ tvoří komplexní a přizpůsobitelnou sadu 12 softwarových aplikačních modulů pro použití na počítačích PC a Apple, tabletech a mobilních telefonech, které společně nabízejí řadu širokých možností pro analýzu dechového chování a výuku CapnoLearning®.',
    ],
  },
  system: {
    question: 'Co je CapnoSystem™?',
    paragraphs: [
      'Konkrétní konfigurace modulů CapnoSoftware™ tvoří CapnoSystems™. Systémy si mohou zákazníci přizpůsobit sami nebo je zakoupit jako předkonfigurované systémy takto:',
      'CapnoGO™ Basic: $995.00 — pro kohokoli, koho zajímá vlastní dýchání, včetně osvojení si sebeuvědomění, sebezkoumání a seberegulace dýchání (AER)',
      'CapnoSystem™ Advanced: $1,745.00 — pro samostatné odborníky a uživatele, kteří chtějí větší využitelnost, včetně poskytování služeb dechového vzdělávání pro pomoc druhým',
      'CapnoSystem™ Professional System: $2,495.00 — pro organizace nabízející služby dechového vzdělávání, kde je zásadní správa lidí, činností a technologií',
      'CapnoSystem™ Group (2 až 6 přístrojů): $1,745 za kus — pro simultánní pozorování až šesti klientů během školicích, výukových a demonstračních sezení',
    ],
  },
  'right-system': {
    question: 'Který CapnoSystem™ je pro mě ten pravý?',
    paragraphs: [
      'Pokud vás oslovuje jakýkoli z následujících bodů, doporučujeme CapnoSystem™ Professional.',
      '• Komplexní systém pro správu dechových služeb zní ideálně.',
      '• Plánujeme v našem podnikání používat více přístrojů, např. ve fitness centru.',
      '• CapnoGO™ bude používat více než jeden odborník.',
      '• Plánujeme sbírat data v terénu, nejen na místě.',
      '• Klienti budou potřebovat vlastní přihlašovací údaje pro zobrazení svých dat a zpráv.',
      '• Plánujeme pronajímat přístroje CapnoGO™ klientům.',
      '• Přizpůsobení a automatizace datových zpráv je pro nás důležité.',
      '• Je nezbytné, abychom mohli vytvářet datové zprávy offline, nejen v cloudu.',
      '• Vestavěné dotazníkové formuláře pro klienty a trenéry by nám byly užitečné.',
      '• Budeme CapnoGO™ používat pro výzkumné účely.',
      '• Multimodální práce, tj. EMG a HRV, je pro naše služby zásadní.',
      '• Skupinová práce s více klienty a přístroji odpovídá našemu modelu služeb.',
    ],
  },
  sensor: {
    question: 'Co je CapnoSensor™?',
    paragraphs: [
      'CapnoSensor je jednorázový mikrosenzor. Tento CapnoSensor™ se připojuje k CapnoHeadset™u pomocí úzkého, ohebného plochého vodiče pomocí magnetu a je v případě potřeby nebo přání vyměnitelný během pár sekund. Pokud je váš přístroj nekalibrovaný nebo se zdá, že signál CO₂ čte nesprávně, senzor zlikvidujte a nahraďte jej jiným.',
    ],
  },
  warranty: {
    question: 'Jaká je záruka na CapnoGO™?',
    paragraphs: [
      'Záruky se vztahují na CapnoGO Headset™. Záruky NEZAHRNUJÍ CapnoSensors™, které jsou považovány za spotřební materiál a nikoli za součást přístroje.',
      'Standardní záruka na CapnoGO platí po dobu jednoho roku a zahrnuje díly, práci a přepravu zpět, pokud to vyžaduje výrobce, společnost Better Physiology Ltd. Záruka se aktivuje dnem odeslání CapnoGO.',
      'K dispozici je také program prodloužené záruky za $145.00.',
    ],
  },
  'customer-help': {
    question: 'Jak mohu jako zákazník získat pomoc?',
    paragraphs: [
      'Nabízíme webové stránky zákaznického servisu (www.capno.us) přímo pro vás!',
      'Poskytujeme vám přístup ke službám sahajícím od vícejazyčné umělé inteligence a zpravodajských přehledů až po školicí programy a osobní konzultace.',
    ],
  },
  'learn-capnolearning': {
    question: 'Jak se mohu naučit praktikovat CapnoLearning®?',
    paragraphs: [
      'Pokud jste soukromým uživatelem, všem zákazníkům je poskytována verze knihy CapnoLearning: An Introductory Guide ve formátu PDF.',
      'Pokud jste odborníkem poskytujícím dechové služby, navštivte www.bp.edu nebo klikněte zde pro brožuru. Professional School of Behavioral Health Sciences nabízí certifikační program v CapnoLearning®.',
    ],
  },
}

export default cs
