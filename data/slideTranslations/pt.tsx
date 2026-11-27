import type { SlideData } from '../slides'

// European Portuguese slide translations. Only slide ids present here
// override the English base — see getSlides() in data/slides.tsx.
const pt: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>O <strong className="text-brand">CapnoHeadset™</strong> tem um design apelativo. É um dispositivo de aprendizagem de desempenho que parece e funciona como tal. É leve (28 g) e confortável. Assenta sobre as orelhas e envolve a parte posterior da cabeça.</p>
        <p>Liga-se ao seu prático <strong className="text-brand">CapnoSensor™</strong> (um microssensor de CO₂ com microeletrónica) que se prende confortavelmente ao nariz. Em conjunto, transmitem dados em tempo real para visualização e análise imediata em computadores, tablets e telemóveis, e <em><strong>recolhem e guardam dados independentemente de dispositivos externos para carregamento posterior.</strong></em> Este CapnoSensor™ liga-se ao CapnoHeadset™ através de um fio plano estreito, flexível e translúcido por magnetismo, sendo substituível, quando necessário ou desejado, em segundos.</p>
        <p>Não existem consumíveis (por exemplo, cânulas), embora possa substituir os CapnoSensor™ por qualquer motivo e a qualquer momento, por exemplo, atribuindo-os a pessoas específicas. Estes sensores não requerem calibração manual do zero. Água e partículas nunca são um problema. A calibração de CO₂ não é necessária; em caso de dúvida, basta substituir o CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>O CapnoSoftware™ funciona em computadores PC e Apple. O seu Módulo App funciona em telemóveis (Android e iPhone) e tablets (incluindo iPads).</p>
        <p>Como descrito noutro local, o CapnoSoftware é modular. É composto por <strong className="text-brand">MÓDULOS</strong> de aplicação de software que compõem sistemas de aprendizagem respiratória, os <strong className="text-brand">CapnoSystems</strong>, que os utilizadores podem personalizar ou adquirir em configurações recomendadas de acordo com as suas preferências.</p>
        <p>Inclui numerosos ecrãs de feedback imediato e em tempo real da fisiologia respiratória, incluindo PCO₂ bruto, gráfico de capnograma, CO₂ no final da expiração (PetCO₂), frequência respiratória, índice de capnia (índice de défice de CO₂), ofegação, apneia voluntária e respirações abortadas.</p>
        <p><em><strong>Gere até seis CapnoHeadset™ e dispositivos HRV independentes simultaneamente</strong></em> para trabalho em grupo (com o Módulo Groupwork).</p>
        <p><em><strong>Liga-se automaticamente a dispositivos Bluetooth vestíveis de terceiros para HRV, EMG e SpO₂</strong></em>, e depois exibe, integra e regista os seus sinais em conjunto com dados respiratórios CapnoGO™ em direto e gravados.</p>
        <p><strong>AJUDA:</strong> Leia <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), veja os numerosos vídeo-tutoriais disponíveis no software, estude o manual detalhado, peça à nossa IA respostas sobre o funcionamento e as funcionalidades do software, e subscreva os nossos serviços de apoio ao software com consultoria em direto.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>O CapnoDatabase™ é composto por dois sistemas de base de dados na Cloud abrangentes e em conformidade com a HIPAA (mutuamente exclusivos):</p>
        <p><strong>(1) o Módulo Report básico, para:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>visualizar relatórios de dados</li>
          <li>editar relatórios de dados</li>
          <li>descarregar relatórios</li>
          <li>imprimir relatórios de dados</li>
        </ul>
        <p><strong>(2) o Módulo Management abrangente, para:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>criar, visualizar, descarregar, compilar e imprimir relatórios</li>
          <li>gerir e acompanhar múltiplos Trainers e os seus Clients</li>
          <li>acompanhar múltiplos instrumentos e detalhes do negócio de aluguer</li>
          <li>relatórios de dados de trabalho em grupo</li>
          <li>preencher, guardar, carregar, descarregar e imprimir formulários de sessão</li>
          <li>início de sessão CLIENT independente para aceder a dados, relatórios e formulários</li>
          <li>início de sessão TRAINER independente para aceder a dados, relatórios e formulários</li>
          <li>ferramentas de análise de dados e criação de relatórios offline</li>
          <li>numerosas funcionalidades de edição de relatórios de dados</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Módulo Básico',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Inclui software para PC e Apple e vem com todos os CapnoSystems.</p>
        <p>O Módulo Básico inclui protocolos de teste respiratório, desafios de tarefas, visualizações de sinal e histórico em direto, ferramentas de gestão de visualização, ferramentas de gestão de ecrã, ferramentas de gestão de sinal, treino com modelos de respiração, ecrãs de treino de biofeedback, captura de imagens de ecrã e gráficos (instantâneos), tomada de notas de texto em sessão ao vivo, tomada de notas de áudio em sessão ao vivo, guardar notas e instantâneos numa pasta do ambiente de trabalho (independentemente do registo de dados), feedback auditivo, feedback verbal, monitorização em segundo plano (por exemplo, enquanto trabalha no computador), gestão de limiares de sinal, anotação gráfica ao vivo, integração de sensores Bluetooth SpO₂ de terceiros, criação de múltiplos registos de dados dentro de sessões gravadas, e numerosas funcionalidades de ecrã e visualização, como congelar sinal, eixo X em tempo absoluto vs. tempo do relógio, ajuste do tamanho da fonte, e alternância entre PetCO₂ e PaCO₂ estimado.</p>
      </div>
    ),
  },
  13: {
    title: 'Módulo de Funcionalidades Avançadas',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Inclui muitas funcionalidades úteis, incluindo tethering com outros utilizadores.</p>
        <p>Além das funcionalidades padrão do Módulo Básico, o Módulo de Funcionalidades Avançadas oferece numerosas funcionalidades de software adicionais, incluindo a adição de gráficos históricos aos ecrãs de sinal ao vivo (por exemplo, respirações por minuto e índice de capnia), sobreposição de múltiplos sinais no mesmo gráfico (por exemplo, PCO₂ com HRV), biofeedback de PetCO₂ arterial estimado (PaCO₂), opções alternativas de biofeedback visual (mudanças de cor do sinal e fundo), criação/gravação de sequências de tarefas automatizadas (por exemplo, linha de base, fator de stress, recuperação), múltiplos ecrãs digitais de médias ou medianas sobre os gráficos ao vivo (a Barra de Nome), apresentação digital de valores de sinal relacionados sobre os gráficos ao vivo, por exemplo, respirações por minuto (a Barra Corolário), uma opção de "limpar ecrã", alternativas de unidade de medida de sinal (mmHg, kPa, %), posicionamento do eixo Y (à esquerda ou à direita do gráfico), apresentação de linhas de grelha nos gráficos (SIM/NÃO), opções de visualização de sinal (por exemplo, linhas, barras), atribuição de cor ao sinal, controlo de ocultação de sinal (ON, OFF), opções de visualização de limiares (por exemplo, cores e fundo), gravação de opções predefinidas alternativas de ecrã inicial, <strong>e tethering com outros proprietários de CapnoGO™</strong>, ou seja, guardar dados provenientes dos instrumentos dos clientes nas contas na Cloud do profissional.</p>
        <p className="italic font-semibold">Tethering significa ligar o seu CapnoGO™ ao CapnoGO™ de outra pessoa. Requer o Módulo Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'Módulo de Telemóvel',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Pratique CapnoLearning em qualquer lugar.</p>
        <p>Existem muitos utilizadores que preferem trabalhar nos seus tablets e telemóveis em vez de nos seus computadores. Trabalhar num computador também pode ser inconveniente ou mesmo impossível. A aplicação para telemóvel funciona tanto com Android como com iPhone e pode ser descarregada da Apple App Store ou da Play Store. Os dados são armazenados no Módulo Report ou no Módulo Management.</p>
        <p>A monitorização em tempo real, o biofeedback e o registo de dados do Módulo de Telemóvel incluem PCO₂ bruto (capnograma), PetCO₂, índice de capnia, respirações por minuto, e fisiologia SpO₂ e HRV de terceiros <b>(apenas com o Módulo HRV)</b>.
        </p>
        <p>
           As funcionalidades da aplicação incluem treino com modelos de respiração, protocolos de teste (por exemplo, frequências respiratórias), opções de desafio de tarefas, tomada de notas de texto e áudio, captura de ecrã (instantâneos), controlos de sinal e limiar (por exemplo, função de congelar), definições de feedback verbal, leituras digitais (por exemplo, SpO₂), seleção de Client e Trainer (apenas com os Módulos Clients e Trainers), e função de carregamento de dados a partir do CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Módulo Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Recolha dados de clientes, notas de texto, notas de áudio e instantâneos. Crie relatórios.</p>
        <p>Os profissionais que prestam serviços de avaliação e aprendizagem respiratória irão necessariamente querer recolher dados de sessão e gerar relatórios de sessão para clientes específicos, ou, no caso de outros utilizadores, para familiares, amigos e colegas. Este Módulo fornece essa capacidade. Sem ele, só pode registar dados e guardar informação sob um único nome (Self).</p>
        <p>Pode criar e editar Perfis de Client e guardar dados brutos, notas de sessão, instantâneos de ecrã e notas de áudio no seu Módulo Report do CapnoDatabase™. Pode selecionar um Client existente ou criar um novo antes ou depois de entrar nos ecrãs ao vivo. Também pode fornecer ao seu Client um início de sessão exclusivo da base de dados para que este visualize os seus próprios dados e relatórios.</p>
      </div>
    ),
  },
  16: {
    title: 'Módulo E-sports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Monitorize a respiração (CO₂) em momentos de fracasso e sucesso enquanto joga. Registe o tempo de reação, o tempo de atenção e a precisão.</p>
        <p>O Módulo integra o CapnoLearning® com jogos profissionais de E-sports, incluindo <em>League of Legends</em>, <em>Counter-Strike 2</em> e <em>Dota 2</em>. O Módulo monitoriza o CO₂ em tempo real durante o jogo e identifica hábitos respiratórios desencadeados por eventos específicos (por exemplo, a perda de pontos) que comprometem seriamente a respiração — ou seja, a hiperventilação que resulta em hipocapnia.</p>
        <p>Especificamente, mede os efeitos da hipocapnia no tempo de reação, no tempo de atenção e na precisão em pontos críticos dos jogos. Fornece então aos jogadores ferramentas e práticas automatizadas para aprenderem a desativar hábitos disfuncionais, desativar os gatilhos do hábito, e estabelecer novos hábitos que otimizem a respiração e melhorem o desempenho.</p>
        <p>Além das medições de desempenho listadas acima, pode também melhorar a memória de curto prazo e a tomada de decisão estratégica, bem como reduzir a ansiedade de desempenho e outras emoções comprometedoras, por exemplo, a raiva desencadeada pela hipocapnia.</p>
        <p className="font-semibold italic text-gray-600">NOTA: O Sistema CapnoGO™ E-sports também inclui uma versão bloqueada do Módulo Básico; a utilização de Módulos adicionais requer a compra da versão desbloqueada do Módulo Básico (250,00 $).</p>
      </div>
    ),
  },
  17: {
    title: 'Módulo Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Trabalhe simultaneamente com até seis instrumentos CapnoGO, incluindo HRV, em ambientes de workshop.</p>
        <p>Muitos profissionais trabalham com clientes em ambientes de grupo. Em alguns grupos, os membros partilham a sua fisiologia respiratória pessoal entre si e aprendem uns com os outros sob a orientação de um profissional, por exemplo, mulheres grávidas. Noutros grupos, os profissionais monitorizam a fisiologia dos seus membros enquanto enfrentam o mesmo desafio ou realizam a mesma atividade, por exemplo, socorristas e atletas. Este módulo permite a observação ao vivo do comportamento respiratório e da HRV de até seis sujeitos de cada vez. Relatórios exclusivos de trabalho em grupo, tanto digitais como gráficos, ficam então disponíveis no CapnoDatabase™ (Módulo Management).</p>
        <p className="italic font-semibold">Este Módulo requer os Módulos Clients e Management.</p>
      </div>
    ),
  },
  18: {
    title: 'Módulo HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Ligue o seu CapnoSoftware e o Módulo de Telemóvel a dispositivos HRV de terceiros. Integre HRV em direto com fisiologia respiratória em direto e relatórios de dados.</p>
        <p>Pessoas em todo o mundo fazem treino de HRV, do qual o treino respiratório é uma parte importante, para a gestão do stress e das emoções. O Módulo HRV importa dados de ECG ou PPG de fabricantes de sensores Bluetooth de terceiros, por exemplo, a banda Polar (disponível na Amazon), e expande a capacidade do CapnoSoftware™ para incluir treino abrangente de biofeedback de HRV em combinação com o CapnoLearning®.</p>
        <p>Integra aplicações pessoais e profissionais do treino de HRV com a monitorização de PCO₂ em computadores, tablets e telemóveis. Os gráficos incluem frequência cardíaca batimento a batimento em tempo real, amplitude da arritmia sinusal respiratória (RSA), históricos de sinais (transmissão ao vivo de médias ou medianas), tempos de intervalo R-R (taquigrama), gráficos FFT (análise espectral), bandas de frequência individuais (VLF, LF e HF), e índices de ativação, tónus parassimpático e reserva parassimpática.</p>
        <p>Os ecrãs incluem múltiplos gráficos destes mesmos sinais em conjunto com a fisiologia respiratória, por exemplo, PCO₂ bruto e PetCO₂. A aplicação do Módulo de Telemóvel oferece uma versão simplificada da acima descrita.</p>
        <p className="italic font-semibold">Este Módulo requer dispositivos Bluetooth HRV de terceiros, por exemplo, a banda Polar (H9 e H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Módulo Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Oferece funções abrangentes de gestão de consultório para a prestação de serviços respiratórios.</p>
        <p>O Módulo Management substitui o Módulo Reports e, quando combinado com os Módulos Client, Trainer e Groupwork, proporciona uma gestão abrangente de pessoas, atividades e dados, incluindo clientes, sessões, múltiplos trainers, múltiplos instrumentos, trabalho em grupo, acompanhamento no terreno, aluguer de instrumentos, tethering a instrumentos independentes, formulários e o seu preenchimento, compilação automatizada de relatórios e atribuição de trabalhos de casa.</p>
        <p>Os trainers colegas têm os seus próprios inícios de sessão e podem acompanhar os seus próprios clientes, que também podem iniciar sessão para ver os seus próprios dados de sessão, relatórios do profissional e formulários preenchidos. O ADMIN (proprietário) pode acompanhar todos os trainers, instrumentos, clientes e sessões. Este Módulo é acessível tanto a partir do CapnoSoftware™ para computador como da aplicação para Telemóvel.</p>
        <p>Existem numerosos relatórios de sessão pré-configurados à escolha, tanto individuais como de grupo, que podem ser reconfigurados e guardados. Os profissionais podem escolher registos específicos e compilá-los automaticamente num único relatório abrangente, por exemplo, notas de sessão e de relatório, instantâneos de sessão e de relatório, formulários preenchidos, dados numéricos, gráficos e anotações.</p>
        <p>As ferramentas de criação de relatórios do CapnoDatabase™ na Cloud <strong>também podem ser utilizadas para criar os mesmos relatórios com dados localizados offline num computador</strong>, em vez de na conta na Cloud.</p>
      </div>
    ),
  },
  20: {
    title: 'Módulo de Músculos (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integre o CapnoSoftware com sensores EMG Bluetooth de terceiros. Observe a atividade muscular ao vivo durante o CapnoLearning.</p>
        <p>A maioria dos profissionais de biofeedback inclui treino de biofeedback muscular (EMG, eletromiográfico) enquanto realiza biofeedback respiratório com os seus clientes. Este Módulo importa até quatro sinais EMG simultaneamente de fabricantes de sensores EMG Bluetooth de terceiros.</p>
        <p>Este Módulo expande a capacidade do CapnoSoftware™ para incluir treino de biofeedback EMG multicanal, combinado com a fisiologia respiratória do CapnoGO™ e a fisiologia HRV do Módulo HRV (se presente). Fornece ecrãs de feedback EMG multigráfico, gráficos de histórico EMG e gráficos de treino EMG esquerda-direita. O Módulo também expande o CapnoDatabase™ para incluir relatórios de dados EMG em combinação com a fisiologia respiratória (e HRV, se presente).</p>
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
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">As práticas apresentadas no livro CapnoLearning são automatizadas para aprendizagem pessoal e trabalhos de casa dos clientes.</p>
        <p>O livro <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) descreve 14 práticas (practicums) para avaliação de hábitos respiratórios, tanto próprios como de clientes, e para o CapnoLearning®. O Módulo Practicums traz versões automatizadas das 14 práticas para o CapnoSoftware™, juntamente com instruções automatizadas passo a passo e questionários pós-prática. À medida que os dados tanto da prática como do questionário são recolhidos ao longo de sessões repetidas, o progresso (ou a sua ausência) é apresentado em formatos digitais e gráficos.</p>
        <p>Os relatórios podem ser acedidos tanto dentro do próprio software do computador como nos Módulos Report e Management do CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Módulo Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Fornece relatórios em PDF para todos os CapnoSystems. Se presente, o Módulo Management substitui o Módulo Reports.</p>
        <p>O Módulo Reports inclui relatórios pré-configurados que podem ser personalizados, guardados como ficheiros PDF e impressos; acesso a notas de sessão, notas de áudio, instantâneos e gravações Zoom; numerosos controlos de gráficos (por exemplo, anotação, deslocamento, zoom), visualização e impressão de tabelas de dados numéricos, ligação de gráficos, visualização de múltiplos registos de dados dentro de sessões específicas e reprodução de sinal ao vivo; e tomada de notas de relatório e instantâneos de dados gravados a incluir em relatórios PDF. Este Módulo é acessível tanto a partir do CapnoSoftware™ para computador como da aplicação para telemóvel.</p>
      </div>
    ),
  },
  23: {
    title: 'Módulo Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Associa profissionais e os seus clientes, que passam a fazer parte do seu CapnoSystem.</p>
        <p>Muitos profissionais trabalham com colegas da mesma organização que podem estar a utilizar o mesmo instrumento CapnoGO™ ou instrumentos adicionais propriedade da mesma organização.</p>
        <p>Este Módulo fornece a múltiplos profissionais (Trainers) o seu próprio início de sessão na mesma conta ADMIN (proprietário) para trabalhar com os seus próprios clientes. Isto torna possível acompanhar e rever o trabalho de profissionais colegas (trainers) com os seus clientes, conforme possa ser exigido/desejado pelo ADMIN.</p>
        <p className="italic font-semibold">O Módulo Trainers requer tanto o Módulo Clients como o Módulo Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para qualquer pessoa interessada na sua própria respiração<br />autoconsciência, autoexploração e autorregulação respiratória</p>
        <div>
          <p className="font-bold underline mb-2">INCLUI:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ com um CapnoSensor™</li>
            <li>CapnoSoftware™, Módulo Computer (software Apple e/ou PC)</li>
            <li>CapnoDatabase™, Módulo Report (com conta na Cloud)</li>
            <li>Um ano gratuito de Subscrição de Software e Cloud</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preço: $995,00</p> */}
          <p className="text-gray-500 text-xs">Subscrição anual de Software e Cloud: $60,00 (primeiro ano gratuito)</p>
          <p className="text-gray-500 text-xs">(revisões, atualizações, conta na Cloud)</p>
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
            <li>CapnoSoftware™, Módulo de Aplicação E-sports (software Apple e/ou PC)</li>
            <li>CapnoDatabase™, Módulo Report (conta na Cloud)</li>
            <li>Um ano gratuito de Subscrição de Software e Cloud</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">NOTA: os clientes E-sports que comprem módulos adicionais também devem comprar o Módulo Básico desbloqueado.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preço: $995,00</p> */}
          <p className="text-gray-500 text-xs">Subscrição anual de Software e Cloud: $60,00 (primeiro ano gratuito)</p>
          <p className="text-gray-500 text-xs">(revisões, atualizações, conta na Cloud)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Sistema Avançado',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para profissionais independentes que prestam<br />serviços de aprendizagem respiratória aos seus clientes</p>
        <div>
          <p className="font-bold underline mb-2">INCLUI:</p>
          <p>CapnoGO Basic com</p>
          <p className="font-bold italic mt-1">Quatro Módulos adicionais</p>
          <ul className="space-y-1 mt-1">
            <li>Módulo de Funcionalidades Avançadas (gratuito)</li>
            <li>Módulo de Telemóvel</li>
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
        <p className="italic font-semibold text-center">para empresas que oferecem serviços de aprendizagem respiratória,<br />gerindo pessoas, atividades e tecnologia</p>
        <div>
          <p className="font-bold underline mb-2">INCLUI:</p>
          <p>CapnoGO Basic com</p>
          <p className="font-bold italic mt-1">SETE Módulos adicionais com serviços adicionais</p>
          <ul className="space-y-1 mt-1">
            <li>Módulo de Funcionalidades Avançadas (gratuito)</li>
            <li>Módulo de Telemóvel</li>
            <li>Módulo Clients</li>
            <li>Módulo HRV</li>
            <li>Módulo Practicums</li>
            <li>Módulo Management (Base de Dados)</li>
            <li>Módulo Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Garantia Alargada (dois anos e danos acidentais)</li>
            <li>Um ano gratuito de Suporte Técnico em Direto - quatro consultas ($195,00 depois)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preço: $2.495,00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Que CapnoSystem™ — Advanced ou Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>O CapnoSystem™ Professional destina-se a profissionais, trainers e consultores que prestam serviços respiratórios como parte integrante dos seus negócios, por exemplo, consultoria de desempenho. Se <strong>qualquer número</strong> das seguintes características/funções lhe parecer verdadeiro, recomendamos um CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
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
    title: 'CapnoGO™ Sistema de Grupo',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para observação simultânea da fisiologia respiratória<br />em múltiplos jogadores durante interações de grupo</p>
        <div>
          <p className="font-bold underline mb-2">INCLUI:</p>
          <p>CapnoGO Basic com</p>
          <p className="font-bold italic mt-1">Quatro Módulos adicionais</p>
          <ul className="space-y-1 mt-1">
            <li>Módulo de Funcionalidades Avançadas (gratuito)</li>
            <li>Módulo Clients</li>
            <li>Módulo Group</li>
            <li>Módulo Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preço: $1.745,00, por cada CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">por cada CapnoGO™</p>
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
        <p>O CapnoSensor é um microssensor descartável. Se o seu instrumento estiver fora de calibração ou o sinal de CO₂ não for lido corretamente, descarte o sensor e substitua-o por outro.</p>
        <p><strong>Uso pessoal:</strong> Pode utilizar um único sensor indefinidamente para uso pessoal. Pode limpar o sensor com álcool isopropílico a 70%. Utilize um frasco pulverizador para o fazer. Siga as instruções fornecidas com o CapnoSensor™.</p>
        <p><strong>Uso profissional:</strong> Atribua um CapnoSensor™ a um cliente. Certifique-se de que este compreende que é apenas para o seu próprio uso. Inclua o custo na sua tarifa, ou cobre-o separadamente. Entregue-o ou venda-o ao seu cliente. Escreva o seu nome no saco que vem com o CapnoSensor™. Pode utilizá-lo indefinidamente com o mesmo cliente. NÃO utilize o mesmo CapnoSensor™ com múltiplos clientes.</p>
        {/* <p className="font-semibold text-brand">Pode comprar pacotes de cinco CapnoSensor™ por $295,00.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Múltiplos Instrumentos',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Os Módulos de Aplicação são componentes de instrumentos específicos. Quando adquiridos, são atribuídos a CapnoHeadset™ específicos. Cada instrumento requer a sua própria configuração de Módulos.</p>
        <p><em><strong>Se decidir adquirir instrumentos adicionais</strong></em>, pode optar por configurar contas <strong>INDEPENDENTES</strong> para cada um deles <strong>OU</strong> incluí-los na <strong>MESMA</strong> conta. Se os incluir na mesma conta, os dados de todos são geridos em conjunto com as mesmas credenciais de início de sessão. Para configurar múltiplos sistemas dentro da mesma conta, configure cada instrumento CapnoGO com, pelo menos, os seguintes três Módulos: Funcionalidades Avançadas, Clients e Management.</p>
        <p>Se adicionar um Módulo HRV a um sistema CapnoGO, por exemplo, mas não aos outros, o trabalho com HRV só será possível utilizando esse instrumento. Ligar dois instrumentos CapnoGO™ configurados como Sistemas Avançados, por exemplo, requer a compra de dois Módulos Management, um para cada Sistema Avançado.</p>
      </div>
    ),
  },
  33: {
    title: 'Subscrições Anuais',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Subscrição de Software e Cloud: $60,00</p>
          <p className="italic mb-2">Inclui os seguintes serviços:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Suporte de IA</li>
            <li>Atualizações de software</li>
            <li>Revisões de software</li>
            <li>Conta na Cloud da Base de Dados</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Suporte Técnico em Direto: $195,00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Suporte de software e aplicação em direto mediante marcação</li>
            <li>Inclui quatro consultas</li>
            <li className="text-red-600 font-medium">Este serviço NÃO inclui consultoria respiratória.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Garantia Alargada',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">MELHORIAS</p>
          <ul className="space-y-1">
            <li>Melhoria de Básico para Avançado: $750,00</li>
            <li>Melhoria de Básico para Profissional: $1.500</li>
            <li>Melhoria de Avançado para Profissional: $750,00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Pacote de Cinco: $295,00 ($59,00 cada)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">GARANTIA ALARGADA</p> */}
          <ul className="space-y-1">
            <li>Deve ser adquirida com o CapnoGO™</li>
            <li>Dois anos, $145,00</li>
            <li>Danos acidentais</li>
            <li>Não inclui o CapnoSensor™ descartável</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default pt
