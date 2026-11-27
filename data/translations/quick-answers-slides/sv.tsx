import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// Swedish translations. Only ids present here override the English base —
// see getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const sv: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Vad är CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® är ett inlärningsprogram för andningsbeteendeanalys som förenar andningsfysiologi, pedagogisk kapnografi och beteendevetenskap för att lära sig andningsbeteenden och vanor som optimerar andningen.',
    ],
  },
  capnogo: {
    question: 'Vad är CapnoGO™?',
    paragraphs: [
      'CapnoGO™ är banbrytande bärbar teknik — hårdvara och mjukvara tillsammans — som gör CapnoLearning® möjligt under ett brett spektrum av olika livssituationer och aktiviteter, både mentala och fysiska. Den erbjuder en unikt kraftfull verktygslåda för att identifiera, redigera, hantera och lära sig andningsvanor, inklusive att avlära dåliga vanor som äventyrar andningen och har omedelbara, djupgående, subtila, långsiktiga och ofta lömska effekter på hälsa och prestation.',
      'Den består av CapnoHeadset™ med dess elektroniska CapnoSensor, CapnoSoftware™ (datorer, mobiltelefoner, surfplattor) och CapnoDatabase™ (i molnet). Den gör mycket mer än att bara ge intressant och viktig information om andning; den erbjuder beteendemässiga lösningar i realtid för att lära sig andningsvanor och beteenden som optimerar andningen.',
    ],
  },
  'who-for': {
    question: 'Vem är CapnoGO™ till för?',
    paragraphs: [
      'CapnoGO™ omfattar personliga, professionella och organisatoriska tillämpningar för ett brett spektrum av kunniga målgrupper med ett seriöst intresse för andningsvetenskap, inklusive både vårdgivare OCH deras klienter, tillsammans och oberoende av varandra: idrottscoacher, företagsutbildare, rådgivare, räddningspersonal, personliga tränare, hälsopedagoger, vårdgivare, socialarbetare, mentalvårdspersonal, prestationskonsulter, självhjälpsspecialister (t.ex. yoga, meditation) och lärare.',
    ],
  },
  module: {
    question: 'Vad är en CapnoGO™-modul?',
    paragraphs: [
      'CapnoSoftware™, i kombination med CapnoDatabase™, består av en omfattande och anpassningsbar samling av 12 mjukvarumoduler för användning med PC- och Apple-datorer, surfplattor och mobiltelefoner, som tillsammans erbjuder en mängd olika möjligheter för andningsbeteendeanalys och CapnoLearning®-utbildning.',
    ],
  },
  system: {
    question: 'Vad är ett CapnoSystem™?',
    paragraphs: [
      'Specifika konfigurationer av CapnoSoftware™-moduler är CapnoSystems™. Systemen kan anpassas av kunder eller köpas som förkonfigurerade system enligt följande:',
      'CapnoGO™ Basic: $995.00 — för alla som är intresserade av sin egen andning, inklusive att lära sig andningsrelaterad självmedvetenhet, självutforskning och självreglering (AER)',
      'CapnoSystem™ Advanced: $1 745,00 — för ensamverksamma yrkesutövare och användare som vill ha mer funktionalitet, inklusive att erbjuda andningsinlärningstjänster för att hjälpa andra',
      'CapnoSystem™ Professional System: $2 495,00 — för organisationer som erbjuder andningsinlärningstjänster, där det är avgörande att hantera människor, aktiviteter och teknik',
      'CapnoSystem™ Group (2 till 6 instrument): $1 745 styck — för samtidig observation av upp till sex klienter under utbildnings-, inlärnings- och demonstrationssessioner',
    ],
  },
  'right-system': {
    question: 'Vilket CapnoSystem™ är rätt för mig?',
    paragraphs: [
      'Om något av följande funktioner/egenskaper stämmer in på dig rekommenderar vi ett CapnoSystem™ Professional.',
      '• Ett heltäckande system för att hantera andningstjänster låter idealiskt.',
      '• Vi planerar att använda flera instrument i vår verksamhet, t.ex. på ett gym.',
      '• Mer än en yrkesutövare kommer att använda CapnoGO™.',
      '• Vi planerar att samla in data i fält, inte bara på plats.',
      '• Klienter kommer att behöva egna inloggningar för att se sina data och rapporter.',
      '• Vi planerar att hyra ut CapnoGO™-instrument till klienter.',
      '• Att anpassa och automatisera datarapporter är viktigt för oss.',
      '• Det är avgörande att vi kan skapa datarapporter offline, inte bara i molnet.',
      '• Inbyggda intervjuformulär för klienter och tränare skulle vara till hjälp för oss.',
      '• Vi kommer att använda CapnoGO™ i forskningssyfte.',
      '• Multimodalt arbete, dvs. EMG och HRV, är grundläggande för våra tjänster.',
      '• Gruppwork med flera klienter och instrument passar vår tjänstemodell.',
    ],
  },
  sensor: {
    question: 'Vad är CapnoSensor™?',
    paragraphs: [
      'CapnoSensor är en engångsmikrosensor. Denna CapnoSensor™ ansluts till CapnoHeadset™ med en smal, flexibel, platt kabel via magnet och kan bytas ut på några sekunder vid behov eller önskemål. Om ditt instrument är okalibrerat eller CO₂-signalen verkar avläsas felaktigt, kassera sensorn och byt ut den mot en ny.',
    ],
  },
  warranty: {
    question: 'Vad gäller för CapnoGO™-garantin?',
    paragraphs: [
      'Garantierna gäller för CapnoGO Headset™. Garantierna omfattar INTE CapnoSensors™, som betraktas som förbrukningsvaror och inte en del av instrumentet.',
      'Standardgarantin för CapnoGO gäller i ett år och omfattar delar, arbete och returfrakt om det krävs av tillverkaren, Better Physiology Ltd. Garantin aktiveras vid CapnoGOs leveransdatum.',
      'Ett program för förlängd garanti finns också tillgängligt för $145.00.',
    ],
  },
  'customer-help': {
    question: 'Hur får jag hjälp som kund?',
    paragraphs: [
      'Vi erbjuder en kundtjänstwebbplats (www.capno.us) bara för dig!',
      'Vi ger dig tillgång till tjänster som sträcker sig från flerspråkig AI och nyhetsrapporter till utbildningsprogram och personliga konsultationer.',
    ],
  },
  'learn-capnolearning': {
    question: 'Hur lär jag mig att utöva CapnoLearning®?',
    paragraphs: [
      'Om du är en privat användare tillhandahålls en PDF-version av boken CapnoLearning: An Introductory Guide till alla kunder.',
      'Om du är en yrkesutövare som erbjuder andningstjänster, gå till www.bp.edu eller klicka här för en broschyr. Professional School of Behavioral Health Sciences erbjuder ett certifieringsprogram inom CapnoLearning®.',
    ],
  },
}

export default sv
