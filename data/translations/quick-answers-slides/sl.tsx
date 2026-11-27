import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// Slovenian translations. Only ids present here override the English base —
// see getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const sl: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Kaj je CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® je učni program za analizo dihalnega vedenja, ki povezuje dihalno fiziologijo, izobraževalno kapnografijo in vedenjsko znanost za učenje dihalnih vzorcev in navad, ki optimizirajo dihanje.',
    ],
  },
  capnogo: {
    question: 'Kaj je CapnoGO™?',
    paragraphs: [
      'CapnoGO™ je revolucionarna nosljiva tehnologija — strojna in programska oprema skupaj —, ki omogoča CapnoLearning® v širokem naboru različnih življenjskih okoliščin in dejavnosti, duševnih in telesnih. Ponuja edinstveno učinkovit nabor orodij za prepoznavanje, urejanje, upravljanje in učenje dihalnih navad, vključno z opuščanjem slabih navad, ki ogrožajo dihanje ter imajo takojšnje, globoke, subtilne, dolgoročne in pogosto zahrbtne učinke na zdravje in učinkovitost.',
      'Sestavljen je iz CapnoHeadset™-a z njegovim elektronskim CapnoSensorjem, CapnoSoftware™-a (računalniki, mobilni telefoni, tablice) in CapnoDatabase™-a (v oblaku). Ponuja veliko več kot le zanimive in pomembne informacije o dihanju; nudi vedenjske rešitve v realnem času za učenje dihalnih navad in vedenja, ki optimizirajo dihanje.',
    ],
  },
  'who-for': {
    question: 'Za koga je namenjen CapnoGO™?',
    paragraphs: [
      'CapnoGO™ vključuje osebne, poklicne in organizacijske aplikacije za širok nabor izobraženega občinstva z resnim zanimanjem za znanost o dihanju, vključno s strokovnjaki IN njihovimi strankami, skupaj in neodvisno: športni trenerji, korporativni trenerji, svetovalci, reševalci, osebni trenerji, zdravstveni pedagogi, zdravstveni delavci, ponudniki socialnih storitev, strokovnjaki za duševno zdravje, svetovalci za učinkovitost, specialisti za samopomoč (npr. joga, meditacija) in učitelji.',
    ],
  },
  module: {
    question: 'Kaj je modul CapnoGO™?',
    paragraphs: [
      'CapnoSoftware™ v kombinaciji s CapnoDatabase™ sestavlja obsežna in prilagodljiva zbirka 12 programskih aplikacijskih modulov za uporabo na računalnikih PC in Apple, tablicah in mobilnih telefonih, ki skupaj ponujajo številne obsežne zmožnosti za analizo dihalnega vedenja in izobraževanje CapnoLearning®.',
    ],
  },
  system: {
    question: 'Kaj je CapnoSystem™?',
    paragraphs: [
      'Specifične konfiguracije modulov CapnoSoftware™ so CapnoSystems™. Sisteme lahko stranke prilagodijo same ali jih kupijo kot vnaprej konfigurirane sisteme, kot sledi:',
      'CapnoGO™ Basic: $995.00 — za vsakogar, ki ga zanima lastno dihanje, vključno z učenjem samozavedanja, samoraziskovanja in samouravnavanja dihanja (AER)',
      'CapnoSystem™ Advanced: $1,745.00 — za samostojne strokovnjake in uporabnike, ki želijo večjo uporabnost, vključno s ponujanjem storitev dihalnega učenja za pomoč drugim',
      'CapnoSystem™ Professional System: $2,495.00 — za organizacije, ki ponujajo storitve dihalnega učenja, kjer je upravljanje ljudi, dejavnosti in tehnologije ključnega pomena',
      'CapnoSystem™ Group (2 do 6 naprav): $1,745 za kos — za sočasno opazovanje do šestih strank med usposabljanjem, učenjem in demonstracijskimi sejami',
    ],
  },
  'right-system': {
    question: 'Kateri CapnoSystem™ je pravi zame?',
    paragraphs: [
      'Če vam je katera koli od naslednjih lastnosti/funkcij blizu, priporočamo CapnoSystem™ Professional.',
      '• Celovit sistem za upravljanje dihalnih storitev se zdi idealen.',
      '• V naši dejavnosti nameravamo uporabljati več naprav, npr. v fitnes centru.',
      '• CapnoGO™ bo uporabljal več kot en strokovnjak.',
      '• Podatke nameravamo zbirati na terenu, ne le na lokaciji.',
      '• Stranke bodo potrebovale lastne prijave za ogled svojih podatkov in poročil.',
      '• Naprave CapnoGO™ nameravamo oddajati v najem strankam.',
      '• Prilagajanje in avtomatizacija poročil o podatkih sta nam pomembna.',
      '• Nujno je, da lahko poročila o podatkih ustvarjamo brez povezave, ne le v oblaku.',
      '• Vgrajeni intervjujski obrazci za stranke in trenerje bi nam koristili.',
      '• CapnoGO™ bomo uporabljali v raziskovalne namene.',
      '• Multimodalno delo, tj. EMG in HRV, je temeljno za naše storitve.',
      '• Skupinsko delo z več strankami in napravami ustreza našemu modelu storitev.',
    ],
  },
  sensor: {
    question: 'Kaj je CapnoSensor™?',
    paragraphs: [
      'CapnoSensor je mikrosenzor za enkratno uporabo. Ta CapnoSensor™ se z ozko, prilagodljivo, ploščato žico prek magneta priključi na CapnoHeadset™ in ga je mogoče v nekaj sekundah zamenjati, kadar je to potrebno ali zaželeno. Če je vaša naprava nekalibrirana ali se zdi, da signal CO₂ napačno bere, senzor zavrzite in ga zamenjajte z novim.',
    ],
  },
  warranty: {
    question: 'Kakšna je garancija za CapnoGO™?',
    paragraphs: [
      'Garancije veljajo za CapnoGO Headset™. Garancije NE vključujejo CapnoSensors™, ki se štejejo za potrošni material in ne za del naprave.',
      'Standardna garancija za CapnoGO velja eno leto in vključuje dele, delo in vračilo pošiljke, če to zahteva proizvajalec Better Physiology Ltd. Garancija se aktivira na dan odpošiljanja naprave CapnoGO.',
      'Na voljo je tudi program podaljšane garancije za $145.00.',
    ],
  },
  'customer-help': {
    question: 'Kako lahko kot stranka dobim pomoč?',
    paragraphs: [
      'Za vas ponujamo spletno stran za pomoč strankam (www.capno.us)!',
      'Zagotavljamo vam dostop do storitev, ki segajo od večjezične umetne inteligence in poročil do programov usposabljanja in osebnih posvetovanj.',
    ],
  },
  'learn-capnolearning': {
    question: 'Kako se naučim izvajati CapnoLearning®?',
    paragraphs: [
      'Če ste zasebni uporabnik, je vsem strankam na voljo PDF različica knjige CapnoLearning: An Introductory Guide.',
      'Če ste strokovnjak, ki ponuja dihalne storitve, obiščite www.bp.edu ali kliknite tukaj za brošuro. Professional School of Behavioral Health Sciences ponuja certifikacijski program v CapnoLearning®.',
    ],
  },
}

export default sl
