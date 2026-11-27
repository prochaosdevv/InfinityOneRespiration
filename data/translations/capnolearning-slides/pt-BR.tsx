import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Abdominais', 'náusea, vômito, cólicas, inchaço'],
  ['Estresse autonômico', 'fadiga aguda, fadiga crônica, dor de cabeça, dor muscular, fraqueza'],
  ['Cardiovasculares', 'palpitações, taquicardia, arritmias, sintomas de angina, anormalidades no ECG'],
  ['Cognitivos', 'déficit de atenção, dificuldades de aprendizagem, memória fraca, neblina mental, incapacidade de pensar'],
  ['Consciência', 'dissociação, alteração do estado de consciência, tontura, desmaio, confusão, alucinações'],
  ['Emocionais', 'ansiedade, raiva, medo, pânico, fobia, apreensão, preocupação, choro, humor baixo'],
  ['Movimento', 'coordenação diminuída, tempo de reação, equilíbrio, julgamento perceptivo'],
  ['Desempenho', 'apneia do sono, insônia, ansiedade, ensaio mental, concentração, resistência, função muscular, fadiga, dor'],
  ['Periféricos', 'formigamento, dormência, tremores, espasmos, calafrios, frio, sudorese'],
  ['Psicológicos', 'mudanças na personalidade, na autoestima, na memória, na emoção, no pensamento'],
  ['Respiratórios', 'falta de ar, resistência das vias aéreas, constrição brônquica, sintomas de asma'],
  ['Sensoriais', 'visão turva, som que parece distante, limiar de dor reduzido, deshabituação, boca seca'],
  ['Músculos esqueléticos', 'tetania, hiperreflexia, espasmos, fraqueza, fadiga, dor, dificuldade para engolir'],
  ['Músculos lisos', 'vasoconstrição cerebral, coronariana, brônquica, intestinal, ocular, esplâncnica e placentária'],
]

const ptBR: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Comportamento Respiratório',
    body: (
      <TextSlide
        title="Comportamento Respiratório"
        paragraphs={[
          'A respiração é um assunto muito mais amplo do que você jamais poderia imaginar. Vai muito além da simples mecânica, que pode ser boa ou nem tão boa assim, por exemplo, respirar com o diafragma ou não. Vai muito além da entrada de oxigênio e da saída de dióxido de carbono. Focar apenas em técnicas respiratórias para se sentir melhor, por exemplo, respirar lentamente para relaxar, ignora o enorme papel da respiração como comportamento na saúde e no desempenho.',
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
          'Todos nós temos hábitos respiratórios, alguns dos quais podem comprometer a respiração, quando a mecânica respiratória deixa de estar alinhada com a química respiratória. Seus efeitos sobre a fisiologia podem ser profundos, resultando em sintomas físicos debilitantes, mudanças psicológicas e déficits de desempenho. Infelizmente, os hábitos que comprometem a respiração raramente são identificados, seus efeitos são erroneamente atribuídos a outras causas, e suas soluções são de natureza prescritiva, com foco nos sintomas em vez das causas, por exemplo, técnicas de relaxamento. Entender a respiração como comportamento, regido tanto por princípios fisiológicos quanto comportamentais, coloca essas lacunas em perspectiva e oferece soluções baseadas na análise do comportamento respiratório.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Hábitos Bons, Ruins',
    body: (
      <TextSlide
        title="Hábitos Bons, Ruins"
        italicBody
        citation="book"
        paragraphs={[
          'A respiração é comportamento e é impulsionada psicologicamente, não apenas fisicamente. Isso significa que todos nós aprendemos hábitos respiratórios, ruins e bons. A boa respiração otimiza a respiração e equilibra a fisiologia ácido-base. Ela requer um gerenciamento reflexo de precisão do CO₂ no sangue (e em outros lugares) que regula o pH corporal de momento a momento. Maus hábitos respiratórios comprometem essa fisiologia e podem desencadear resultados insidiosamente debilitantes, por exemplo, um ataque de pânico. Bons hábitos respiratórios podem otimizar essa fisiologia e melhorar a saúde e o desempenho, tanto imediatamente quanto a longo prazo, por exemplo, uma apresentação pública bem-sucedida.',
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
            As estatísticas sugerem que dezenas de milhões de pessoas em todo o mundo sofrem os
            sintomas e déficits profundos e mal compreendidos dos hábitos respiratórios que
            comprometem a respiração.
          </p>
          <p>
            Esse comprometimento é principalmente resultado da{' '}
            <strong className="italic text-[rgb(77,0,77)]">hipocapnia comportamental</strong>, um
            déficit de dióxido de carbono (CO₂) provocado por hábitos respiratórios em círculo
            vicioso.
          </p>
          <p>
            Dados de pesquisas sugerem que ela é responsável por 60% das saídas de ambulância nas
            principais cidades dos EUA e por sintomas e déficits inexplicáveis em até 25% da
            população dos EUA.
          </p>
          <p>
            Infelizmente, esses hábitos raramente são identificados pelos profissionais, seus
            efeitos são erroneamente atribuídos a outras causas, e suas soluções são, em sua
            maioria, de natureza prescritiva, com foco nos sintomas em vez das causas.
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
          'A relação entre a respiração voluntária e a respiração reflexa, entre a mecânica e a química, não pode ser plenamente compreendida sem entender a natureza psicológica da própria fisiologia. A respiração, como qualquer outro comportamento, é motivada e muda em função de seus resultados. A respiração não é simplesmente uma automação irrefletida da fisiologia que possa ser conscientemente manipulada em nome da autoajuda. Na verdade, ela é muito mais do que isso. Manipular a fisiologia respiratória com boas intenções, sem levar em conta sua natureza psicológica, não faz justiça à riqueza e complexidade da respiração.',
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
          'A respiração voluntária e a respiração reflexa não são a mesma coisa. A respiração voluntária é comportamento. A respiração reflexa é involuntária. Os hábitos respiratórios operam de acordo com seus gatilhos, motivação e resultados psicológicos. Quando esses hábitos não estão alinhados com a química respiratória, surgem problemas, e muitos. Seus hábitos estão trabalhando a seu favor ou contra você? Como eles afetam você? O que você pode fazer a respeito? Infelizmente, há muitos equívocos sobre como a respiração voluntária e a reflexa se relacionam, dando origem a técnicas de autoajuda respiratória mal orientadas, praticadas por toda parte.',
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
          identificar hábitos respiratórios bons e ruins, aprender a desativar hábitos que
          comprometem a competência física e mental, e aprender novos hábitos respiratórios que
          promovam a saúde e o desempenho. Entender a respiração como comportamento torna isso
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
          ajustar, gerenciar, desaprender e aprender hábitos respiratórios que{' '}
          <strong className="italic text-gray-900">afetam a respiração</strong>. Ele oferece
          soluções comportamentais para aprender hábitos respiratórios de autorregulação que
          abordam a respiração, a hipocapnia comportamental e seus efeitos na otimização da
          respiração e do desempenho.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Educação',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Educação</h2>

        <h4 className="font-bold text-gray-900 mb-3">Aplicações Pessoais</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Livro:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">Uma versão em PDF é fornecida com o CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Software:</strong> Módulo CapnoGO™:{' '}
            <strong className="text-gray-900">Practicums</strong>, um dos 10 módulos disponíveis
            para compra na Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Use o Módulo em conjunto com o livro.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Curso acadêmico:</strong>{' '}
            <em>CapnoLearning®</em>, um curso on-line automatizado oferecido pela Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Acesse{' '}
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
              Acesse{' '}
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
              Acesse{' '}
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

export default ptBR
