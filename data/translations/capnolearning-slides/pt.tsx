import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Abdominais', 'náuseas, vómitos, cãibras, inchaço'],
  ['Stress autonómico', 'fadiga aguda, fadiga crónica, dores de cabeça, dores musculares, fraqueza'],
  ['Cardiovasculares', 'palpitações, taquicardia, arritmias, sintomas de angina, anomalias no ECG'],
  ['Cognitivos', 'défice de atenção, dificuldades de aprendizagem, má memória, nevoeiro mental, incapacidade de pensar'],
  ['Consciência', 'dissociação, alteração do estado de consciência, tonturas, desmaios, confusão, alucinações'],
  ['Emocionais', 'ansiedade, raiva, medo, pânico, fobia, apreensão, preocupação, choro, humor deprimido'],
  ['Movimento', 'coordenação diminuída, tempo de reação, equilíbrio, julgamento percetivo'],
  ['Desempenho', 'apneia do sono, insónia, ansiedade, ensaio mental, concentração, resistência, função muscular, fadiga, dor'],
  ['Periféricos', 'formigueiro, dormência, tremores, espasmos, calafrios, frio, transpiração'],
  ['Psicológicos', 'alterações da personalidade, da autoestima, da memória, da emoção, do pensamento'],
  ['Respiratórios', 'falta de ar, resistência das vias respiratórias, constrição brônquica, sintomas de asma'],
  ['Sensoriais', 'visão turva, som que parece distante, limiar de dor reduzido, deshabituação, boca seca'],
  ['Músculos esqueléticos', 'tetania, hiperreflexia, espasmos, fraqueza, fadiga, dor, dificuldade em engolir'],
  ['Músculos lisos', 'vasoconstrição cerebral, coronária, brônquica, intestinal, ocular, esplâncnica e placentária'],
]

const pt: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Comportamento Respiratório',
    body: (
      <TextSlide
        title="Comportamento Respiratório"
        paragraphs={[
          'A respiração é um tema muito mais amplo do que alguma vez possa ter imaginado. Vai muito além da simples mecânica, que pode ser boa ou menos boa, por exemplo, respirar com o diafragma ou não. Vai muito além da entrada de oxigénio e da saída de dióxido de carbono. Concentrar-se apenas em técnicas respiratórias para se sentir melhor, por exemplo, respirar lentamente para relaxar, ignora o enorme papel da respiração enquanto comportamento na saúde e no desempenho.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Hábitos Respiratórios',
    body: (
      <TextSlide
        title="Hábitos Respiratórios"
        italicBody
        citation="journal"
        paragraphs={[
          'Todos temos hábitos respiratórios, alguns dos quais podem comprometer a respiração, quando a mecânica respiratória deixa de estar alinhada com a química respiratória. Os seus efeitos na fisiologia podem ser profundos, provocando sintomas físicos debilitantes, alterações psicológicas e défices de desempenho. Infelizmente, os hábitos que comprometem a respiração raramente são identificados, os seus efeitos são erradamente atribuídos a outras causas, e as suas soluções são de natureza prescritiva, centradas nos sintomas em vez das causas, por exemplo, técnicas de relaxamento. Compreender a respiração como comportamento, regido tanto por princípios fisiológicos como comportamentais, coloca estas lacunas em perspetiva e oferece soluções baseadas na análise do comportamento respiratório.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Hábitos Bons, Maus',
    body: (
      <TextSlide
        title="Hábitos Bons, Maus"
        italicBody
        citation="book"
        paragraphs={[
          'A respiração é comportamento e é impulsionada psicologicamente, não apenas fisicamente. Isto significa que todos aprendemos hábitos respiratórios, maus e bons. Uma boa respiração otimiza a respiração e equilibra a fisiologia ácido-base. Requer uma gestão reflexa de precisão do CO₂ no sangue (e noutros locais) que regula o pH corporal de momento a momento. Os maus hábitos respiratórios comprometem esta fisiologia e podem desencadear resultados insidiosamente debilitantes, por exemplo, um ataque de pânico. Os bons hábitos respiratórios podem otimizar esta fisiologia e melhorar a saúde e o desempenho, tanto de imediato como a longo prazo, por exemplo, uma apresentação pública bem-sucedida.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Respiração Comprometida',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Respiração Comprometida</h2>
        <div className="space-y-4">
          <p>
            As estatísticas sugerem que dezenas de milhões de pessoas em todo o mundo sofrem dos
            sintomas e défices profundos e mal compreendidos dos hábitos respiratórios que
            comprometem a respiração.
          </p>
          <p>
            Este comprometimento é principalmente o resultado da{' '}
            <strong className="italic text-[rgb(77,0,77)]">hipocapnia comportamental</strong>, um
            défice de dióxido de carbono (CO₂) provocado por hábitos respiratórios em círculo
            vicioso.
          </p>
          <p>
            Os dados de inquéritos sugerem que representa 60% das saídas de ambulância nas
            principais cidades dos EUA e de sintomas e défices inexplicáveis em até 25% da
            população dos EUA.
          </p>
          <p>
            Infelizmente, estes hábitos raramente são identificados pelos profissionais, os seus
            efeitos são erradamente atribuídos a outras causas, e as suas soluções são
            maioritariamente de natureza prescritiva, com foco nos sintomas em vez das causas.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Hipocapnia Comportamental',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Hipocapnia Comportamental</h2>
        <p className="font-bold text-gray-900 mb-3">Efeitos na Saúde e no Desempenho</p>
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
    label: 'Psicofisiologia Respiratória',
    body: (
      <TextSlide
        title="Psicofisiologia Respiratória"
        italicBody
        citation="journal"
        paragraphs={[
          'A relação entre a respiração voluntária e a respiração reflexa, entre a mecânica e a química, não pode ser plenamente compreendida sem entender a natureza psicológica da própria fisiologia. A respiração, como qualquer outro comportamento, é motivada e muda em função dos seus resultados. A respiração não é simplesmente uma automatização irrefletida da fisiologia que possa ser conscientemente manipulada em nome da autoajuda. É, na verdade, muito mais do que isso. Manipular a fisiologia respiratória com boas intenções, sem ter em conta a sua natureza psicológica, não faz justiça à riqueza e complexidade da respiração.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Respiração Voluntária e Reflexa',
    body: (
      <TextSlide
        title="Respiração Voluntária e Reflexa"
        italicBody
        citation="book"
        paragraphs={[
          'A respiração voluntária e a respiração reflexa não são a mesma coisa. A respiração voluntária é comportamento. A respiração reflexa é involuntária. Os hábitos respiratórios funcionam com base nos seus desencadeantes, na sua motivação e nos seus resultados psicológicos. Quando estes hábitos não estão alinhados com a química respiratória, surgem problemas, e muitos. Os seus hábitos trabalham a seu favor ou contra si? Como o afetam? O que pode fazer a esse respeito? Infelizmente, existem muitos equívocos sobre a relação entre a respiração voluntária e a reflexa, dando origem a técnicas de autoajuda respiratória mal orientadas, praticadas em todo o lado.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Análise do Comportamento Respiratório',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Análise do Comportamento Respiratório</h2>
        <p>
          A <strong className="italic text-gray-900">análise do comportamento respiratório</strong>{' '}
          reúne fisiologia, psicologia e tecnologia para criar ferramentas poderosas que permitem
          identificar hábitos respiratórios bons e maus, aprender a desativar hábitos que
          comprometem a competência física e mental, e aprender novos hábitos respiratórios que
          promovam a saúde e o desempenho. Compreender a respiração como comportamento torna isto
          possível.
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
          O <strong className="italic text-gray-900">CapnoLearning</strong> integra os princípios
          da análise do comportamento respiratório com o biofeedback de CO₂ para identificar,
          ajustar, gerir, desaprender e aprender hábitos respiratórios que{' '}
          <strong className="italic text-gray-900">afetam a respiração</strong>. Oferece soluções
          comportamentais para aprender hábitos respiratórios de autorregulação que abordam a
          respiração, a hipocapnia comportamental e os seus efeitos na otimização da respiração e
          do desempenho.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Formação',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Formação</h2>

        <h4 className="font-bold text-gray-900 mb-3">Aplicações Pessoais</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Livro:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">É fornecida uma versão em PDF com o CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Software:</strong> Módulo CapnoGO™:{' '}
            <strong className="text-gray-900">Practicums</strong>, um dos 10 módulos disponíveis
            para compra na Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Utilize o Módulo em conjunto com o livro.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Curso académico:</strong>{' '}
            <em>CapnoLearning®</em>, um curso online automatizado oferecido pela Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Aceda a{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              para se inscrever.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Aplicações Profissionais</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certificação:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, oferecida pela Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Aceda a{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              para se inscrever.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Diploma Profissional:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, oferecido pela Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Aceda a{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              para saber mais.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default pt
