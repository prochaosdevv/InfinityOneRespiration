import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// Norwegian translations. Only ids present here override the English base —
// see getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const no: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Hva er CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® er et læringsprogram for pusteatferdsanalyse som forener respirasjonsfysiologi, pedagogisk kapnografi og atferdsvitenskap for å lære pusteatferd og vaner som optimaliserer pusten.',
    ],
  },
  capnogo: {
    question: 'Hva er CapnoGO™?',
    paragraphs: [
      'CapnoGO™ er banebrytende bærbar teknologi — maskinvare og programvare sammen — som gjør CapnoLearning® mulig i et bredt spekter av ulike livssituasjoner og aktiviteter, mentale og fysiske. Den gir en unikt kraftfull verktøykasse for å identifisere, redigere, håndtere og lære pustevaner, inkludert å avlære dårlige vaner som svekker pusten og har umiddelbare, dyptgripende, subtile, langsiktige og ofte lumske effekter på helse og prestasjon.',
      'Den består av CapnoHeadset™ med sin elektroniske CapnoSensor, CapnoSoftware™ (datamaskiner, mobiltelefoner, nettbrett) og CapnoDatabase™ (i skyen). Den gjør mye mer enn bare å gi interessant og viktig informasjon om pusting; den gir sanntids atferdsløsninger for å lære pustevaner og atferd som optimaliserer pusten.',
    ],
  },
  'who-for': {
    question: 'Hvem er CapnoGO™ for?',
    paragraphs: [
      'CapnoGO™ omfatter personlige, profesjonelle og organisatoriske bruksområder for et bredt spekter av kunnskapsrike målgrupper med en seriøs interesse for pustevitenskap, inkludert både behandlere OG deres klienter, sammen og uavhengig: idrettstrenere, bedriftstrenere, rådgivere, nødetatspersonell, personlige trenere, helsepedagoger, helsepersonell, tjenesteytere innen sosialt arbeid, psykisk helsepersonell, prestasjonskonsulenter, selvhjelpsspesialister (f.eks. yoga, meditasjon) og lærere.',
    ],
  },
  module: {
    question: 'Hva er en CapnoGO™-modul?',
    paragraphs: [
      'CapnoSoftware™, i kombinasjon med CapnoDatabase™, består av en omfattende og tilpasningsdyktig samling av 12 programvaremoduler for bruk med PC- og Apple-datamaskiner, nettbrett og mobiltelefoner, som til sammen gir en rekke ulike muligheter for pusteatferdsanalyse og CapnoLearning®-opplæring.',
    ],
  },
  system: {
    question: 'Hva er et CapnoSystem™?',
    paragraphs: [
      'Spesifikke konfigurasjoner av CapnoSoftware™-moduler er CapnoSystems™. Systemene kan tilpasses av kundene eller kjøpes som forhåndskonfigurerte systemer som følger:',
      'CapnoGO™ Basic: $995.00 — for alle som er interessert i sin egen pusting, inkludert å lære pusterelatert selvbevissthet, selvutforskning og selvregulering (AER)',
      'CapnoSystem™ Advanced: $1 745,00 — for solobehandlere og brukere som ønsker mer nytteverdi, inkludert å tilby pustelæringstjenester for å hjelpe andre',
      'CapnoSystem™ Professional System: $2 495,00 — for organisasjoner som tilbyr pustelæringstjenester, der det er avgjørende å administrere mennesker, aktiviteter og teknologi',
      'CapnoSystem™ Group (2 til 6 instrumenter): $1 745 per stykk — for samtidig observasjon av opptil seks klienter under trenings-, lærings- og demonstrasjonsøkter',
    ],
  },
  'right-system': {
    question: 'Hvilket CapnoSystem™ passer for meg?',
    paragraphs: [
      'Hvis noen av følgende funksjoner/egenskaper stemmer for deg, anbefaler vi et CapnoSystem™ Professional.',
      '• Et omfattende system for å administrere pustetjenester høres ideelt ut.',
      '• Vi planlegger å bruke flere instrumenter i virksomheten vår, f.eks. på et treningssenter.',
      '• Mer enn én behandler vil bruke CapnoGO™.',
      '• Vi planlegger å samle inn data i felt, ikke bare på stedet.',
      '• Klienter vil trenge egne innlogginger for å se sine data og rapporter.',
      '• Vi planlegger å leie ut CapnoGO™-instrumenter til klienter.',
      '• Å tilpasse og automatisere datarapporter er viktig for oss.',
      '• Det er avgjørende at vi kan lage datarapporter offline, ikke bare i skyen.',
      '• Innebygde intervjuskjemaer for klienter og trenere ville vært nyttig for oss.',
      '• Vi kommer til å bruke CapnoGO™ til forskningsformål.',
      '• Multimodalt arbeid, dvs. EMG og HRV, er grunnleggende for tjenestene våre.',
      '• Gruppearbeid med flere klienter og instrumenter passer vår tjenestemodell.',
    ],
  },
  sensor: {
    question: 'Hva er CapnoSensor™?',
    paragraphs: [
      'CapnoSensor er en engangsmikrosensor. Denne CapnoSensor™ kobles til CapnoHeadset™ med en smal, fleksibel, flat ledning festet med magnet, og kan byttes ut på sekunder når det er nødvendig eller ønskelig. Hvis instrumentet ditt er ukalibrert eller CO₂-signalet ser ut til å lese feil, kast sensoren og bytt den ut med en ny.',
    ],
  },
  warranty: {
    question: 'Hva gjelder for CapnoGO™-garantien?',
    paragraphs: [
      'Garantiene gjelder for CapnoGO Headset™. Garantiene omfatter IKKE CapnoSensors™, som anses som forbruksvarer og ikke en del av instrumentet.',
      'Standardgarantien for CapnoGO gjelder i ett år og inkluderer deler, arbeid og returforsendelse hvis det kreves av produsenten, Better Physiology Ltd. Garantien aktiveres på CapnoGOs forsendelsesdato.',
      'Et utvidet garantiprogram er også tilgjengelig for $145.00.',
    ],
  },
  'customer-help': {
    question: 'Hvordan får jeg hjelp som kunde?',
    paragraphs: [
      'Vi tilbyr et kundeservicenettsted (www.capno.us) bare for deg!',
      'Vi gir deg tilgang til tjenester som spenner fra flerspråklig AI og nyhetsrapporter til opplæringsprogrammer og personlige konsultasjoner.',
    ],
  },
  'learn-capnolearning': {
    question: 'Hvordan lærer jeg å praktisere CapnoLearning®?',
    paragraphs: [
      'Hvis du er en privat bruker, får alle kunder en PDF-versjon av boken CapnoLearning: An Introductory Guide.',
      'Hvis du er en behandler som tilbyr pustetjenester, gå til www.bp.edu eller klikk her for en brosjyre. Professional School of Behavioral Health Sciences tilbyr et sertifiseringsprogram i CapnoLearning®.',
    ],
  },
}

export default no
