import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// European Portuguese translations. Only ids present here override the
// English base — see getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const pt: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'O que é o CapnoLearning®?',
    paragraphs: [
      'O CapnoLearning® é um programa de aprendizagem de análise do comportamento respiratório que reúne fisiologia respiratória, capnografia educativa e ciência comportamental para a aprendizagem de comportamentos e hábitos respiratórios que otimizam a respiração.',
    ],
  },
  capnogo: {
    question: 'O que é o CapnoGO™?',
    paragraphs: [
      'O CapnoGO™ é uma tecnologia vestível revolucionária — hardware e software em conjunto — que torna possível o CapnoLearning® numa vasta gama de circunstâncias e atividades da vida diária, mentais e físicas. Fornece um conjunto de ferramentas extraordinariamente poderoso para identificar, editar, gerir e aprender hábitos respiratórios, incluindo desaprender maus hábitos que comprometem a respiração e têm efeitos imediatos, profundos, subtis, a longo prazo e frequentemente insidiosos na saúde e no desempenho.',
      'É composto pelo CapnoHeadset™ com o seu CapnoSensor eletrónico, pelo CapnoSoftware™ (computadores, telemóveis, tablets) e pela CapnoDatabase™ (na Cloud). Faz muito mais do que fornecer informação interessante e importante sobre a respiração; fornece soluções comportamentais em tempo real para a aprendizagem de hábitos e comportamentos respiratórios que otimizam a respiração.',
    ],
  },
  'who-for': {
    question: 'Para quem é o CapnoGO™?',
    paragraphs: [
      'O CapnoGO™ inclui aplicações pessoais, profissionais e organizacionais para uma vasta gama de públicos instruídos com um interesse sério na ciência da respiração, incluindo tanto profissionais COMO os seus clientes, em conjunto e de forma independente: treinadores desportivos, formadores empresariais, conselheiros, socorristas, personal trainers, educadores de saúde, profissionais de saúde, prestadores de serviços humanos, profissionais de saúde mental, consultores de desempenho, especialistas em autoajuda (por exemplo, ioga, meditação) e professores.',
    ],
  },
  module: {
    question: 'O que é um Módulo CapnoGO™?',
    paragraphs: [
      'O CapnoSoftware™, em combinação com a CapnoDatabase™, é composto por uma coleção abrangente e personalizável de 12 Módulos de Aplicação de software para utilização em computadores PC e Apple, tablets e telemóveis, que juntos fornecem numerosas capacidades de grande alcance para a análise do comportamento respiratório e a formação em CapnoLearning®.',
    ],
  },
  system: {
    question: 'O que é um CapnoSystem™?',
    paragraphs: [
      'Configurações específicas de Módulos CapnoSoftware™ são CapnoSystems™. Os sistemas podem ser personalizados pelos clientes ou adquiridos como Sistemas pré-configurados, conforme se segue:',
      'CapnoGO™ Basic: $995.00 — para qualquer pessoa interessada na sua própria respiração, incluindo aprender autoconsciência, autoexploração e autorregulação respiratória (AER)',
      'CapnoSystem™ Advanced: $1.745,00 — para profissionais independentes e utilizadores que desejam mais utilidade, incluindo prestar serviços de aprendizagem respiratória para ajudar outras pessoas',
      'CapnoSystem™ Professional System: $2.495,00 — para organizações que oferecem serviços de aprendizagem respiratória, onde gerir pessoas, atividades e tecnologia é essencial',
      'CapnoSystem™ Group (2 a 6 instrumentos): $1.745 cada — para observação simultânea de até seis clientes durante sessões de formação, aprendizagem e demonstração',
    ],
  },
  'right-system': {
    question: 'Qual é o CapnoSystem™ certo para mim?',
    paragraphs: [
      'Se algum destes recursos/funções lhe parecer familiar, recomendamos um CapnoSystem™ Professional.',
      '• Um sistema abrangente para gerir serviços respiratórios parece ideal.',
      '• Planeamos usar múltiplos instrumentos no nosso negócio, por exemplo, num ginásio.',
      '• Mais do que um profissional utilizará o CapnoGO™.',
      '• Planeamos recolher dados no terreno, não apenas no local.',
      '• Os clientes precisarão dos seus próprios logins para ver os seus dados e relatórios.',
      '• Planeamos alugar instrumentos CapnoGO™ a clientes.',
      '• Personalizar e automatizar relatórios de dados é importante para nós.',
      '• É essencial podermos criar relatórios de dados offline, não apenas na Cloud.',
      '• Formulários de entrevista integrados para clientes e formadores seriam úteis para nós.',
      '• Vamos utilizar o CapnoGO™ para fins de investigação.',
      '• O trabalho multimodal, ou seja, EMG e HRV, é essencial para os nossos serviços.',
      '• O trabalho em grupo com múltiplos clientes e instrumentos adapta-se ao nosso modelo de serviço.',
    ],
  },
  sensor: {
    question: 'O que é o CapnoSensor™?',
    paragraphs: [
      'O CapnoSensor é um microssensor descartável. Este CapnoSensor™ liga-se ao CapnoHeadset™ através de um fio plano estreito e flexível, fixado por magnetismo, e é substituível em segundos, sempre que necessário ou desejado. Se o seu instrumento estiver descalibrado ou o sinal de CO₂ parecer estar a ser lido incorretamente, descarte o sensor e substitua-o por outro.',
    ],
  },
  warranty: {
    question: 'Qual é a garantia do CapnoGO™?',
    paragraphs: [
      'As garantias aplicam-se ao CapnoGO Headset™. As garantias NÃO incluem os CapnoSensors™, que são considerados consumíveis e não parte do instrumento.',
      'A garantia padrão do CapnoGO tem a duração de um ano e inclui peças, mão de obra e envio de devolução, se exigido pelo fabricante, a Better Physiology Ltd. A garantia é ativada na data de envio do CapnoGO.',
      'Está também disponível um programa de Garantia Alargada por $145,00.',
    ],
  },
  'customer-help': {
    question: 'Como obtenho ajuda como cliente?',
    paragraphs: [
      'Disponibilizamos um site de apoio ao cliente (www.capno.us) só para si!',
      'Disponibilizamos acesso a serviços que vão desde IA multilingue e boletins informativos até programas de formação e sessões de consultoria pessoal.',
    ],
  },
  'learn-capnolearning': {
    question: 'Como aprendo a praticar CapnoLearning®?',
    paragraphs: [
      'Se for um utilizador pessoal, é fornecida a todos os clientes uma versão em PDF do livro CapnoLearning: An Introductory Guide.',
      'Se for um profissional que presta serviços respiratórios, visite www.bp.edu ou clique aqui para obter uma brochura. A Professional School of Behavioral Health Sciences oferece um programa de certificação em CapnoLearning®.',
    ],
  },
}

export default pt
