import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Abdominal', 'Übelkeit, Erbrechen, Krämpfe, Blähungen'],
  ['Autonomer Stress', 'akute Erschöpfung, chronische Erschöpfung, Kopfschmerzen, Muskelschmerzen, Schwäche'],
  ['Kardiovaskulär', 'Herzklopfen, Tachykardie, Arrhythmien, Angina-Symptome, EKG-Anomalien'],
  ['Kognitiv', 'Aufmerksamkeitsdefizit, Lernschwierigkeiten, Gedächtnisprobleme, Denknebel, Denkunfähigkeit'],
  ['Bewusstsein', 'Dissoziation, Zustandsveränderung, Schwindel, Ohnmacht, Verwirrtheit, Halluzinationen'],
  ['Emotional', 'Angst, Wut, Furcht, Panik, Phobie, Besorgnis, Sorge, Weinen, gedrückte Stimmung'],
  ['Bewegung', 'verminderte Koordination, Reaktionszeit, Gleichgewicht, Wahrnehmungsurteil'],
  ['Leistung', 'Schlafapnoe, Schlaflosigkeit, Angst, mentale Vorbereitung, Konzentration, Ausdauer, Muskelfunktion, Erschöpfung, Schmerz'],
  ['Peripher', 'Kribbeln, Taubheit, Zittern, Muskelzucken, Frösteln, Kälte, Schwitzen'],
  ['Psychologisch', 'Veränderungen der Persönlichkeit, des Selbstwertgefühls, des Gedächtnisses, der Emotionen, des Denkens'],
  ['Respiratorisch', 'Atemnot, Atemwegswiderstand, Bronchialverengung, Asthmasymptome'],
  ['Sensorisch', 'verschwommenes Sehen, gedämpft wirkende Geräusche, herabgesetzte Schmerzschwelle, Dishabituation, Mundtrockenheit'],
  ['Skelettmuskulatur', 'Tetanie, Hyperreflexie, Krämpfe, Schwäche, Erschöpfung, Schmerz, Schluckbeschwerden'],
  ['Glatte Muskulatur', 'zerebrale, koronare, bronchiale, intestinale, okuläre, viszerale und plazentare Vasokonstriktion'],
]

const de: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Atemverhalten',
    body: (
      <TextSlide
        title="Atemverhalten"
        paragraphs={[
          'Atmung ist ein weitaus umfassenderes Thema, als Sie sich je vorgestellt haben. Es geht um weit mehr als reine Mechanik, die gut oder weniger gut sein kann, z. B. ob mit dem Zwerchfell geatmet wird oder nicht. Es geht um weit mehr als Sauerstoffaufnahme und Kohlendioxidabgabe. Wer sich ausschließlich auf Atemtechniken zum Wohlbefinden konzentriert, z. B. langsames Atmen zur Entspannung, übersieht die enorme Rolle der Atmung als Verhalten für Gesundheit und Leistungsfähigkeit.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Atemgewohnheiten',
    body: (
      <TextSlide
        title="Atemgewohnheiten"
        italicBody
        citation="journal"
        paragraphs={[
          'Wir alle haben Atemgewohnheiten, von denen manche die Atmung beeinträchtigen können, wenn die Atemmechanik nicht mehr mit der Atemchemie übereinstimmt. Ihre Auswirkungen auf die Physiologie können tiefgreifend sein und zu belastenden körperlichen Symptomen, psychologischen Veränderungen und Leistungseinbußen führen. Leider werden Gewohnheiten, die die Atmung beeinträchtigen, nur selten erkannt, ihre Auswirkungen fälschlicherweise anderen Ursachen zugeschrieben, und ihre Lösungsansätze sind meist verordnend, mit Fokus auf Symptomen statt auf Ursachen, z. B. Entspannungstechniken. Atmung als Verhalten zu verstehen, das sowohl physiologischen als auch verhaltensbezogenen Prinzipien unterliegt, rückt diese Defizite in die richtige Perspektive und bietet Lösungen auf Grundlage der Atemverhaltensanalyse.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Gute, Schlechte Gewohnheiten',
    body: (
      <TextSlide
        title="Gute, Schlechte Gewohnheiten"
        italicBody
        citation="book"
        paragraphs={[
          'Atmung ist Verhalten und wird psychologisch, nicht nur körperlich, gesteuert. Das bedeutet, dass wir alle Atemgewohnheiten erlernen, schlechte wie gute. Gute Atmung optimiert die Atmung und hält den Säure-Basen-Haushalt im Gleichgewicht. Sie erfordert ein präzises reflexartiges Management des CO₂-Gehalts im Blut (und andernorts), das den Körper-pH-Wert von Moment zu Moment reguliert. Schlechte Atemgewohnheiten beeinträchtigen diese Physiologie und können auf tückische Weise belastende Folgen auslösen, z. B. eine Panikattacke. Gute Atemgewohnheiten können diese Physiologie optimieren und Gesundheit und Leistungsfähigkeit sowohl unmittelbar als auch langfristig verbessern, z. B. bei einem erfolgreichen öffentlichen Vortrag.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Beeinträchtigte Atmung',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Beeinträchtigte Atmung</h2>
        <div className="space-y-4">
          <p>
            Statistiken deuten darauf hin, dass weltweit Zig Millionen Menschen unter den
            tiefgreifenden und missverstandenen Symptomen und Defiziten leiden, die durch
            atmungsbeeinträchtigende Atemgewohnheiten verursacht werden.
          </p>
          <p>
            Diese Beeinträchtigung ist in erster Linie das Ergebnis der{' '}
            <strong className="italic text-[rgb(77,0,77)]">verhaltensbedingten Hypokapnie</strong>,
            eines Kohlendioxid(CO₂)-Mangels, der durch Atemgewohnheiten im Teufelskreis verursacht
            wird.
          </p>
          <p>
            Umfragedaten deuten darauf hin, dass sie für 60 % der Rettungswageneinsätze in großen
            US-Städten sowie für unerklärliche Symptome und Defizite bei bis zu 25 % der
            US-Bevölkerung verantwortlich ist.
          </p>
          <p>
            Leider werden diese Gewohnheiten von Fachleuten nur selten erkannt, ihre Auswirkungen
            fälschlicherweise anderen Ursachen zugeschrieben, und ihre Lösungsansätze sind meist
            verordnender Natur, mit Fokus auf Symptomen statt auf Ursachen.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Verhaltensbedingte Hypokapnie',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Verhaltensbedingte Hypokapnie</h2>
        <p className="font-bold text-gray-900 mb-3">Auswirkungen auf Gesundheit und Leistungsfähigkeit</p>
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
    label: 'Atem-Psychophysiologie',
    body: (
      <TextSlide
        title="Atem-Psychophysiologie"
        italicBody
        citation="journal"
        paragraphs={[
          'Die Beziehung zwischen willentlicher Atmung und reflexartiger Atmung, zwischen Mechanik und Chemie, lässt sich nicht vollständig erfassen, ohne die psychologische Natur der Physiologie selbst zu verstehen. Atmung ist, wie jedes andere Verhalten, motiviert und verändert sich in Abhängigkeit von ihren Ergebnissen. Atmung ist nicht einfach eine gedankenlose Automatisierung der Physiologie, die man im Namen der Selbsthilfe bewusst manipulieren könnte. Sie ist in Wahrheit weitaus mehr als das. Die Atemphysiologie mit guten Absichten zu manipulieren, ohne ihre psychologische Natur zu berücksichtigen, wird der Fülle und Komplexität der Atmung nicht gerecht.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Willentliche und Reflexatmung',
    body: (
      <TextSlide
        title="Willentliche und Reflexatmung"
        italicBody
        citation="book"
        paragraphs={[
          'Willentliche Atmung und reflexartige Atmung sind nicht dasselbe. Willentliche Atmung ist Verhalten. Reflexatmung ist unwillkürlich. Atemgewohnheiten funktionieren abhängig von ihren Auslösern, ihrer Motivation und ihren psychologischen Ergebnissen. Wenn diese Gewohnheiten nicht mit der Atemchemie übereinstimmen, entstehen Probleme – und zwar viele. Arbeiten Ihre Gewohnheiten für Sie oder gegen Sie? Wie wirken sie sich auf Sie aus? Was können Sie dagegen tun? Leider gibt es viele Missverständnisse darüber, wie willentliche und reflexartige Atmung zusammenhängen, die überall zu fehlgeleiteten Atem-Selbsthilfetechniken führen.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Atemverhaltensanalyse',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Atemverhaltensanalyse</h2>
        <p>
          Die <strong className="italic text-gray-900">Atemverhaltensanalyse</strong> vereint
          Physiologie, Psychologie und Technologie zu leistungsstarken Werkzeugen, mit denen sich
          gute und schlechte Atemgewohnheiten erkennen lassen, Gewohnheiten, die die körperliche
          und geistige Leistungsfähigkeit beeinträchtigen, abgebaut werden können und neue
          Atemgewohnheiten erlernt werden können, die Gesundheit und Leistungsfähigkeit fördern.
          Atmung als Verhalten zu verstehen, macht dies möglich.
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
          <strong className="italic text-gray-900">CapnoLearning</strong> verbindet die Prinzipien
          der Atemverhaltensanalyse mit CO₂-Biofeedback, um Atemgewohnheiten, die{' '}
          <strong className="italic text-gray-900">die Atmung beeinflussen</strong>, zu erkennen,
          anzupassen, zu steuern, zu verlernen und neu zu erlernen. Es bietet verhaltensbasierte
          Lösungen zum Erlernen selbstregulierender Atemgewohnheiten, die Atmung, verhaltensbedingte
          Hypokapnie und deren Auswirkungen auf die Optimierung von Atmung und Leistungsfähigkeit
          adressieren.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Ausbildung',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Ausbildung</h2>

        <h4 className="font-bold text-gray-900 mb-3">Persönliche Anwendungen</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Buch:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">Eine PDF-Version ist im CapnoGO™ enthalten.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Software:</strong> CapnoGO™-Modul:{' '}
            <strong className="text-gray-900">Practicums</strong>, eines von 10 Modulen, die bei
            Better Physiology Ltd. käuflich erworben werden können.{' '}
            <strong className="text-gray-900">Verwenden Sie das Modul in Kombination mit dem Buch.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Akademischer Kurs:</strong>{' '}
            <em>CapnoLearning®</em>, ein automatisierter Online-Kurs der Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Gehen Sie zu{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              , um sich anzumelden.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Berufliche Anwendungen</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Zertifizierung:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, angeboten von der Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Gehen Sie zu{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              , um sich anzumelden.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Berufsdiplom:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, angeboten von der Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Gehen Sie zu{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              , um mehr zu erfahren.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default de
