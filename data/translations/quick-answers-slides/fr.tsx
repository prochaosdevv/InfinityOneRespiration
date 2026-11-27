import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// TODO: translate. Only ids present here override the English base — see
// getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const fr: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: "Qu'est-ce que CapnoLearning® ?",
    paragraphs: [
      "CapnoLearning® est un programme d'apprentissage de l'analyse comportementale de la respiration qui réunit la physiologie respiratoire, la capnographie éducative et les sciences du comportement afin d'apprendre les comportements et habitudes respiratoires qui optimisent la respiration.",
    ],
  },
  capnogo: {
    question: "Qu'est-ce que le CapnoGO™ ?",
    paragraphs: [
      "Le CapnoGO™ est une technologie portable révolutionnaire — matériel et logiciel réunis — qui rend possible CapnoLearning® dans un large éventail de circonstances et d'activités de la vie quotidienne, tant mentales que physiques. Il offre une boîte à outils exceptionnellement puissante pour identifier, ajuster, gérer et apprendre des habitudes respiratoires, y compris pour désapprendre les mauvaises habitudes qui compromettent la respiration et qui ont des effets immédiats, profonds, subtils, durables et souvent insidieux sur la santé et la performance.",
      "Il se compose du CapnoHeadset™ et de son CapnoSensor électronique, du CapnoSoftware™ (ordinateurs, téléphones portables, tablettes) et de la CapnoDatabase™ (dans le Cloud). Il fait bien plus que fournir des informations intéressantes et importantes sur la respiration : il propose des solutions comportementales en temps réel pour apprendre des habitudes et comportements respiratoires qui optimisent la respiration.",
    ],
  },
  'who-for': {
    question: "À qui s'adresse le CapnoGO™ ?",
    paragraphs: [
      "Le CapnoGO™ propose des applications personnelles, professionnelles et organisationnelles destinées à un large public averti, sérieusement intéressé par la science de la respiration, incluant à la fois les praticiens ET leurs clients, ensemble ou indépendamment : entraîneurs sportifs, formateurs en entreprise, conseillers, intervenants de premiers secours, coachs sportifs, éducateurs de santé, professionnels de santé, intervenants des services à la personne, professionnels de la santé mentale, consultants en performance, coachs personnels, spécialistes du développement personnel (par exemple, yoga, méditation) et enseignants.",
    ],
  },
  module: {
    question: 'Qu\'est-ce qu\'un Module CapnoGO™ ?',
    paragraphs: [
      "Le CapnoSoftware™, associé à la CapnoDatabase™, se compose d'une collection complète et personnalisable de 12 Modules d'application logicielle destinés aux ordinateurs PC et Apple, aux tablettes et aux téléphones portables, offrant ensemble de nombreuses capacités étendues pour l'analyse comportementale de la respiration et la formation CapnoLearning®.",
    ],
  },
  system: {
    question: "Qu'est-ce qu'un CapnoSystem™ ?",
    paragraphs: [
      'Des configurations spécifiques de Modules CapnoSoftware™ constituent les CapnoSystems™. Les systèmes peuvent être personnalisés par les clients ou achetés préconfigurés, comme suit :',
      "CapnoGO™ Basic: $995.00 — pour toute personne intéressée par sa propre respiration, y compris l'apprentissage de l'Auto-conscience, de l'Auto-exploration et de l'Auto-régulation (AER) respiratoires",
      'CapnoSystem™ Advanced: $1,745.00 — pour les praticiens indépendants et les utilisateurs souhaitant davantage de fonctionnalités, y compris la fourniture de services d\'apprentissage respiratoire pour aider autrui',
      'CapnoSystem™ Professional System: $2,495.00 — pour les organisations proposant des services d\'apprentissage respiratoire, où la gestion des personnes, des activités et de la technologie est essentielle',
      "CapnoSystem™ Group (2 à 6 instruments): $1,745 chacun — pour l'observation simultanée de jusqu'à six clients pendant les séances d'entraînement, d'apprentissage et de démonstration",
    ],
  },
  'right-system': {
    question: 'Quel est le CapnoSystem™ qui me convient ?',
    paragraphs: [
      'Si plusieurs des caractéristiques ou fonctions suivantes vous semblent pertinentes, nous vous recommandons un CapnoSystem™ Professional.',
      '• Un système complet pour gérer des services respiratoires vous semble idéal.',
      "• Nous prévoyons d'utiliser plusieurs instruments dans notre activité, par exemple dans une salle de sport.",
      '• Plusieurs praticiens utiliseront le CapnoGO™.',
      '• Nous prévoyons de recueillir des données sur le terrain, pas seulement sur site.',
      '• Les clients auront besoin de leurs propres identifiants pour consulter leurs données et leurs rapports.',
      '• Nous prévoyons de louer des instruments CapnoGO™ à des clients.',
      '• Il est important pour nous de pouvoir personnaliser et automatiser les rapports de données.',
      '• Il est essentiel pour nous de pouvoir créer des rapports de données hors ligne, pas seulement dans le Cloud.',
      "• Des formulaires d'entretien intégrés pour les clients et les formateurs nous seraient utiles.",
      '• Nous utiliserons le CapnoGO™ à des fins de recherche.',
      "• Le travail multimodal, c'est-à-dire l'EMG et la VRC (HRV), est essentiel à nos services.",
      '• Le travail de groupe avec plusieurs clients et instruments correspond à notre modèle de service.',
    ],
  },
  sensor: {
    question: "Qu'est-ce que le CapnoSensor™ ?",
    paragraphs: [
      "Le CapnoSensor est un microcapteur jetable. Ce CapnoSensor™ se connecte au CapnoHeadset™ par un fil plat, fin et souple, fixé par aimant, et se remplace en quelques secondes en cas de besoin. Si votre instrument perd son étalonnage ou si le signal de CO₂ semble erroné, jetez le capteur et remplacez-le par un autre.",
    ],
  },
  warranty: {
    question: 'Quelle est la garantie du CapnoGO™ ?',
    paragraphs: [
      'Les garanties concernent le CapnoGO Headset™. Elles NE couvrent PAS les CapnoSensors™, considérés comme des consommables et non comme faisant partie de l\'instrument.',
      "La garantie standard du CapnoGO est d'une durée d'un an et couvre les pièces, la main-d'œuvre ainsi que les frais de retour si le fabricant, Better Physiology Ltd, l'exige. La garantie prend effet à la date d'expédition du CapnoGO.",
      'Un programme de garantie étendue est également disponible pour $145.00.',
    ],
  },
  'customer-help': {
    question: "Comment puis-je obtenir de l'aide en tant que client ?",
    paragraphs: [
      "Nous mettons à votre disposition un site d'assistance client (www.capno.us) rien que pour vous !",
      "Vous avez accès à toute une gamme de services, des rapports d'actualité et d'IA multilingues jusqu'aux programmes de formation et aux séances de conseil personnalisées.",
    ],
  },
  'learn-capnolearning': {
    question: 'Comment puis-je apprendre à pratiquer CapnoLearning® ?',
    paragraphs: [
      'Si vous êtes un particulier, une version PDF du livre CapnoLearning: An Introductory Guide est fournie à tous les clients.',
      'Si vous êtes un praticien proposant des services respiratoires, rendez-vous sur www.bp.edu ou cliquez ici pour obtenir une brochure. La Professional School of Behavioral Health Sciences propose un programme de certification en CapnoLearning®.',
    ],
  },
}

export default fr
