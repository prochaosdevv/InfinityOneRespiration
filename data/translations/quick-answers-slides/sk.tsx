import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// Slovak translations. Only ids present here override the English base —
// see getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const sk: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Čo je CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® je vzdelávací program zameraný na analýzu dychového správania, ktorý spája dychovú fyziológiu, edukačnú kapnografiu a behaviorálnu vedu s cieľom osvojiť si dychové vzorce a návyky, ktoré optimalizujú dýchanie.',
    ],
  },
  capnogo: {
    question: 'Čo je CapnoGO™?',
    paragraphs: [
      'CapnoGO™ je revolučná nositeľná technológia — hardvér a softvér dohromady —, ktorá umožňuje CapnoLearning® v širokej škále rôznych životných okolností a činností, mentálnych aj fyzických. Ponúka jedinečne účinnú súpravu nástrojov na rozpoznávanie, úpravu, správu a osvojovanie dychových návykov, vrátane odnaučenia sa zlým návykom, ktoré narúšajú dýchanie a majú okamžité, hlboké, jemné, dlhodobé a často zákerné účinky na zdravie a výkonnosť.',
      'Skladá sa z CapnoHeadset™u s jeho elektronickým CapnoSensorom, CapnoSoftware™u (počítače, mobilné telefóny, tablety) a CapnoDatabase™ (v cloude). Robí oveľa viac než len poskytuje zaujímavé a dôležité informácie o dýchaní; ponúka behaviorálne riešenia v reálnom čase na osvojenie dychových návykov a správania, ktoré optimalizujú dýchanie.',
    ],
  },
  'who-for': {
    question: 'Pre koho je CapnoGO™ určený?',
    paragraphs: [
      'CapnoGO™ zahŕňa osobné, profesionálne a organizačné využitie pre širokú škálu vzdelaného publika so seriózny záujmom o vedu o dýchaní, vrátane odborníkov AJ ich klientov, spoločne aj nezávisle: športoví tréneri, firemní lektori, poradcovia, záchranári, osobní tréneri, zdravotní pedagógovia, zdravotnícki pracovníci, poskytovatelia sociálnych služieb, odborníci na duševné zdravie, konzultanti výkonnosti, špecialisti na svojpomoc (napr. jóga, meditácia) a učitelia.',
    ],
  },
  module: {
    question: 'Čo je modul CapnoGO™?',
    paragraphs: [
      'CapnoSoftware™ v kombinácii s CapnoDatabase™ tvorí komplexnú a prispôsobiteľnú súpravu 12 softvérových aplikačných modulov na použitie na počítačoch PC a Apple, tabletoch a mobilných telefónoch, ktoré spoločne ponúkajú množstvo širokých možností pre analýzu dychového správania a výučbu CapnoLearning®.',
    ],
  },
  system: {
    question: 'Čo je CapnoSystem™?',
    paragraphs: [
      'Konkrétne konfigurácie modulov CapnoSoftware™ tvoria CapnoSystems™. Systémy si môžu zákazníci prispôsobiť sami alebo ich zakúpiť ako vopred nakonfigurované systémy takto:',
      'CapnoGO™ Basic: $995.00 — pre kohokoľvek, koho zaujíma vlastné dýchanie, vrátane osvojenia si sebauvedomenia, sebaskúmania a sebaregulácie dýchania (AER)',
      'CapnoSystem™ Advanced: $1,745.00 — pre samostatných odborníkov a používateľov, ktorí chcú väčšiu využiteľnosť, vrátane poskytovania služieb dychového vzdelávania na pomoc iným',
      'CapnoSystem™ Professional System: $2,495.00 — pre organizácie ponúkajúce služby dychového vzdelávania, kde je nevyhnutná správa ľudí, aktivít a technológií',
      'CapnoSystem™ Group (2 až 6 prístrojov): $1,745 za kus — na súčasné pozorovanie až šiestich klientov počas školiacich, výukových a demonštračných sedení',
    ],
  },
  'right-system': {
    question: 'Ktorý CapnoSystem™ je pre mňa ten pravý?',
    paragraphs: [
      'Ak vás oslovuje ktorýkoľvek z nasledujúcich bodov, odporúčame CapnoSystem™ Professional.',
      '• Komplexný systém na správu dychových služieb znie ideálne.',
      '• Plánujeme v našom podnikaní používať viac prístrojov, napr. vo fitness centre.',
      '• CapnoGO™ bude používať viac ako jeden odborník.',
      '• Plánujeme zbierať dáta v teréne, nielen na mieste.',
      '• Klienti budú potrebovať vlastné prihlasovacie údaje na zobrazenie svojich dát a správ.',
      '• Plánujeme prenajímať prístroje CapnoGO™ klientom.',
      '• Prispôsobenie a automatizácia dátových správ je pre nás dôležité.',
      '• Je nevyhnutné, aby sme mohli vytvárať dátové správy offline, nielen v cloude.',
      '• Zabudované dotazníkové formuláre pre klientov a trénerov by nám boli užitočné.',
      '• Budeme CapnoGO™ používať na výskumné účely.',
      '• Multimodálna práca, t. j. EMG a HRV, je pre naše služby zásadná.',
      '• Skupinová práca s viacerými klientmi a prístrojmi zodpovedá nášmu modelu služieb.',
    ],
  },
  sensor: {
    question: 'Čo je CapnoSensor™?',
    paragraphs: [
      'CapnoSensor je jednorazový mikrosenzor. Tento CapnoSensor™ sa pripája k CapnoHeadset™u pomocou úzkeho, ohybného plochého vodiča pomocou magnetu a v prípade potreby alebo želania ho možno vymeniť v priebehu pár sekúnd. Ak je váš prístroj nekalibrovaný alebo sa zdá, že signál CO₂ číta nesprávne, senzor zlikvidujte a nahraďte ho iným.',
    ],
  },
  warranty: {
    question: 'Aká je záruka na CapnoGO™?',
    paragraphs: [
      'Záruky sa vzťahujú na CapnoGO Headset™. Záruky NEZAHŔŇAJÚ CapnoSensors™, ktoré sa považujú za spotrebný materiál, a nie za súčasť prístroja.',
      'Štandardná záruka na CapnoGO platí jeden rok a zahŕňa diely, prácu a spätnú prepravu, ak to vyžaduje výrobca, spoločnosť Better Physiology Ltd. Záruka sa aktivuje dňom odoslania CapnoGO.',
      'K dispozícii je aj program predĺženej záruky za $145.00.',
    ],
  },
  'customer-help': {
    question: 'Ako môžem ako zákazník získať pomoc?',
    paragraphs: [
      'Ponúkame webovú stránku zákazníckeho servisu (www.capno.us) priamo pre vás!',
      'Poskytujeme vám prístup k službám siahajúcim od viacjazyčnej umelej inteligencie a spravodajských prehľadov až po školiace programy a osobné konzultácie.',
    ],
  },
  'learn-capnolearning': {
    question: 'Ako sa môžem naučiť praktizovať CapnoLearning®?',
    paragraphs: [
      'Ak ste súkromným používateľom, všetkým zákazníkom je poskytovaná verzia knihy CapnoLearning: An Introductory Guide vo formáte PDF.',
      'Ak ste odborník poskytujúci dychové služby, navštívte www.bp.edu alebo kliknite sem pre brožúru. Professional School of Behavioral Health Sciences ponúka certifikačný program v CapnoLearning®.',
    ],
  },
}

export default sk
