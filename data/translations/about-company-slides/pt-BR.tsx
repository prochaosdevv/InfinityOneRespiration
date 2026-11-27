import type { AboutCompanyContent } from '@/components/about-company-slides'

// Brazilian Portuguese translations. Only ids present here override the
// English base — see getAboutCompanySlides() in components/about-company-slides.tsx.
const ptBR: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Missão da Empresa',
    answer:
      'Nossa missão é reunir fisiologia, psicologia e tecnologia para criar ferramentas de aprendizado poderosas, capazes de identificar hábitos respiratórios bons e ruins, ajudar a desativar aqueles que comprometem a competência física e mental, e desenvolver novos hábitos que promovam saúde e desempenho.',
  },
  founded: {
    question: 'Quando fundamos nossa Empresa?',
    answer:
      'A Better Physiology, Ltd. foi constituída em maio de 2000, no Colorado. Atualmente é uma corporação privada de Wyoming, de propriedade de 52 acionistas de todo o mundo, todos alinhados com a importante missão da Empresa.',
  },
  why: {
    question: 'Por que criamos nossa Empresa?',
    answer:
      'A Empresa foi fundada com base em estatísticas que sugerem que milhões de pessoas em todo o mundo sofrem os sintomas profundos e mal compreendidos, além das limitações, resultantes de hábitos respiratórios disfuncionais aprendidos. Infelizmente, esses hábitos raramente são identificados pelos profissionais, seus efeitos costumam ser atribuídos erroneamente a outras causas, e as soluções propostas têm caráter prescritivo, focando nos sintomas em vez das causas.',
  },
  product: {
    question: 'Qual é o nosso produto?',
    answer:
      'Criamos o CapnoTrainer® e sua versão mais recente, o CapnoGO, para identificar, explorar e desaprender hábitos respiratórios disfuncionais, e aprender novos hábitos que otimizam a respiração com base nos princípios da análise comportamental.',
  },
  customers: {
    question: 'Quem são os nossos clientes?',
    answer:
      'Nossos usuários incluem (1) pessoas interessadas em conhecer seus próprios hábitos respiratórios e os efeitos deles na saúde pessoal e no desempenho; (2) profissionais de uma ampla gama de áreas de saúde, serviços humanos e treinamento de desempenho; e (3) organizações como clubes esportivos, clínicas, empresas de consultoria, grandes corporações, órgãos de resposta a emergências (por exemplo, a polícia), academias, órgãos governamentais, hospitais, instituições militares, consultórios particulares, escolas, universidades e centros de ioga.',
  },
  'customer-locations': {
    question: 'Onde estão os nossos clientes?',
    answer:
      'Nossos clientes vêm de mais de 60 países, abrangendo todos os continentes do planeta (até a Antártida), e representam uma ampla gama de profissões de saúde, serviços humanos e treinamento de desempenho.',
  },
  distributors: {
    question: 'Onde estão os nossos distribuidores?',
    answer:
      'Nossos distribuidores estão localizados na Ásia, Austrália, Europa, América do Norte e América do Sul, e alguns deles também oferecem treinamento e expertise em análise do comportamento respiratório e CapnoLearning®.',
  },
}

export default ptBR
