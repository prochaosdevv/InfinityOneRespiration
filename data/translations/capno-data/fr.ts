import type { CapnoDataTranslation } from '@/lib/capno-data'

// French translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const fr: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Module Fonctions Avancées',
      tagline: "Comprend de nombreuses fonctionnalités utiles, y compris le tethering avec d'autres utilisateurs.",
      paragraphs: [
        "En plus des fonctionnalités standard du Module Basic, le Module Fonctions Avancées propose de nombreuses fonctionnalités logicielles supplémentaires, notamment l'ajout de graphiques historiques aux écrans de signal en direct (par ex., respirations par minute et indice de capnie), la superposition de plusieurs signaux sur le même graphique (par ex., PCO₂ avec HRV), le biofeedback de PetCO₂ artérielle estimée (PaCO₂), des options alternatives de biofeedback visuel (changements de couleur du signal et de l'arrière-plan), la création/l'enregistrement de séquences de tâches automatisées (par ex., ligne de base, facteur de stress, récupération), des affichages numériques de moyennes ou médianes multiples au-dessus des graphiques en direct (la barre de nom), la présentation numérique de valeurs de signal associées au-dessus des graphiques en direct, par ex., respirations par minute (la barre corollaire), une option « effacer l'écran », des unités de mesure de signal alternatives (mmHg, kPa, %), le positionnement de l'axe Y (à gauche ou à droite d'un graphique), l'affichage de lignes de grille sur les graphiques (OUI/NON), des options d'affichage de signal (par ex., lignes, barres), l'attribution de couleur au signal, le contrôle de masquage du signal (ON, OFF), des options d'affichage de seuil (par ex., couleurs et arrière-plan), l'enregistrement d'options d'écran initial par défaut alternatives, et le tethering avec d'autres propriétaires de CapnoGO™, c'est-à-dire l'enregistrement des données provenant des instruments des clients dans les comptes Cloud du praticien.",
      ],
      requires: "Le tethering signifie relier votre CapnoGO™ au CapnoGO™ d'une autre personne. Il nécessite le Module Clients.",
    },
    cellphone: {
      name: 'Module Cellulaire',
      tagline: 'Pratiquez le CapnoLearning sur le terrain.',
      paragraphs: [
        "De nombreux utilisateurs préfèrent travailler sur des tablettes et des téléphones portables plutôt que sur des ordinateurs. Travailler sur un ordinateur peut également être peu pratique, voire impossible. L'application mobile fonctionne aussi bien avec Android qu'avec iPhone et peut être téléchargée depuis l'Apple App Store ou le Play Store. Les données sont stockées dans le Module Reports ou le Module Management.",
        "La surveillance en temps réel, le biofeedback et l'enregistrement des données du Module Cellulaire incluent la PCO₂ brute (capnogramme), la PetCO₂, l'indice de capnie, les respirations par minute, ainsi que la physiologie SpO₂ et HRV de tiers (§uniquement avec le Module HRV§).",
        "Les fonctionnalités de l'application incluent l'entraînement par modèles respiratoires, des protocoles de test (par ex., fréquences respiratoires), des options de défi de tâches, la prise de notes texte et audio, la capture d'écran (captures), des contrôles de signal et de seuil (par ex., fonction de gel), des réglages de retour vocal, des affichages numériques (par ex., SpO₂), la sélection de Client et de Trainer (avec les Modules Clients et Trainers uniquement), et la fonction de téléchargement de données depuis le CapnoHeadset™.",
      ],
    },
    clients: {
      name: 'Module Clients',
      tagline: "Recueillez les données des clients, notes textuelles, notes audio et captures d'écran. Générez des rapports.",
      paragraphs: [
        "Les praticiens proposant des services d'évaluation et d'apprentissage respiratoire voudront nécessairement recueillir des données de séance et générer des rapports de séance pour des clients spécifiques, ou dans le cas d'autres utilisateurs - famille, amis et collègues. Ce Module offre cette capacité. Sans lui, vous ne pouvez enregistrer des données et sauvegarder des informations que sous un seul nom (Self). Vous pouvez créer et modifier des profils Client et enregistrer des données brutes, des notes de séance, des captures d'écran et des notes audio dans votre Module Reports de CapnoDatabase™. Vous pouvez sélectionner un Client existant ou en créer un nouveau avant ou après avoir accédé aux écrans en direct. Vous pouvez également fournir à votre Client un identifiant de base de données unique pour consulter ses propres données et rapports.",
      ],
    },
    basic: {
      name: 'Module Ordinateur',
      tagline: 'Comprend le logiciel PC et Apple et est fourni avec tous les CapnoSystem.',
      paragraphs: [
        "Le Module Basic comprend des protocoles de test respiratoire, des défis de tâches, des affichages de signal et d'historique en direct, des outils de gestion d'affichage, des outils de gestion d'écran, des outils de gestion de signal, l'entraînement par modèles respiratoires, des écrans d'entraînement au biofeedback, la capture d'images d'écran et de graphiques (captures), la prise de notes textuelles en séance, la prise de notes audio en séance, l'enregistrement de notes et de captures dans un dossier du bureau (indépendamment de l'enregistrement des données), le retour auditif, le retour vocal, la surveillance en arrière-plan (par ex., pendant que vous travaillez sur votre ordinateur), la gestion des seuils de signal, l'annotation de graphiques en direct, l'intégration de capteurs SpO₂ Bluetooth tiers, la création de plusieurs enregistrements de données au sein de séances enregistrées, et de nombreuses fonctionnalités d'écran et d'affichage telles que le gel du signal, l'axe X en temps absolu ou en temps d'horloge, l'ajustement de la taille de police, et la bascule PetCO₂ - PaCO₂ estimée.",
      ],
    },
    esports: {
      name: 'Module E-sports',
      tagline: "Suivez la respiration (CO₂) lors des moments d'échec et de réussite en jouant.\nEnregistrez le temps de réaction, le temps d'attention et la précision.",
      paragraphs: [
        "Le Module intègre CapnoLearning® aux jeux professionnels d'E-sports, notamment League of Legends, Counter-Strike 2 et Dota 2. Le Module suit le CO₂ en temps réel pendant le jeu et identifie les habitudes respiratoires déclenchées par des événements spécifiques (par ex., la perte de points) qui compromettent sérieusement la respiration - c'est-à-dire l'hyperventilation entraînant une hypocapnie.",
        "Plus précisément, il mesure les effets de l'hypocapnie sur le temps de réaction, le temps d'attention et la précision aux moments critiques des parties. Il fournit ensuite aux joueurs des outils et des exercices pratiques automatisés pour apprendre à se désengager des habitudes dysfonctionnelles, désactiver les déclencheurs d'habitudes et établir de nouvelles habitudes qui optimisent la respiration et améliorent la performance.",
        "Outre les mesures de performance mentionnées ci-dessus, il peut également améliorer la mémoire à court terme et la prise de décision stratégique, ainsi que réduire l'anxiété de performance et d'autres émotions compromettantes, par ex., la colère déclenchée par l'hypocapnie.",
      ],
      requires: "REMARQUE : le Système CapnoGO™ E-sports comprend également une version verrouillée du Module Basic ; l'utilisation de Modules supplémentaires nécessite l'achat de la version déverrouillée du Module Basic (250,00 $).",
    },
    groupwork: {
      name: 'Module Groupwork',
      tagline: 'Travaillez simultanément avec jusqu\'à six instruments CapnoGO,\ny compris HRV, dans des environnements d\'atelier.',
      paragraphs: [
        "De nombreux praticiens travaillent avec des clients en groupe. Dans certains groupes, les membres partagent leur physiologie respiratoire personnelle entre eux et apprennent les uns des autres sous la direction d'un praticien, par ex., des femmes enceintes. Dans d'autres groupes, les praticiens surveillent la physiologie des membres alors qu'ils font face au même défi ou effectuent la même activité, par ex., des premiers intervenants et des athlètes. Ce module permet l'observation en direct du comportement respiratoire et du HRV pour jusqu'à six sujets à la fois. Des rapports de travail de groupe uniques, incluant des rapports numériques et graphiques, sont alors disponibles dans le CapnoDatabase™ (Module Management).",
      ],
      requires: 'Ce Module nécessite les Modules Clients et Management.',
    },
    hrv: {
      name: 'Module HRV',
      tagline: 'Reliez votre CapnoSoftware et le Module Cellulaire à des dispositifs HRV tiers.\nIntégrez le HRV en direct à la physiologie respiratoire en direct et aux rapports de données.',
      paragraphs: [
        "Dans le monde entier, des personnes pratiquent l'entraînement HRV, dont l'entraînement respiratoire est une composante importante, pour la gestion du stress et des émotions. Le Module HRV importe des données ECG ou PPG de fabricants de capteurs Bluetooth tiers, par ex., la ceinture Polar (disponible sur Amazon), et étend les capacités de CapnoSoftware™ pour inclure un entraînement complet au biofeedback HRV en combinaison avec CapnoLearning®.",
        "Il intègre les applications personnelles et professionnelles de l'entraînement HRV à la surveillance de la PCO₂ sur ordinateurs, tablettes et téléphones portables. Les graphiques incluent la fréquence cardiaque battement par battement en temps réel, l'amplitude de l'arythmie sinusale respiratoire (RSA), les historiques de signal (diffusion en direct des moyennes ou médianes), les temps d'intervalle R-R (tachogramme), les graphiques FFT (analyse spectrale), les bandes de fréquence individuelles (VLF, LF et HF), ainsi que les indices d'activation, de tonus parasympathique et de réserve parasympathique.",
        "Les écrans incluent plusieurs graphiques de ces mêmes signaux avec la physiologie respiratoire, par ex., PCO₂ brute et PetCO₂. L'application du Module Cellulaire propose une version simplifiée de ce qui précède.",
      ],
      requires: 'Ce Module nécessite des dispositifs HRV Bluetooth tiers, par ex., la ceinture Polar (H9 et H10).',
    },
    management: {
      name: 'Module Management',
      tagline: 'Offre des fonctions complètes de gestion de la pratique\npour proposer des services respiratoires.',
      paragraphs: [
        "Le Module Management remplace le Module Reports et, combiné aux Modules Clients, Trainers et Groupwork, permet une gestion complète des personnes, des activités et des données, y compris les clients, les séances, plusieurs trainers, plusieurs instruments, le travail de groupe, le suivi sur le terrain, la location d'instruments, le tethering vers des instruments indépendants, les formulaires et leur remplissage, l'assemblage automatisé de rapports et l'attribution de devoirs.",
        "Les trainers collègues disposent de leurs propres identifiants et peuvent suivre leurs propres clients, qui peuvent également se connecter pour consulter leurs données de séance, les rapports du praticien et les formulaires remplis. L'ADMIN (propriétaire) peut suivre tous les trainers, instruments, clients et séances. Ce Module est accessible à la fois depuis le CapnoSoftware™ sur ordinateur et depuis l'application Cellulaire.",
        "De nombreux rapports de séance préconfigurés sont disponibles, tant individuels que collectifs, pouvant être reconfigurés et enregistrés. Les praticiens peuvent choisir des enregistrements spécifiques et les assembler automatiquement en un seul rapport complet, par ex., notes de séance et de rapport, captures de séance et de rapport, formulaires remplis, données numériques, graphiques et annotations. Les outils de création de rapports CapnoDatabase™ dans le Cloud peuvent AUSSI être utilisés pour créer les mêmes rapports avec des données situées hors ligne sur un ordinateur plutôt que dans le compte Cloud.",
      ],
    },
    muscles: {
      name: 'Module Muscles (EMG)',
      tagline: "Intégrez le CapnoSoftware à des capteurs EMG Bluetooth tiers.\nObservez l'activité musculaire en direct pendant le CapnoLearning.",
      paragraphs: [
        "La plupart des praticiens du biofeedback incluent un entraînement au biofeedback musculaire (EMG, électromyographique) tout en pratiquant le biofeedback respiratoire avec leurs clients. Ce Module importe jusqu'à quatre signaux EMG simultanément depuis des fabricants de capteurs EMG Bluetooth tiers.",
        "Ce Module étend les capacités de CapnoSoftware™ pour inclure un entraînement au biofeedback EMG multicanal, combiné à la physiologie respiratoire du CapnoGO™ et à la physiologie HRV du Module HRV (si présent). Il fournit des écrans de retour EMG multi-graphiques, des graphiques d'historique EMG et des graphiques d'entraînement EMG gauche-droite. Le Module étend également le CapnoDatabase™ pour inclure des rapports de données EMG en combinaison avec la physiologie respiratoire (et HRV, si présente).",
      ],
      requires: 'Les capteurs EMG doivent être achetés directement auprès du fabricant, par ex., ANR sur www.anrcorp.com.',
    },
    practicums: {
      name: 'Module Practicums',
      tagline: "Les travaux pratiques présentés dans le livre CapnoLearning sont automatisés\npour l'apprentissage personnel et les devoirs assignés aux clients.",
      paragraphs: [
        "Le livre CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) décrit 14 travaux pratiques pour l'évaluation des habitudes respiratoires personnelles et des clients, ainsi que pour le CapnoLearning®. Le Module Practicums apporte des versions automatisées des 14 travaux pratiques au CapnoSoftware™, avec des instructions automatisées étape par étape et des questionnaires post-pratique. Comme les données des travaux pratiques et des questionnaires sont recueillies au fil de séances répétées, les progrès (ou leur absence) sont présentés sous forme numérique et graphique.",
        "Les rapports sont accessibles à la fois dans le logiciel de l'ordinateur lui-même et dans les Modules Reports et Management de CapnoDatabase™.",
      ],
    },
    reports: {
      name: 'Module Reports',
      tagline: 'Fournit des rapports PDF pour tous les CapnoSystem.\nSi présent, le Module Management remplace le Module Reports.',
      paragraphs: [
        "Le Module Reports comprend des rapports préconfigurés pouvant être personnalisés, enregistrés au format PDF et imprimés ; l'accès aux notes de séance, aux notes audio, aux captures d'écran et aux enregistrements Zoom ; de nombreux contrôles de graphique (par ex., annotation, défilement, zoom), l'affichage et l'impression de tableaux de données numériques, la liaison de graphiques, l'affichage de plusieurs enregistrements de données au sein de séances spécifiques, et la relecture du signal en direct ; ainsi que la prise de notes de rapport et de captures de données enregistrées à inclure dans les rapports PDF. Ce Module est accessible à la fois depuis le CapnoSoftware™ sur ordinateur et depuis l'application mobile.",
      ],
    },
    trainers: {
      name: 'Module Trainers',
      tagline: 'Associez des praticiens et leurs clients,\nqui font désormais partie de votre CapnoSystem.',
      paragraphs: [
        "De nombreux praticiens travaillent avec des collègues au sein de la même organisation, qui peuvent utiliser le même instrument CapnoGO™ ou des instruments supplémentaires appartenant à la même organisation.",
        "Ce Module fournit à plusieurs praticiens (Trainers) leur propre identifiant de connexion au même compte ADMIN (propriétaire) pour travailler avec leurs propres clients. Cela permet de suivre et de revoir le travail des praticiens collègues (trainers) avec leurs clients, selon les besoins/souhaits de l'ADMIN.",
      ],
      requires: 'Le Module Trainers nécessite à la fois le Module Clients et le Module Management.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Pour toute personne intéressée par sa propre respiration\nconscience, exploration et autorégulation respiratoires.',
      includes: [
        'CapnoHeadset™ avec un CapnoSensor™',
        'CapnoSoftware™, Module Ordinateur (logiciel Apple et/ou PC)',
        'CapnoDatabase™, Module Reports (avec compte Cloud)',
        'Un an d\'abonnement Logiciel et Cloud gratuit (60,00 $ ensuite)',
      ],
      subscriptions: ['Abonnement annuel Logiciel et Cloud : 60,00 $ (première année gratuite)'],
    },
    esports: {
      subtitle: 'Pour les joueurs professionnels et sérieux\nAmélioration de la performance - physique, cognitive et émotionnelle.',
      includes: [
        'CapnoHeadset™ avec un CapnoSensor™',
        "CapnoSoftware™, Module d'Application E-sports (logiciel Apple et/ou PC)",
        'CapnoDatabase™, Module Reports (compte Cloud)',
        'Un an d\'abonnement Logiciel et Cloud gratuit (60,00 $ ensuite)',
      ],
      subscriptions: ['Abonnement annuel Logiciel et Cloud : 60,00 $ (première année gratuite)'],
      note: 'REMARQUE : les clients E-sports achetant des modules supplémentaires doivent également acheter le Module Basic déverrouillé.',
    },
    advanced: {
      name: 'CapnoGO™ Système Avancé',
      subtitle: "Pour les praticiens indépendants proposant \ndes services d'apprentissage respiratoire à leurs clients.",
      includes: [
        'CapnoGO Basic avec quatre Modules supplémentaires :',
        '— Module Fonctions Avancées (gratuit)',
        '— Module Cellulaire',
        '— Module Clients',
        '— Module Practicums',
      ],
      subscriptions: ['Abonnement annuel Logiciel et Cloud : 60,00 $ (première année gratuite)'],
    },
    professional: {
      name: 'CapnoGO™ Système Professionnel',
      subtitle: "Pour les entreprises proposant des services d'apprentissage respiratoire, \ntout en gérant les personnes, les activités et la technologie.",
      includes: [
        'CapnoGO Basic avec sept Modules et services supplémentaires :',
        '— Module Fonctions Avancées (gratuit)',
        '— Module Cellulaire',
        '— Module Clients',
        '— Module HRV',
        '— Module Practicums',
        '— Module Management (Base de Données)',
        '— Module Trainers',
        '— Garantie Étendue (deux ans et dommages accidentels)',
      ],
      subscriptions: [
        'Abonnement annuel Logiciel et Cloud : 60,00 $ (première année gratuite)',
        'Un an de Support Technique en Direct gratuit — quatre rendez-vous (195,00 $ ensuite)',
      ],
    },
    group: {
      name: 'CapnoGO™ Système de Groupe',
      subtitle: 'Pour l\'observation simultanée de la physiologie respiratoire\nchez plusieurs joueurs lors d\'interactions de groupe.',
      includes: [
        'Chaque instrument comprend :',
        'CapnoHeadset™ avec un CapnoSensor™',
        'CapnoSoftware™, Module Ordinateur + CapnoDatabase™ Module Reports',
        'Quatre Modules supplémentaires, dont un gratuit :',
        '— Module Fonctions Avancées (gratuit)',
        '— Module Clients',
        '— Module Group',
        '— Module Management',
      ],
      subscriptions: [
        'Abonnement annuel Logiciel et Cloud : 60,00 $ par instrument (première année gratuite)',
        'De 2 à 6 instruments CapnoGO',
        'De 2 à 6 capteurs Bluetooth HRV (avec le Module HRV)',
      ],
    },
  },
  professionalCriteria: [
    'Un système complet pour gérer les services respiratoires nous semble idéal.',
    'Nous prévoyons d\'utiliser plusieurs instruments dans notre entreprise, par ex., dans une salle de sport.',
    'Plus d\'un praticien utilisera le CapnoGO™.',
    'Nous prévoyons de recueillir des données sur le terrain, pas seulement sur site.',
    'Les clients auront besoin de leurs propres identifiants pour consulter leurs données et rapports.',
    'Nous prévoyons de louer des instruments CapnoGO™ à des clients.',
    'Personnaliser et automatiser les rapports de données est important pour nous.',
    'Il est essentiel de pouvoir créer des rapports de données hors ligne, pas seulement dans le Cloud.',
    'Des formulaires d\'entretien intégrés pour les clients et les trainers nous seraient utiles.',
    'Nous utiliserons le CapnoGO™ à des fins de recherche.',
    'Le travail multimodal, c\'est-à-dire EMG et HRV, est essentiel à nos services.',
    'Le travail de groupe avec plusieurs clients et instruments correspond à notre modèle de service.',
  ],
}

export default fr
