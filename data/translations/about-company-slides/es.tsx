import type { AboutCompanyContent } from '@/components/about-company-slides'

// TODO: translate. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const es: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Misión de la empresa',
    answer:
      'Nuestra misión es unir la fisiología, la psicología y la tecnología para crear herramientas de aprendizaje potentes que permitan identificar hábitos respiratorios buenos y malos, aprender a abandonar los hábitos perjudiciales que comprometen la competencia física y mental, y adquirir otros nuevos que promuevan la salud y el rendimiento.',
  },
  founded: {
    question: '¿Cuándo se fundó nuestra empresa?',
    answer:
      "Better Physiology, Ltd. se constituyó en mayo de 2000 en Colorado. Actualmente es una corporación privada de Wyoming, propiedad de 52 accionistas de todo el mundo, todos ellos comprometidos con la importante misión de la Compañía.",
  },
  why: {
    question: '¿Por qué creamos nuestra empresa?',
    answer:
      'La Compañía se fundó a partir de estadísticas que sugieren que millones de personas en todo el mundo sufren los síntomas y déficits profundos y mal comprendidos de los hábitos respiratorios disfuncionales aprendidos. Lamentablemente, estos hábitos rara vez son identificados por los profesionales, sus efectos se atribuyen erróneamente a otras causas, y sus soluciones son de carácter prescriptivo, centradas en los síntomas y no en las causas.',
  },
  product: {
    question: '¿Cuál es nuestro producto?',
    answer:
      'Creamos el CapnoTrainer® y su versión más reciente, el CapnoGO, para identificar, explorar y desaprender hábitos respiratorios disfuncionales, y para aprender otros nuevos que optimicen la respiración basándose en los principios del análisis conductual.',
  },
  customers: {
    question: '¿Quiénes son nuestros clientes?',
    answer:
      'Nuestros usuarios incluyen (1) personas interesadas en conocer sus propios hábitos respiratorios y sus efectos en la salud y el rendimiento personal; (2) profesionales de un amplio abanico de disciplinas de la salud, los servicios humanos y el entrenamiento del rendimiento; y (3) organizaciones como clubes deportivos, clínicas, consultoras, grandes corporaciones, organismos de primera respuesta (por ejemplo, la policía), centros de fitness, agencias gubernamentales, hospitales, instituciones militares, consultas privadas, escuelas, universidades y centros de yoga.',
  },
  'customer-locations': {
    question: '¿Dónde están nuestros clientes?',
    answer:
      'Nuestros clientes provienen de más de 60 países, presentes en todos los continentes del planeta (incluida la Antártida), y abarcan un amplio abanico de disciplinas de la salud, los servicios humanos y el entrenamiento del rendimiento.',
  },
  distributors: {
    question: '¿Dónde están nuestros distribuidores?',
    answer:
      'Nuestros distribuidores se encuentran en Asia, Australia, Europa, Norteamérica y Sudamérica; algunos de ellos también ofrecen formación y experiencia en el análisis conductual de la respiración y en CapnoLearning®.',
  },
}

export default es
