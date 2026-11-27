import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// Brazilian Portuguese translations. Only ids present here override the
// English base — see getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const ptBR: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'O que é o CapnoLearning®?',
    paragraphs: [
      'O CapnoLearning® é um programa de aprendizado de análise do comportamento respiratório que reúne fisiologia respiratória, capnografia educacional e ciência comportamental para o aprendizado de comportamentos e hábitos respiratórios que otimizam a respiração.',
    ],
  },
  capnogo: {
    question: 'O que é o CapnoGO™?',
    paragraphs: [
      'O CapnoGO™ é uma tecnologia vestível revolucionária — hardware e software juntos — que torna o CapnoLearning® possível em uma ampla variedade de circunstâncias e atividades da vida diária, mentais e físicas. Ele oferece um conjunto de ferramentas extraordinariamente poderoso para identificar, editar, gerenciar e aprender hábitos respiratórios, incluindo desaprender maus hábitos que comprometem a respiração e têm efeitos imediatos, profundos, sutis, de longo prazo e frequentemente insidiosos na saúde e no desempenho.',
      'Ele é composto pelo CapnoHeadset™ com seu CapnoSensor eletrônico, pelo CapnoSoftware™ (computadores, celulares, tablets) e pelo CapnoDatabase™ (na Nuvem). Ele faz muito mais do que fornecer informações interessantes e importantes sobre a respiração; oferece soluções comportamentais em tempo real para o aprendizado de hábitos e comportamentos respiratórios que otimizam a respiração.',
    ],
  },
  'who-for': {
    question: 'Para quem é o CapnoGO™?',
    paragraphs: [
      'O CapnoGO™ inclui aplicações pessoais, profissionais e organizacionais para um amplo público qualificado com sério interesse na ciência da respiração, incluindo tanto profissionais QUANTO seus clientes, em conjunto e de forma independente: técnicos esportivos, treinadores corporativos, conselheiros, socorristas, personal trainers, educadores de saúde, profissionais de saúde, prestadores de serviços humanos, profissionais de saúde mental, consultores de desempenho, especialistas em autoajuda (por exemplo, ioga, meditação) e professores.',
    ],
  },
  module: {
    question: 'O que é um Módulo CapnoGO™?',
    paragraphs: [
      'O CapnoSoftware™, em combinação com o CapnoDatabase™, é composto por uma coleção abrangente e personalizável de 12 Módulos de Aplicação de software para uso em computadores PC e Apple, tablets e celulares, que juntos oferecem inúmeras capacidades de amplo alcance para a análise do comportamento respiratório e a formação em CapnoLearning®.',
    ],
  },
  system: {
    question: 'O que é um CapnoSystem™?',
    paragraphs: [
      'Configurações específicas de Módulos CapnoSoftware™ são os CapnoSystems™. Os sistemas podem ser personalizados pelos clientes ou adquiridos como Sistemas pré-configurados, conforme a seguir:',
      'CapnoGO™ Basic: $995.00 — para qualquer pessoa interessada na própria respiração, incluindo aprender autoconsciência, autoexploração e autorregulação respiratória (AER)',
      'CapnoSystem™ Advanced: $1.745,00 — para profissionais autônomos e usuários que desejam mais utilidade, incluindo oferecer serviços de aprendizado respiratório para ajudar outras pessoas',
      'CapnoSystem™ Professional System: $2.495,00 — para organizações que oferecem serviços de aprendizado respiratório, onde gerenciar pessoas, atividades e tecnologia é essencial',
      'CapnoSystem™ Group (2 a 6 instrumentos): $1.745 cada — para observação simultânea de até seis clientes durante sessões de treinamento, aprendizado e demonstração',
    ],
  },
  'right-system': {
    question: 'Qual é o CapnoSystem™ certo para mim?',
    paragraphs: [
      'Se algum dos itens a seguir soar familiar para você, recomendamos um CapnoSystem™ Professional.',
      '• Um sistema abrangente para gerenciar serviços respiratórios parece ideal.',
      '• Planejamos usar múltiplos instrumentos em nosso negócio, por exemplo, em uma academia.',
      '• Mais de um profissional utilizará o CapnoGO™.',
      '• Planejamos coletar dados em campo, não apenas no local.',
      '• Os clientes precisarão de logins próprios para ver seus dados e relatórios.',
      '• Planejamos alugar instrumentos CapnoGO™ para clientes.',
      '• Personalizar e automatizar relatórios de dados é importante para nós.',
      '• É essencial que possamos criar relatórios de dados offline, não apenas na Nuvem.',
      '• Formulários de entrevista integrados para clientes e treinadores seriam úteis para nós.',
      '• Vamos usar o CapnoGO™ para fins de pesquisa.',
      '• O trabalho multimodal, ou seja, EMG e HRV, é básico para os nossos serviços.',
      '• O trabalho em grupo com múltiplos clientes e instrumentos se encaixa no nosso modelo de serviço.',
    ],
  },
  sensor: {
    question: 'O que é o CapnoSensor™?',
    paragraphs: [
      'O CapnoSensor é um microssensor descartável. Este CapnoSensor™ se conecta ao CapnoHeadset™ por meio de um fio plano estreito e flexível, fixado por ímã, e é substituível em segundos, sempre que necessário ou desejado. Se o seu instrumento estiver descalibrado ou o sinal de CO₂ parecer estar sendo lido incorretamente, descarte o sensor e substitua-o por outro.',
    ],
  },
  warranty: {
    question: 'Qual é a garantia do CapnoGO™?',
    paragraphs: [
      'As garantias se aplicam ao CapnoGO Headset™. As garantias NÃO incluem os CapnoSensors™, considerados itens de consumo e não parte do instrumento.',
      'A garantia padrão do CapnoGO tem duração de um ano e inclui peças, mão de obra e envio de devolução, caso exigido pelo fabricante, a Better Physiology Ltd. A garantia é ativada na data de envio do CapnoGO.',
      'Também está disponível um programa de Garantia Estendida por $145,00.',
    ],
  },
  'customer-help': {
    question: 'Como faço para obter ajuda como cliente?',
    paragraphs: [
      'Disponibilizamos um site de atendimento ao cliente (www.capno.us) só para você!',
      'Disponibilizamos acesso a serviços que vão desde IA multilíngue e boletins informativos até programas de treinamento e sessões de consultoria pessoal.',
    ],
  },
  'learn-capnolearning': {
    question: 'Como faço para aprender a praticar CapnoLearning®?',
    paragraphs: [
      'Se você for um usuário pessoal, uma versão em PDF do livro CapnoLearning: An Introductory Guide é fornecida a todos os clientes.',
      'Se você for um profissional que presta serviços respiratórios, acesse www.bp.edu ou clique aqui para obter um folheto. A Professional School of Behavioral Health Sciences oferece um programa de certificação em CapnoLearning®.',
    ],
  },
}

export default ptBR
