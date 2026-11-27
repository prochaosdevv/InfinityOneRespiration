import type { ContentBlocksData } from './types'

// Brazilian Portuguese translations for the CapnoGO content blocks
// (components/capnogo-content-blocks.tsx). Where text overlaps with
// data/slideTranslations/pt-BR.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34), the
// existing translations are reused/adapted for consistency.
const ptBR: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">O CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patente pendente</p>
      </div>
      <p>
        <strong className="text-gray-900">O CapnoGO™</strong> é um dispositivo de bem-estar para
        ensinar, aprender, guiar e explorar o comportamento respiratório sob uma perspectiva
        fisiológica e comportamental.
      </p>
      <p>
        O CapnoGO reúne a fisiologia respiratória, a tecnologia de CO₂ e a ciência
        comportamental para ajudar os usuários a aprender comportamentos e hábitos respiratórios
        que otimizam a respiração e o desempenho.
      </p>
      <p>
        <strong className="text-gray-900">O CapnoGO</strong> é uma tecnologia para identificar,
        modificar, desativar e aprender hábitos respiratórios que afetam diretamente a regulação
        do dióxido de carbono (CO₂); ou seja,{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">O CapnoGO</strong> é um headset eletrônico de
        bem-estar que, em conjunto com o CapnoSensor™, o CapnoSoftware™ e o CapnoDatabase™,
        fornece feedback em tempo real para aprender a autorregular o CO₂ e otimizar a
        respiração.
      </p>
      <p>
        O <strong className="italic text-gray-900">CapnoGO™</strong> faz muito mais do que
        simplesmente fornecer informações interessantes e importantes sobre sua respiração;
        oferece soluções comportamentais em tempo real para otimizar a respiração.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Aplicações</h2>
      <p>
        <strong className="italic text-gray-900">O CapnoGO pode ajudar qualquer pessoa</strong>{' '}
        com um interesse sério na ciência da respiração sob uma perspectiva fisiológica e de
        desempenho, incluindo usuários profissionais e pessoais. O CapnoGO™ foi projetado para
        ajudar pessoas com déficits e sintomas decorrentes de uma respiração
        comportamentalmente comprometida a aprender hábitos respiratórios que melhoram a saúde
        e otimizam o desempenho.
      </p>
      <p>
        <strong className="italic text-gray-900">As aplicações profissionais do CapnoGO</strong>,
        em que profissionais orientam clientes, são relevantes para treinadores esportivos,
        treinadores corporativos, conselheiros, socorristas, personal trainers, educadores de
        saúde, profissionais de saúde, prestadores de serviços sociais, profissionais de saúde
        mental, consultores de desempenho, treinadores pessoais, especialistas em autoajuda
        (por exemplo, ioga, meditação) e professores.
      </p>
      <p>
        <strong className="italic text-gray-900">As aplicações pessoais do CapnoGO</strong>, em
        que os usuários exploram sua própria respiração, são relevantes para qualquer pessoa
        interessada em identificar e aprender sobre comportamentos, hábitos e padrões
        respiratórios que afetam a saúde e o desempenho pessoal, incluindo déficits e sintomas
        específicos (por exemplo, déficit de atenção durante provas).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystems™</h2>
      <p>
        Os <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong> são sistemas de
        aprendizagem respiratória. Consistem em um CapnoHeadset™, um CapnoSensor™, o
        CapnoSoftware™ e o CapnoDatabase™, que juntos oferecem aos usuários currículos
        abrangentes de CapnoLearning para aprender a autorregular o CO₂ e otimizar a respiração
        e o desempenho.
      </p>
      <p>
        O <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, junto com o{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong> eletrônico,{' '}
        <span className="text-red-600">oferece</span> uma tecnologia inovadora e pioneira
        (patente pendente) que pode ser usada em qualquer lugar, a qualquer momento, para
        aprender a autorregulação respiratória, incluindo observação de CO₂, biofeedback e
        registro de dados (por exemplo, durante a atividade física).
      </p>
      <p>
        O <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> é modular. É
        composto por 10 módulos de aplicativo específicos, os CapnoModules™, para uso em
        computadores PC e Apple, tablets e celulares. Os usuários podem configurar ou
        personalizar CapnoSystems únicos de acordo com suas necessidades, ou comprar os
        Systems recomendados: <strong className="italic text-[rgb(77,0,77)]">Basic</strong>{' '}
        (usuários pessoais), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong>{' '}
        (jogadores), <strong className="italic text-[rgb(77,0,77)]">Advanced</strong>{' '}
        (profissionais autônomos), Professional (empresas) e{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (líderes de workshops).
      </p>
      <p>
        O <strong className="text-gray-900">CapnoDatabase™</strong>, com seus dois módulos em
        nuvem, é composto por dois aplicativos de análise de dados em conformidade com a HIPAA
        (os Módulos Reports e Management) para criar, editar e gerenciar relatórios de dados de
        respiração e fisiologia relacionada.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        O <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> tem um visual
        moderno. É um dispositivo de aprendizagem de desempenho que parece e funciona como tal.
        É leve (28 g) e confortável. Ele fica sobre as orelhas e envolve a parte de trás da
        cabeça.
      </p>
      <p>
        Ele se conecta ao seu prático{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (um microssensor
        de CO₂ com microeletrônica) que se prende confortavelmente ao nariz. Juntos, eles
        transmitem dados em tempo real para exibição e análise imediata em computadores,
        tablets e celulares, e também coletam e salvam dados independentemente de dispositivos
        externos para upload posterior. Esse CapnoSensor™ se conecta ao CapnoHeadset™ por um
        fio plano estreito, flexível e translúcido, preso por ímã, e pode ser trocado, quando
        necessário ou desejado, em segundos.
      </p>
      <p>
        Não há itens descartáveis (como cânulas), embora você possa trocar os CapnoSensor™ por
        qualquer motivo e a qualquer momento, por exemplo, atribuindo-os a pessoas específicas.
        Esses sensores não exigem calibração manual do zero. Água e partículas nunca são um
        problema. A calibração de CO₂ não é necessária; em caso de dúvida, basta trocar o
        CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">O CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        O CapnoSensor é um microssensor descartável. Se o seu instrumento estiver fora de
        calibração ou o sinal de CO₂ não estiver lendo corretamente, descarte o sensor e
        substitua-o por outro.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Uso pessoal</h4>
          <p className="text-sm text-gray-700">
            Você pode usar um único sensor indefinidamente para uso pessoal. Você pode limpar o
            sensor com álcool isopropílico a 70%. Use um frasco borrifador para isso. Siga as
            instruções que acompanham o CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Uso profissional</h4>
          <p className="text-sm text-gray-700">
            Atribua um CapnoSensor™ a um cliente. Certifique-se de que ele entenda que é apenas
            para uso individual. Inclua o custo na sua tarifa, ou cobre separadamente. Entregue
            ou venda-o ao seu cliente. Escreva o nome dele na embalagem que acompanha o
            CapnoSensor™. Você pode usá-lo indefinidamente com o mesmo cliente. NÃO use o mesmo
            CapnoSensor™ com múltiplos clientes.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Você pode comprar pacotes de cinco CapnoSensor™ por $295,00.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          O <strong className="text-gray-900">CapnoSoftware™</strong> funciona em computadores
          PC e Apple. Seu Módulo App funciona em celulares (Android e iPhone) e tablets
          (incluindo iPads).
        </p>
        <p>
          Como descrito em outro lugar, o CapnoSoftware é modular. Ele é composto por{' '}
          <strong className="italic text-[rgb(77,0,77)]">Módulos</strong> de aplicativo de
          software que formam sistemas de aprendizagem respiratória, os{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong>, que os usuários
          podem personalizar ou comprar em configurações recomendadas de acordo com suas
          preferências.
        </p>
        <p>
          Inclui diversas telas de feedback imediato e em tempo real da fisiologia
          respiratória, incluindo PCO₂ bruta, gráfico de capnograma, CO₂ ao final da expiração
          (PetCO₂), frequência respiratória, índice de capnia (índice de déficit de CO₂),
          ofegação, apneia voluntária e respirações abortadas.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Gerencia até seis CapnoHeadsets™ e dispositivos HRV independentes simultaneamente
          </strong>{' '}
          para trabalho em grupo (com o Módulo Groupwork).{' '}
          <strong className="italic text-gray-900">
            Conecta-se automaticamente a dispositivos Bluetooth vestíveis de terceiros para
            HRV, EMG e SpO₂,
          </strong>{' '}
          e depois exibe, integra e registra seus sinais junto com dados respiratórios
          CapnoGO™ ao vivo e gravados.
        </p>
        <p>
          <strong className="text-gray-900">AJUDA:</strong> Leia{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), assista
          aos diversos videotutoriais disponíveis no software, estude o manual detalhado, peça
          à nossa IA respostas sobre o funcionamento e os recursos do software, e assine nossos
          serviços de suporte de software com consultoria ao vivo.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        O <strong className="text-gray-900">CapnoDatabase™</strong> é composto por dois
        sistemas de banco de dados em nuvem abrangentes e em conformidade com a HIPAA
        (mutuamente exclusivos):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            O básico <span className="text-[rgb(77,0,77)]">Módulo Report</span> para:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• visualizar relatórios de dados;</li>
            <li>• editar relatórios de dados;</li>
            <li>• baixar relatórios; e</li>
            <li>• imprimir relatórios de dados.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            O completo <span className="text-[rgb(77,0,77)]">Módulo Management</span> para:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• criar, visualizar, baixar, montar e imprimir relatórios;</li>
            <li>• gerenciar e acompanhar múltiplos Trainers e seus Clients;</li>
            <li>• acompanhar múltiplos instrumentos e detalhes do negócio de aluguel;</li>
            <li>• relatórios de dados de trabalho em grupo;</li>
            <li>• preencher, salvar, fazer upload, baixar e imprimir formulários de sessão;</li>
            <li>• login CLIENT independente para acessar dados, relatórios e formulários;</li>
            <li>• login TRAINER independente para acessar dados, relatórios e formulários;</li>
            <li>• ferramentas de análise de dados e criação de relatórios offline; e</li>
            <li>• diversos recursos de edição de relatórios de dados.</li>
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
              para qualquer pessoa interessada na própria respiração — autoconsciência,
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
            <p className="text-sm">para profissionais autônomos que oferecem serviços de aprendizagem respiratória aos seus clientes</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistema Profissional</p>
            <p className="text-sm">
              para empresas que oferecem serviços de aprendizagem respiratória, gerenciando
              pessoas, atividades e tecnologia
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistema em Grupo (2 a 6 instrumentos)</p>
            <p className="text-sm">
              para observação simultânea da fisiologia respiratória em múltiplos jogadores
              durante interações em grupo
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Observação:</strong> Você pode adicionar Módulos a qualquer um desses sistemas
        a qualquer momento, por exemplo, o Módulo de Músculos (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced ou Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        O CapnoSystem™ Professional é para profissionais, trainers e consultores que oferecem
        serviços respiratórios como parte integral de seus negócios, por exemplo, consultoria
        de desempenho. Se qualquer quantidade dos itens a seguir for verdadeira para você,
        recomendamos um CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Um sistema abrangente para gerenciar serviços respiratórios parece ideal para nós.',
          'Planejamos usar múltiplos instrumentos em nosso negócio, por exemplo, em uma academia.',
          'Mais de um profissional usará o CapnoGO™.',
          'Planejamos coletar dados em campo, não apenas no local.',
          'Os clientes precisarão de logins próprios para ver seus dados e relatórios.',
          'Planejamos alugar instrumentos CapnoGO™ para clientes.',
          'Personalizar e automatizar os relatórios de dados é importante para nós.',
          'É essencial que possamos criar relatórios de dados offline, não apenas na nuvem.',
          'Formulários de entrevista integrados para clientes e trainers seriam úteis para nós.',
          'Vamos usar o CapnoGO™ para fins de pesquisa.',
          'O trabalho multimodal, ou seja, EMG e HRV, é básico para nossos serviços.',
          'O trabalho em grupo com múltiplos clientes e instrumentos se encaixa no nosso modelo de serviço.',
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
        Os Módulos de Aplicativo são componentes de instrumentos específicos. Quando comprados,
        são atribuídos a CapnoHeadsets™ específicos. Cada instrumento requer sua própria
        configuração de Módulos.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Se você decidir comprar instrumentos adicionais</strong>,
        pode optar por configurar contas <strong>INDEPENDENTES</strong> para cada um deles{' '}
        <strong>OU</strong> incluí-los na <strong>MESMA</strong> conta. Se você os incluir na
        mesma conta, os dados de todos são gerenciados juntos com as mesmas credenciais de
        login. Para configurar múltiplos sistemas dentro da mesma conta, configure cada
        instrumento CapnoGO com pelo menos os seguintes três Módulos:{' '}
        <strong className="italic">Recursos Avançados, Clients e Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Se você adicionar um Módulo HRV a um sistema CapnoGO, por exemplo, mas não aos outros,
        o trabalho com HRV só será possível usando esse instrumento. Vincular dois instrumentos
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
      <p>A compra de um System inclui o Módulo de Recursos Avançados gratuitamente.</p>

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
          <span className="italic">CapnoGO™</span> Sistema em Grupo (2 a 6 instrumentos):{' '}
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
          Garantia Estendida: <strong className="text-black">$145,00</strong>
        </p>
        <p>Deve ser comprada junto com o CapnoGO™</p>
        <p>Dois anos, danos acidentais</p>
        <p>Não inclui o CapnoSensor™ descartável</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Assinaturas Anuais</h2>

      <p className="font-bold">
        Assinatura de Software e Nuvem: <strong className="text-black">$60,00</strong>
      </p>
      <p className="italic mt-4">Inclui os seguintes serviços:</p>
      <p>Suporte de IA</p>
      <p>Atualizações de software</p>
      <p>Revisões de software</p>
      <p>Conta na Nuvem do Banco de Dados</p>

      <p className="font-bold mt-6">
        Suporte Técnico ao Vivo: <strong className="text-black">$195,00</strong>
      </p>
      <p className="mt-2">Suporte de software e aplicativo ao vivo mediante agendamento</p>
      <p>Inclui quatro atendimentos</p>
      <p>Este serviço NÃO inclui consultoria respiratória.</p>
    </div>
  ),

  'system-detail': {
    price: 'Preço',
    includes: 'Inclui',
  },

  'products-label': 'Produtos',
  'annual-subscriptions-label': 'Assinaturas Anuais',
}

export default ptBR
