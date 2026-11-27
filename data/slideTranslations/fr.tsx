import type { SlideData } from '../slides'

// French slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const fr: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Le <strong className="text-brand">CapnoHeadset™</strong> a un look sympa. C'est un dispositif d'apprentissage de la performance qui en a l'apparence et le comportement. Il est léger (28 g) et confortable. Il se place sur les oreilles et s'enroule autour de l'arrière de la tête.</p>
        <p>Il se connecte à son <strong className="text-brand">CapnoSensor™</strong> amovible sans tracas (un microcapteur de CO₂ avec microélectronique) qui se clipse confortablement sur le nez. Ensemble, ils diffusent des données en temps réel pour un affichage et une analyse immédiats sur ordinateurs, tablettes et téléphones portables, et <em><strong>collectent et enregistrent également des données indépendamment des appareils externes pour un téléchargement ultérieur.</strong></em> Ce CapnoSensor™ se connecte au CapnoHeadset™ par un fil plat étroit, flexible et translucide fixé par aimant, et se remplace, si nécessaire ou souhaité, en quelques secondes.</p>
        <p>Il n'y a aucun consommable (p. ex. canules), bien que vous puissiez remplacer les CapnoSensor™ pour quelque raison que ce soit à tout moment, p. ex. les attribuer à des personnes spécifiques. Ces capteurs ne nécessitent pas de calibration manuelle du zéro. L'eau et les particules ne posent jamais de problème. La calibration du CO₂ n'est pas nécessaire ; en cas de doute, remplacez simplement le CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Le CapnoSoftware™ fonctionne sur ordinateurs PC et Apple. Son Module App fonctionne sur téléphones portables (Android et iPhone) et tablettes (y compris iPad).</p>
        <p>Comme décrit ailleurs, le CapnoSoftware est modulaire. Il se compose de <strong className="text-brand">MODULES</strong> d'application logicielle qui constituent des systèmes d'apprentissage respiratoire, les <strong className="text-brand">CapnoSystem</strong>, que les utilisateurs peuvent personnaliser ou acheter selon des configurations recommandées en fonction de leurs préférences.</p>
        <p>Il comprend de nombreux écrans de rétroaction immédiate et en temps réel de la physiologie respiratoire, notamment la PCO₂ brute, le graphique de capnogramme, le CO₂ de fin d'expiration (PetCO₂), la fréquence respiratoire, l'indice de capnie (indice de déficit en CO₂), le halètement, l'apnée volontaire et les respirations avortées.</p>
        <p><em><strong>Il gère jusqu'à six CapnoHeadset™ et dispositifs HRV indépendants simultanément</strong></em> pour le travail de groupe (avec le Module Groupwork).</p>
        <p><em><strong>Il se connecte automatiquement à des dispositifs Bluetooth portables tiers pour HRV, EMG et SpO₂</strong></em>, puis affiche, intègre et enregistre leurs signaux avec les données respiratoires CapnoGO™ en direct et enregistrées.</p>
        <p><strong>AIDE :</strong> Lisez <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), regardez les nombreux tutoriels vidéo disponibles dans le logiciel, étudiez le manuel détaillé, demandez à notre IA des réponses sur le fonctionnement et les fonctionnalités du logiciel, et abonnez-vous à nos services de support logiciel avec consultation en direct.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Le CapnoDatabase™ se compose de deux systèmes de base de données Cloud complets et conformes à la HIPAA (mutuellement exclusifs) :</p>
        <p><strong>(1) le Module Report de base, pour :</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>consulter les rapports de données</li>
          <li>modifier les rapports de données</li>
          <li>télécharger les rapports</li>
          <li>imprimer les rapports de données</li>
        </ul>
        <p><strong>(2) le Module Management complet, pour :</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>créer, consulter, télécharger, assembler et imprimer des rapports</li>
          <li>gérer et suivre plusieurs Trainers et leurs Clients</li>
          <li>suivre plusieurs instruments et les détails de l'activité de location</li>
          <li>rapports de données de travail de groupe</li>
          <li>remplir, enregistrer, télécharger et imprimer les formulaires de session</li>
          <li>connexion CLIENT indépendante pour accéder aux données, rapports et formulaires</li>
          <li>connexion TRAINER indépendante pour accéder aux données, rapports et formulaires</li>
          <li>outils d'analyse de données et de création de rapports hors ligne</li>
          <li>de nombreuses fonctionnalités de modification des rapports de données</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Module Basic',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Il comprend le logiciel pour PC et Apple et est fourni avec tous les CapnoSystem.</p>
        <p>Le Module Basic comprend des protocoles de test respiratoire, des défis de tâches, des affichages de signal et d'historique en direct, des outils de gestion d'affichage, des outils de gestion d'écran, des outils de gestion de signal, un entraînement par modèles respiratoires, des écrans d'entraînement au biofeedback, la capture d'images d'écran et de graphiques (instantanés), la prise de notes textuelles en session en direct, la prise de notes audio en session en direct, l'enregistrement des notes et instantanés dans un dossier du bureau (indépendamment de l'enregistrement des données), la rétroaction auditive, la rétroaction verbale, la surveillance en arrière-plan (p. ex. pendant que vous travaillez sur votre ordinateur), la gestion des seuils de signal, l'annotation graphique en direct, l'intégration de capteurs Bluetooth SpO₂ tiers, la création de plusieurs enregistrements de données au sein de sessions enregistrées, et de nombreuses fonctionnalités d'écran et d'affichage telles que le gel du signal, l'axe X en temps absolu vs. temps horloge, l'ajustement de la taille de police, et la commutation entre PetCO₂ et PaCO₂ estimée.</p>
      </div>
    ),
  },
  13: {
    title: 'Module Fonctions Avancées',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Comprend de nombreuses fonctionnalités utiles, dont le tethering avec d'autres utilisateurs.</p>
        <p>En plus des fonctionnalités standard du Module Basic, le Module Fonctions Avancées offre de nombreuses fonctionnalités logicielles supplémentaires, notamment l'ajout de graphiques d'historique aux écrans de signal en direct (p. ex. respirations par minute et indice de capnie), la superposition de plusieurs signaux sur le même graphique (p. ex. PCO₂ avec HRV), le biofeedback de la PetCO₂ artérielle estimée (PaCO₂), des options alternatives de biofeedback visuel (changements de couleur du signal et de l'arrière-plan), la création/enregistrement de séquences de tâches automatisées (p. ex. référence, facteur de stress, récupération), des affichages numériques de plusieurs moyennes ou médianes au-dessus des graphiques en direct (la Barre de Nom), une présentation numérique des valeurs de signal associées au-dessus des graphiques en direct, p. ex. respirations par minute (la Barre Corollaire), une option « écran vide », des alternatives d'unité de mesure du signal (mmHg, kPa, %), le positionnement de l'axe Y (à gauche ou à droite du graphique), la présentation des lignes de grille sur les graphiques (OUI/NON), des options d'affichage du signal (p. ex. lignes, barres), l'attribution de couleur au signal, le contrôle de masquage du signal (ON, OFF), des options d'affichage des seuils (p. ex. couleurs et arrière-plan), l'enregistrement d'options d'écran initial par défaut alternatives, <strong>et le tethering avec d'autres propriétaires de CapnoGO™</strong>, c'est-à-dire l'enregistrement des données provenant des instruments des clients dans les comptes Cloud du praticien.</p>
        <p className="italic font-semibold">Le tethering consiste à relier votre CapnoGO™ au CapnoGO™ d'une autre personne. Cela nécessite le Module Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'Module Cellulaire',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Pratiquez CapnoLearning sur le terrain.</p>
        <p>De nombreux utilisateurs préfèrent travailler sur leurs tablettes et téléphones portables plutôt que sur leurs ordinateurs. Travailler sur un ordinateur peut aussi être peu pratique, voire impossible. L'application mobile fonctionne avec Android et iPhone et peut être téléchargée depuis l'Apple App Store ou le Play Store. Les données sont stockées dans le Module Report ou le Module Management.</p>
        <p>La surveillance en temps réel, le biofeedback et l'enregistrement des données du Module Cellulaire comprennent la PCO₂ brute (capnogramme), la PetCO₂, l'indice de capnie, les respirations par minute, et la physiologie SpO₂ et HRV tierce <b>(avec le Module HRV uniquement)</b>.
        </p>
        <p>
           Les fonctionnalités de l'application comprennent l'entraînement par modèles respiratoires, des protocoles de test (p. ex. fréquences respiratoires), des options de défi de tâches, la prise de notes textuelles et audio, la capture d'écran (instantanés), des contrôles de signal et de seuil (p. ex. fonction de gel), des réglages de rétroaction verbale, des affichages numériques (p. ex. SpO₂), la sélection de Client et Trainer (avec les Modules Clients et Trainers uniquement), et la fonction de téléchargement des données depuis le CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Module Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Collectez les données clients, notes textuelles, notes audio et instantanés. Générez des rapports.</p>
        <p>Les praticiens qui fournissent des services d'évaluation et d'apprentissage respiratoire voudront nécessairement collecter des données de session et générer des rapports de session pour des clients spécifiques, ou dans le cas d'autres utilisateurs — famille, amis et collègues. Ce Module fournit cette capacité. Sans lui, vous ne pouvez enregistrer des données et sauvegarder des informations que sous un seul nom (Self).</p>
        <p>Vous pouvez créer et modifier des Profils Client et enregistrer des données brutes, notes de session, instantanés d'écran et notes audio dans votre Module Report CapnoDatabase™. Vous pouvez sélectionner un Client existant ou en créer un nouveau avant ou après l'accès aux écrans en direct. Vous pouvez également fournir à votre Client sa propre connexion unique à la base de données pour consulter ses propres données et rapports.</p>
      </div>
    ),
  },
  16: {
    title: 'Module E-sports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Surveillez la respiration (CO₂) lors des moments d'échec et de réussite en jouant. Enregistrez le temps de réaction, le temps d'attention et la précision.</p>
        <p>Le Module intègre CapnoLearning® aux jeux d'E-sports professionnels, notamment <em>League of Legends</em>, <em>Counter-Strike 2</em> et <em>Dota 2</em>. Le Module suit le CO₂ en temps réel pendant le jeu et identifie les habitudes respiratoires déclenchées par des événements spécifiques (p. ex. la perte de points) qui compromettent sérieusement la respiration — c'est-à-dire l'hyperventilation entraînant une hypocapnie.</p>
        <p>Plus précisément, il mesure les effets de l'hypocapnie sur le temps de réaction, le temps d'attention et la précision aux moments critiques des jeux. Il fournit ensuite aux joueurs des outils et des exercices automatisés pour apprendre à désengager les habitudes dysfonctionnelles, désactiver les déclencheurs de l'habitude, et établir de nouvelles habitudes qui optimisent la respiration et améliorent les performances.</p>
        <p>Outre les mesures de performance énumérées ci-dessus, il peut également améliorer la mémoire à court terme et la prise de décision stratégique, ainsi que réduire l'anxiété de performance et d'autres émotions compromettantes, p. ex. la colère déclenchée par l'hypocapnie.</p>
        <p className="font-semibold italic text-gray-600">REMARQUE : Le Système CapnoGO™ E-sports comprend également une version verrouillée du Module Basic ; l'utilisation de Modules supplémentaires nécessite l'achat de la version déverrouillée du Module Basic (250,00 $).</p>
      </div>
    ),
  },
  17: {
    title: 'Module Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Travaillez simultanément avec jusqu'à six instruments CapnoGO, y compris la HRV, en contexte d'atelier.</p>
        <p>De nombreux praticiens travaillent avec des clients en contexte de groupe. Dans certains groupes, les membres partagent leur physiologie respiratoire personnelle entre eux et apprennent les uns des autres sous la direction d'un praticien, p. ex. des femmes enceintes. Dans d'autres groupes, les praticiens surveillent la physiologie de leurs membres alors qu'ils font face au même défi ou effectuent la même activité, p. ex. des premiers intervenants et des athlètes. Ce module permet l'observation en direct du comportement respiratoire et de la HRV de jusqu'à six sujets à la fois. Des rapports de travail de groupe uniques, numériques et graphiques, sont alors disponibles dans le CapnoDatabase™ (Module Management).</p>
        <p className="italic font-semibold">Ce Module nécessite les Modules Clients et Management.</p>
      </div>
    ),
  },
  18: {
    title: 'Module HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Reliez votre CapnoSoftware et votre Module Cellulaire à des dispositifs HRV tiers. Intégrez la HRV en direct avec la physiologie respiratoire en direct et les rapports de données.</p>
        <p>Dans le monde entier, les gens pratiquent l'entraînement HRV, dont l'entraînement respiratoire est une partie importante, pour la gestion du stress et des émotions. Le Module HRV importe des données ECG ou PPG de fabricants de capteurs Bluetooth tiers, p. ex. la ceinture Polar (disponible sur Amazon), et étend les capacités du CapnoSoftware™ pour inclure un entraînement complet de biofeedback HRV en combinaison avec CapnoLearning®.</p>
        <p>Il intègre des applications personnelles et professionnelles de l'entraînement HRV avec la surveillance PCO₂ sur ordinateurs, tablettes et téléphones portables. Les graphiques comprennent la fréquence cardiaque battement par battement en temps réel, l'amplitude de l'arythmie sinusale respiratoire (RSA), les historiques de signaux (diffusion en direct des moyennes ou médianes), les temps d'intervalle R-R (tachogramme), les graphiques FFT (analyse spectrale), les bandes de fréquence individuelles (VLF, LF et HF), et les indices d'activation, de tonus parasympathique et de réserve parasympathique.</p>
        <p>Les écrans comprennent plusieurs graphiques de ces mêmes signaux avec la physiologie respiratoire, p. ex. PCO₂ brute et PetCO₂. L'application du Module Cellulaire offre une version simplifiée de ce qui précède.</p>
        <p className="italic font-semibold">Ce Module nécessite des dispositifs Bluetooth HRV tiers, p. ex. la ceinture Polar (H9 et H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Module Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Offre des fonctions complètes de gestion de cabinet pour la prestation de services respiratoires.</p>
        <p>Le Module Management remplace le Module Reports et, combiné aux Modules Clients, Trainers et Groupwork, offre une gestion complète des personnes, activités et données, notamment les clients, sessions, plusieurs trainers, plusieurs instruments, le travail de groupe, le suivi sur le terrain, la location d'instruments, le tethering avec des instruments indépendants, les formulaires et leur remplissage, l'assemblage automatisé de rapports et l'attribution de devoirs.</p>
        <p>Les trainers collègues ont leurs propres connexions et peuvent suivre leurs propres clients qui peuvent également se connecter pour voir leurs propres données de session, rapports du praticien et formulaires complétés. L'ADMIN (propriétaire) peut suivre tous les trainers, instruments, clients et sessions. Ce Module est accessible à la fois depuis le CapnoSoftware™ sur ordinateur et depuis l'application mobile.</p>
        <p>Il existe de nombreux rapports de session préconfigurés parmi lesquels choisir, individuels et de groupe, qui peuvent être reconfigurés et enregistrés. Les praticiens peuvent choisir des enregistrements spécifiques et les assembler automatiquement en un seul rapport complet, p. ex. notes de session et de rapport, instantanés de session et de rapport, formulaires complétés, données numériques, graphiques et annotations.</p>
        <p>Les outils de création de rapports CapnoDatabase™ dans le Cloud <strong>peuvent AUSSI être utilisés pour créer les mêmes rapports avec des données situées hors ligne sur un ordinateur</strong> plutôt que dans le compte Cloud.</p>
      </div>
    ),
  },
  20: {
    title: 'Module Muscles (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Intégrez le CapnoSoftware à des capteurs EMG Bluetooth tiers. Observez l'activité musculaire en direct pendant le CapnoLearning.</p>
        <p>La plupart des praticiens du biofeedback incluent un entraînement au biofeedback musculaire (EMG, électromyographique) tout en effectuant un biofeedback respiratoire avec leurs clients. Ce Module importe jusqu'à quatre signaux EMG simultanément à partir de fabricants de capteurs EMG Bluetooth tiers.</p>
        <p>Ce Module étend les capacités du CapnoSoftware™ pour inclure un entraînement au biofeedback EMG multicanal, combiné à la physiologie respiratoire du CapnoGO™ et à la physiologie HRV du Module HRV (le cas échéant). Il fournit des écrans de rétroaction EMG multigraphiques, des graphiques d'historique EMG et des graphiques d'entraînement EMG gauche-droite. Le Module étend également le CapnoDatabase™ pour inclure des rapports de données EMG en combinaison avec la physiologie respiratoire (et HRV, le cas échéant).</p>
        <p className="italic font-semibold">Les capteurs EMG doivent être achetés directement auprès du fabricant, p. ex. ANR sur <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Module Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Les travaux pratiques présentés dans le livre CapnoLearning sont automatisés pour l'apprentissage personnel et les devoirs assignés aux clients.</p>
        <p>Le livre <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) décrit 14 travaux pratiques (practicums) pour l'évaluation des habitudes respiratoires personnelles et des clients, ainsi que pour le CapnoLearning®. Le Module Practicums apporte des versions automatisées des 14 practicums au CapnoSoftware™, avec des instructions automatisées étape par étape et des questionnaires post-practicum. À mesure que les données du practicum et du questionnaire sont collectées au fil de sessions répétées, les progrès (ou leur absence) sont présentés sous forme numérique et graphique.</p>
        <p>Les rapports sont accessibles à la fois dans le logiciel de l'ordinateur lui-même et dans les Modules Report et Management du CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Module Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Il fournit des rapports PDF pour tous les CapnoSystem. Le cas échéant, le Module Management remplace le Module Reports.</p>
        <p>Le Module Reports comprend des rapports préconfigurés qui peuvent être personnalisés, enregistrés en PDF et imprimés ; l'accès aux notes de session, notes audio, instantanés et enregistrements Zoom ; de nombreux contrôles de graphiques (p. ex. annotation, défilement, zoom), la consultation et l'impression de tableaux de données numériques, la liaison de graphiques, la consultation de plusieurs enregistrements de données au sein de sessions spécifiques et la relecture du signal en direct ; ainsi que la prise de notes de rapport et d'instantanés de données enregistrées à inclure dans les rapports PDF. Ce Module est accessible à la fois depuis le CapnoSoftware™ sur ordinateur et depuis l'application mobile.</p>
      </div>
    ),
  },
  23: {
    title: 'Module Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Associez les praticiens et leurs clients, qui deviennent partie intégrante de votre CapnoSystem.</p>
        <p>De nombreux praticiens travaillent avec des collègues de la même organisation qui peuvent utiliser le même instrument CapnoGO™ ou des instruments supplémentaires appartenant à la même organisation.</p>
        <p>Ce Module fournit à plusieurs praticiens (Trainers) leur propre connexion au même compte ADMIN (propriétaire) pour travailler avec leurs propres clients. Cela permet de suivre et de revoir le travail des praticiens collègues (trainers) avec leurs clients, comme cela peut être requis/souhaité par l'ADMIN.</p>
        <p className="italic font-semibold">Le Module Trainers nécessite à la fois le Module Clients et le Module Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pour toute personne intéressée par sa propre respiration<br />conscience de soi, auto-exploration et autorégulation respiratoire</p>
        <div>
          <p className="font-bold underline mb-2">COMPREND :</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ avec un CapnoSensor™</li>
            <li>CapnoSoftware™, Module Computer (logiciel Apple et/ou PC)</li>
            <li>CapnoDatabase™, Module Report (avec compte Cloud)</li>
            <li>Un an d'abonnement Logiciel &amp; Cloud gratuit</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prix : 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Abonnement annuel Logiciel &amp; Cloud : 60,00 $ (première année gratuite)</p>
          <p className="text-gray-500 text-xs">(révisions, mises à jour, compte Cloud)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pour les joueurs professionnels et sérieux<br />Améliorer les performances - physiques, cognitives et émotionnelles</p>
        <div>
          <p className="font-bold underline mb-2">COMPREND :</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ avec un CapnoSensor™</li>
            <li>CapnoSoftware™, Module d'Application E-sports (logiciel Apple et/ou PC)</li>
            <li>CapnoDatabase™, Module Report (compte Cloud)</li>
            <li>Un an d'abonnement Logiciel &amp; Cloud gratuit</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">REMARQUE : les clients E-sports achetant des modules supplémentaires doivent aussi acheter le Module Basic déverrouillé.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prix : 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Abonnement annuel Logiciel &amp; Cloud : 60,00 $ (première année gratuite)</p>
          <p className="text-gray-500 text-xs">(révisions, mises à jour, compte Cloud)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Système Avancé',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pour les praticiens indépendants offrant<br />des services d'apprentissage respiratoire à leurs clients</p>
        <div>
          <p className="font-bold underline mb-2">COMPREND :</p>
          <p>CapnoGO Basic avec</p>
          <p className="font-bold italic mt-1">Quatre Modules supplémentaires</p>
          <ul className="space-y-1 mt-1">
            <li>Module Fonctions Avancées (gratuit)</li>
            <li>Module Cellulaire</li>
            <li>Module Clients</li>
            <li>Module Practicums</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prix : 1 745,00 $</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Système Professionnel',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pour les entreprises offrant des services d'apprentissage respiratoire,<br />tout en gérant des personnes, des activités et de la technologie</p>
        <div>
          <p className="font-bold underline mb-2">COMPREND :</p>
          <p>CapnoGO Basic avec</p>
          <p className="font-bold italic mt-1">SEPT Modules supplémentaires avec services additionnels</p>
          <ul className="space-y-1 mt-1">
            <li>Module Fonctions Avancées (gratuit)</li>
            <li>Module Cellulaire</li>
            <li>Module Clients</li>
            <li>Module HRV</li>
            <li>Module Practicums</li>
            <li>Module Management (Base de Données)</li>
            <li>Module Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Garantie Prolongée (deux ans et dommages accidentels)</li>
            <li>Un an de Support Technique en direct gratuit - quatre rendez-vous (195,00 $ ensuite)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prix : 2 495,00 $</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Quel CapnoSystem™ — Advanced ou Professional ?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Le CapnoSystem™ Professional est destiné aux praticiens, trainers et consultants qui fournissent des services respiratoires en tant que partie intégrante de leur activité, p. ex. conseil en performance. Si <strong>un certain nombre</strong> des caractéristiques/fonctions suivantes vous correspondent, nous vous recommandons un CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
          {[
            'Un système complet pour gérer les services respiratoires nous semble idéal.',
            'Nous prévoyons d’utiliser plusieurs instruments dans notre activité, p. ex. dans une salle de sport.',
            'Plus d’un praticien utilisera le CapnoGO™.',
            'Nous prévoyons de collecter des données sur le terrain, pas seulement sur place.',
            'Les clients auront besoin de leurs propres connexions pour voir leurs données et rapports.',
            'Nous prévoyons de louer des instruments CapnoGO™ aux clients.',
            'Personnaliser et automatiser les rapports de données est important pour nous.',
            'Il est essentiel de pouvoir créer des rapports de données hors ligne, pas seulement dans le Cloud.',
            'Des formulaires d’entretien intégrés pour les clients et les trainers nous seraient utiles.',
            'Nous utiliserons le CapnoGO™ à des fins de recherche.',
            'Le travail multimodal, c’est-à-dire EMG et HRV, est essentiel à nos services.',
            'Le travail de groupe avec plusieurs clients et instruments correspond à notre modèle de service.',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-brand flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  30: {
    title: 'CapnoGO™ Système de Groupe',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pour l'observation simultanée de la physiologie respiratoire<br />chez plusieurs joueurs lors d'interactions de groupe</p>
        <div>
          <p className="font-bold underline mb-2">COMPREND :</p>
          <p>CapnoGO Basic avec</p>
          <p className="font-bold italic mt-1">Quatre Modules supplémentaires</p>
          <ul className="space-y-1 mt-1">
            <li>Module Fonctions Avancées (gratuit)</li>
            <li>Module Clients</li>
            <li>Module Group</li>
            <li>Module Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prix : 1 745,00 $, par CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">par CapnoGO™</p>
          <p className="text-gray-500 text-xs">De 2 à 6 instruments CapnoGO</p>
          <p className="text-gray-500 text-xs">De 2 à 6 capteurs Bluetooth HRV (avec le Module HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'Le CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Le CapnoSensor est un microcapteur jetable. Si votre instrument est décalibré ou si le signal de CO₂ ne se lit pas correctement, jetez le capteur et remplacez-le par un autre.</p>
        <p><strong>Usage personnel :</strong> Vous pouvez utiliser un seul capteur indéfiniment pour un usage personnel. Vous pouvez nettoyer le capteur avec de l'alcool isopropylique à 70 %. Utilisez un flacon pulvérisateur pour cela. Suivez les instructions fournies avec le CapnoSensor™.</p>
        <p><strong>Usage professionnel :</strong> Attribuez un CapnoSensor™ à un client. Assurez-vous qu'il comprenne qu'il est destiné à son usage exclusif. Incluez le coût dans vos honoraires, ou facturez-le séparément. Donnez-le ou vendez-le à votre client. Écrivez son nom sur le sachet fourni avec le CapnoSensor™. Vous pouvez l'utiliser indéfiniment avec le même client. N'utilisez PAS le même CapnoSensor™ avec plusieurs clients.</p>
        {/* <p className="font-semibold text-brand">Vous pouvez acheter des lots de cinq CapnoSensor™ pour 295,00 $.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Instruments Multiples',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Les Modules d'Application sont des composants d'instruments spécifiques. Une fois achetés, ils sont attribués à des CapnoHeadset™ spécifiques. Chaque instrument nécessite sa propre configuration de Modules.</p>
        <p><em><strong>Si vous décidez d'acheter des instruments supplémentaires</strong></em>, vous pouvez choisir de configurer des comptes <strong>INDÉPENDANTS</strong> pour chacun d'eux <strong>OU</strong> de les inclure dans le <strong>MÊME</strong> compte. Si vous les incluez dans le même compte, les données de tous sont gérées ensemble avec les mêmes identifiants de connexion. Pour configurer plusieurs systèmes au sein du même compte, configurez chaque instrument CapnoGO avec au moins les trois Modules suivants : Fonctions Avancées, Clients et Management.</p>
        <p>Si vous ajoutez un Module HRV à un système CapnoGO, par exemple, mais pas aux autres, le travail HRV ne sera possible qu'en utilisant cet instrument. Relier deux instruments CapnoGO™ configurés en Systèmes Avancés, par exemple, nécessite l'achat de deux Modules Management, un pour chaque Système Avancé.</p>
      </div>
    ),
  },
  33: {
    title: 'Abonnements Annuels',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Abonnement Logiciel &amp; Cloud : 60,00 $</p>
          <p className="italic mb-2">Comprend les services suivants :</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Support IA</li>
            <li>Mises à jour logicielles</li>
            <li>Révisions logicielles</li>
            <li>Compte Cloud de la base de données</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Support Technique en Direct : 195,00 $</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Support logiciel et application en direct sur rendez-vous</li>
            <li>Comprend quatre rendez-vous</li>
            <li className="text-red-600 font-medium">Ce service N'inclut PAS la consultation respiratoire.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Garantie Prolongée',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">MISES À NIVEAU</p>
          <ul className="space-y-1">
            <li>Mise à niveau Basic vers Advanced : 750,00 $</li>
            <li>Mise à niveau Basic vers Professional : 1 500 $</li>
            <li>Mise à niveau Advanced vers Professional : 750,00 $</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Lot de Cinq : 295,00 $ (59,00 $ chacun)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">GARANTIE PROLONGÉE</p> */}
          <ul className="space-y-1">
            <li>Doit être achetée avec le CapnoGO™</li>
            <li>Deux ans, 145,00 $</li>
            <li>Dommages accidentels</li>
            <li>N'inclut pas le CapnoSensor™ jetable</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default fr
