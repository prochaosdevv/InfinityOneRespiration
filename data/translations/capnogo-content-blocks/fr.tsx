import type { ContentBlocksData } from './types'

// French translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/fr.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const fr: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">Le CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Brevet en instance</p>
      </div>
      <p>
        <strong className="text-gray-900">Le CapnoGO™</strong> est un dispositif de bien-être
        conçu pour enseigner, apprendre, guider et explorer le comportement respiratoire du
        point de vue respiratoire et comportemental.
      </p>
      <p>
        Le CapnoGO réunit la physiologie respiratoire, la technologie du CO₂ et les sciences
        comportementales pour aider les utilisateurs à apprendre des comportements et des
        habitudes respiratoires qui optimisent la respiration et la performance.
      </p>
      <p>
        <strong className="text-gray-900">Le CapnoGO</strong> est une technologie permettant
        d&apos;identifier, de modifier, de désactiver et d&apos;apprendre des habitudes
        respiratoires qui affectent directement la régulation du dioxyde de carbone (CO₂) ;
        c&apos;est-à-dire le <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">Le CapnoGO</strong> est un casque électronique de
        bien-être qui, associé au CapnoSensor™, au CapnoSoftware™ et au CapnoDatabase™, fournit
        une rétroaction en temps réel pour apprendre à autoréguler le CO₂ et optimiser la
        respiration.
      </p>
      <p>
        Le <strong className="italic text-gray-900">CapnoGO™</strong> fait bien plus que fournir
        des informations intéressantes et importantes sur votre respiration ; il offre des
        solutions comportementales en temps réel pour optimiser la respiration.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Applications</h2>
      <p>
        <strong className="italic text-gray-900">Le CapnoGO peut aider toute personne</strong>{' '}
        ayant un intérêt sérieux pour la science de la respiration du point de vue respiratoire
        et de la performance, qu&apos;il s&apos;agisse d&apos;utilisateurs professionnels ou
        personnels. Le CapnoGO™ est conçu pour aider les personnes présentant des déficits et
        des symptômes liés à une respiration compromise sur le plan comportemental à apprendre
        des habitudes respiratoires qui améliorent la santé et optimisent la performance.
      </p>
      <p>
        <strong className="italic text-gray-900">Les applications professionnelles du CapnoGO</strong>,
        dans lesquelles des praticiens conseillent leurs clients, concernent les entraîneurs
        sportifs, les formateurs en entreprise, les conseillers, les premiers intervenants, les
        entraîneurs de fitness, les éducateurs de la santé, les professionnels de santé, les
        prestataires de services sociaux, les professionnels de la santé mentale, les
        consultants en performance, les entraîneurs personnels, les spécialistes du
        développement personnel (p. ex., yoga, méditation) et les enseignants.
      </p>
      <p>
        <strong className="italic text-gray-900">Les applications personnelles du CapnoGO</strong>,
        dans lesquelles les utilisateurs explorent leur propre respiration, concernent toute
        personne intéressée par l&apos;identification et l&apos;apprentissage des
        comportements, habitudes et schémas respiratoires qui affectent la santé et la
        performance personnelles, y compris des déficits et symptômes spécifiques (p. ex.,
        déficit d&apos;attention lors d&apos;examens).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystems™</h2>
      <p>
        Les <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong> sont des
        systèmes d&apos;apprentissage respiratoire. Ils se composent d&apos;un CapnoHeadset™,
        d&apos;un CapnoSensor™, du CapnoSoftware™ et du CapnoDatabase™, qui offrent ensemble aux
        utilisateurs des programmes complets de CapnoLearning pour apprendre à autoréguler le
        CO₂ afin d&apos;optimiser la respiration et la performance.
      </p>
      <p>
        Le <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, associé au{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong> électronique,{' '}
        <span className="text-red-600">offre</span> une technologie innovante et pionnière
        (brevet en instance), portable partout et à tout moment, pour apprendre
        l&apos;autorégulation respiratoire, y compris l&apos;observation du CO₂, le biofeedback
        et l&apos;enregistrement de données (p. ex., pendant une activité physique).
      </p>
      <p>
        Le <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> est modulaire.
        Il se compose de 10 modules d&apos;application spécifiques, les CapnoModules™, destinés
        aux ordinateurs PC et Apple, aux tablettes et aux téléphones portables. Les utilisateurs
        peuvent configurer ou personnaliser des CapnoSystems uniques selon leurs besoins, ou
        acheter les Systems recommandés :{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (utilisateurs
        personnels), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (joueurs),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (praticiens
        indépendants), Professional (entreprises) et{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (animateurs d&apos;ateliers).
      </p>
      <p>
        Le <strong className="text-gray-900">CapnoDatabase™,</strong> avec ses deux modules
        basés sur le cloud, se compose de deux applications d&apos;analyse de données conformes
        à la HIPAA (les Modules Reports et Management) pour créer, modifier et gérer des
        rapports de données sur la respiration et la physiologie associée.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        Le <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> a un look
        sympa. C&apos;est un dispositif d&apos;apprentissage de la performance qui en a
        l&apos;apparence et le comportement. Il est léger (28 g) et confortable. Il se place sur
        les oreilles et s&apos;enroule autour de l&apos;arrière de la tête.
      </p>
      <p>
        Il se connecte à son{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> amovible sans
        tracas (un microcapteur de CO₂ avec microélectronique) qui se clipse confortablement sur
        le nez. Ensemble, ils diffusent des données en temps réel pour un affichage et une
        analyse immédiats sur ordinateurs, tablettes et téléphones portables, et ils collectent
        et enregistrent également des données indépendamment des appareils externes pour un
        téléchargement ultérieur. Ce CapnoSensor™ se connecte au CapnoHeadset™ par un fil plat
        étroit, flexible et translucide fixé par aimant, et se remplace, si nécessaire ou
        souhaité, en quelques secondes.
      </p>
      <p>
        Il n&apos;y a aucun consommable (p. ex. canules), bien que vous puissiez remplacer les
        CapnoSensors™ pour quelque raison que ce soit à tout moment, p. ex. les attribuer à des
        personnes spécifiques. Ces capteurs ne nécessitent pas de calibration manuelle du zéro.
        L&apos;eau et les particules ne posent jamais de problème. La calibration du CO₂
        n&apos;est pas nécessaire ; en cas de doute, remplacez simplement le CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Le CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        Le CapnoSensor est un microcapteur jetable. Si votre instrument est décalibré ou si le
        signal de CO₂ ne se lit pas correctement, jetez le capteur et remplacez-le par un autre.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Usage personnel</h4>
          <p className="text-sm text-gray-700">
            Vous pouvez utiliser un seul capteur indéfiniment pour un usage personnel. Vous
            pouvez nettoyer le capteur avec de l&apos;alcool isopropylique à 70 %. Utilisez un
            flacon pulvérisateur pour cela. Suivez les instructions fournies avec le
            CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Usage professionnel</h4>
          <p className="text-sm text-gray-700">
            Attribuez un CapnoSensor™ à un client. Assurez-vous qu&apos;il comprenne qu&apos;il
            est destiné à son usage exclusif. Incluez le coût dans vos honoraires, ou
            facturez-le séparément. Donnez-le ou vendez-le à votre client. Écrivez son nom sur
            le sachet fourni avec le CapnoSensor™. Vous pouvez l&apos;utiliser indéfiniment avec
            le même client. N&apos;utilisez PAS le même CapnoSensor™ avec plusieurs clients.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Vous pouvez acheter des lots de cinq CapnoSensors™ pour $295.00.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> fonctionne sur ordinateurs
          PC et Apple. Son Module App fonctionne sur téléphones portables (Android et iPhone) et
          tablettes (y compris iPad).
        </p>
        <p>
          Comme décrit ailleurs, le CapnoSoftware est modulaire. Il se compose de{' '}
          <strong className="italic text-[rgb(77,0,77)]">Modules</strong> d&apos;application
          logicielle qui constituent des systèmes d&apos;apprentissage respiratoire, les{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong>, que les
          utilisateurs peuvent personnaliser ou acheter selon des configurations recommandées en
          fonction de leurs préférences.
        </p>
        <p>
          Il comprend de nombreux écrans de rétroaction immédiate et en temps réel de la
          physiologie respiratoire, notamment la PCO₂ brute, le graphique de capnogramme, le CO₂
          de fin d&apos;expiration (PetCO₂), la fréquence respiratoire, l&apos;indice de capnie
          (indice de déficit en CO₂), le halètement, l&apos;apnée volontaire et les respirations
          avortées.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Il gère jusqu&apos;à six CapnoHeadsets™ et dispositifs HRV indépendants
            simultanément
          </strong>{' '}
          pour le travail de groupe (avec le Module Groupwork).{' '}
          <strong className="italic text-gray-900">
            Il se connecte automatiquement à des dispositifs Bluetooth portables tiers pour HRV,
            EMG et SpO₂,
          </strong>{' '}
          puis affiche, intègre et enregistre leurs signaux avec les données respiratoires
          CapnoGO™ en direct et enregistrées.
        </p>
        <p>
          <strong className="text-gray-900">AIDE :</strong> Lisez{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), regardez
          les nombreux tutoriels vidéo disponibles dans le logiciel, étudiez le manuel détaillé,
          demandez à notre IA des réponses sur le fonctionnement et les fonctionnalités du
          logiciel, et abonnez-vous à nos services de support logiciel avec consultation en
          direct.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        Le <strong className="text-gray-900">CapnoDatabase™</strong> se compose de deux
        systèmes de base de données Cloud complets et conformes à la HIPAA (mutuellement
        exclusifs) :
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Le Module <span className="text-[rgb(77,0,77)]">Report</span> de base, pour :
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• consulter les rapports de données ;</li>
            <li>• modifier les rapports de données ;</li>
            <li>• télécharger les rapports ; et</li>
            <li>• imprimer les rapports de données.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Le Module <span className="text-[rgb(77,0,77)]">Management</span> complet, pour :
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• créer, consulter, télécharger, assembler et imprimer des rapports ;</li>
            <li>• gérer et suivre plusieurs Trainers et leurs Clients ;</li>
            <li>• suivre plusieurs instruments et les détails de l&apos;activité de location ;</li>
            <li>• rapports de données de travail de groupe ;</li>
            <li>• remplir, enregistrer, télécharger et imprimer les formulaires de session ;</li>
            <li>• connexion CLIENT indépendante pour accéder aux données, rapports et formulaires ;</li>
            <li>• connexion TRAINER indépendante pour accéder aux données, rapports et formulaires ;</li>
            <li>• outils d&apos;analyse de données et de création de rapports hors ligne ; et</li>
            <li>• de nombreuses fonctionnalités de modification des rapports de données.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Options CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Configurations de base</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              pour toute personne intéressée par sa propre respiration — conscience de soi,
              auto-exploration et autorégulation respiratoire
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              pour les joueurs professionnels et sérieux — améliorer les performances :
              physiques, cognitives et émotionnelles
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">CapnoSystems recommandés</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Système Avancé</p>
            <p className="text-sm">pour les praticiens indépendants offrant des services d&apos;apprentissage respiratoire à leurs clients</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Système Professionnel</p>
            <p className="text-sm">
              pour les entreprises offrant des services d&apos;apprentissage respiratoire, tout
              en gérant des personnes, des activités et de la technologie
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Système de Groupe (2 à 6 instruments)</p>
            <p className="text-sm">
              pour l&apos;observation simultanée de la physiologie respiratoire chez plusieurs
              joueurs lors d&apos;interactions de groupe
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Remarque :</strong> Vous pouvez ajouter des Modules à n&apos;importe lequel de
        ces systèmes à tout moment, p. ex. le Module Muscles (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Avancé ou Professionnel</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        Le CapnoSystem™ Professional est destiné aux praticiens, trainers et consultants qui
        proposent des services respiratoires comme partie intégrante de leur activité, p. ex. le
        conseil en performance. Si un certain nombre des caractéristiques/fonctions suivantes
        vous correspondent, nous vous recommandons un CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          'Le travail en groupe avec plusieurs clients et instruments correspond à notre modèle de service.',
        ].map((item) => (
          <div key={item} className="flex items-start">
            <span className="text-black font-bold mr-3">→</span>
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
  ),

  instruments: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Instruments Multiples</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Les Modules d&apos;Application sont des composants d&apos;instruments spécifiques. Une
        fois achetés, ils sont attribués à des CapnoHeadsets™ spécifiques. Chaque instrument
        nécessite sa propre configuration de Modules.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Si vous décidez d&apos;acheter des instruments
        supplémentaires</strong>, vous pouvez choisir de configurer des comptes{' '}
        <strong>INDÉPENDANTS</strong> pour chacun d&apos;eux <strong>OU</strong> de les inclure
        dans le <strong>MÊME</strong> compte. Si vous les incluez dans le même compte, les
        données de tous sont gérées ensemble avec les mêmes identifiants de connexion. Pour
        configurer plusieurs systèmes au sein du même compte, configurez chaque instrument
        CapnoGO avec au moins les trois Modules suivants :{' '}
        <strong className="italic">Fonctions Avancées, Clients et Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Si vous ajoutez un Module HRV à un système CapnoGO, par exemple, mais pas aux autres, le
        travail HRV ne sera possible qu&apos;en utilisant cet instrument. Relier deux
        instruments CapnoGO™ configurés en Systèmes Avancés, par exemple, nécessite l&apos;achat
        de deux Modules Management, un pour chaque Système Avancé.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Produits</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic :</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports :</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>

      <p className="font-bold italic mt-6">CapnoSystems™ préconfigurés recommandés :</p>
      <p>L&apos;achat d&apos;un Système inclut gratuitement le Module Fonctions Avancées.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Système Avancé :{' '}
          <strong className="text-black">$1,745.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Système Professionnel :{' '}
          <strong className="text-black">$2,495.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Système de Groupe (2 à 6 instruments) :{' '}
          <strong className="text-black">$1,745 chacun</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Modules individuels :</span> <strong className="text-black">$250.00 chacun</strong>
        </p>
        <p>
          CapnoSensors : <strong className="text-black">$295.00</strong> le paquet de cinq
        </p>
      </div>

      <div className="mt-6">
        <p>
          Garantie Prolongée : <strong className="text-black">$145.00</strong>
        </p>
        <p>Doit être achetée avec le CapnoGO™</p>
        <p>Deux ans, dommages accidentels</p>
        <p>N&apos;inclut pas le CapnoSensor™ jetable</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Abonnements Annuels</h2>

      <p className="font-bold">
        Abonnement Logiciel &amp; Cloud : <strong className="text-black">$60.00</strong>
      </p>
      <p className="italic mt-4">Comprend les services suivants :</p>
      <p>Support IA</p>
      <p>Mises à jour logicielles</p>
      <p>Révisions logicielles</p>
      <p>Compte Cloud de la base de données</p>

      <p className="font-bold mt-6">
        Support Technique en Direct : <strong className="text-black">$195.00</strong>
      </p>
      <p className="mt-2">Support logiciel et application en direct sur rendez-vous</p>
      <p>Comprend quatre rendez-vous</p>
      <p>Ce service N&apos;inclut PAS la consultation respiratoire.</p>
    </div>
  ),

  'system-detail': {
    price: 'Prix',
    includes: 'Inclus',
  },

  'products-label': 'Produits',
  'annual-subscriptions-label': 'Abonnements Annuels',
}

export default fr
