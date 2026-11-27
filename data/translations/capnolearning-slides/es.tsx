import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Abdominales', 'náuseas, vómitos, calambres, hinchazón'],
  ['Autonómico-estrés', 'fatiga aguda, fatiga crónica, dolor de cabeza, dolor muscular, debilidad'],
  ['Cardiovasculares', 'palpitaciones, taquicardia, arritmias, síntomas de angina, anomalías en el ECG'],
  ['Cognitivos', 'déficit de atención, dificultades de aprendizaje, mala memoria, niebla mental, incapacidad para pensar'],
  ['Consciencia', 'disociación, cambio de estado, mareo, desmayo, confusión, alucinaciones'],
  ['Emocionales', 'ansiedad, ira, miedo, pánico, fobia, aprensión, preocupación, llanto, ánimo bajo'],
  ['Movimiento', 'coordinación disminuida, tiempo de reacción, equilibrio, juicio perceptivo'],
  ['Rendimiento', 'apnea del sueño, insomnio, ansiedad, ensayo mental, concentración, resistencia, función muscular, fatiga, dolor'],
  ['Periféricos', 'hormigueo, entumecimiento, temblores, espasmos, escalofríos, frío, sudoración'],
  ['Psicológicos', 'cambios en la personalidad, la autoestima, la memoria, la emoción, el pensamiento'],
  ['Respiratorios', 'falta de aire, resistencia de las vías respiratorias, constricción bronquial, síntomas de asma'],
  ['Sensoriales', 'visión borrosa, sonido que parece lejano, umbral de dolor reducido, deshabituación, boca seca'],
  ['Músculos esqueléticos', 'tetania, hiperreflexia, espasmos, debilidad, fatiga, dolor, dificultad para tragar'],
  ['Músculos lisos', 'vasoconstricción cerebral, coronaria, bronquial, intestinal, ocular, esplácnica y placentaria'],
]

const es: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Comportamiento Respiratorio',
    body: (
      <TextSlide
        title="Comportamiento Respiratorio"
        paragraphs={[
          'La respiración es un tema mucho más amplio de lo que jamás hayas imaginado. Va mucho más allá de la simple mecánica, que puede ser buena o no tan buena, p. ej., respirar con el diafragma o no hacerlo. Va mucho más allá de la entrada de oxígeno y la salida de dióxido de carbono. Centrarse únicamente en técnicas de respiración para sentirse mejor, p. ej., respirar lentamente para relajarse, pasa por alto el enorme papel de la respiración como comportamiento en la salud y el rendimiento.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Hábitos Respiratorios',
    body: (
      <TextSlide
        title="Hábitos Respiratorios"
        italicBody
        citation="journal"
        paragraphs={[
          'Todos tenemos hábitos respiratorios, algunos de los cuales pueden comprometer la respiración, cuando la mecánica respiratoria deja de estar alineada con la química respiratoria. Sus efectos sobre la fisiología pueden ser profundos, provocando síntomas físicos debilitantes, cambios psicológicos y déficits de rendimiento. Lamentablemente, los hábitos que comprometen la respiración rara vez se identifican, sus efectos se atribuyen erróneamente a otras causas, y sus soluciones son de naturaleza prescriptiva, centradas en los síntomas más que en las causas, p. ej., técnicas de relajación. Entender la respiración como comportamiento, regido por principios tanto fisiológicos como conductuales, pone estas carencias en perspectiva y ofrece soluciones basadas en el análisis del comportamiento respiratorio.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Hábitos Buenos, Malos',
    body: (
      <TextSlide
        title="Hábitos Buenos, Malos"
        italicBody
        citation="book"
        paragraphs={[
          'La respiración es comportamiento y está impulsada psicológicamente, no solo físicamente. Esto significa que todos aprendemos hábitos respiratorios, malos y buenos. La buena respiración optimiza la respiración y equilibra la fisiología ácido-base. Requiere una gestión refleja de precisión del CO₂ en la sangre (y en otros lugares) que regula el pH corporal de un momento a otro. Los malos hábitos respiratorios comprometen esta fisiología y pueden desencadenar resultados insidiosamente debilitantes, p. ej., un ataque de pánico. Los buenos hábitos respiratorios pueden optimizar esta fisiología y mejorar la salud y el rendimiento, tanto de inmediato como a largo plazo, p. ej., una presentación pública exitosa.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Respiración Comprometida',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Respiración Comprometida</h2>
        <div className="space-y-4">
          <p>
            Las estadísticas sugieren que decenas de millones de personas en todo el mundo sufren
            los síntomas y déficits profundos e incomprendidos de los hábitos respiratorios que
            comprometen la respiración.
          </p>
          <p>
            Este compromiso es principalmente el resultado de la{' '}
            <strong className="italic text-[rgb(77,0,77)]">hipocapnia conductual</strong>, un
            déficit de dióxido de carbono (CO₂) provocado por hábitos respiratorios en círculo
            vicioso.
          </p>
          <p>
            Los datos de encuestas sugieren que representa el 60% de las salidas de ambulancia en
            las principales ciudades de EE. UU. y de síntomas y déficits inexplicables en hasta el
            25% de la población estadounidense.
          </p>
          <p>
            Lamentablemente, estos hábitos rara vez son identificados por los profesionales, sus
            efectos se atribuyen erróneamente a otras causas, y sus soluciones son mayormente de
            naturaleza prescriptiva, centradas en los síntomas más que en las causas.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Hipocapnia Conductual',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Hipocapnia Conductual</h2>
        <p className="font-bold text-gray-900 mb-3">Efectos sobre la Salud y el Rendimiento</p>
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
    label: 'Psicofisiología Respiratoria',
    body: (
      <TextSlide
        title="Psicofisiología Respiratoria"
        italicBody
        citation="journal"
        paragraphs={[
          'La relación entre la respiración voluntaria y la respiración refleja, entre la mecánica y la química, no puede apreciarse plenamente sin comprender la naturaleza psicológica de la fisiología misma. La respiración, como cualquier otro comportamiento, está motivada y cambia en función de sus resultados. La respiración no es simplemente una automatización irreflexiva de la fisiología que pueda manipularse conscientemente en nombre de la autoayuda. En verdad es mucho más que eso. Manipular la fisiología respiratoria con buenas intenciones, sin tener en cuenta su naturaleza psicológica, no le hace justicia a la riqueza y complejidad de la respiración.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Respiración Voluntaria y Refleja',
    body: (
      <TextSlide
        title="Respiración Voluntaria y Refleja"
        italicBody
        citation="book"
        paragraphs={[
          'La respiración voluntaria y la respiración refleja no son lo mismo. La respiración voluntaria es comportamiento. La respiración refleja es involuntaria. Los hábitos respiratorios operan en función de sus desencadenantes, su motivación y sus resultados psicológicos. Cuando estos hábitos no están alineados con la química respiratoria, surgen problemas, y muchos. ¿Tus hábitos trabajan a tu favor o en tu contra? ¿Cómo te afectan? ¿Qué puedes hacer al respecto? Lamentablemente, existen muchos malentendidos sobre cómo se relacionan ambas formas de respiración, lo que da lugar a técnicas de autoayuda mal orientadas que se practican en todas partes.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Análisis del Comportamiento Respiratorio',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Análisis del Comportamiento Respiratorio</h2>
        <p>
          El <strong className="italic text-gray-900">análisis del comportamiento respiratorio</strong> reúne
          fisiología, psicología y tecnología para crear herramientas poderosas que permiten identificar
          hábitos respiratorios buenos y malos, aprender a desactivar los hábitos que comprometen la
          competencia física y mental, y aprender nuevos hábitos respiratorios que promuevan la salud y
          el rendimiento. Comprender la respiración como comportamiento hace esto posible.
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
          <strong className="italic text-gray-900">CapnoLearning</strong> integra los principios del
          análisis del comportamiento respiratorio con el biofeedback de CO₂ para identificar, ajustar,
          gestionar, desaprender y aprender hábitos respiratorios que{' '}
          <strong className="italic text-gray-900">afectan la respiración</strong>. Ofrece soluciones
          conductuales para aprender hábitos respiratorios de autorregulación que abordan la respiración,
          la hipocapnia conductual y sus efectos en la optimización de la respiración y el rendimiento.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Educación',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Educación</h2>

        <h4 className="font-bold text-gray-900 mb-3">Aplicaciones Personales</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Libro:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">Se incluye una versión en PDF con el CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Software:</strong> Módulo CapnoGO™:{' '}
            <strong className="text-gray-900">Practicums</strong>, uno de los 10 módulos disponibles
            para su compra en Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Usa el Módulo en combinación con el libro.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Curso académico:</strong>{' '}
            <em>CapnoLearning®</em>, un curso en línea automatizado ofrecido por la Professional School
            of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Ve a{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              para inscribirte.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Aplicaciones Profesionales</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certificación:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, ofrecida por la Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Ve a{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              para inscribirte.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Diploma profesional:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, ofrecido por la Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Ve a{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              para más información.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default es
