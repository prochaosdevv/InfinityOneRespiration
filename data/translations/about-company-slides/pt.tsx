import type { AboutCompanyContent } from '@/components/about-company-slides'

// European Portuguese translations. Only ids present here override the
// English base — see getAboutCompanySlides() in components/about-company-slides.tsx.
const pt: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Missão da Empresa',
    answer:
      'A nossa missão é reunir fisiologia, psicologia e tecnologia para criar ferramentas de aprendizagem poderosas para identificar hábitos respiratórios bons e maus, para aprender a desativar os hábitos prejudiciais que comprometem a competência física e mental, e para aprender novos hábitos que promovam a saúde e o desempenho.',
  },
  founded: {
    question: 'Quando fundámos a nossa Empresa?',
    answer:
      'A Better Physiology, Ltd. foi constituída em maio de 2000, no Colorado. Atualmente é uma sociedade privada do Wyoming, detida por 52 acionistas de todo o mundo, todos eles subscritores da importante missão da Empresa.',
  },
  why: {
    question: 'Porque criámos a nossa Empresa?',
    answer:
      'A Empresa foi fundada com base em estatísticas que sugerem que milhões de pessoas em todo o mundo sofrem os sintomas profundos e mal compreendidos, e os défices, resultantes de hábitos respiratórios disfuncionais aprendidos. Infelizmente, estes hábitos raramente são identificados pelos profissionais, os seus efeitos são erradamente atribuídos a outras causas, e as suas soluções são de natureza prescritiva, focando-se nos sintomas em vez das causas.',
  },
  product: {
    question: 'Qual é o nosso produto?',
    answer:
      'Criámos o CapnoTrainer® e a sua versão mais recente, o CapnoGO, para identificar, explorar e desaprender hábitos respiratórios disfuncionais, e aprender novos hábitos que otimizam a respiração com base nos princípios da análise comportamental.',
  },
  customers: {
    question: 'Quem são os nossos clientes?',
    answer:
      'Os nossos utilizadores incluem (1) pessoas interessadas em conhecer os seus próprios hábitos respiratórios e os seus efeitos na saúde pessoal e no desempenho; (2) profissionais de uma ampla gama de áreas de saúde, serviços humanos e formação de desempenho; e (3) organizações como clubes desportivos, clínicas, empresas de consultoria, grandes corporações, organizações de socorristas (por exemplo, polícia), ginásios, entidades governamentais, hospitais, instituições militares, consultórios privados, escolas, universidades e centros de ioga.',
  },
  'customer-locations': {
    question: 'Onde estão os nossos clientes?',
    answer:
      'Os nossos clientes provêm de mais de 60 países, abrangendo todos os continentes do planeta (até a Antártida), e representam uma ampla gama de profissões de saúde, serviços humanos e formação de desempenho.',
  },
  distributors: {
    question: 'Onde estão os nossos distribuidores?',
    answer:
      'Os nossos distribuidores estão localizados na Ásia, Austrália, Europa, América do Norte e América do Sul, alguns dos quais também oferecem formação e conhecimentos especializados em análise do comportamento respiratório e CapnoLearning®.',
  },
}

export default pt
