import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// TODO: translate. Only ids present here override the English base — see
// getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const nl: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Wat is CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® is een leerprogramma voor ademhalingsgedragsanalyse dat ademhalingsfysiologie, educatieve capnografie en gedragswetenschap samenbrengt om ademhalingsgedrag en -gewoonten aan te leren die de ademhaling optimaliseren.',
    ],
  },
  capnogo: {
    question: 'Wat is de CapnoGO™?',
    paragraphs: [
      'De CapnoGO™ is baanbrekende draagbare technologie - hardware en software samen - die CapnoLearning® mogelijk maakt tijdens een breed scala aan uiteenlopende levenssituaties en activiteiten, zowel mentaal als fysiek. Het biedt een uniek krachtige toolbox voor het identificeren, bijsturen, beheren en aanleren van ademhalingsgewoonten, inclusief het afleren van slechte gewoonten die de ademhaling belemmeren en die directe, ingrijpende, subtiele, langdurige en vaak sluipende effecten hebben op gezondheid en prestaties.',
      'Het bestaat uit de CapnoHeadset™ met de bijbehorende elektronische CapnoSensor, de CapnoSoftware™ (computers, mobiele telefoons, tablets) en de CapnoDatabase™ (in de Cloud). Het doet veel meer dan alleen interessante en belangrijke informatie over de ademhaling verstrekken; het biedt real-time gedragsmatige oplossingen voor het aanleren van ademhalingsgewoonten en -gedrag die de ademhaling optimaliseren.',
    ],
  },
  'who-for': {
    question: 'Voor wie is de CapnoGO™ bedoeld?',
    paragraphs: [
      'De CapnoGO™ biedt persoonlijke, professionele en organisatorische toepassingen voor een breed scala aan hoogopgeleide doelgroepen met een serieuze interesse in ademhalingswetenschap, waaronder zowel behandelaars ALS hun cliënten, samen en afzonderlijk: sportcoaches, bedrijfstrainers, counselors, hulpverleners, fitnesstrainers, gezondheidsdocenten, zorgverleners, hulpverleners in de sociale sector, professionals in de geestelijke gezondheidszorg, prestatieadviseurs, personal trainers, zelfhulpspecialisten (bijvoorbeeld yoga, meditatie) en docenten.',
    ],
  },
  module: {
    question: 'Wat is een CapnoGO™ Module?',
    paragraphs: [
      'CapnoSoftware™, in combinatie met de CapnoDatabase™, bestaat uit een uitgebreide en aanpasbare verzameling van 12 software-applicatiemodules voor gebruik met pc\'s en Apple-computers, tablets en mobiele telefoons, die samen tal van uiteenlopende mogelijkheden bieden voor ademhalingsgedragsanalyse en CapnoLearning®-educatie.',
    ],
  },
  system: {
    question: 'Wat is een CapnoSystem™?',
    paragraphs: [
      'Specifieke configuraties van CapnoSoftware™-modules zijn CapnoSystems™. Systemen kunnen door klanten op maat worden samengesteld of als vooraf geconfigureerde systemen worden aangeschaft, zoals hieronder:',
      'CapnoGO™ Basic: $995,00 — voor iedereen die geïnteresseerd is in de eigen ademhaling, inclusief het aanleren van zelfbewustzijn, zelfonderzoek en zelfregulatie van de ademhaling (AER)',
      'CapnoSystem™ Advanced: $1.745,00 — voor zelfstandige behandelaars en gebruikers die meer functionaliteit willen, inclusief het aanbieden van ademhalingsleerdiensten om anderen te helpen',
      'CapnoSystem™ Professional System: $2.495,00 — voor organisaties die ademhalingsleerdiensten aanbieden, waarbij het beheren van mensen, activiteiten en technologie essentieel is',
      'CapnoSystem™ Group (2 tot 6 instrumenten): $1.745 per stuk — voor het gelijktijdig observeren van maximaal zes cliënten tijdens training-, leer- en demonstratiesessies',
    ],
  },
  'right-system': {
    question: 'Wat is het juiste CapnoSystem™ voor mij?',
    paragraphs: [
      'Als een of meer van de volgende kenmerken/functies op u van toepassing zijn, raden wij een CapnoSystem™ Professional aan.',
      '• Een uitgebreid systeem voor het beheren van ademhalingsdiensten klinkt ideaal.',
      '• We zijn van plan meerdere instrumenten in ons bedrijf te gebruiken, bijvoorbeeld in een fitnesscentrum.',
      '• Er zullen meerdere behandelaars gebruikmaken van de CapnoGO™.',
      '• We zijn van plan data te verzamelen in het veld, niet alleen ter plekke.',
      '• Cliënten hebben eigen inloggegevens nodig om hun data en rapporten te kunnen bekijken.',
      '• We zijn van plan CapnoGO™-instrumenten te verhuren aan cliënten.',
      '• Het aanpassen en automatiseren van datarapporten is belangrijk voor ons.',
      '• Het is essentieel dat we datarapporten offline kunnen genereren, niet alleen in de Cloud.',
      '• Ingebouwde intakeformulieren voor cliënten en trainers zouden nuttig voor ons zijn.',
      '• We gaan de CapnoGO™ gebruiken voor onderzoeksdoeleinden.',
      '• Multimodaal werken, zoals EMG en HRV, is essentieel voor onze diensten.',
      '• Groepswerk met meerdere cliënten en instrumenten past bij ons dienstverleningsmodel.',
    ],
  },
  sensor: {
    question: 'Wat is de CapnoSensor™?',
    paragraphs: [
      'De CapnoSensor is een wegwerpmicrosensor. Deze CapnoSensor™ wordt met een smalle, flexibele platte kabel via een magneet aangesloten op de CapnoHeadset™ en kan indien nodig of gewenst binnen enkele seconden worden vervangen. Als uw instrument niet gekalibreerd is of het CO₂-signaal onjuist lijkt te worden weergegeven, gooi de sensor dan weg en vervang deze door een nieuwe.',
    ],
  },
  warranty: {
    question: 'Wat houdt de garantie op de CapnoGO™ in?',
    paragraphs: [
      'De garantie geldt voor de CapnoGO Headset™. CapnoSensors™ vallen NIET onder de garantie, aangezien deze worden beschouwd als verbruiksartikelen en geen deel uitmaken van het instrument.',
      'De standaardgarantie op de CapnoGO geldt voor een periode van één jaar en omvat onderdelen, arbeidsloon en retourverzending indien vereist door de fabrikant, Better Physiology Ltd. De garantie gaat in op de verzenddatum van de CapnoGO.',
      'Er is ook een uitgebreid garantieprogramma beschikbaar voor $145,00.',
    ],
  },
  'customer-help': {
    question: 'Hoe krijg ik als klant hulp?',
    paragraphs: [
      'Speciaal voor u bieden wij een klantenservicewebsite (www.capno.us)!',
      'U krijgt toegang tot diensten variërend van meertalige AI en nieuwsberichten tot trainingsprogramma\'s en persoonlijke adviesgesprekken.',
    ],
  },
  'learn-capnolearning': {
    question: 'Hoe leer ik CapnoLearning® toepassen?',
    paragraphs: [
      'Als u een particuliere gebruiker bent, ontvangt u als klant een pdf-versie van het boek CapnoLearning: An Introductory Guide.',
      'Als u als behandelaar ademhalingsdiensten aanbiedt, ga dan naar www.bp.edu of klik hier voor een brochure. De Professional School of Behavioral Health Sciences biedt een certificeringsprogramma aan in CapnoLearning®.',
    ],
  },
}

export default nl
