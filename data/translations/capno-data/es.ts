import type { CapnoDataTranslation } from '@/lib/capno-data'

// Spanish translations for lib/capno-data.ts (modules, systems, professionalCriteria).
// Only ids/fields present here override the English base — see
// getModules()/getSystems()/getProfessionalCriteria() in lib/capno-data.ts.
//
// Content for module ids that also appear as slide ids 12-23 and system ids
// that also appear as slide ids 25-30 in data/slides.tsx is reused from the
// already-translated data/slideTranslations/es.tsx for consistency.
const es: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Módulo de Funciones Avanzadas',
      tagline: 'Incluye muchas funciones útiles, incluida la vinculación (tethering) con otros usuarios.',
      paragraphs: [
        'Además de las funciones estándar del Módulo Básico, el Módulo de Funciones Avanzadas ofrece numerosas funciones de software adicionales, incluyendo agregar gráficos históricos a las pantallas de señal en vivo (p. ej., respiraciones por minuto e índice de capnia), superposición de múltiples señales en el mismo gráfico (p. ej., PCO₂ con HRV), biofeedback de PetCO₂ arterial estimada (PaCO₂), opciones alternativas de biofeedback visual (cambios de color de señal y fondo), creación/guardado de secuencias de tareas automatizadas (p. ej., línea base, estresor, recuperación), pantallas digitales de múltiples medias o medianas sobre los gráficos en vivo (la Barra de Nombre), presentación digital de valores de señal relacionados sobre los gráficos en vivo, p. ej., respiraciones por minuto (la Barra Corolario), una opción de "borrar pantalla", alternativas de unidad de medida de señal (mmHg, kPa, %), posicionamiento del eje Y (a la izquierda o a la derecha del gráfico), presentación de líneas de cuadrícula en los gráficos (SÍ/NO), opciones de visualización de señal (p. ej., líneas, barras), asignación de color de señal, control de ocultación de señal (ON, OFF), opciones de visualización de umbrales (p. ej., colores y fondo), guardado de opciones predeterminadas alternativas de pantalla inicial, y vinculación (tethering) con otros propietarios de CapnoGO™, es decir, guardar los datos provenientes de los instrumentos de los clientes en las cuentas en la nube del profesional.',
      ],
      requires: 'El tethering significa vincular tu CapnoGO™ al CapnoGO™ de otra persona. Requiere el Módulo Clients.',
    },
    cellphone: {
      name: 'Módulo de Celular',
      tagline: 'Practica CapnoLearning en el campo.',
      paragraphs: [
        'Muchos usuarios prefieren trabajar en tabletas y celulares en lugar de en computadoras. Trabajar en una computadora también puede ser incómodo o incluso imposible. La aplicación para celular funciona tanto con Android como con iPhone y se puede descargar desde la Apple App Store o la Play Store. Los datos se almacenan en el Módulo Report o en el Módulo Management.',
        'El monitoreo en tiempo real, el biofeedback y el registro de datos del Módulo de Celular incluyen PCO₂ bruta (capnograma), PetCO₂, índice de capnia, respiraciones por minuto, y fisiología de SpO₂ y HRV de terceros (§solo con el Módulo HRV§).',
        'Las funciones de la aplicación incluyen entrenamiento con plantillas de respiración, protocolos de prueba (p. ej., frecuencias respiratorias), opciones de desafío de tareas, toma de notas de texto y audio, captura de pantalla (capturas), controles de señal y umbral (p. ej., función de congelar), ajustes de retroalimentación verbal, lecturas digitales (p. ej., SpO₂), selección de Client y Trainer (solo con los Módulos Clients y Trainers), y función de carga de datos desde el CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Módulo Clients',
      tagline: 'Recopila datos de clientes, notas de texto, notas de audio y capturas. Genera informes.',
      paragraphs: [
        'Los profesionales que brindan servicios de evaluación y aprendizaje respiratorio necesariamente querrán recopilar datos de sesión y generar informes de sesión para clientes específicos, o en el caso de otros usuarios - familiares, amigos y colegas. Este Módulo brinda esta capacidad. Sin él, solo puedes registrar datos y guardar información bajo un solo nombre (Self). Puedes crear y editar Perfiles de Client y guardar datos brutos, notas de sesión, capturas de pantalla y notas de audio en tu Módulo Report de CapnoDatabase™. Puedes seleccionar un Client existente o crear uno nuevo antes o después de ingresar a las pantallas en vivo. También puedes brindar a tu Client un inicio de sesión único de base de datos propio para ver sus propios datos e informes.',
      ],
    },
    basic: {
      name: 'Módulo de Computadora',
      tagline: 'Incluye software para PC y Apple, y viene con todos los CapnoSystem.',
      paragraphs: [
        'El Módulo Básico incluye protocolos de prueba respiratoria, desafíos de tareas, pantallas de señal e historial en vivo, herramientas de gestión de pantalla, herramientas de gestión de señal, entrenamiento con plantillas de respiración, pantallas de entrenamiento de biofeedback, captura de imágenes de pantalla y gráficos (capturas), toma de notas de texto en sesión en vivo, toma de notas de audio en sesión en vivo, guardado de notas y capturas en una carpeta del escritorio (independientemente de la grabación de datos), retroalimentación auditiva, retroalimentación verbal, monitoreo en segundo plano (p. ej., mientras trabajas en tu computadora), gestión de umbrales de señal, anotación de gráficos en vivo, integración con sensores Bluetooth SpO₂ de terceros, creación de múltiples registros de datos dentro de sesiones grabadas, y numerosas funciones de pantalla y visualización como congelar señal, eje X en tiempo absoluto vs. tiempo de reloj, ajuste de tamaño de fuente, y alternancia entre PetCO₂ y PaCO₂ estimada.',
      ],
    },
    esports: {
      name: 'Módulo E-sports',
      tagline: 'Monitorea la respiración (CO₂) en momentos de fracaso y éxito mientras juegas.\nRegistra el tiempo de reacción, el tiempo de atención y la precisión.',
      paragraphs: [
        'El Módulo integra CapnoLearning® con los juegos profesionales de E-sports, incluyendo League of Legends, Counter-Strike 2 y Dota 2. El Módulo rastrea el CO₂ en tiempo real mientras se juega e identifica hábitos respiratorios provocados por eventos específicos (p. ej., la pérdida de puntos) que comprometen seriamente la respiración - es decir, la hiperventilación que produce hipocapnia.',
        'Específicamente, mide los efectos de la hipocapnia en el tiempo de reacción, el tiempo de atención y la precisión en los puntos críticos de los juegos. Luego brinda a los jugadores herramientas y prácticas automatizadas para aprender a desactivar hábitos disfuncionales, desactivar los desencadenantes del hábito y establecer nuevos hábitos que optimicen la respiración y mejoren el rendimiento.',
        'Además de las mediciones de rendimiento mencionadas anteriormente, también puede mejorar la memoria a corto plazo y la toma de decisiones estratégicas, así como reducir la ansiedad de rendimiento y otras emociones comprometedoras, p. ej., la ira provocada por la hipocapnia.',
      ],
      requires: 'NOTA: El Sistema CapnoGO™ E-sports también incluye una versión bloqueada del Módulo Básico; usar Módulos adicionales requiere comprar la versión desbloqueada del Módulo Básico ($250.00).',
    },
    groupwork: {
      name: 'Módulo Groupwork',
      tagline: 'Trabaja simultáneamente con hasta seis instrumentos CapnoGO,\nincluido HRV, en entornos de taller.',
      paragraphs: [
        'Muchos profesionales trabajan con clientes en entornos grupales. En algunos grupos, los miembros comparten su fisiología respiratoria personal entre sí y aprenden unos de otros bajo la guía de un profesional, p. ej., mujeres embarazadas. En otros grupos, los profesionales monitorean la fisiología de sus miembros mientras enfrentan el mismo desafío o realizan la misma actividad, p. ej., socorristas y atletas. Este módulo permite la observación en vivo del comportamiento respiratorio y HRV de hasta seis sujetos a la vez. Los informes únicos de trabajo en grupo, tanto digitales como gráficos, están disponibles en el CapnoDatabase™ (Módulo Management).',
      ],
      requires: 'Este Módulo requiere los Módulos Clients y Management.',
    },
    hrv: {
      name: 'Módulo HRV',
      tagline: 'Vincula tu CapnoSoftware y el Módulo de Celular con dispositivos HRV de terceros.\nIntegra HRV en vivo con la fisiología respiratoria en vivo y los informes de datos.',
      paragraphs: [
        'Personas de todo el mundo realizan entrenamiento de HRV, del cual el entrenamiento respiratorio es una parte importante, para la gestión del estrés y las emociones. El Módulo HRV importa datos de ECG o PPG de fabricantes de sensores Bluetooth de terceros, p. ej., la banda Polar (disponible en Amazon), y amplía la capacidad de CapnoSoftware™ para incluir un entrenamiento integral de biofeedback de HRV en combinación con CapnoLearning®.',
        'Integra aplicaciones personales y profesionales del entrenamiento de HRV con el monitoreo de PCO₂ en computadoras, tabletas y celulares. Los gráficos incluyen frecuencia cardíaca latido a latido en tiempo real, amplitud de arritmia sinusal respiratoria (RSA), historiales de señales (transmisión en vivo de medias o medianas), tiempos de intervalo R-R (taquigrama), gráficos FFT (análisis espectral), bandas de frecuencia individuales (VLF, LF y HF), e índices de activación, tono parasimpático y reserva parasimpática.',
        'Las pantallas incluyen múltiples gráficos de estas mismas señales junto con la fisiología respiratoria, p. ej., PCO₂ bruta y PetCO₂. La aplicación del Módulo de Celular ofrece una versión simplificada de lo anterior.',
      ],
      requires: 'Este Módulo requiere dispositivos Bluetooth HRV de terceros, p. ej., la banda Polar (H9 y H10).',
    },
    management: {
      name: 'Módulo Management',
      tagline: 'Ofrece funciones integrales de gestión de la práctica\npara brindar servicios respiratorios.',
      paragraphs: [
        'El Módulo Management reemplaza al Módulo Reports y, combinado con los Módulos Clients, Trainers y Groupwork, proporciona una gestión integral de personas, actividades y datos, incluyendo clientes, sesiones, múltiples trainers, múltiples instrumentos, trabajo en grupo, seguimiento en campo, alquiler de instrumentos, vinculación con instrumentos independientes, formularios y su finalización, ensamblaje automatizado de informes y asignación de tareas.',
        'Los trainers colegas tienen sus propios inicios de sesión y pueden hacer seguimiento a sus propios clientes, quienes también pueden iniciar sesión para ver sus propios datos de sesión, informes del profesional y formularios completados. El ADMIN (propietario) puede hacer seguimiento a todos los trainers, instrumentos, clientes y sesiones. Este Módulo es accesible tanto desde el CapnoSoftware™ de computadora como desde la aplicación de Celular.',
        'Hay numerosos informes de sesión preconfigurados entre los que elegir, tanto individuales como grupales, que se pueden reconfigurar y guardar. Los profesionales pueden elegir registros específicos y ensamblarlos automáticamente en un único informe integral, p. ej., notas de sesión y de informe, capturas de sesión y de informe, formularios completados, datos numéricos, gráficos y anotaciones. Las herramientas de creación de informes de CapnoDatabase™ en la nube también se pueden usar para crear los mismos informes con datos ubicados fuera de línea en una computadora en lugar de en la cuenta en la nube.',
      ],
    },
    muscles: {
      name: 'Módulo de Músculos (EMG)',
      tagline: 'Integra el CapnoSoftware con sensores EMG Bluetooth de terceros.\nObserva la actividad muscular en vivo durante el CapnoLearning.',
      paragraphs: [
        'La mayoría de los profesionales de biofeedback incluyen entrenamiento de biofeedback muscular (EMG, electromiográfico) mientras realizan biofeedback respiratorio con sus clientes. Este Módulo importa hasta cuatro señales EMG simultáneamente de fabricantes de sensores EMG Bluetooth de terceros.',
        'Este Módulo amplía la capacidad de CapnoSoftware™ para incluir entrenamiento de biofeedback EMG multicanal, combinado con la fisiología respiratoria del CapnoGO™ y la fisiología HRV del Módulo HRV (si está presente). Proporciona pantallas de retroalimentación EMG multigráfico, gráficos de historial EMG y gráficos de entrenamiento EMG izquierda-derecha. El Módulo también amplía el CapnoDatabase™ para incluir informes de datos EMG en combinación con la fisiología respiratoria (y HRV, si está presente).',
      ],
      requires: 'Los sensores EMG deben comprarse directamente al fabricante, p. ej., ANR en www.anrcorp.com.',
    },
    practicums: {
      name: 'Módulo Practicums',
      tagline: 'Las prácticas presentadas en el libro CapnoLearning están automatizadas\npara el aprendizaje personal y las tareas asignadas a los clientes.',
      paragraphs: [
        'El libro CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) describe 14 prácticas (practicums) tanto para la evaluación de hábitos respiratorios propios como de clientes, y para el CapnoLearning®. El Módulo Practicums lleva versiones automatizadas de las 14 prácticas al CapnoSoftware™, junto con instrucciones automatizadas paso a paso y cuestionarios posteriores a la práctica. A medida que se recopilan datos tanto de la práctica como del cuestionario a lo largo de sesiones repetidas, el progreso (o la falta del mismo) se presenta en formatos digitales y gráficos.',
        'Los informes se pueden acceder tanto dentro del propio software de la computadora como en los Módulos Report y Management de CapnoDatabase™.',
      ],
    },
    reports: {
      name: 'Módulo Reports',
      tagline: 'Proporciona informes en PDF para todos los CapnoSystem.\nSi está presente, el Módulo Management reemplaza al Módulo Reports.',
      paragraphs: [
        'El Módulo Reports incluye informes preconfigurados que se pueden personalizar, guardar como archivos PDF e imprimir; acceso a notas de sesión, notas de audio, capturas y grabaciones de Zoom; numerosos controles de gráficos (p. ej., anotación, desplazamiento, zoom), visualización e impresión de tablas de datos numéricos, vinculación de gráficos, visualización de múltiples registros de datos dentro de sesiones específicas y reproducción de señal en vivo; y toma de notas de informe y capturas de datos grabados para incluir en informes PDF. Este Módulo es accesible tanto desde el CapnoSoftware™ de computadora como desde la aplicación de celular.',
      ],
    },
    trainers: {
      name: 'Módulo Trainers',
      tagline: 'Asocia a los profesionales y sus clientes,\nque pasan a formar parte de tu CapnoSystem.',
      paragraphs: [
        'Muchos profesionales trabajan con colegas de la misma organización que pueden estar usando el mismo instrumento CapnoGO™ o instrumentos adicionales propiedad de la misma organización.',
        'Este Módulo proporciona a múltiples profesionales (Trainers) su propio inicio de sesión en la misma cuenta ADMIN (propietario) para trabajar con sus propios clientes. Esto hace posible hacer seguimiento y revisar el trabajo de los profesionales colegas (trainers) con sus clientes, según lo requiera/desee el ADMIN.',
      ],
      requires: 'El Módulo Trainers requiere tanto el Módulo Clients como el Módulo Management.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Para cualquier persona interesada en su propia respiración\nautoconciencia, autoexploración y autorregulación respiratoria.',
      includes: [
        'CapnoHeadset™ con un CapnoSensor™',
        'CapnoSoftware™, Módulo de Computadora (software Apple y/o PC)',
        'CapnoDatabase™, Módulo Report (con cuenta en la nube)',
        'Un año gratis de Suscripción de Software y Nube ($60.00 después)',
      ],
      subscriptions: ['Suscripción anual de Software y Nube: $60.00 (primer año gratis)'],
    },
    esports: {
      subtitle: 'Para jugadores profesionales y serios\nMejorando el rendimiento: físico, cognitivo y emocional.',
      includes: [
        'CapnoHeadset™ con un CapnoSensor™',
        'CapnoSoftware™, Módulo de Aplicación E-sports (software Apple y/o PC)',
        'CapnoDatabase™, Módulo Report (Cuenta en la Nube)',
        'Un año gratis de Suscripción de Software y Nube ($60.00 después)',
      ],
      subscriptions: ['Suscripción anual de Software y Nube: $60.00 (primer año gratis)'],
      note: 'NOTA: los clientes de E-sports que compren módulos adicionales también deben comprar el Módulo Básico desbloqueado.',
    },
    advanced: {
      name: 'CapnoGO™ Sistema Avanzado',
      subtitle: 'Para profesionales independientes que brindan \nservicios de aprendizaje respiratorio a sus clientes.',
      includes: [
        'CapnoGO Basic con cuatro Módulos adicionales:',
        '— Módulo de Funciones Avanzadas (gratis)',
        '— Módulo de Celular',
        '— Módulo Clients',
        '— Módulo Practicums',
      ],
      subscriptions: ['Suscripción anual de Software y Nube: $60.00 (primer año gratis)'],
    },
    professional: {
      name: 'CapnoGO™ Sistema Profesional',
      subtitle: 'Para empresas que ofrecen servicios de aprendizaje respiratorio, \nmientras gestionan personas, actividades y tecnología.',
      includes: [
        'CapnoGO Basic con siete Módulos y servicios adicionales:',
        '— Módulo de Funciones Avanzadas (gratis)',
        '— Módulo de Celular',
        '— Módulo Clients',
        '— Módulo HRV',
        '— Módulo Practicums',
        '— Módulo Management (Base de Datos)',
        '— Módulo Trainers',
        '— Garantía Extendida (dos años y daño accidental)',
      ],
      subscriptions: [
        'Suscripción anual de Software y Nube: $60.00 (primer año gratis)',
        'Un año gratis de Soporte Técnico en Vivo — cuatro citas ($195.00 después)',
      ],
    },
    group: {
      name: 'CapnoGO™ Sistema de Grupo',
      subtitle: 'Para la observación simultánea de la fisiología respiratoria\nen múltiples jugadores durante interacciones grupales.',
      includes: [
        'Cada instrumento incluye:',
        'CapnoHeadset™ con un CapnoSensor™',
        'CapnoSoftware™, Módulo de Computadora + CapnoDatabase™ Módulo Report',
        'Cuatro Módulos adicionales, uno gratis:',
        '— Módulo de Funciones Avanzadas (gratis)',
        '— Módulo Clients',
        '— Módulo Group',
        '— Módulo Management',
      ],
      subscriptions: [
        'Suscripción anual de Software y Nube: $60.00 por instrumento (primer año gratis)',
        'De 2 a 6 instrumentos CapnoGO',
        'De 2 a 6 sensores Bluetooth HRV (con el Módulo HRV)',
      ],
    },
  },
  professionalCriteria: [
    'Un sistema integral para gestionar servicios respiratorios nos parece ideal.',
    'Planeamos usar múltiples instrumentos en nuestro negocio, p. ej., en un centro de fitness.',
    'Más de un profesional usará el CapnoGO™.',
    'Planeamos recopilar datos en el campo, no solo en el sitio.',
    'Los clientes necesitarán sus propios inicios de sesión para ver sus datos e informes.',
    'Planeamos alquilar instrumentos CapnoGO™ a los clientes.',
    'Personalizar y automatizar los informes de datos es importante para nosotros.',
    'Es esencial que podamos crear informes de datos fuera de línea, no solo en la Nube.',
    'Los formularios de entrevista integrados para clientes y trainers nos serían útiles.',
    'Usaremos el CapnoGO™ con fines de investigación.',
    'El trabajo multimodal, es decir, EMG y HRV, es básico para nuestros servicios.',
    'El trabajo en grupo con múltiples clientes e instrumentos se ajusta a nuestro modelo de servicio.',
  ],
}

export default es
