import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Abdominaal', 'misselijkheid, braken, krampen, opgeblazen gevoel'],
  ['Autonome stress', 'acute vermoeidheid, chronische vermoeidheid, hoofdpijn, spierpijn, zwakte'],
  ['Cardiovasculair', 'hartkloppingen, tachycardie, aritmieën, angina-symptomen, ECG-afwijkingen'],
  ['Cognitief', 'aandachtstekort, leerproblemen, slecht geheugen, mentale mist, onvermogen om na te denken'],
  ['Bewustzijn', 'dissociatie, bewustzijnsverandering, duizeligheid, flauwvallen, verwarring, hallucinaties'],
  ['Emotioneel', 'angst, woede, vrees, paniek, fobie, bezorgdheid, ongerustheid, huilen, sombere stemming'],
  ['Beweging', 'verminderde coördinatie, reactietijd, evenwicht, perceptueel oordeelsvermogen'],
  ['Prestatie', 'slaapapneu, slapeloosheid, angst, mentale voorbereiding, concentratie, uithoudingsvermogen, spierfunctie, vermoeidheid, pijn'],
  ['Perifeer', 'tintelingen, gevoelloosheid, trillen, spiertrekkingen, rillingen, koude, transpiratie'],
  ['Psychologisch', 'veranderingen in persoonlijkheid, zelfbeeld, geheugen, emotie, denken'],
  ['Respiratoir', 'kortademigheid, luchtwegweerstand, bronchiale constrictie, astmasymptomen'],
  ['Sensorisch', 'wazig zien, geluid dat ver weg lijkt, verlaagde pijndrempel, dishabituatie, droge mond'],
  ['Skeletspieren', 'tetanie, hyperreflexie, spasmen, zwakte, vermoeidheid, pijn, slikproblemen'],
  ['Gladde spieren', 'cerebrale, coronaire, bronchiale, intestinale, oculaire, splanchnische en placentaire vasoconstrictie'],
]

const nl: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Ademhalingsgedrag',
    body: (
      <TextSlide
        title="Ademhalingsgedrag"
        paragraphs={[
          'Ademhaling is een veel groter onderwerp dan u zich ooit had kunnen voorstellen. Het gaat om veel meer dan eenvoudige mechanica, die goed of minder goed kan zijn, bijvoorbeeld wel of niet met het middenrif ademen. Het gaat om veel meer dan zuurstof in en kooldioxide uit. Alleen focussen op ademhalingstechnieken om u beter te voelen, bijvoorbeeld langzaam ademen om te ontspannen, gaat voorbij aan de enorme rol van ademhaling als gedrag voor gezondheid en prestatie.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Ademhalingsgewoonten',
    body: (
      <TextSlide
        title="Ademhalingsgewoonten"
        italicBody
        citation="journal"
        paragraphs={[
          'We hebben allemaal ademhalingsgewoonten, waarvan sommige de ademhaling kunnen belemmeren, wanneer de ademhalingsmechanica niet meer is afgestemd op de ademhalingschemie. De effecten daarvan op de fysiologie kunnen ingrijpend zijn en leiden tot slopende lichamelijke symptomen, psychologische veranderingen en prestatietekorten. Helaas worden gewoonten die de ademhaling belemmeren zelden herkend, worden de effecten ervan ten onrechte aan andere oorzaken toegeschreven, en zijn de oplossingen ervoor voorschrijvend van aard, met de nadruk op symptomen in plaats van oorzaken, bijvoorbeeld ontspanningstechnieken. Ademhaling begrijpen als gedrag dat wordt gestuurd door zowel fysiologische als gedragsprincipes, plaatst deze tekortkomingen in perspectief en biedt oplossingen op basis van ademhalingsgedraganalyse.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Goede, Slechte Gewoonten',
    body: (
      <TextSlide
        title="Goede, Slechte Gewoonten"
        italicBody
        citation="book"
        paragraphs={[
          'Ademhaling is gedrag en wordt psychologisch aangestuurd, niet alleen fysiek. Dit betekent dat we allemaal ademhalingsgewoonten aanleren, slechte en goede. Goede ademhaling optimaliseert de ademhaling en houdt de zuur-base-fysiologie in balans. Het vereist een reflexmatig precisiebeheer van CO₂ in het bloed (en elders) dat de lichaams-pH van moment tot moment reguleert. Slechte ademhalingsgewoonten belemmeren deze fysiologie en kunnen sluipenderwijs slopende gevolgen veroorzaken, bijvoorbeeld een paniekaanval. Goede ademhalingsgewoonten kunnen deze fysiologie optimaliseren en de gezondheid en prestatie zowel onmiddellijk als op lange termijn verbeteren, bijvoorbeeld een succesvolle presentatie in het openbaar.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Belemmerde Ademhaling',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Belemmerde Ademhaling</h2>
        <div className="space-y-4">
          <p>
            Statistieken suggereren dat tientallen miljoenen mensen wereldwijd lijden aan de
            ingrijpende en verkeerd begrepen symptomen en tekorten van ademhalingsgewoonten die de
            ademhaling belemmeren.
          </p>
          <p>
            Deze belemmering is voornamelijk het gevolg van{' '}
            <strong className="italic text-[rgb(77,0,77)]">gedragshypocapnie</strong>, een tekort
            aan kooldioxide (CO₂) veroorzaakt door ademhalingsgewoonten in een vicieuze cirkel.
          </p>
          <p>
            Enquêtegegevens suggereren dat het verantwoordelijk is voor 60% van de
            ambulance-uitrukken in grote Amerikaanse steden en voor onverklaarbare symptomen en
            tekorten bij maar liefst 25% van de Amerikaanse bevolking.
          </p>
          <p>
            Helaas worden deze gewoonten zelden door hulpverleners herkend, worden de effecten
            ervan ten onrechte aan andere oorzaken toegeschreven, en zijn de oplossingen ervoor
            meestal voorschrijvend van aard, met de nadruk op symptomen in plaats van oorzaken.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Gedragshypocapnie',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Gedragshypocapnie</h2>
        <p className="font-bold text-gray-900 mb-3">Effecten op Gezondheid en Prestatie</p>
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
    label: 'Ademhalingspsychofysiologie',
    body: (
      <TextSlide
        title="Ademhalingspsychofysiologie"
        italicBody
        citation="journal"
        paragraphs={[
          'De relatie tussen willekeurige ademhaling en reflexademhaling, tussen mechanica en chemie, kan niet volledig worden begrepen zonder inzicht in de psychologische aard van de fysiologie zelf. Ademhaling is, net als elk ander gedrag, gemotiveerd en verandert als functie van de uitkomsten ervan. Ademhaling is niet simpelweg een gedachteloze automatisering van de fysiologie die bewust kan worden gemanipuleerd in naam van zelfhulp. Het is in werkelijkheid veel meer dan dat. Het manipuleren van de ademhalingsfysiologie met goede bedoelingen, zonder rekening te houden met de psychologische aard ervan, doet geen recht aan de rijkdom en complexiteit van ademhaling.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Willekeurige en Reflexademhaling',
    body: (
      <TextSlide
        title="Willekeurige en Reflexademhaling"
        italicBody
        citation="book"
        paragraphs={[
          'Willekeurige ademhaling en reflexademhaling zijn niet hetzelfde. Willekeurige ademhaling is gedrag. Reflexademhaling is onwillekeurig. Ademhalingsgewoonten functioneren op basis van hun triggers, motivatie en psychologische uitkomsten. Wanneer deze gewoonten niet zijn afgestemd op de ademhalingschemie, ontstaan er problemen, en niet weinig. Werken uw gewoonten voor u of tegen u? Hoe beïnvloeden ze u? Wat kunt u eraan doen? Helaas bestaan er veel misvattingen over hoe willekeurige en reflexademhaling zich tot elkaar verhouden, wat overal leidt tot verkeerd gerichte ademhalingszelfhulptechnieken.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Ademhalingsgedraganalyse',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Ademhalingsgedraganalyse</h2>
        <p>
          <strong className="italic text-gray-900">Ademhalingsgedraganalyse</strong> brengt
          fysiologie, psychologie en technologie samen om krachtige hulpmiddelen te creëren voor het
          identificeren van goede en slechte ademhalingsgewoonten, voor het leren afleren van
          gewoonten die de fysieke en mentale competentie belemmeren, en voor het aanleren van
          nieuwe ademhalingsgewoonten die gezondheid en prestatie bevorderen. Ademhaling begrijpen
          als gedrag maakt dit mogelijk.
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
          <strong className="italic text-gray-900">CapnoLearning</strong> integreert de principes
          van ademhalingsgedraganalyse met CO₂-biofeedback om ademhalingsgewoonten die{' '}
          <strong className="italic text-gray-900">de ademhaling beïnvloeden</strong> te
          identificeren, aan te passen, te beheren, af te leren en aan te leren. Het biedt
          gedragsmatige oplossingen voor het aanleren van zelfregulerende ademhalingsgewoonten die
          de ademhaling, gedragshypocapnie en de effecten daarvan op het optimaliseren van
          ademhaling en prestatie aanpakken.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Opleiding',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Opleiding</h2>

        <h4 className="font-bold text-gray-900 mb-3">Persoonlijke Toepassingen</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Boek:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">Een pdf-versie wordt meegeleverd met de CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Software:</strong> CapnoGO™-module:{' '}
            <strong className="text-gray-900">Practicums</strong>, een van de 10 modules die te
            koop zijn bij Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Gebruik de Module in combinatie met het boek.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Academische cursus:</strong>{' '}
            <em>CapnoLearning®</em>, een geautomatiseerde online cursus aangeboden door de
            Professional School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Ga naar{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              om u in te schrijven.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Professionele Toepassingen</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certificering:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, aangeboden door de
            Professional School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Ga naar{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              om u in te schrijven.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Professioneel diploma:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, aangeboden door de Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Ga naar{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              voor meer informatie.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default nl
