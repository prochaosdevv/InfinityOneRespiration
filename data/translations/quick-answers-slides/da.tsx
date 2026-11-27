import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// TODO: translate. Only ids present here override the English base — see
// getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const da: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Hvad er CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® er et læringsprogram inden for åndedrætsadfærdsanalyse, som forener respirationsfysiologi, pædagogisk kapnografi og adfærdsvidenskab med henblik på at lære åndedrætsadfærd og -vaner, der optimerer respirationen.',
    ],
  },
  capnogo: {
    question: 'Hvad er CapnoGO™?',
    paragraphs: [
      'CapnoGO™ er en revolutionerende wearable-teknologi - hardware og software i ét - der gør CapnoLearning® muligt under en bred vifte af forskellige livssituationer og aktiviteter, både mentale og fysiske. Den udgør et unikt kraftfuldt værktøjssæt til at identificere, tilpasse, håndtere og lære åndedrætsvaner, herunder at aflære dårlige vaner, der hæmmer respirationen og har umiddelbare, dybtgående, subtile, langsigtede og ofte lumske effekter på sundhed og præstation.',
      'Den består af CapnoHeadset™ med den elektroniske CapnoSensor, CapnoSoftware™ (computere, mobiltelefoner, tablets) og CapnoDatabase™ (i skyen). Den gør langt mere end blot at give interessant og vigtig information om åndedrættet; den giver reelle adfærdsbaserede løsninger til at lære åndedrætsvaner og -adfærd, der optimerer respirationen.',
    ],
  },
  'who-for': {
    question: 'Hvem er CapnoGO™ til?',
    paragraphs: [
      'CapnoGO™ omfatter personlige, professionelle og organisatoriske anvendelser for et bredt spektrum af velinformerede målgrupper med en seriøs interesse i åndedrætsvidenskab, herunder både behandlere OG deres klienter, sammen og hver for sig: sportstrænere, virksomhedsundervisere, rådgivere, beredskabspersonale, fitnesstrænere, sundhedsundervisere, sundhedsfaglige behandlere, socialfaglige medarbejdere, fagfolk inden for mental sundhed, præstationskonsulenter, personlige trænere, selvhjælpsspecialister (f.eks. yoga, meditation) og undervisere.',
    ],
  },
  module: {
    question: 'Hvad er et CapnoGO™ Module?',
    paragraphs: [
      'CapnoSoftware™ udgør sammen med CapnoDatabase™ en omfattende og tilpasselig samling af 12 software-applikationsmoduler til brug på PC- og Apple-computere, tablets og mobiltelefoner, som tilsammen giver en lang række vidtrækkende muligheder for åndedrætsadfærdsanalyse og CapnoLearning®-undervisning.',
    ],
  },
  system: {
    question: 'Hvad er et CapnoSystem™?',
    paragraphs: [
      'Bestemte konfigurationer af CapnoSoftware™-moduler udgør CapnoSystems™. Systemerne kan tilpasses af kunden eller købes som prækonfigurerede systemer som følger:',
      'CapnoGO™ Basic: $995.00 — til alle, der er interesseret i deres eget åndedræt, herunder at lære selv-Bevidsthed, selv-Udforskning og selv-Regulering af åndedrættet (AER)',
      'CapnoSystem™ Advanced: $1,745.00 — til selvstændige behandlere og brugere, der ønsker mere funktionalitet, herunder at tilbyde åndedrætslæringsydelser for at hjælpe andre',
      'CapnoSystem™ Professional System: $2,495.00 — til organisationer, der tilbyder åndedrætslæringsydelser, hvor styring af mennesker, aktiviteter og teknologi er afgørende',
      'CapnoSystem™ Group (2 til 6 instrumenter): $1,745 pr. stk. — til samtidig observation af op til seks klienter under trænings-, lærings- og demonstrationsforløb',
    ],
  },
  'right-system': {
    question: 'Hvad er det rette CapnoSystem™ for mig?',
    paragraphs: [
      'Hvis et vilkårligt antal af følgende funktioner og features passer på dig, anbefaler vi et CapnoSystem™ Professional.',
      '• Et samlet system til at styre åndedrætsydelser lyder som den ideelle løsning.',
      '• Vi planlægger at bruge flere instrumenter i vores virksomhed, f.eks. i et fitnesscenter.',
      '• Mere end én behandler kommer til at bruge CapnoGO™.',
      '• Vi planlægger at indsamle data i felten, ikke kun på stedet.',
      '• Klienter skal have deres eget login for at se deres data og rapporter.',
      '• Vi planlægger at udleje CapnoGO™-instrumenter til klienter.',
      '• Det er vigtigt for os at kunne tilpasse og automatisere datarapporter.',
      '• Det er afgørende, at vi kan oprette datarapporter offline, ikke kun i skyen.',
      '• Indbyggede interviewskemaer til klienter og trænere ville være nyttige for os.',
      '• Vi kommer til at bruge CapnoGO™ til forskningsformål.',
      '• Multimodalt arbejde, dvs. EMG og HRV, er grundlæggende for vores ydelser.',
      '• Gruppearbejde med flere klienter og instrumenter passer til vores servicemodel.',
    ],
  },
  sensor: {
    question: 'Hvad er CapnoSensor™?',
    paragraphs: [
      'CapnoSensor er en engangsmikrosensor. Denne CapnoSensor™ tilsluttes CapnoHeadset™ med en smal og fleksibel flad ledning ved hjælp af en magnet og kan udskiftes på få sekunder, når det er nødvendigt eller ønsket. Hvis dit instrument er ude af kalibrering, eller CO₂-signalet ser ud til at vise forkert, skal du kassere sensoren og udskifte den med en ny.',
    ],
  },
  warranty: {
    question: 'Hvad dækker garantien på CapnoGO™?',
    paragraphs: [
      'Garantien gælder for CapnoGO Headset™. Garantien dækker IKKE CapnoSensors™, som betragtes som forbrugsvarer og ikke som en del af selve instrumentet.',
      'Den almindelige CapnoGO-garanti gælder i en periode på ét år og omfatter dele, arbejdsløn og returforsendelse, hvis dette kræves af producenten, Better Physiology Ltd. Garantien aktiveres på CapnoGO\'s afsendelsesdato.',
      'Der findes desuden et program for udvidet garanti til $145.00.',
    ],
  },
  'customer-help': {
    question: 'Hvordan får jeg hjælp som kunde?',
    paragraphs: [
      'Vi tilbyder et kundeservicewebsted (www.capno.us) udelukkende til dig!',
      'Vi giver dig adgang til alt fra flersproget AI og nyhedsopdateringer til uddannelsesprogrammer og personlige rådgivningssessioner.',
    ],
  },
  'learn-capnolearning': {
    question: 'Hvordan lærer jeg at praktisere CapnoLearning®?',
    paragraphs: [
      'Hvis du er privat bruger, får du som kunde stillet en PDF-udgave af bogen CapnoLearning: An Introductory Guide til rådighed.',
      'Hvis du er behandler, der tilbyder åndedrætsydelser, kan du gå til www.bp.edu eller klikke her for at få en brochure. Professional School of Behavioral Health Sciences udbyder et certificeringsprogram i CapnoLearning®.',
    ],
  },
}

export default da
