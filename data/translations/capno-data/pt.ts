import type { CapnoDataTranslation } from '@/lib/capno-data'

// European Portuguese translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const pt: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Módulo de Funcionalidades Avançadas',
      tagline: 'Inclui muitas funcionalidades úteis, incluindo o tethering com outros utilizadores.',
      paragraphs: [
        'Para além das funcionalidades padrão do Módulo Basic, o Módulo de Funcionalidades Avançadas oferece numerosas funcionalidades de software adicionais, incluindo a adição de gráficos históricos aos ecrãs de sinal em direto (por ex., respirações por minuto e índice de capnia), a sobreposição de vários sinais no mesmo gráfico (por ex., PCO₂ com HRV), biofeedback de PetCO₂ arterial estimada (PaCO₂), opções alternativas de biofeedback visual (alterações de cor do sinal e do fundo), a criação/gravação de sequências de tarefas automatizadas (por ex., linha de base, fator de stress, recuperação), múltiplos indicadores digitais de médias ou medianas acima dos gráficos em direto (a Barra de Nome), apresentação digital de valores de sinal relacionados acima dos gráficos em direto, por ex., respirações por minuto (a Barra Corolário), uma opção de "limpar ecrã", alternativas de unidades de medida do sinal (mmHg, kPa, %), posicionamento do eixo Y (à esquerda ou à direita de um gráfico), apresentação de linhas de grelha nos gráficos (SIM/NÃO), opções de visualização do sinal (por ex., linhas, barras), atribuição de cor ao sinal, controlo de ocultação do sinal (ON, OFF), opções de visualização de limiares (por ex., cores e fundo), gravação de opções alternativas de ecrã inicial predefinido, e tethering com outros proprietários de CapnoGO™, ou seja, guardar dados provenientes dos instrumentos dos clientes nas contas Cloud do profissional.',
      ],
      requires: 'Tethering significa ligar o seu CapnoGO™ ao CapnoGO™ de outra pessoa. Requer o Módulo Clients.',
    },
    cellphone: {
      name: 'Módulo de Telemóvel',
      tagline: 'Pratique CapnoLearning em qualquer lugar.',
      paragraphs: [
        'Muitos utilizadores preferem trabalhar em tablets e telemóveis em vez de computadores. Trabalhar num computador também pode ser inconveniente ou até impossível. A aplicação para telemóvel funciona tanto com Android como com iPhone e pode ser descarregada da Apple App Store ou da Play Store. Os dados são armazenados no Módulo Reports ou no Módulo Management.',
        'A monitorização em tempo real, o biofeedback e o registo de dados do Módulo de Telemóvel incluem PCO₂ bruta (capnograma), PetCO₂, índice de capnia, respirações por minuto, e fisiologia de SpO₂ e HRV de terceiros (§apenas com o Módulo HRV§).',
        'As funcionalidades da aplicação incluem treino com modelos respiratórios, protocolos de teste (por ex., frequências respiratórias), opções de desafio de tarefas, tomada de notas de texto e áudio, captura de ecrã (screenshots), controlos de sinal e limiar (por ex., função de congelar), configurações de feedback verbal, indicadores digitais (por ex., SpO₂), seleção de Client e Trainer (apenas com os Módulos Clients e Trainers), e função de carregamento de dados a partir do CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Módulo Clients',
      tagline: 'Recolha dados de clientes, notas de texto, notas áudio e capturas de ecrã. Elabore relatórios.',
      paragraphs: [
        'Os profissionais que oferecem serviços de avaliação e aprendizagem respiratória vão necessariamente querer recolher dados de sessão e gerar relatórios de sessão para clientes específicos, ou no caso de outros utilizadores — família, amigos e colegas. Este Módulo oferece essa capacidade. Sem ele, só é possível registar dados e guardar informações sob um único nome (Self). Pode criar e editar Perfis de Client e guardar dados brutos, notas de sessão, capturas de ecrã e notas áudio no seu Módulo Reports da CapnoDatabase™. Pode selecionar um Client existente ou criar um novo antes ou depois de aceder aos ecrãs em direto. Também pode fornecer ao seu Client um acesso próprio à base de dados para consultar os seus próprios dados e relatórios.',
      ],
    },
    basic: {
      name: 'Módulo de Computador',
      tagline: 'Inclui software para PC e Apple e vem incluído em todos os CapnoSystem.',
      paragraphs: [
        'O Módulo Basic inclui protocolos de teste respiratório, desafios de tarefas, ecrãs de sinal e histórico em direto, ferramentas de gestão de visualização, ferramentas de gestão de ecrã, ferramentas de gestão de sinal, treino com modelos respiratórios, ecrãs de treino de biofeedback, captura de imagens de ecrã e de gráficos (screenshots), tomada de notas de texto em sessão ao vivo, tomada de notas áudio em sessão ao vivo, gravação de notas e capturas numa pasta do ambiente de trabalho (independentemente do registo de dados), feedback auditivo, feedback verbal, monitorização em segundo plano (por ex., enquanto trabalha no computador), gestão de limiares de sinal, anotação de gráficos em direto, integração com sensores SpO₂ Bluetooth de terceiros, criação de vários registos de dados dentro de sessões gravadas, e numerosas funcionalidades de ecrã e visualização, como congelar sinal, eixo X em tempo absoluto vs. tempo de relógio, ajuste do tamanho da letra, e alternância entre PetCO₂ e PaCO₂ estimada.',
      ],
    },
    esports: {
      name: 'Módulo E-sports',
      tagline: 'Monitorize a respiração (CO₂) em momentos de falha e sucesso enquanto joga.\nRegiste o tempo de reação, o tempo de atenção e a precisão.',
      paragraphs: [
        'O Módulo integra o CapnoLearning® com jogos profissionais de E-sports, incluindo League of Legends, Counter-Strike 2 e Dota 2. O Módulo monitoriza o CO₂ em tempo real durante o jogo e identifica hábitos respiratórios desencadeados por eventos específicos (por ex., a perda de pontos) que comprometem seriamente a respiração — ou seja, a hiperventilação que resulta em hipocapnia.',
        'Especificamente, mede os efeitos da hipocapnia no tempo de reação, no tempo de atenção e na precisão em pontos críticos dos jogos. Depois, fornece aos jogadores ferramentas e exercícios automatizados para aprenderem a desativar hábitos disfuncionais, desativar os gatilhos dos hábitos e estabelecer novos hábitos que otimizem a respiração e melhorem o desempenho.',
        'Além das medições de desempenho listadas acima, também pode melhorar a memória a curto prazo e a tomada de decisões estratégicas, bem como reduzir a ansiedade de desempenho e outras emoções comprometedoras, por ex., a raiva desencadeada pela hipocapnia.',
      ],
      requires: 'NOTA: O Sistema CapnoGO™ E-sports também inclui uma versão bloqueada do Módulo Basic; a utilização de Módulos adicionais requer a compra da versão desbloqueada do Módulo Basic ($250,00).',
    },
    groupwork: {
      name: 'Módulo Groupwork',
      tagline: 'Trabalhe simultaneamente com até seis instrumentos CapnoGO,\nincluindo HRV, em ambientes de workshop.',
      paragraphs: [
        'Muitos profissionais trabalham com clientes em contextos de grupo. Em alguns grupos, os membros partilham a sua fisiologia respiratória pessoal entre si e aprendem uns com os outros sob a orientação de um profissional, por ex., mulheres grávidas. Noutros grupos, os profissionais monitorizam a fisiologia dos membros enquanto enfrentam o mesmo desafio ou realizam a mesma atividade, por ex., socorristas e atletas. Este módulo suporta a observação em direto do comportamento respiratório e do HRV para até seis sujeitos de cada vez. Relatórios exclusivos de trabalho em grupo, incluindo relatórios digitais e gráficos, ficam então disponíveis na CapnoDatabase™ (Módulo Management).',
      ],
      requires: 'Este Módulo requer os Módulos Clients e Management.',
    },
    hrv: {
      name: 'Módulo HRV',
      tagline: 'Ligue o seu CapnoSoftware e o Módulo de Telemóvel a dispositivos HRV de terceiros.\nIntegre o HRV em direto com a fisiologia respiratória em direto e relatórios de dados.',
      paragraphs: [
        'Pessoas em todo o mundo praticam treino de HRV, do qual o treino respiratório é uma componente importante, para a gestão do stress e das emoções. O Módulo HRV importa dados de ECG ou PPG de fabricantes de sensores Bluetooth de terceiros, por ex., a faixa Polar (disponível na Amazon), e expande a capacidade do CapnoSoftware™ para incluir treino abrangente de biofeedback de HRV em combinação com o CapnoLearning®.',
        'Integra aplicações pessoais e profissionais do treino de HRV com a monitorização de PCO₂ em computadores, tablets e telemóveis. Os gráficos incluem a frequência cardíaca batimento a batimento em tempo real, a amplitude da arritmia sinusal respiratória (RSA), históricos de sinal (transmissão em direto de médias ou medianas), tempos de intervalo R-R (taquigrama), gráficos FFT (análise espectral), bandas de frequência individuais (VLF, LF e HF), e índices de ativação, tónus parassimpático e reserva parassimpática.',
        'Os ecrãs incluem múltiplos gráficos destes mesmos sinais juntamente com a fisiologia respiratória, por ex., PCO₂ bruta e PetCO₂. A aplicação do Módulo de Telemóvel fornece uma versão simplificada do que foi referido acima.',
      ],
      requires: 'Este Módulo requer dispositivos Bluetooth HRV de terceiros, por ex., a faixa Polar (H9 e H10).',
    },
    management: {
      name: 'Módulo Management',
      tagline: 'Fornece funções abrangentes de gestão da prática\npara a prestação de serviços respiratórios.',
      paragraphs: [
        'O Módulo Management substitui o Módulo Reports e, combinado com os Módulos Clients, Trainers e Groupwork, proporciona uma gestão abrangente de pessoas, atividades e dados, incluindo clientes, sessões, múltiplos trainers, múltiplos instrumentos, trabalho em grupo, acompanhamento no terreno, aluguer de instrumentos, tethering com instrumentos independentes, formulários e o seu preenchimento, montagem automatizada de relatórios e atribuição de trabalhos de casa.',
        'Os trainers colegas têm os seus próprios acessos e podem acompanhar os seus próprios clientes, que também podem iniciar sessão para consultar os seus dados de sessão, relatórios do profissional e formulários preenchidos. O ADMIN (proprietário) pode acompanhar todos os trainers, instrumentos, clientes e sessões. Este Módulo é acessível tanto a partir do CapnoSoftware™ de computador como da aplicação para Telemóvel.',
        'Existem numerosos relatórios de sessão pré-configurados à escolha, tanto individuais como de grupo, que podem ser reconfigurados e guardados. Os profissionais podem escolher registos específicos e montá-los automaticamente num único relatório abrangente, por ex., notas de sessão e de relatório, capturas de sessão e de relatório, formulários preenchidos, dados numéricos, gráficos e anotações. As ferramentas de criação de relatórios da CapnoDatabase™ na Cloud também podem ser utilizadas para criar os mesmos relatórios com dados localizados offline num computador, em vez de na conta Cloud.',
      ],
    },
    muscles: {
      name: 'Módulo de Músculos (EMG)',
      tagline: 'Integre o CapnoSoftware com sensores EMG Bluetooth de terceiros.\nObserve a atividade muscular em direto durante o CapnoLearning.',
      paragraphs: [
        'A maioria dos profissionais de biofeedback inclui treino de biofeedback muscular (EMG, eletromiográfico) enquanto realiza biofeedback respiratório com os seus clientes. Este Módulo importa até quatro sinais EMG simultaneamente de fabricantes de sensores EMG Bluetooth de terceiros.',
        'Este Módulo expande a capacidade do CapnoSoftware™ para incluir treino de biofeedback EMG multicanal, combinado com a fisiologia respiratória do CapnoGO™ e a fisiologia HRV do Módulo HRV (se presente). Fornece ecrãs de feedback EMG multi-gráfico, gráficos de histórico EMG e gráficos de treino EMG esquerda-direita. O Módulo também expande a CapnoDatabase™ para incluir relatórios de dados EMG em combinação com a fisiologia respiratória (e HRV, se presente).',
      ],
      requires: 'Os sensores EMG devem ser adquiridos diretamente ao fabricante, por ex., ANR em www.anrcorp.com.',
    },
    practicums: {
      name: 'Módulo Practicums',
      tagline: 'Os exercícios práticos apresentados no livro CapnoLearning são automatizados\npara a aprendizagem pessoal e trabalhos de casa dos clientes.',
      paragraphs: [
        'O livro CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) descreve 14 exercícios práticos, tanto para a avaliação de hábitos respiratórios pessoais como de clientes, e para o CapnoLearning®. O Módulo Practicums traz versões automatizadas dos 14 exercícios práticos para o CapnoSoftware™, juntamente com instruções automatizadas passo a passo e questionários pós-exercício. À medida que os dados dos exercícios e dos questionários são recolhidos ao longo de sessões repetidas, o progresso (ou a sua ausência) é apresentado em formatos digitais e gráficos.',
        'Os relatórios podem ser acedidos tanto dentro do próprio software do computador como nos Módulos Reports e Management da CapnoDatabase™.',
      ],
    },
    reports: {
      name: 'Módulo Reports',
      tagline: 'Fornece relatórios em PDF para todos os CapnoSystem.\nSe presente, o Módulo Management substitui o Módulo Reports.',
      paragraphs: [
        'O Módulo Reports inclui relatórios pré-configurados que podem ser personalizados, guardados como ficheiros PDF e impressos; acesso a notas de sessão, notas áudio, capturas de ecrã e gravações Zoom; numerosos controlos de gráfico (por ex., anotação, deslocamento, zoom), visualização e impressão de tabelas de dados numéricos, ligação de gráficos, visualização de vários registos de dados dentro de sessões específicas e reprodução de sinal em direto; e a tomada de notas de relatório e capturas de dados gravados a incluir nos relatórios PDF. Este Módulo é acessível tanto a partir do CapnoSoftware™ de computador como da aplicação para telemóvel.',
      ],
    },
    trainers: {
      name: 'Módulo Trainers',
      tagline: 'Associe profissionais e os seus clientes,\nque passam a fazer parte do seu CapnoSystem.',
      paragraphs: [
        'Muitos profissionais trabalham com colegas da mesma organização que podem estar a utilizar o mesmo instrumento CapnoGO™ ou instrumentos adicionais pertencentes à mesma organização.',
        'Este Módulo fornece a vários profissionais (Trainers) o seu próprio acesso à mesma conta ADMIN (proprietário) para trabalharem com os seus próprios clientes. Isto permite acompanhar e rever o trabalho dos profissionais colegas (trainers) com os seus clientes, conforme necessário/desejado pelo ADMIN.',
      ],
      requires: 'O Módulo Trainers requer tanto o Módulo Clients como o Módulo Management.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Para quem se interessa pela sua própria respiração\nautoconsciência, autoexploração e autorregulação respiratória.',
      includes: [
        'CapnoHeadset™ com um CapnoSensor™',
        'CapnoSoftware™, Módulo de Computador (software Apple e/ou PC)',
        'CapnoDatabase™, Módulo Reports (com conta Cloud)',
        'Um ano grátis de Subscrição de Software e Cloud ($60,00 depois)',
      ],
      subscriptions: ['Subscrição anual de Software e Cloud: $60,00 (primeiro ano grátis)'],
    },
    esports: {
      subtitle: 'Para gamers profissionais e sérios\nMelhorar o desempenho - físico, cognitivo e emocional.',
      includes: [
        'CapnoHeadset™ com um CapnoSensor™',
        'CapnoSoftware™, Módulo de Aplicação E-sports (software Apple e/ou PC)',
        'CapnoDatabase™, Módulo Reports (Conta Cloud)',
        'Um ano grátis de Subscrição de Software e Cloud ($60,00 depois)',
      ],
      subscriptions: ['Subscrição anual de Software e Cloud: $60,00 (primeiro ano grátis)'],
      note: 'NOTA: os clientes E-sports que adquiram módulos adicionais também devem adquirir o Módulo Basic desbloqueado.',
    },
    advanced: {
      name: 'CapnoGO™ Sistema Avançado',
      subtitle: 'Para profissionais independentes que prestam \nserviços de aprendizagem respiratória a clientes.',
      includes: [
        'CapnoGO Basic com quatro Módulos adicionais:',
        '— Módulo de Funcionalidades Avançadas (grátis)',
        '— Módulo de Telemóvel',
        '— Módulo Clients',
        '— Módulo Practicums',
      ],
      subscriptions: ['Subscrição anual de Software e Cloud: $60,00 (primeiro ano grátis)'],
    },
    professional: {
      name: 'CapnoGO™ Sistema Profissional',
      subtitle: 'Para empresas que oferecem serviços de aprendizagem respiratória, \nenquanto gerem pessoas, atividades e tecnologia.',
      includes: [
        'CapnoGO Basic com sete Módulos e serviços adicionais:',
        '— Módulo de Funcionalidades Avançadas (grátis)',
        '— Módulo de Telemóvel',
        '— Módulo Clients',
        '— Módulo HRV',
        '— Módulo Practicums',
        '— Módulo Management (Base de Dados)',
        '— Módulo Trainers',
        '— Garantia Alargada (dois anos e danos acidentais)',
      ],
      subscriptions: [
        'Subscrição anual de Software e Cloud: $60,00 (primeiro ano grátis)',
        'Um ano grátis de Suporte Técnico em Direto — quatro consultas ($195,00 depois)',
      ],
    },
    group: {
      name: 'CapnoGO™ Sistema de Grupo',
      subtitle: 'Para a observação simultânea da fisiologia respiratória\nem vários participantes durante interações de grupo.',
      includes: [
        'Cada instrumento inclui:',
        'CapnoHeadset™ com um CapnoSensor™',
        'CapnoSoftware™, Módulo de Computador + CapnoDatabase™ Módulo Reports',
        'Quatro Módulos adicionais, um deles grátis:',
        '— Módulo de Funcionalidades Avançadas (grátis)',
        '— Módulo Clients',
        '— Módulo Group',
        '— Módulo Management',
      ],
      subscriptions: [
        'Subscrição anual de Software e Cloud: $60,00 por instrumento (primeiro ano grátis)',
        'De 2 a 6 instrumentos CapnoGO',
        'De 2 a 6 sensores Bluetooth HRV (com o Módulo HRV)',
      ],
    },
  },
  professionalCriteria: [
    'Um sistema abrangente para gerir serviços respiratórios parece-nos ideal.',
    'Planeamos utilizar vários instrumentos no nosso negócio, por ex., num ginásio.',
    'Mais do que um profissional vai utilizar o CapnoGO™.',
    'Planeamos recolher dados no terreno, não apenas no local.',
    'Os clientes vão precisar de acessos próprios para ver os seus dados e relatórios.',
    'Planeamos alugar instrumentos CapnoGO™ a clientes.',
    'Personalizar e automatizar relatórios de dados é importante para nós.',
    'É essencial conseguirmos criar relatórios de dados offline, não apenas na Cloud.',
    'Formulários de entrevista integrados para clientes e trainers seriam úteis para nós.',
    'Vamos utilizar o CapnoGO™ para fins de investigação.',
    'O trabalho multimodal, ou seja, EMG e HRV, é essencial para os nossos serviços.',
    'O trabalho em grupo com vários clientes e instrumentos encaixa no nosso modelo de serviço.',
  ],
}

export default pt
