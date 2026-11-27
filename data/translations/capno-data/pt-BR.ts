import type { CapnoDataTranslation } from '@/lib/capno-data'

// Brazilian Portuguese translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const ptBR: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Módulo de Recursos Avançados',
      tagline: 'Inclui muitos recursos úteis, incluindo o tethering com outros usuários.',
      paragraphs: [
        'Além dos recursos padrão do Módulo Basic, o Módulo de Recursos Avançados oferece diversos recursos de software adicionais, incluindo a adição de gráficos históricos às telas de sinal ao vivo (ex.: respirações por minuto e índice de capnia), a sobreposição de vários sinais no mesmo gráfico (ex.: PCO₂ com HRV), biofeedback de PetCO₂ arterial estimada (PaCO₂), opções alternativas de biofeedback visual (mudanças de cor do sinal e do fundo), criação/salvamento de sequências de tarefas automatizadas (ex.: linha de base, estressor, recuperação), múltiplos indicadores digitais de médias ou medianas acima dos gráficos ao vivo (a Barra de Nome), apresentação digital de valores de sinal relacionados acima dos gráficos ao vivo, ex.: respirações por minuto (a Barra Corolário), uma opção de "limpar tela", unidades de medida de sinal alternativas (mmHg, kPa, %), posicionamento do eixo Y (à esquerda ou à direita de um gráfico), exibição de linhas de grade nos gráficos (SIM/NÃO), opções de exibição de sinal (ex.: linhas, barras), atribuição de cor ao sinal, controle de ocultação de sinal (ON, OFF), opções de exibição de limiares (ex.: cores e fundo), salvamento de opções alternativas de tela inicial padrão, e tethering com outros proprietários de CapnoGO™, ou seja, salvar dados provenientes dos instrumentos dos clientes nas contas Cloud do profissional.',
      ],
      requires: 'Tethering significa vincular seu CapnoGO™ ao CapnoGO™ de outra pessoa. Requer o Módulo Clients.',
    },
    cellphone: {
      name: 'Módulo de Celular',
      tagline: 'Pratique CapnoLearning em qualquer lugar.',
      paragraphs: [
        'Muitos usuários preferem trabalhar em tablets e celulares em vez de computadores. Trabalhar em um computador também pode ser inconveniente ou até impossível. O aplicativo para celular funciona tanto com Android quanto com iPhone e pode ser baixado na Apple App Store ou na Play Store. Os dados são armazenados no Módulo Reports ou no Módulo Management.',
        'O monitoramento em tempo real, o biofeedback e o registro de dados do Módulo de Celular incluem PCO₂ bruta (capnograma), PetCO₂, índice de capnia, respirações por minuto, e fisiologia de SpO₂ e HRV de terceiros (§somente com o Módulo HRV§).',
        'Os recursos do aplicativo incluem treinamento com modelos respiratórios, protocolos de teste (ex.: frequências respiratórias), opções de desafio de tarefas, anotações de texto e áudio, captura de tela (screenshots), controles de sinal e limiar (ex.: função de congelar), configurações de feedback verbal, indicadores digitais (ex.: SpO₂), seleção de Client e Trainer (somente com os Módulos Clients e Trainers), e função de upload de dados a partir do CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Módulo Clients',
      tagline: 'Colete dados de clientes, anotações de texto, notas de áudio e capturas de tela. Gere relatórios.',
      paragraphs: [
        'Os profissionais que oferecem serviços de avaliação e aprendizado respiratório vão necessariamente querer coletar dados de sessão e gerar relatórios de sessão para clientes específicos, ou no caso de outros usuários — família, amigos e colegas. Este Módulo oferece essa capacidade. Sem ele, você só pode registrar dados e salvar informações sob um único nome (Self). Você pode criar e editar Perfis de Client e salvar dados brutos, notas de sessão, capturas de tela e notas de áudio no seu Módulo Reports da CapnoDatabase™. Você pode selecionar um Client existente ou criar um novo antes ou depois de acessar as telas ao vivo. Você também pode fornecer ao seu Client um acesso próprio ao banco de dados para visualizar seus próprios dados e relatórios.',
      ],
    },
    basic: {
      name: 'Módulo de Computador',
      tagline: 'Inclui software para PC e Apple e vem incluído em todos os CapnoSystem.',
      paragraphs: [
        'O Módulo Basic inclui protocolos de teste respiratório, desafios de tarefas, telas de sinal e histórico ao vivo, ferramentas de gerenciamento de exibição, ferramentas de gerenciamento de tela, ferramentas de gerenciamento de sinal, treinamento com modelos respiratórios, telas de treinamento de biofeedback, captura de imagens de tela e gráfico (screenshots), anotações de texto durante a sessão ao vivo, anotações de áudio durante a sessão ao vivo, salvamento de notas e capturas em uma pasta da área de trabalho (independentemente do registro de dados), feedback auditivo, feedback verbal, monitoramento em segundo plano (ex.: enquanto você trabalha no computador), gerenciamento de limiares de sinal, anotação de gráficos ao vivo, integração com sensores SpO₂ Bluetooth de terceiros, criação de múltiplos registros de dados dentro de sessões gravadas, e diversos recursos de tela e exibição, como congelar sinal, eixo X em tempo absoluto vs. tempo do relógio, ajuste do tamanho da fonte, e alternância entre PetCO₂ e PaCO₂ estimada.',
      ],
    },
    esports: {
      name: 'Módulo E-sports',
      tagline: 'Monitore a respiração (CO₂) em momentos de falha e sucesso enquanto joga.\nRegistre o tempo de reação, o tempo de atenção e a precisão.',
      paragraphs: [
        'O Módulo integra o CapnoLearning® com jogos profissionais de E-sports, incluindo League of Legends, Counter-Strike 2 e Dota 2. O Módulo monitora o CO₂ em tempo real durante o jogo e identifica hábitos respiratórios desencadeados por eventos específicos (ex.: a perda de pontos) que comprometem seriamente a respiração — ou seja, a hiperventilação que resulta em hipocapnia.',
        'Especificamente, ele mede os efeitos da hipocapnia no tempo de reação, no tempo de atenção e na precisão em pontos críticos das partidas. Em seguida, fornece aos jogadores ferramentas e práticas automatizadas para aprenderem a se desvincular de hábitos disfuncionais, desativar os gatilhos dos hábitos e estabelecer novos hábitos que otimizem a respiração e melhorem o desempenho.',
        'Além das medições de desempenho listadas acima, também pode melhorar a memória de curto prazo e a tomada de decisões estratégicas, além de reduzir a ansiedade de desempenho e outras emoções comprometedoras, ex.: raiva desencadeada pela hipocapnia.',
      ],
      requires: 'OBSERVAÇÃO: O Sistema CapnoGO™ E-sports também inclui uma versão bloqueada do Módulo Basic; o uso de Módulos adicionais requer a compra da versão desbloqueada do Módulo Basic (US$ 250,00).',
    },
    groupwork: {
      name: 'Módulo Groupwork',
      tagline: 'Trabalhe simultaneamente com até seis instrumentos CapnoGO,\nincluindo HRV, em ambientes de workshop.',
      paragraphs: [
        'Muitos profissionais trabalham com clientes em contextos de grupo. Em alguns grupos, os membros compartilham sua fisiologia respiratória pessoal entre si e aprendem uns com os outros sob a orientação de um profissional, ex.: gestantes. Em outros grupos, os profissionais monitoram a fisiologia dos membros enquanto enfrentam o mesmo desafio ou realizam a mesma atividade, ex.: socorristas e atletas. Este módulo oferece suporte à observação ao vivo do comportamento respiratório e do HRV para até seis indivíduos de cada vez. Relatórios exclusivos de trabalho em grupo, incluindo relatórios digitais e gráficos, ficam então disponíveis na CapnoDatabase™ (Módulo Management).',
      ],
      requires: 'Este Módulo requer os Módulos Clients e Management.',
    },
    hrv: {
      name: 'Módulo HRV',
      tagline: 'Conecte seu CapnoSoftware e o Módulo de Celular a dispositivos HRV de terceiros.\nIntegre o HRV ao vivo com a fisiologia respiratória ao vivo e relatórios de dados.',
      paragraphs: [
        'Pessoas em todo o mundo fazem treinamento de HRV, do qual o treinamento respiratório é um componente importante, para o gerenciamento do estresse e das emoções. O Módulo HRV importa dados de ECG ou PPG de fabricantes de sensores Bluetooth de terceiros, ex.: a faixa Polar (disponível na Amazon), e expande a capacidade do CapnoSoftware™ para incluir treinamento abrangente de biofeedback de HRV em combinação com o CapnoLearning®.',
        'Ele integra aplicações pessoais e profissionais do treinamento de HRV com o monitoramento de PCO₂ em computadores, tablets e celulares. Os gráficos incluem a frequência cardíaca batimento a batimento em tempo real, a amplitude da arritmia sinusal respiratória (RSA), históricos de sinal (transmissão ao vivo de médias ou medianas), tempos de intervalo R-R (taquigrama), gráficos FFT (análise espectral), bandas de frequência individuais (VLF, LF e HF), e índices de ativação, tônus parassimpático e reserva parassimpática.',
        'As telas incluem múltiplos gráficos desses mesmos sinais junto com a fisiologia respiratória, ex.: PCO₂ bruta e PetCO₂. O aplicativo do Módulo de Celular fornece uma versão simplificada do que foi descrito acima.',
      ],
      requires: 'Este Módulo requer dispositivos Bluetooth HRV de terceiros, ex.: a faixa Polar (H9 e H10).',
    },
    management: {
      name: 'Módulo Management',
      tagline: 'Oferece funções abrangentes de gestão da prática\npara a oferta de serviços respiratórios.',
      paragraphs: [
        'O Módulo Management substitui o Módulo Reports e, combinado com os Módulos Clients, Trainers e Groupwork, proporciona uma gestão abrangente de pessoas, atividades e dados, incluindo clientes, sessões, múltiplos trainers, múltiplos instrumentos, trabalho em grupo, acompanhamento em campo, aluguel de instrumentos, tethering com instrumentos independentes, formulários e seu preenchimento, montagem automatizada de relatórios e atribuição de tarefas.',
        'Os trainers colegas têm seus próprios acessos e podem acompanhar seus próprios clientes, que também podem fazer login para visualizar seus dados de sessão, relatórios do profissional e formulários preenchidos. O ADMIN (proprietário) pode acompanhar todos os trainers, instrumentos, clientes e sessões. Este Módulo é acessível tanto pelo CapnoSoftware™ de computador quanto pelo aplicativo de Celular.',
        'Há diversos relatórios de sessão pré-configurados para escolher, tanto individuais quanto em grupo, que podem ser reconfigurados e salvos. Os profissionais podem escolher registros específicos e montá-los automaticamente em um único relatório abrangente, ex.: notas de sessão e de relatório, capturas de sessão e de relatório, formulários preenchidos, dados numéricos, gráficos e anotações. As ferramentas de criação de relatórios da CapnoDatabase™ na Cloud também podem ser usadas para criar os mesmos relatórios com dados localizados offline em um computador, em vez de na conta Cloud.',
      ],
    },
    muscles: {
      name: 'Módulo de Músculos (EMG)',
      tagline: 'Integre o CapnoSoftware com sensores EMG Bluetooth de terceiros.\nObserve a atividade muscular ao vivo durante o CapnoLearning.',
      paragraphs: [
        'A maioria dos profissionais de biofeedback inclui treinamento de biofeedback muscular (EMG, eletromiográfico) ao realizar biofeedback respiratório com seus clientes. Este Módulo importa até quatro sinais EMG simultaneamente de fabricantes de sensores EMG Bluetooth de terceiros.',
        'Este Módulo expande a capacidade do CapnoSoftware™ para incluir treinamento de biofeedback EMG multicanal, combinado com a fisiologia respiratória do CapnoGO™ e a fisiologia HRV do Módulo HRV (se presente). Ele fornece telas de feedback EMG com múltiplos gráficos, gráficos de histórico EMG e gráficos de treinamento EMG esquerda-direita. O Módulo também expande a CapnoDatabase™ para incluir relatórios de dados EMG em combinação com a fisiologia respiratória (e HRV, se presente).',
      ],
      requires: 'Os sensores EMG devem ser adquiridos diretamente do fabricante, ex.: ANR em www.anrcorp.com.',
    },
    practicums: {
      name: 'Módulo Practicums',
      tagline: 'Os exercícios práticos apresentados no livro CapnoLearning são automatizados\npara o aprendizado pessoal e tarefas atribuídas aos clientes.',
      paragraphs: [
        'O livro CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) descreve 14 exercícios práticos, tanto para a avaliação de hábitos respiratórios pessoais quanto de clientes, e para o CapnoLearning®. O Módulo Practicums traz versões automatizadas dos 14 exercícios práticos para o CapnoSoftware™, junto com instruções automatizadas passo a passo e questionários pós-exercício. Como os dados dos exercícios e dos questionários são coletados ao longo de sessões repetidas, o progresso (ou sua ausência) é apresentado em formatos digitais e gráficos.',
        'Os relatórios podem ser acessados tanto no próprio software do computador quanto nos Módulos Reports e Management da CapnoDatabase™.',
      ],
    },
    reports: {
      name: 'Módulo Reports',
      tagline: 'Fornece relatórios em PDF para todos os CapnoSystem.\nSe presente, o Módulo Management substitui o Módulo Reports.',
      paragraphs: [
        'O Módulo Reports inclui relatórios pré-configurados que podem ser personalizados, salvos como arquivos PDF e impressos; acesso a notas de sessão, notas de áudio, capturas de tela e gravações do Zoom; diversos controles de gráfico (ex.: anotação, rolagem, zoom), visualização e impressão de tabelas de dados numéricos, vinculação de gráficos, visualização de múltiplos registros de dados dentro de sessões específicas e reprodução de sinal ao vivo; e a criação de notas de relatório e capturas de dados gravados para incluir nos relatórios PDF. Este Módulo é acessível tanto pelo CapnoSoftware™ de computador quanto pelo aplicativo de celular.',
      ],
    },
    trainers: {
      name: 'Módulo Trainers',
      tagline: 'Associe profissionais e seus clientes,\nque passam a fazer parte do seu CapnoSystem.',
      paragraphs: [
        'Muitos profissionais trabalham com colegas da mesma organização que podem estar usando o mesmo instrumento CapnoGO™ ou instrumentos adicionais pertencentes à mesma organização.',
        'Este Módulo fornece a vários profissionais (Trainers) seu próprio login na mesma conta ADMIN (proprietário) para trabalhar com seus próprios clientes. Isso torna possível acompanhar e revisar o trabalho dos profissionais colegas (trainers) com seus clientes, conforme necessário/desejado pelo ADMIN.',
      ],
      requires: 'O Módulo Trainers requer tanto o Módulo Clients quanto o Módulo Management.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Para quem se interessa pela própria respiração\nautoconsciência, autoexploração e autorregulação respiratória.',
      includes: [
        'CapnoHeadset™ com um CapnoSensor™',
        'CapnoSoftware™, Módulo de Computador (software Apple e/ou PC)',
        'CapnoDatabase™, Módulo Reports (com conta Cloud)',
        'Um ano grátis de Assinatura de Software e Cloud (US$ 60,00 depois)',
      ],
      subscriptions: ['Assinatura anual de Software e Cloud: US$ 60,00 (primeiro ano grátis)'],
    },
    esports: {
      subtitle: 'Para gamers profissionais e sérios\nMelhoria de desempenho - físico, cognitivo e emocional.',
      includes: [
        'CapnoHeadset™ com um CapnoSensor™',
        'CapnoSoftware™, Módulo de Aplicativo E-sports (software Apple e/ou PC)',
        'CapnoDatabase™, Módulo Reports (Conta Cloud)',
        'Um ano grátis de Assinatura de Software e Cloud (US$ 60,00 depois)',
      ],
      subscriptions: ['Assinatura anual de Software e Cloud: US$ 60,00 (primeiro ano grátis)'],
      note: 'OBSERVAÇÃO: os clientes E-sports que comprarem módulos adicionais também devem comprar o Módulo Basic desbloqueado.',
    },
    advanced: {
      name: 'CapnoGO™ Sistema Avançado',
      subtitle: 'Para profissionais independentes que oferecem \nserviços de aprendizado respiratório a clientes.',
      includes: [
        'CapnoGO Basic com quatro Módulos adicionais:',
        '— Módulo de Recursos Avançados (grátis)',
        '— Módulo de Celular',
        '— Módulo Clients',
        '— Módulo Practicums',
      ],
      subscriptions: ['Assinatura anual de Software e Cloud: US$ 60,00 (primeiro ano grátis)'],
    },
    professional: {
      name: 'CapnoGO™ Sistema Profissional',
      subtitle: 'Para empresas que oferecem serviços de aprendizado respiratório, \ngerenciando pessoas, atividades e tecnologia.',
      includes: [
        'CapnoGO Basic com sete Módulos e serviços adicionais:',
        '— Módulo de Recursos Avançados (grátis)',
        '— Módulo de Celular',
        '— Módulo Clients',
        '— Módulo HRV',
        '— Módulo Practicums',
        '— Módulo Management (Banco de Dados)',
        '— Módulo Trainers',
        '— Garantia Estendida (dois anos e danos acidentais)',
      ],
      subscriptions: [
        'Assinatura anual de Software e Cloud: US$ 60,00 (primeiro ano grátis)',
        'Um ano grátis de Suporte Técnico ao Vivo — quatro atendimentos (US$ 195,00 depois)',
      ],
    },
    group: {
      name: 'CapnoGO™ Sistema de Grupo',
      subtitle: 'Para a observação simultânea da fisiologia respiratória\nem vários participantes durante interações em grupo.',
      includes: [
        'Cada instrumento inclui:',
        'CapnoHeadset™ com um CapnoSensor™',
        'CapnoSoftware™, Módulo de Computador + CapnoDatabase™ Módulo Reports',
        'Quatro Módulos adicionais, um deles grátis:',
        '— Módulo de Recursos Avançados (grátis)',
        '— Módulo Clients',
        '— Módulo Group',
        '— Módulo Management',
      ],
      subscriptions: [
        'Assinatura anual de Software e Cloud: US$ 60,00 por instrumento (primeiro ano grátis)',
        'De 2 a 6 instrumentos CapnoGO',
        'De 2 a 6 sensores Bluetooth HRV (com o Módulo HRV)',
      ],
    },
  },
  professionalCriteria: [
    'Um sistema abrangente para gerenciar serviços respiratórios parece ideal para nós.',
    'Planejamos usar múltiplos instrumentos em nosso negócio, ex.: em uma academia.',
    'Mais de um profissional vai usar o CapnoGO™.',
    'Planejamos coletar dados em campo, não apenas no local.',
    'Os clientes vão precisar de acessos próprios para ver seus dados e relatórios.',
    'Planejamos alugar instrumentos CapnoGO™ para clientes.',
    'Personalizar e automatizar relatórios de dados é importante para nós.',
    'É essencial conseguirmos criar relatórios de dados offline, não apenas na Cloud.',
    'Formulários de entrevista integrados para clientes e trainers seriam úteis para nós.',
    'Vamos usar o CapnoGO™ para fins de pesquisa.',
    'O trabalho multimodal, ou seja, EMG e HRV, é essencial para nossos serviços.',
    'O trabalho em grupo com múltiplos clientes e instrumentos se encaixa no nosso modelo de serviço.',
  ],
}

export default ptBR
