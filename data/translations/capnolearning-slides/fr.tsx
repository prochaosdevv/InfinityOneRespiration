import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Abdominaux', 'nausées, vomissements, crampes, ballonnements'],
  ['Stress autonome', 'fatigue aiguë, fatigue chronique, maux de tête, douleurs musculaires, faiblesse'],
  ['Cardiovasculaires', "palpitations, tachycardie, arythmies, symptômes d'angine, anomalies à l'ECG"],
  ['Cognitifs', "déficit d'attention, difficultés d'apprentissage, troubles de la mémoire, brouillard mental, incapacité à penser"],
  ['Conscience', "dissociation, changement d'état, vertiges, évanouissement, confusion, hallucinations"],
  ['Émotionnels', 'anxiété, colère, peur, panique, phobie, appréhension, inquiétude, pleurs, humeur basse'],
  ['Mouvement', 'coordination diminuée, temps de réaction, équilibre, jugement perceptif'],
  ['Performance', 'apnée du sommeil, insomnie, anxiété, répétition mentale, concentration, endurance, fonction musculaire, fatigue, douleur'],
  ['Périphériques', 'picotements, engourdissement, tremblements, spasmes, frissons, froideur, transpiration'],
  ['Psychologiques', "changements de personnalité, de l'estime de soi, de la mémoire, de l'émotion, de la pensée"],
  ['Respiratoires', 'essoufflement, résistance des voies respiratoires, constriction bronchique, symptômes d\'asthme'],
  ['Sensoriels', 'vision floue, son qui semble lointain, seuil de douleur réduit, déshabituation, bouche sèche'],
  ['Muscles squelettiques', 'tétanie, hyperréflexie, spasmes, faiblesse, fatigue, douleur, difficulté à avaler'],
  ['Muscles lisses', 'vasoconstriction cérébrale, coronaire, bronchique, intestinale, oculaire, splanchnique et placentaire'],
]

const fr: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Comportement Respiratoire',
    body: (
      <TextSlide
        title="Comportement Respiratoire"
        paragraphs={[
          "La respiration est un sujet bien plus vaste que vous ne l'avez probablement jamais imaginé. Elle va bien au-delà de la simple mécanique, qui peut être bonne ou moins bonne, par exemple respirer avec le diaphragme ou non. Elle va bien au-delà de l'entrée d'oxygène et de la sortie de dioxyde de carbone. Se concentrer uniquement sur des techniques respiratoires pour se sentir mieux, par exemple respirer lentement pour se détendre, néglige le rôle considérable de la respiration en tant que comportement dans la santé et la performance.",
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Habitudes Respiratoires',
    body: (
      <TextSlide
        title="Habitudes Respiratoires"
        italicBody
        citation="journal"
        paragraphs={[
          "Nous avons tous des habitudes respiratoires, dont certaines peuvent compromettre la respiration lorsque la mécanique respiratoire se désaligne de la chimie respiratoire. Leurs effets sur la physiologie peuvent être profonds, entraînant des symptômes physiques débilitants, des changements psychologiques et des déficits de performance. Malheureusement, les habitudes qui compromettent la respiration sont rarement identifiées, leurs effets étant attribués à tort à d'autres causes, et leurs solutions sont de nature prescriptive, centrées sur les symptômes plutôt que sur les causes, par exemple les techniques de relaxation. Comprendre la respiration comme un comportement régi à la fois par des principes physiologiques et comportementaux met ces lacunes en perspective et offre des solutions fondées sur l'analyse du comportement respiratoire.",
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Bonnes, Mauvaises Habitudes',
    body: (
      <TextSlide
        title="Bonnes, Mauvaises Habitudes"
        italicBody
        citation="book"
        paragraphs={[
          "La respiration est un comportement, motivé psychologiquement et non seulement physiquement. Cela signifie que nous apprenons tous des habitudes respiratoires, mauvaises et bonnes. Une bonne respiration optimise la respiration et équilibre la physiologie acido-basique. Elle nécessite une gestion réflexe de précision du CO₂ dans le sang (et ailleurs) qui régule le pH corporel d'un instant à l'autre. Les mauvaises habitudes respiratoires compromettent cette physiologie et peuvent déclencher des conséquences insidieusement débilitantes, par exemple une crise de panique. Les bonnes habitudes respiratoires peuvent optimiser cette physiologie et améliorer la santé et la performance, tant dans l'immédiat qu'à long terme, par exemple une présentation publique réussie.",
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Respiration Compromise',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Respiration Compromise</h2>
        <div className="space-y-4">
          <p>
            Les statistiques suggèrent que des dizaines de millions de personnes dans le monde
            souffrent des symptômes et déficits profonds et mal compris liés aux habitudes
            respiratoires qui compromettent la respiration.
          </p>
          <p>
            Ce dysfonctionnement résulte principalement de{' '}
            <strong className="italic text-[rgb(77,0,77)]">l&apos;hypocapnie comportementale</strong>,
            un déficit en dioxyde de carbone (CO₂) provoqué par des habitudes respiratoires en cercle
            vicieux.
          </p>
          <p>
            Les données d&apos;enquêtes suggèrent qu&apos;elle est à l&apos;origine de 60 % des
            interventions d&apos;ambulance dans les grandes villes américaines, ainsi que de
            symptômes et déficits inexpliqués chez jusqu&apos;à 25 % de la population américaine.
          </p>
          <p>
            Malheureusement, ces habitudes sont rarement identifiées par les praticiens, leurs
            effets sont attribués à tort à d&apos;autres causes, et leurs solutions sont pour la
            plupart de nature prescriptive, axées sur les symptômes plutôt que sur les causes.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Hypocapnie Comportementale',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Hypocapnie Comportementale</h2>
        <p className="font-bold text-gray-900 mb-3">Effets sur la Santé et la Performance</p>
        <ul className="space-y-1.5 text-sm text-left">
          {hypocapniaEffects.map(([label, text]) => (
            <li key={label}>
              • {label}: {text}
            </li>
          ))}
        </ul>
        <JournalCitation />
      </div>
    ),
  },
  'breathing-psychophysiology': {
    label: 'Psychophysiologie Respiratoire',
    body: (
      <TextSlide
        title="Psychophysiologie Respiratoire"
        italicBody
        citation="journal"
        paragraphs={[
          "La relation entre la respiration volontaire et la respiration réflexe, entre la mécanique et la chimie, ne peut être pleinement comprise sans saisir la nature psychologique de la physiologie elle-même. La respiration, comme tout autre comportement, est motivée et évolue en fonction de ses résultats. La respiration n'est pas simplement une automatisation irréfléchie de la physiologie que l'on pourrait manipuler consciemment au nom du développement personnel. Elle est en réalité bien plus que cela. Manipuler la physiologie respiratoire dans une intention louable, sans tenir compte de sa nature psychologique, ne rend pas justice à la richesse et à la complexité de la respiration.",
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Respiration Volontaire et Réflexe',
    body: (
      <TextSlide
        title="Respiration Volontaire et Réflexe"
        italicBody
        citation="book"
        paragraphs={[
          "La respiration volontaire et la respiration réflexe ne sont pas la même chose. La respiration volontaire est un comportement. La respiration réflexe est involontaire. Les habitudes respiratoires fonctionnent en fonction de leurs déclencheurs, de leur motivation et de leurs résultats psychologiques. Lorsque ces habitudes ne sont pas alignées avec la chimie respiratoire, des problèmes surgissent, et nombreux. Vos habitudes travaillent-elles pour vous ou contre vous ? Comment vous affectent-elles ? Que pouvez-vous faire à ce sujet ? Malheureusement, de nombreux malentendus subsistent sur la relation entre respiration volontaire et respiration réflexe, donnant lieu à des techniques d'auto-assistance respiratoire mal orientées, pratiquées partout.",
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Analyse du Comportement Respiratoire',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Analyse du Comportement Respiratoire</h2>
        <p>
          L&apos;<strong className="italic text-gray-900">analyse du comportement respiratoire</strong>{' '}
          réunit la physiologie, la psychologie et la technologie pour créer des outils puissants
          permettant d&apos;identifier les bonnes et les mauvaises habitudes respiratoires,
          d&apos;apprendre à désactiver les habitudes qui compromettent la compétence physique et
          mentale, et d&apos;apprendre de nouvelles habitudes respiratoires qui favorisent la santé
          et la performance. Comprendre la respiration comme un comportement rend cela possible.
        </p>
      </div>
    ),
  },
  capnolearning: {
    label: 'CapnoLearning®',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold italic text-[rgb(77,0,77)] mb-6 text-center">CapnoLearning®</h2>
        <p>
          <strong className="italic text-gray-900">CapnoLearning</strong> intègre les principes de
          l&apos;analyse du comportement respiratoire au biofeedback du CO₂ pour identifier,
          ajuster, gérer, désapprendre et apprendre des habitudes respiratoires qui{' '}
          <strong className="italic text-gray-900">affectent la respiration</strong>. Il propose des
          solutions comportementales pour apprendre des habitudes respiratoires d&apos;autorégulation
          qui traitent la respiration, l&apos;hypocapnie comportementale et leurs effets sur
          l&apos;optimisation de la respiration et de la performance.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Éducation',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Éducation</h2>

        <h4 className="font-bold text-gray-900 mb-3">Applications Personnelles</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Livre :</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">Une version PDF est fournie avec le CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Logiciel :</strong> Module CapnoGO™ :{' '}
            <strong className="text-gray-900">Practicums</strong>, l&apos;un des 10 modules
            disponibles à l&apos;achat auprès de Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Utilisez le Module en combinaison avec le livre.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Cours académique :</strong>{' '}
            <em>CapnoLearning®</em>, un cours en ligne automatisé proposé par la Professional School
            of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Rendez-vous sur{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              pour vous inscrire.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Applications Professionnelles</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certification :</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, proposée par la Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Rendez-vous sur{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              pour vous inscrire.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Diplôme professionnel :</strong>{' '}
            <em>Breathing Behavior Analysis</em>, proposé par la Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Rendez-vous sur{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              pour en savoir plus.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default fr
