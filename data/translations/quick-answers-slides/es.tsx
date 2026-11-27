import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// TODO: translate. Only ids present here override the English base — see
// getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const es: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: '¿Qué es CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® es un programa de aprendizaje de análisis conductual de la respiración que reúne la fisiología respiratoria, la capnografía educativa y la ciencia del comportamiento para aprender comportamientos y hábitos respiratorios que optimizan la respiración.',
    ],
  },
  capnogo: {
    question: '¿Qué es el CapnoGO™?',
    paragraphs: [
      'El CapnoGO™ es una tecnología portátil revolucionaria —hardware y software combinados— que hace posible CapnoLearning® en una amplia variedad de circunstancias y actividades de la vida diaria, tanto mentales como físicas. Ofrece un conjunto de herramientas excepcionalmente potente para identificar, modificar, gestionar y aprender hábitos respiratorios, incluido el desaprendizaje de los malos hábitos que comprometen la respiración y que tienen efectos inmediatos, profundos, sutiles, a largo plazo y a menudo insidiosos sobre la salud y el rendimiento.',
      'Se compone del CapnoHeadset™ con su CapnoSensor electrónico, el CapnoSoftware™ (para ordenadores, teléfonos móviles y tabletas) y la CapnoDatabase™ (en la nube). Hace mucho más que ofrecer información interesante e importante sobre la respiración: proporciona soluciones conductuales en tiempo real para aprender hábitos y comportamientos respiratorios que optimizan la respiración.',
    ],
  },
  'who-for': {
    question: '¿Para quién es el CapnoGO™?',
    paragraphs: [
      'El CapnoGO™ tiene aplicaciones personales, profesionales y organizativas para un amplio abanico de públicos formados con un interés serio en la ciencia de la respiración, incluidos tanto los profesionales COMO sus clientes, de forma conjunta e independiente: entrenadores deportivos, formadores corporativos, orientadores, personal de primera respuesta, entrenadores de fitness, educadores de salud, profesionales sanitarios, proveedores de servicios humanos, profesionales de la salud mental, consultores de rendimiento, entrenadores personales, especialistas en autoayuda (por ejemplo, yoga, meditación) y docentes.',
    ],
  },
  module: {
    question: '¿Qué es un Módulo CapnoGO™?',
    paragraphs: [
      'CapnoSoftware™, junto con la CapnoDatabase™, consiste en una colección integral y personalizable de 12 Módulos de Aplicación de software para su uso en ordenadores PC y Apple, tabletas y teléfonos móviles, que en conjunto ofrecen numerosas capacidades de gran alcance para el análisis conductual de la respiración y la formación en CapnoLearning®.',
    ],
  },
  system: {
    question: '¿Qué es un CapnoSystem™?',
    paragraphs: [
      'Las configuraciones específicas de los Módulos CapnoSoftware™ son los CapnoSystems™. Los sistemas pueden personalizarse por el cliente o adquirirse ya preconfigurados, de la siguiente manera:',
      'CapnoGO™ Basic: $995.00 — para cualquier persona interesada en su propia respiración, incluido el aprendizaje de la Autoconciencia, la Autoexploración y la Autorregulación (AER) respiratorias',
      'CapnoSystem™ Advanced: $1,745.00 — para profesionales independientes y usuarios que buscan más utilidad, incluida la prestación de servicios de aprendizaje respiratorio para ayudar a otras personas',
      'CapnoSystem™ Professional System: $2,495.00 — para organizaciones que ofrecen servicios de aprendizaje respiratorio, donde es esencial gestionar personas, actividades y tecnología',
      'CapnoSystem™ Group (de 2 a 6 instrumentos): $1,745 cada uno — para la observación simultánea de hasta seis clientes durante sesiones de entrenamiento, aprendizaje y demostración',
    ],
  },
  'right-system': {
    question: '¿Cuál es el CapnoSystem™ adecuado para mí?',
    paragraphs: [
      'Si te identificas con varias de las siguientes características o funciones, te recomendamos un CapnoSystem™ Professional.',
      '• Un sistema integral para gestionar servicios respiratorios te parece ideal.',
      '• Planeamos utilizar varios instrumentos en nuestro negocio, por ejemplo, en un centro de fitness.',
      '• Más de un profesional utilizará el CapnoGO™.',
      '• Planeamos recopilar datos sobre el terreno, no solo en el centro.',
      '• Los clientes necesitarán sus propias credenciales de acceso para ver sus datos e informes.',
      '• Planeamos alquilar instrumentos CapnoGO™ a los clientes.',
      '• Personalizar y automatizar los informes de datos es importante para nosotros.',
      '• Es esencial poder generar informes de datos sin conexión, no solo en la nube.',
      '• Nos sería útil contar con Formularios de Entrevista integrados para clientes y formadores.',
      '• Utilizaremos el CapnoGO™ con fines de investigación.',
      '• El trabajo multimodal, es decir, EMG y HRV, es fundamental para nuestros servicios.',
      '• El Trabajo en Grupo con varios clientes e instrumentos se ajusta a nuestro modelo de servicio.',
    ],
  },
  sensor: {
    question: '¿Qué es el CapnoSensor™?',
    paragraphs: [
      'El CapnoSensor es un microsensor desechable. Este CapnoSensor™ se conecta al CapnoHeadset™ mediante un cable plano, estrecho y flexible, sujeto por imán, y es reemplazable en cuestión de segundos cuando sea necesario o se desee. Si tu instrumento pierde la calibración o la señal de CO₂ parece leerse incorrectamente, desecha el sensor y sustitúyelo por otro.',
    ],
  },
  warranty: {
    question: '¿Cuál es la garantía del CapnoGO™?',
    paragraphs: [
      'Las garantías corresponden al CapnoGO Headset™. Las garantías NO incluyen los CapnoSensors™, que se consideran consumibles y no forman parte del instrumento.',
      'La garantía estándar del CapnoGO tiene una duración de un año e incluye piezas, mano de obra y el envío de devolución en caso de que lo requiera el fabricante, Better Physiology Ltd. La garantía se activa en la fecha de envío del CapnoGO.',
      'También está disponible un programa de Garantía Extendida por $145.00.',
    ],
  },
  'customer-help': {
    question: '¿Cómo obtengo ayuda como cliente?',
    paragraphs: [
      '¡Ponemos a tu disposición un sitio web de atención al cliente (www.capno.us) exclusivamente para ti!',
      'Te damos acceso a servicios que van desde informes multilingües basados en IA y noticias hasta programas de formación y sesiones de asesoramiento personalizado.',
    ],
  },
  'learn-capnolearning': {
    question: '¿Cómo aprendo a practicar CapnoLearning®?',
    paragraphs: [
      'Si eres un usuario particular, se proporciona a todos los clientes una versión en PDF del libro CapnoLearning: An Introductory Guide.',
      'Si eres un profesional que presta servicios respiratorios, visita www.bp.edu o haz clic aquí para obtener un folleto. La Professional School of Behavioral Health Sciences ofrece un programa de certificación en CapnoLearning®.',
    ],
  },
}

export default es
