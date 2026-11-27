import type { ContentBlocksData } from './types'

// European Portuguese translations for the CapnoGO content blocks
// (components/capnogo-content-blocks.tsx). Where text overlaps with
// data/slideTranslations/pt.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34), the
// existing translations are reused/adapted for consistency.
const pt: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">O CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patente pendente</p>
      </div>
      <p>
        <strong className="text-gray-900">O CapnoGO™</strong> é um dispositivo de bem-estar para
        ensinar, aprender, orientar e explorar o comportamento respiratório sob uma perspetiva
        fisiológica e comportamental.
      </p>
      <p>
        O CapnoGO reúne a fisiologia respiratória, a tecnologia de CO₂ e a ciência
        comportamental para ajudar os utilizadores a aprender comportamentos e hábitos
        respiratórios que otimizam a respiração e o desempenho.
      </p>
      <p>
        <strong className="text-gray-900">O CapnoGO</strong> é uma tecnologia para identificar,
        alterar, desativar e aprender hábitos respiratórios que afetam diretamente a regulação
        do dióxido de carbono (CO₂); ou seja,{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">O CapnoGO</strong> é um auricular eletrónico de
        bem-estar que, em conjunto com o CapnoSensor™, o CapnoSoftware™ e o CapnoDatabase™,
        fornece feedback em tempo real para aprender a autorregular o CO₂ e otimizar a
        respiração.
      </p>
      <p>
        O <strong className="italic text-gray-900">CapnoGO™</strong> faz muito mais do que
        simplesmente fornecer informação interessante e importante sobre a sua respiração;
        oferece soluções comportamentais em tempo real para otimizar a respiração.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Aplicações</h2>
      <p>
        <strong className="italic text-gray-900">O CapnoGO pode ajudar qualquer pessoa</strong>{' '}
        com um interesse sério na ciência da respiração sob uma perspetiva fisiológica e de
        desempenho, incluindo utilizadores profissionais e pessoais. O CapnoGO™ foi concebido
        para ajudar pessoas com défices e sintomas resultantes de uma respiração
        comportamentalmente comprometida a aprender hábitos respiratórios que melhoram a saúde
        e otimizam o desempenho.
      </p>
      <p>
        <strong className="italic text-gray-900">As aplicações profissionais do CapnoGO</strong>,
        em que os profissionais aconselham clientes, são relevantes para treinadores
        desportivos, formadores empresariais, conselheiros, socorristas, personal trainers,
        educadores de saúde, profissionais de saúde, prestadores de serviços sociais,
        profissionais de saúde mental, consultores de desempenho, treinadores pessoais,
        especialistas em autoajuda (por exemplo, ioga, meditação) e professores.
      </p>
      <p>
        <strong className="italic text-gray-900">As aplicações pessoais do CapnoGO</strong>, em
        que os utilizadores exploram a sua própria respiração, são relevantes para qualquer
        pessoa interessada em identificar e aprender sobre comportamentos, hábitos e padrões
        respiratórios que afetam a saúde e o desempenho pessoal, incluindo défices e sintomas
        específicos (por exemplo, défice de atenção durante testes).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystems™</h2>
      <p>
        Os <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong> são sistemas de
        aprendizagem respiratória. Consistem num CapnoHeadset™, um CapnoSensor™, o
        CapnoSoftware™ e o CapnoDatabase™, que em conjunto proporcionam aos utilizadores
        currículos abrangentes de CapnoLearning para aprender a autorregular o CO₂ para otimizar
        a respiração e o desempenho.
      </p>
      <p>
        O <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, juntamente com o{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong> eletrónico,{' '}
        <span className="text-red-600">oferece</span> uma tecnologia inovadora e pioneira
        (patente pendente) que pode ser usada em qualquer lugar, a qualquer momento, para
        aprender a autorregulação respiratória, incluindo observação de CO₂, biofeedback e
        registo de dados (por exemplo, durante a atividade física).
      </p>
      <p>
        O <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> é modular. É
        composto por 10 módulos de aplicação específicos, os CapnoModules™, para utilização em
        computadores PC e Apple, tablets e telemóveis. Os utilizadores podem configurar ou
        personalizar CapnoSystems únicos de acordo com as suas necessidades, ou adquirir os
        Systems recomendados: <strong className="italic text-[rgb(77,0,77)]">Basic</strong>{' '}
        (utilizadores pessoais), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong>{' '}
        (jogadores), <strong className="italic text-[rgb(77,0,77)]">Advanced</strong>{' '}
        (profissionais independentes), Professional (empresas) e{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (líderes de workshops).
      </p>
      <p>
        O <strong className="text-gray-900">CapnoDatabase™</strong>, com os seus dois módulos na
        Cloud, é composto por duas aplicações de análise de dados em conformidade com a HIPAA
        (os Módulos Reports e Management) para criar, editar e gerir relatórios de dados de
        respiração e fisiologia relacionada.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        O <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> tem um design
        apelativo. É um dispositivo de aprendizagem de desempenho que parece e funciona como
        tal. É leve (28 g) e confortável. Assenta sobre as orelhas e envolve a parte posterior
        da cabeça.
      </p>
      <p>
        Liga-se ao seu prático{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (um microssensor
        de CO₂ com microeletrónica) que se prende confortavelmente ao nariz. Em conjunto,
        transmitem dados em tempo real para visualização e análise imediata em computadores,
        tablets e telemóveis, e também recolhem e guardam dados independentemente de
        dispositivos externos para carregamento posterior. Este CapnoSensor™ liga-se ao
        CapnoHeadset™ através de um fio plano estreito, flexível e translúcido por magnetismo,
        sendo substituível, quando necessário ou desejado, em segundos.
      </p>
      <p>
        Não existem consumíveis (por exemplo, cânulas), embora possa substituir os CapnoSensor™
        por qualquer motivo e a qualquer momento, por exemplo, atribuindo-os a pessoas
        específicas. Estes sensores não requerem calibração manual do zero. Água e partículas
        nunca são um problema. A calibração de CO₂ não é necessária; em caso de dúvida, basta
        substituir o CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">O CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        O CapnoSensor é um microssensor descartável. Se o seu instrumento estiver fora de
        calibração ou o sinal de CO₂ não for lido corretamente, descarte o sensor e substitua-o
        por outro.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Uso pessoal</h4>
          <p className="text-sm text-gray-700">
            Pode utilizar um único sensor indefinidamente para uso pessoal. Pode limpar o
            sensor com álcool isopropílico a 70%. Utilize um frasco pulverizador para o fazer.
            Siga as instruções fornecidas com o CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Uso profissional</h4>
          <p className="text-sm text-gray-700">
            Atribua um CapnoSensor™ a um cliente. Certifique-se de que este compreende que é
            apenas para o seu próprio uso. Inclua o custo na sua tarifa, ou cobre-o
            separadamente. Entregue-o ou venda-o ao seu cliente. Escreva o seu nome no saco que
            vem com o CapnoSensor™. Pode utilizá-lo indefinidamente com o mesmo cliente. NÃO
            utilize o mesmo CapnoSensor™ com múltiplos clientes.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Pode comprar pacotes de cinco CapnoSensor™ por $295,00.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          O <strong className="text-gray-900">CapnoSoftware™</strong> funciona em computadores
          PC e Apple. O seu Módulo App funciona em telemóveis (Android e iPhone) e tablets
          (incluindo iPads).
        </p>
        <p>
          Como descrito noutro local, o CapnoSoftware é modular. É composto por{' '}
          <strong className="italic text-[rgb(77,0,77)]">Módulos</strong> de aplicação de
          software que compõem sistemas de aprendizagem respiratória, os{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong>, que os
          utilizadores podem personalizar ou adquirir em configurações recomendadas de acordo
          com as suas preferências.
        </p>
        <p>
          Inclui numerosos ecrãs de feedback imediato e em tempo real da fisiologia
          respiratória, incluindo PCO₂ bruto, gráfico de capnograma, CO₂ no final da expiração
          (PetCO₂), frequência respiratória, índice de capnia (índice de défice de CO₂),
          ofegação, apneia voluntária e respirações abortadas.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Gere até seis CapnoHeadsets™ e dispositivos HRV independentes simultaneamente
          </strong>{' '}
          para trabalho em grupo (com o Módulo Groupwork).{' '}
          <strong className="italic text-gray-900">
            Liga-se automaticamente a dispositivos Bluetooth vestíveis de terceiros para HRV,
            EMG e SpO₂,
          </strong>{' '}
          e depois exibe, integra e regista os seus sinais em conjunto com dados respiratórios
          CapnoGO™ em direto e gravados.
        </p>
        <p>
          <strong className="text-gray-900">AJUDA:</strong> Leia{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), veja os
          numerosos vídeo-tutoriais disponíveis no software, estude o manual detalhado, peça à
          nossa IA respostas sobre o funcionamento e as funcionalidades do software, e subscreva
          os nossos serviços de apoio ao software com consultoria em direto.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        O <strong className="text-gray-900">CapnoDatabase™</strong> é composto por dois sistemas
        de base de dados na Cloud abrangentes e em conformidade com a HIPAA (mutuamente
        exclusivos):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            O básico <span className="text-[rgb(77,0,77)]">Módulo Report</span> para:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• visualizar relatórios de dados;</li>
            <li>• editar relatórios de dados;</li>
            <li>• descarregar relatórios; e</li>
            <li>• imprimir relatórios de dados.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            O abrangente <span className="text-[rgb(77,0,77)]">Módulo Management</span> para:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• criar, visualizar, descarregar, compilar e imprimir relatórios;</li>
            <li>• gerir e acompanhar múltiplos Trainers e os seus Clients;</li>
            <li>• acompanhar múltiplos instrumentos e detalhes do negócio de aluguer;</li>
            <li>• relatórios de dados de trabalho em grupo;</li>
            <li>• preencher, guardar, carregar, descarregar e imprimir formulários de sessão;</li>
            <li>• início de sessão CLIENT independente para aceder a dados, relatórios e formulários;</li>
            <li>• início de sessão TRAINER independente para aceder a dados, relatórios e formulários;</li>
            <li>• ferramentas de análise de dados e criação de relatórios offline; e</li>
            <li>• numerosas funcionalidades de edição de relatórios de dados.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Opções de CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Configurações Básicas</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              para qualquer pessoa interessada na sua própria respiração — autoconsciência,
              autoexploração e autorregulação respiratória
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              para jogadores profissionais e sérios — melhorar o desempenho: físico, cognitivo
              e emocional
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">CapnoSystems Recomendados</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistema Avançado</p>
            <p className="text-sm">para profissionais independentes que prestam serviços de aprendizagem respiratória aos seus clientes</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistema Profissional</p>
            <p className="text-sm">
              para empresas que oferecem serviços de aprendizagem respiratória, gerindo pessoas,
              atividades e tecnologia
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistema de Grupo (2 a 6 instrumentos)</p>
            <p className="text-sm">
              para observação simultânea da fisiologia respiratória em múltiplos jogadores
              durante interações de grupo
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Nota:</strong> Pode adicionar Módulos a qualquer um destes sistemas a qualquer
        momento, por exemplo, o Módulo de Músculos (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced ou Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        O CapnoSystem™ Professional destina-se a profissionais, trainers e consultores que
        prestam serviços respiratórios como parte integrante dos seus negócios, por exemplo,
        consultoria de desempenho. Se qualquer número das seguintes características/funções
        lhe parecer verdadeiro, recomendamos um CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Um sistema abrangente para gerir serviços respiratórios parece-nos ideal.',
          'Planeamos utilizar múltiplos instrumentos no nosso negócio, por exemplo, num ginásio.',
          'Mais do que um profissional irá utilizar o CapnoGO™.',
          'Planeamos recolher dados no terreno, não apenas no local.',
          'Os clientes precisarão de inícios de sessão próprios para ver os seus dados e relatórios.',
          'Planeamos alugar instrumentos CapnoGO™ a clientes.',
          'Personalizar e automatizar os relatórios de dados é importante para nós.',
          'É essencial podermos criar relatórios de dados offline, não apenas na Cloud.',
          'Formulários de entrevista integrados para clientes e trainers seriam úteis para nós.',
          'Iremos utilizar o CapnoGO™ para fins de investigação.',
          'O trabalho multimodal, ou seja, EMG e HRV, é essencial para os nossos serviços.',
          'O trabalho em grupo com múltiplos clientes e instrumentos adequa-se ao nosso modelo de serviço.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Múltiplos Instrumentos</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Os Módulos de Aplicação são componentes de instrumentos específicos. Quando adquiridos,
        são atribuídos a CapnoHeadsets™ específicos. Cada instrumento requer a sua própria
        configuração de Módulos.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Se decidir adquirir instrumentos adicionais</strong>, pode
        optar por configurar contas <strong>INDEPENDENTES</strong> para cada um deles{' '}
        <strong>OU</strong> incluí-los na <strong>MESMA</strong> conta. Se os incluir na mesma
        conta, os dados de todos são geridos em conjunto com as mesmas credenciais de início de
        sessão. Para configurar múltiplos sistemas dentro da mesma conta, configure cada
        instrumento CapnoGO com, pelo menos, os seguintes três Módulos:{' '}
        <strong className="italic">Funcionalidades Avançadas, Clients e Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Se adicionar um Módulo HRV a um sistema CapnoGO, por exemplo, mas não aos outros, o
        trabalho com HRV só será possível utilizando esse instrumento. Ligar dois instrumentos
        CapnoGO™ configurados como Sistemas Avançados, por exemplo, requer a compra de dois
        Módulos Management, um para cada Sistema Avançado.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Produtos</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">$995,00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">$995,00</strong>
      </p>

      <p className="font-bold italic mt-6">CapnoSystems™ Pré-Configurados Recomendados:</p>
      <p>A aquisição de um System inclui o Módulo de Funcionalidades Avançadas gratuitamente.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Sistema Avançado:{' '}
          <strong className="text-black">$1.745,00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Sistema Profissional:{' '}
          <strong className="text-black">$2.495,00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Sistema de Grupo (2 a 6 instrumentos):{' '}
          <strong className="text-black">$1.745 cada</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Módulos individuais:</span>{' '}
          <strong className="text-black">$250,00 cada</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">$295,00</strong> por pacote de cinco
        </p>
      </div>

      <div className="mt-6">
        <p>
          Garantia Alargada: <strong className="text-black">$145,00</strong>
        </p>
        <p>Deve ser adquirida com o CapnoGO™</p>
        <p>Dois anos, danos acidentais</p>
        <p>Não inclui o CapnoSensor™ descartável</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Subscrições Anuais</h2>

      <p className="font-bold">
        Subscrição de Software e Cloud: <strong className="text-black">$60,00</strong>
      </p>
      <p className="italic mt-4">Inclui os seguintes serviços:</p>
      <p>Suporte de IA</p>
      <p>Atualizações de software</p>
      <p>Revisões de software</p>
      <p>Conta na Cloud da Base de Dados</p>

      <p className="font-bold mt-6">
        Suporte Técnico em Direto: <strong className="text-black">$195,00</strong>
      </p>
      <p className="mt-2">Suporte de software e aplicação em direto mediante marcação</p>
      <p>Inclui quatro consultas</p>
      <p>Este serviço NÃO inclui consultoria respiratória.</p>
    </div>
  ),

  'system-detail': {
    price: 'Preço',
    includes: 'Inclui',
  },

  'products-label': 'Produtos',
  'annual-subscriptions-label': 'Subscrições Anuais',
}

export default pt
