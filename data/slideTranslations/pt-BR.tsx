import type { SlideData } from '../slides'

// Brazilian Portuguese slide translations. Only slide ids present here
// override the English base — see getSlides() in data/slides.tsx.
const ptBR: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>O <strong className="text-brand">CapnoHeadset™</strong> tem um visual moderno. É um dispositivo de aprendizagem de desempenho que parece e funciona como tal. É leve (28 g) e confortável. Ele fica sobre as orelhas e envolve a parte de trás da cabeça.</p>
        <p>Ele se conecta ao seu prático <strong className="text-brand">CapnoSensor™</strong> (um microssensor de CO₂ com microeletrônica) que se prende confortavelmente ao nariz. Juntos, eles transmitem dados em tempo real para exibição e análise imediata em computadores, tablets e celulares, e <em><strong>também coletam e salvam dados independentemente de dispositivos externos para upload posterior.</strong></em> Esse CapnoSensor™ se conecta ao CapnoHeadset™ por um fio plano estreito, flexível e translúcido, preso por ímã, e pode ser trocado, quando necessário ou desejado, em segundos.</p>
        <p>Não há itens descartáveis (como cânulas), embora você possa trocar os CapnoSensor™ por qualquer motivo e a qualquer momento, por exemplo, atribuindo-os a pessoas específicas. Esses sensores não exigem calibração manual do zero. Água e partículas nunca são um problema. A calibração de CO₂ não é necessária; em caso de dúvida, basta trocar o CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>O CapnoSoftware™ funciona em computadores PC e Apple. Seu Módulo App funciona em celulares (Android e iPhone) e tablets (incluindo iPads).</p>
        <p>Como descrito em outro lugar, o CapnoSoftware é modular. Ele é composto por <strong className="text-brand">MÓDULOS</strong> de aplicativo de software que formam sistemas de aprendizagem respiratória, os <strong className="text-brand">CapnoSystems</strong>, que os usuários podem personalizar ou comprar em configurações recomendadas de acordo com suas preferências.</p>
        <p>Inclui diversas telas de feedback imediato e em tempo real da fisiologia respiratória, incluindo PCO₂ bruta, gráfico de capnograma, CO₂ ao final da expiração (PetCO₂), frequência respiratória, índice de capnia (índice de déficit de CO₂), ofegação, apneia voluntária e respirações abortadas.</p>
        <p><em><strong>Gerencia até seis CapnoHeadset™ e dispositivos HRV independentes simultaneamente</strong></em> para trabalho em grupo (com o Módulo Groupwork).</p>
        <p><em><strong>Conecta-se automaticamente a dispositivos Bluetooth vestíveis de terceiros para HRV, EMG e SpO₂</strong></em>, e depois exibe, integra e registra seus sinais junto com dados respiratórios CapnoGO™ ao vivo e gravados.</p>
        <p><strong>AJUDA:</strong> Leia <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), assista aos diversos videotutoriais disponíveis no software, estude o manual detalhado, peça à nossa IA respostas sobre o funcionamento e os recursos do software, e assine nossos serviços de suporte de software com consultoria ao vivo.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>O CapnoDatabase™ é composto por dois sistemas de banco de dados em nuvem abrangentes e em conformidade com a HIPAA (mutuamente exclusivos):</p>
        <p><strong>(1) o Módulo Report básico, para:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>visualizar relatórios de dados</li>
          <li>editar relatórios de dados</li>
          <li>baixar relatórios</li>
          <li>imprimir relatórios de dados</li>
        </ul>
        <p><strong>(2) o Módulo Management completo, para:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>criar, visualizar, baixar, montar e imprimir relatórios</li>
          <li>gerenciar e acompanhar múltiplos Trainers e seus Clients</li>
          <li>acompanhar múltiplos instrumentos e detalhes do negócio de aluguel</li>
          <li>relatórios de dados de trabalho em grupo</li>
          <li>preencher, salvar, fazer upload, baixar e imprimir formulários de sessão</li>
          <li>login CLIENT independente para acessar dados, relatórios e formulários</li>
          <li>login TRAINER independente para acessar dados, relatórios e formulários</li>
          <li>ferramentas de análise de dados e criação de relatórios offline</li>
          <li>diversos recursos de edição de relatórios de dados</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Módulo Básico',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Inclui software para PC e Apple e acompanha todos os CapnoSystems.</p>
        <p>O Módulo Básico inclui protocolos de teste respiratório, desafios de tarefas, telas de sinal e histórico ao vivo, ferramentas de gerenciamento de exibição, ferramentas de gerenciamento de tela, ferramentas de gerenciamento de sinal, treinamento com modelos de respiração, telas de treinamento de biofeedback, captura de imagens de tela e gráficos (capturas), anotações em texto durante a sessão ao vivo, anotações em áudio durante a sessão ao vivo, salvamento de notas e capturas em uma pasta da área de trabalho (independentemente da gravação de dados), feedback auditivo, feedback verbal, monitoramento em segundo plano (por exemplo, enquanto você trabalha no computador), gerenciamento de limiares de sinal, anotação gráfica ao vivo, integração de sensores Bluetooth SpO₂ de terceiros, criação de múltiplos registros de dados dentro de sessões gravadas, e diversos recursos de tela e exibição, como congelar sinal, eixo X em tempo absoluto vs. horário do relógio, ajuste de tamanho de fonte, e alternância entre PetCO₂ e PaCO₂ estimada.</p>
      </div>
    ),
  },
  13: {
    title: 'Módulo de Recursos Avançados',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Inclui diversos recursos úteis, incluindo tethering com outros usuários.</p>
        <p>Além dos recursos padrão do Módulo Básico, o Módulo de Recursos Avançados oferece diversos recursos de software adicionais, incluindo a adição de gráficos de histórico às telas de sinal ao vivo (por exemplo, respirações por minuto e índice de capnia), sobreposição de múltiplos sinais no mesmo gráfico (por exemplo, PCO₂ com HRV), biofeedback de PetCO₂ arterial estimada (PaCO₂), opções alternativas de biofeedback visual (mudanças de cor do sinal e do fundo), criação/salvamento de sequências de tarefas automatizadas (por exemplo, linha de base, estressor, recuperação), múltiplas exibições digitais de médias ou medianas acima dos gráficos ao vivo (a Barra de Nome), apresentação digital de valores de sinal relacionados acima dos gráficos ao vivo, por exemplo, respirações por minuto (a Barra Corolário), uma opção de "limpar tela", alternativas de unidade de medida do sinal (mmHg, kPa, %), posicionamento do eixo Y (à esquerda ou à direita do gráfico), apresentação de linhas de grade nos gráficos (SIM/NÃO), opções de exibição de sinal (por exemplo, linhas, barras), atribuição de cor ao sinal, controle de ocultação de sinal (ON, OFF), opções de exibição de limiares (por exemplo, cores e fundo), salvamento de opções padrão alternativas para a tela inicial, <strong>e tethering com outros proprietários de CapnoGO™</strong>, ou seja, salvar dados provenientes dos instrumentos dos clientes nas contas em nuvem do profissional.</p>
        <p className="italic font-semibold">Tethering significa vincular seu CapnoGO™ ao CapnoGO™ de outra pessoa. Requer o Módulo Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'Módulo de Celular',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Pratique CapnoLearning em qualquer lugar.</p>
        <p>Muitos usuários preferem trabalhar em seus tablets e celulares em vez de em seus computadores. Trabalhar em um computador também pode ser inconveniente ou até impossível. O aplicativo para celular funciona tanto com Android quanto com iPhone e pode ser baixado da Apple App Store ou do Play Store. Os dados são armazenados no Módulo Report ou no Módulo Management.</p>
        <p>O monitoramento em tempo real, o biofeedback e o registro de dados do Módulo de Celular incluem PCO₂ bruta (capnograma), PetCO₂, índice de capnia, respirações por minuto, e fisiologia SpO₂ e HRV de terceiros <b>(apenas com o Módulo HRV)</b>.
        </p>
        <p>
           Os recursos do aplicativo incluem treinamento com modelos de respiração, protocolos de teste (por exemplo, frequências respiratórias), opções de desafio de tarefas, anotações em texto e áudio, captura de tela, controles de sinal e limiar (por exemplo, função de congelar), configurações de feedback verbal, leituras digitais (por exemplo, SpO₂), seleção de Client e Trainer (apenas com os Módulos Clients e Trainers), e função de upload de dados do CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Módulo Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Colete dados de clientes, notas em texto, notas em áudio e capturas de tela. Crie relatórios.</p>
        <p>Profissionais que oferecem serviços de avaliação e aprendizagem respiratória vão necessariamente querer coletar dados de sessão e gerar relatórios de sessão para clientes específicos, ou, no caso de outros usuários, para familiares, amigos e colegas. Este Módulo oferece essa capacidade. Sem ele, você só pode registrar dados e salvar informações sob um único nome (Self).</p>
        <p>Você pode criar e editar Perfis de Client e salvar dados brutos, notas de sessão, capturas de tela e notas de áudio no seu Módulo Report do CapnoDatabase™. Você pode selecionar um Client existente ou criar um novo antes ou depois de entrar nas telas ao vivo. Também pode fornecer ao seu Client um login exclusivo do banco de dados para que ele visualize seus próprios dados e relatórios.</p>
      </div>
    ),
  },
  16: {
    title: 'Módulo E-sports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Monitore a respiração (CO₂) em momentos de fracasso e sucesso enquanto joga. Registre o tempo de reação, o tempo de atenção e a precisão.</p>
        <p>O Módulo integra o CapnoLearning® com jogos profissionais de E-sports, incluindo <em>League of Legends</em>, <em>Counter-Strike 2</em> e <em>Dota 2</em>. O Módulo monitora o CO₂ em tempo real durante o jogo e identifica hábitos respiratórios desencadeados por eventos específicos (por exemplo, a perda de pontos) que comprometem seriamente a respiração — ou seja, a hiperventilação que resulta em hipocapnia.</p>
        <p>Especificamente, ele mede os efeitos da hipocapnia no tempo de reação, no tempo de atenção e na precisão em pontos críticos dos jogos. Em seguida, fornece aos jogadores ferramentas e práticas automatizadas para aprenderem a desativar hábitos disfuncionais, desativar os gatilhos do hábito, e estabelecer novos hábitos que otimizem a respiração e melhorem o desempenho.</p>
        <p>Além das medições de desempenho listadas acima, ele também pode melhorar a memória de curto prazo e a tomada de decisão estratégica, além de reduzir a ansiedade de desempenho e outras emoções comprometedoras, por exemplo, a raiva desencadeada pela hipocapnia.</p>
        <p className="font-semibold italic text-gray-600">OBSERVAÇÃO: O Sistema CapnoGO™ E-sports também inclui uma versão bloqueada do Módulo Básico; o uso de Módulos adicionais requer a compra da versão desbloqueada do Módulo Básico ($250,00).</p>
      </div>
    ),
  },
  17: {
    title: 'Módulo Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Trabalhe simultaneamente com até seis instrumentos CapnoGO, incluindo HRV, em ambientes de workshop.</p>
        <p>Muitos profissionais trabalham com clientes em ambientes de grupo. Em alguns grupos, os membros compartilham sua fisiologia respiratória pessoal entre si e aprendem uns com os outros sob a orientação de um profissional, por exemplo, mulheres grávidas. Em outros grupos, os profissionais monitoram a fisiologia de seus membros enquanto enfrentam o mesmo desafio ou realizam a mesma atividade, por exemplo, socorristas e atletas. Este módulo permite a observação ao vivo do comportamento respiratório e da HRV de até seis indivíduos por vez. Relatórios exclusivos de trabalho em grupo, tanto digitais quanto gráficos, ficam então disponíveis no CapnoDatabase™ (Módulo Management).</p>
        <p className="italic font-semibold">Este Módulo requer os Módulos Clients e Management.</p>
      </div>
    ),
  },
  18: {
    title: 'Módulo HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Conecte seu CapnoSoftware e o Módulo de Celular a dispositivos HRV de terceiros. Integre HRV ao vivo com fisiologia respiratória ao vivo e relatórios de dados.</p>
        <p>Pessoas em todo o mundo fazem treinamento de HRV, do qual o treinamento respiratório é uma parte importante, para o gerenciamento do estresse e das emoções. O Módulo HRV importa dados de ECG ou PPG de fabricantes de sensores Bluetooth de terceiros, por exemplo, a cinta Polar (disponível na Amazon), e expande a capacidade do CapnoSoftware™ para incluir treinamento abrangente de biofeedback de HRV em combinação com o CapnoLearning®.</p>
        <p>Ele integra aplicações pessoais e profissionais do treinamento de HRV com o monitoramento de PCO₂ em computadores, tablets e celulares. Os gráficos incluem frequência cardíaca batimento a batimento em tempo real, amplitude da arritmia sinusal respiratória (RSA), históricos de sinais (streaming ao vivo de médias ou medianas), tempos de intervalo R-R (taquigrama), gráficos FFT (análise espectral), bandas de frequência individuais (VLF, LF e HF), e índices de ativação, tônus parassimpático e reserva parassimpática.</p>
        <p>As telas incluem múltiplos gráficos desses mesmos sinais junto com a fisiologia respiratória, por exemplo, PCO₂ bruta e PetCO₂. O aplicativo do Módulo de Celular oferece uma versão simplificada da descrita acima.</p>
        <p className="italic font-semibold">Este Módulo requer dispositivos Bluetooth HRV de terceiros, por exemplo, a cinta Polar (H9 e H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Módulo Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Oferece funções abrangentes de gerenciamento de consultório para a prestação de serviços respiratórios.</p>
        <p>O Módulo Management substitui o Módulo Reports e, quando combinado com os Módulos Client, Trainer e Groupwork, proporciona um gerenciamento abrangente de pessoas, atividades e dados, incluindo clientes, sessões, múltiplos trainers, múltiplos instrumentos, trabalho em grupo, acompanhamento em campo, aluguel de instrumentos, tethering a instrumentos independentes, formulários e seu preenchimento, montagem automatizada de relatórios e atribuição de tarefas.</p>
        <p>Os trainers colegas têm seus próprios logins e podem acompanhar seus próprios clientes, que também podem fazer login para ver seus próprios dados de sessão, relatórios do profissional e formulários preenchidos. O ADMIN (proprietário) pode acompanhar todos os trainers, instrumentos, clientes e sessões. Este Módulo é acessível tanto pelo CapnoSoftware™ do computador quanto pelo aplicativo para Celular.</p>
        <p>Existem diversos relatórios de sessão pré-configurados para escolher, tanto individuais quanto em grupo, que podem ser reconfigurados e salvos. Os profissionais podem escolher registros específicos e montá-los automaticamente em um único relatório abrangente, por exemplo, notas de sessão e de relatório, capturas de sessão e de relatório, formulários preenchidos, dados numéricos, gráficos e anotações.</p>
        <p>As ferramentas de criação de relatórios do CapnoDatabase™ na nuvem <strong>também podem ser usadas para criar os mesmos relatórios com dados localizados offline em um computador</strong>, em vez de na conta na nuvem.</p>
      </div>
    ),
  },
  20: {
    title: 'Módulo de Músculos (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integre o CapnoSoftware com sensores EMG Bluetooth de terceiros. Observe a atividade muscular ao vivo durante o CapnoLearning.</p>
        <p>A maioria dos profissionais de biofeedback inclui treinamento de biofeedback muscular (EMG, eletromiográfico) durante o biofeedback respiratório com seus clientes. Este Módulo importa até quatro sinais EMG simultaneamente de fabricantes de sensores EMG Bluetooth de terceiros.</p>
        <p>Este Módulo expande a capacidade do CapnoSoftware™ para incluir treinamento de biofeedback EMG multicanal, combinado com a fisiologia respiratória do CapnoGO™ e a fisiologia HRV do Módulo HRV (se presente). Ele fornece telas de feedback EMG multigráfico, gráficos de histórico EMG e gráficos de treinamento EMG esquerda-direita. O Módulo também expande o CapnoDatabase™ para incluir relatórios de dados EMG em combinação com a fisiologia respiratória (e HRV, se presente).</p>
        <p className="italic font-semibold">Os sensores EMG devem ser adquiridos diretamente do fabricante, por exemplo, ANR em <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Módulo Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">As práticas apresentadas no livro CapnoLearning são automatizadas para aprendizagem pessoal e tarefas atribuídas aos clientes.</p>
        <p>O livro <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) descreve 14 práticas (practicums) tanto para avaliação de hábitos respiratórios próprios quanto de clientes, e para o CapnoLearning®. O Módulo Practicums traz versões automatizadas das 14 práticas para o CapnoSoftware™, junto com instruções automatizadas passo a passo e questionários pós-prática. À medida que os dados tanto da prática quanto do questionário são coletados ao longo de sessões repetidas, o progresso (ou a falta dele) é apresentado em formatos digitais e gráficos.</p>
        <p>Os relatórios podem ser acessados tanto dentro do próprio software do computador quanto nos Módulos Report e Management do CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Módulo Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Fornece relatórios em PDF para todos os CapnoSystems. Se presente, o Módulo Management substitui o Módulo Reports.</p>
        <p>O Módulo Reports inclui relatórios pré-configurados que podem ser personalizados, salvos como arquivos PDF e impressos; acesso a notas de sessão, notas de áudio, capturas e gravações do Zoom; diversos controles de gráficos (por exemplo, anotação, rolagem, zoom), visualização e impressão de tabelas de dados numéricos, vinculação de gráficos, visualização de múltiplos registros de dados dentro de sessões específicas e reprodução de sinal ao vivo; além de anotações de relatório e capturas de dados gravados para incluir em relatórios PDF. Este Módulo é acessível tanto pelo CapnoSoftware™ do computador quanto pelo aplicativo para celular.</p>
      </div>
    ),
  },
  23: {
    title: 'Módulo Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Associa profissionais e seus clientes, que passam a fazer parte do seu CapnoSystem.</p>
        <p>Muitos profissionais trabalham com colegas da mesma organização que podem estar usando o mesmo instrumento CapnoGO™ ou instrumentos adicionais de propriedade da mesma organização.</p>
        <p>Este Módulo fornece a múltiplos profissionais (Trainers) seu próprio login na mesma conta ADMIN (proprietário) para trabalhar com seus próprios clientes. Isso torna possível acompanhar e revisar o trabalho de profissionais colegas (trainers) com seus clientes, conforme possa ser exigido/desejado pelo ADMIN.</p>
        <p className="italic font-semibold">O Módulo Trainers requer tanto o Módulo Clients quanto o Módulo Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para qualquer pessoa interessada na própria respiração<br />autoconsciência, autoexploração e autorregulação respiratória</p>
        <div>
          <p className="font-bold underline mb-2">INCLUI:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ com um CapnoSensor™</li>
            <li>CapnoSoftware™, Módulo Computer (software Apple e/ou PC)</li>
            <li>CapnoDatabase™, Módulo Report (com conta na nuvem)</li>
            <li>Um ano grátis de Assinatura de Software e Nuvem</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preço: $995,00</p> */}
          <p className="text-gray-500 text-xs">Assinatura anual de Software e Nuvem: $60,00 (primeiro ano grátis)</p>
          <p className="text-gray-500 text-xs">(revisões, atualizações, conta na nuvem)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para jogadores profissionais e sérios<br />Melhorar o desempenho - físico, cognitivo e emocional</p>
        <div>
          <p className="font-bold underline mb-2">INCLUI:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ com um CapnoSensor™</li>
            <li>CapnoSoftware™, Módulo de Aplicativo E-sports (software Apple e/ou PC)</li>
            <li>CapnoDatabase™, Módulo Report (conta na nuvem)</li>
            <li>Um ano grátis de Assinatura de Software e Nuvem</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">OBSERVAÇÃO: clientes E-sports que comprarem módulos adicionais também devem comprar o Módulo Básico desbloqueado.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preço: $995,00</p> */}
          <p className="text-gray-500 text-xs">Assinatura anual de Software e Nuvem: $60,00 (primeiro ano grátis)</p>
          <p className="text-gray-500 text-xs">(revisões, atualizações, conta na nuvem)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Sistema Avançado',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para profissionais autônomos que oferecem<br />serviços de aprendizagem respiratória aos seus clientes</p>
        <div>
          <p className="font-bold underline mb-2">INCLUI:</p>
          <p>CapnoGO Basic com</p>
          <p className="font-bold italic mt-1">Quatro Módulos adicionais</p>
          <ul className="space-y-1 mt-1">
            <li>Módulo de Recursos Avançados (grátis)</li>
            <li>Módulo de Celular</li>
            <li>Módulo Clients</li>
            <li>Módulo Practicums</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preço: $1.745,00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Sistema Profissional',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para empresas que oferecem serviços de aprendizagem respiratória,<br />gerenciando pessoas, atividades e tecnologia</p>
        <div>
          <p className="font-bold underline mb-2">INCLUI:</p>
          <p>CapnoGO Basic com</p>
          <p className="font-bold italic mt-1">SETE Módulos adicionais com serviços adicionais</p>
          <ul className="space-y-1 mt-1">
            <li>Módulo de Recursos Avançados (grátis)</li>
            <li>Módulo de Celular</li>
            <li>Módulo Clients</li>
            <li>Módulo HRV</li>
            <li>Módulo Practicums</li>
            <li>Módulo Management (Banco de Dados)</li>
            <li>Módulo Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Garantia Estendida (dois anos e danos acidentais)</li>
            <li>Um ano grátis de Suporte Técnico ao Vivo - quatro atendimentos ($195,00 depois)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preço: $2.495,00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Qual CapnoSystem™ — Advanced ou Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>O CapnoSystem™ Professional é para profissionais, trainers e consultores que oferecem serviços respiratórios como parte integral de seus negócios, por exemplo, consultoria de desempenho. Se <strong>qualquer quantidade</strong> dos itens a seguir for verdadeira para você, recomendamos um CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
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
    title: 'CapnoGO™ Sistema em Grupo',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para observação simultânea da fisiologia respiratória<br />em múltiplos jogadores durante interações em grupo</p>
        <div>
          <p className="font-bold underline mb-2">INCLUI:</p>
          <p>CapnoGO Basic com</p>
          <p className="font-bold italic mt-1">Quatro Módulos adicionais</p>
          <ul className="space-y-1 mt-1">
            <li>Módulo de Recursos Avançados (grátis)</li>
            <li>Módulo Clients</li>
            <li>Módulo Group</li>
            <li>Módulo Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preço: $1.745,00, por CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">por CapnoGO™</p>
          <p className="text-gray-500 text-xs">De 2 a 6 instrumentos CapnoGO</p>
          <p className="text-gray-500 text-xs">De 2 a 6 sensores Bluetooth HRV (com o Módulo HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'O CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>O CapnoSensor é um microssensor descartável. Se o seu instrumento estiver fora de calibração ou o sinal de CO₂ não estiver lendo corretamente, descarte o sensor e substitua-o por outro.</p>
        <p><strong>Uso pessoal:</strong> Você pode usar um único sensor indefinidamente para uso pessoal. Você pode limpar o sensor com álcool isopropílico a 70%. Use um frasco borrifador para isso. Siga as instruções que acompanham o CapnoSensor™.</p>
        <p><strong>Uso profissional:</strong> Atribua um CapnoSensor™ a um cliente. Certifique-se de que ele entenda que é apenas para uso individual. Inclua o custo na sua tarifa, ou cobre separadamente. Entregue ou venda-o ao seu cliente. Escreva o nome dele na embalagem que acompanha o CapnoSensor™. Você pode usá-lo indefinidamente com o mesmo cliente. NÃO use o mesmo CapnoSensor™ com múltiplos clientes.</p>
        {/* <p className="font-semibold text-brand">Você pode comprar pacotes de cinco CapnoSensor™ por $295,00.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Múltiplos Instrumentos',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Os Módulos de Aplicativo são componentes de instrumentos específicos. Quando comprados, são atribuídos a CapnoHeadset™ específicos. Cada instrumento requer sua própria configuração de Módulos.</p>
        <p><em><strong>Se você decidir comprar instrumentos adicionais</strong></em>, pode optar por configurar contas <strong>INDEPENDENTES</strong> para cada um deles <strong>OU</strong> incluí-los na <strong>MESMA</strong> conta. Se você os incluir na mesma conta, os dados de todos são gerenciados juntos com as mesmas credenciais de login. Para configurar múltiplos sistemas dentro da mesma conta, configure cada instrumento CapnoGO com pelo menos os seguintes três Módulos: Recursos Avançados, Clients e Management.</p>
        <p>Se você adicionar um Módulo HRV a um sistema CapnoGO, por exemplo, mas não aos outros, o trabalho com HRV só será possível usando esse instrumento. Vincular dois instrumentos CapnoGO™ configurados como Sistemas Avançados, por exemplo, requer a compra de dois Módulos Management, um para cada Sistema Avançado.</p>
      </div>
    ),
  },
  33: {
    title: 'Assinaturas Anuais',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Assinatura de Software e Nuvem: $60,00</p>
          <p className="italic mb-2">Inclui os seguintes serviços:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Suporte de IA</li>
            <li>Atualizações de software</li>
            <li>Revisões de software</li>
            <li>Conta na Nuvem do Banco de Dados</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Suporte Técnico ao Vivo: $195,00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Suporte de software e aplicativo ao vivo mediante agendamento</li>
            <li>Inclui quatro atendimentos</li>
            <li className="text-red-600 font-medium">Este serviço NÃO inclui consultoria respiratória.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Garantia Estendida',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">UPGRADES</p>
          <ul className="space-y-1">
            <li>Upgrade de Básico para Avançado: $750,00</li>
            <li>Upgrade de Básico para Profissional: $1.500</li>
            <li>Upgrade de Avançado para Profissional: $750,00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Pacote de Cinco: $295,00 ($59,00 cada)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">GARANTIA ESTENDIDA</p> */}
          <ul className="space-y-1">
            <li>Deve ser comprada junto com o CapnoGO™</li>
            <li>Dois anos, $145,00</li>
            <li>Danos acidentais</li>
            <li>Não inclui o CapnoSensor™ descartável</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default ptBR
