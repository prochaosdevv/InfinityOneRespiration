import type { ContentBlocksData } from './types'

// Spanish translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/es.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const es: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">El CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patente en trámite</p>
      </div>
      <p>
        <strong className="text-gray-900">El CapnoGO™</strong> es un dispositivo de bienestar
        para enseñar, aprender, guiar y explorar el comportamiento respiratorio desde
        perspectivas fisiológicas y conductuales.
      </p>
      <p>
        El CapnoGO reúne la fisiología respiratoria, la tecnología de CO₂ y la ciencia del
        comportamiento para ayudar a los usuarios a aprender comportamientos y hábitos
        respiratorios que optimizan la respiración y el rendimiento.
      </p>
      <p>
        <strong className="text-gray-900">El CapnoGO</strong> es tecnología para identificar,
        modificar, desactivar y aprender hábitos respiratorios que afectan directamente a la
        regulación del dióxido de carbono (CO₂); es decir,{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">El CapnoGO</strong> es un auricular electrónico de
        bienestar que, junto con el CapnoSensor™, el CapnoSoftware™ y el CapnoDatabase™,
        proporciona retroalimentación en tiempo real para aprender a autorregular el CO₂ y
        optimizar la respiración.
      </p>
      <p>
        El <strong className="italic text-gray-900">CapnoGO™</strong> hace mucho más que ofrecer
        información interesante e importante sobre tu respiración; brinda soluciones
        conductuales en tiempo real para optimizar la respiración.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Aplicaciones</h2>
      <p>
        <strong className="italic text-gray-900">El CapnoGO puede ayudar a cualquier persona</strong>{' '}
        con un interés serio en la ciencia de la respiración desde perspectivas fisiológicas y
        de rendimiento, tanto usuarios profesionales como personales. El CapnoGO™ está diseñado
        para ayudar a las personas con deficiencias y síntomas derivados de una respiración
        comprometida a nivel conductual a aprender hábitos respiratorios que mejoren su salud y
        optimicen su rendimiento.
      </p>
      <p>
        <strong className="italic text-gray-900">Las aplicaciones profesionales del CapnoGO</strong>,
        en las que los profesionales asesoran a sus clientes, son relevantes para entrenadores
        deportivos, formadores corporativos, consejeros, socorristas, entrenadores personales de
        fitness, educadores de la salud, profesionales sanitarios, proveedores de servicios
        humanos, profesionales de la salud mental, consultores de rendimiento, entrenadores
        personales, especialistas en autoayuda (p. ej., yoga, meditación) y docentes.
      </p>
      <p>
        <strong className="italic text-gray-900">Las aplicaciones personales del CapnoGO</strong>,
        en las que los usuarios exploran su propia respiración, son relevantes para cualquier
        persona interesada en identificar y aprender sobre comportamientos, hábitos y patrones
        respiratorios que afectan a la salud y el rendimiento personal, incluyendo deficiencias y
        síntomas específicos (p. ej., déficit de atención durante los exámenes).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystems™</h2>
      <p>
        Los <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong> son sistemas de
        aprendizaje respiratorio. Constan de un CapnoHeadset™, un CapnoSensor™, el CapnoSoftware™
        y el CapnoDatabase™, que juntos ofrecen a los usuarios currículos integrales de
        CapnoLearning para aprender a autorregular el CO₂ y optimizar la respiración y el
        rendimiento.
      </p>
      <p>
        El <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, junto con el{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong> electrónico,{' '}
        <span className="text-red-600">ofrece</span> una tecnología innovadora y pionera (patente
        en trámite) que se puede llevar en cualquier lugar y momento para aprender la
        autorregulación respiratoria, incluyendo observación de CO₂, biofeedback y registro de
        datos (p. ej., durante la actividad física).
      </p>
      <p>
        El <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> es modular.
        Consta de 10 módulos de aplicación específicos, los CapnoModules™, para usar en
        computadoras PC y Apple, tabletas y celulares. Los usuarios pueden configurar o
        personalizar CapnoSystems únicos según sus necesidades, o adquirir los Systems
        recomendados: <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (usuarios
        personales), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (jugadores),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (profesionales
        independientes), Professional (empresas) y{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (líderes de talleres).
      </p>
      <p>
        El <strong className="text-gray-900">CapnoDatabase™,</strong> con sus dos módulos en la
        nube, consta de dos aplicaciones de análisis de datos conformes con HIPAA (los Módulos
        Reports y Management) para crear, editar y gestionar informes de datos de respiración y
        fisiología relacionada.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        El <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> luce genial. Es
        un dispositivo de aprendizaje de rendimiento que se ve y actúa como tal. Es ligero (28 g)
        y cómodo. Se coloca sobre las orejas y se envuelve alrededor de la parte posterior de la
        cabeza.
      </p>
      <p>
        Se conecta a su práctico{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (un microsensor de
        CO₂ con microelectrónica) que se sujeta cómodamente a la nariz. Juntos, transmiten datos
        en tiempo real para su visualización y análisis inmediato en computadoras, tabletas y
        celulares, y también recopilan y guardan datos independientemente de dispositivos
        externos para cargarlos más tarde. Este CapnoSensor™ se conecta al CapnoHeadset™ mediante
        un cable plano estrecho, flexible y translúcido por magnetismo, y es reemplazable, cuando
        sea necesario o deseado, en segundos.
      </p>
      <p>
        No hay consumibles (p. ej., cánulas), aunque puedes reemplazar los CapnoSensor™ por
        cualquier motivo y en cualquier momento, p. ej., asignándolos a personas específicas.
        Estos sensores no requieren calibración manual del cero. El agua y las partículas nunca
        son un problema. La calibración de CO₂ no es necesaria; en caso de duda, simplemente
        reemplaza el CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">El CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        El CapnoSensor es un microsensor desechable. Si tu instrumento está fuera de calibración
        o la señal de CO₂ no se lee correctamente, descarta el sensor y reemplázalo por otro.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Uso personal</h4>
          <p className="text-sm text-gray-700">
            Puedes usar un solo sensor indefinidamente para uso personal. Puedes limpiar el
            sensor con alcohol isopropílico al 70%. Usa un frasco con atomizador para hacerlo.
            Sigue las instrucciones que vienen con el CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Uso profesional</h4>
          <p className="text-sm text-gray-700">
            Asigna un CapnoSensor™ a un cliente. Asegúrate de que entiendan que es solo para su
            uso. Incluye el costo en tu tarifa, o cóbralo por separado. Dáselo o véndeselo a tu
            cliente. Escribe su nombre en la bolsa que viene con el CapnoSensor™. Puedes usarlo
            indefinidamente con el mismo cliente. NO uses el mismo CapnoSensor™ con múltiples
            clientes.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Puedes comprar paquetes de cinco CapnoSensor™ por $295.00.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> funciona en computadoras PC y
          Apple. Su Módulo App funciona en celulares (Android e iPhone) y tabletas (incluidos los
          iPad).
        </p>
        <p>
          Como se describe en otra parte, el CapnoSoftware es modular. Está compuesto por{' '}
          <strong className="italic text-[rgb(77,0,77)]">Módulos</strong> de aplicación de
          software que conforman sistemas de aprendizaje respiratorio, los{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong>, que los usuarios
          pueden personalizar o comprar en configuraciones recomendadas según sus preferencias.
        </p>
        <p>
          Incluye numerosas pantallas de retroalimentación inmediata y en tiempo real de la
          fisiología respiratoria, incluyendo PCO₂ bruta, gráfico de capnograma, CO₂ al final de
          la espiración (PetCO₂), frecuencia respiratoria, índice de capnia (índice de déficit de
          CO₂), jadeo, contención de la respiración y respiraciones abortadas.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Gestiona hasta seis CapnoHeadsets™ y dispositivos HRV independientes simultáneamente
          </strong>{' '}
          para realizar trabajo en grupo (con el Módulo Groupwork).{' '}
          <strong className="italic text-gray-900">
            Se conecta automáticamente con dispositivos Bluetooth vestibles de terceros para HRV,
            EMG y SpO₂,
          </strong>{' '}
          y luego muestra, integra y registra sus señales junto con los datos respiratorios de
          CapnoGO™ en vivo y grabados.
        </p>
        <p>
          <strong className="text-gray-900">AYUDA:</strong> Lee{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), mira los
          numerosos video-tutoriales disponibles dentro del software, estudia el manual
          detallado, pídele a nuestra IA respuestas sobre el funcionamiento y las funciones del
          software, y suscríbete a nuestros servicios de soporte de software con consultoría en
          vivo.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        El <strong className="text-gray-900">CapnoDatabase™</strong> consiste en dos sistemas de
        base de datos en la nube completos y conformes con HIPAA (mutuamente excluyentes):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            El <span className="text-[rgb(77,0,77)]">Módulo Report</span> básico, para:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• ver informes de datos;</li>
            <li>• editar informes de datos;</li>
            <li>• descargar informes; y</li>
            <li>• imprimir informes de datos.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            El <span className="text-[rgb(77,0,77)]">Módulo Management</span> completo, para:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• crear, ver, descargar, ensamblar e imprimir informes;</li>
            <li>• gestionar y hacer seguimiento de múltiples Trainers y sus Clients;</li>
            <li>• hacer seguimiento de múltiples instrumentos y detalles de alquiler;</li>
            <li>• informes de datos de trabajo en grupo;</li>
            <li>• completar, guardar, subir, descargar e imprimir formularios de sesión;</li>
            <li>• inicio de sesión independiente de CLIENT para datos, informes y formularios;</li>
            <li>• inicio de sesión independiente de TRAINER para datos, informes y formularios;</li>
            <li>• herramientas de análisis de datos e informes fuera de línea; y</li>
            <li>• numerosas funciones de edición de informes de datos.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Opciones de CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Configuraciones básicas</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              para cualquier persona interesada en su propia respiración — autoconciencia,
              autoexploración y autorregulación respiratoria
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              para jugadores profesionales y serios — mejorar el rendimiento: físico, cognitivo y
              emocional
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">CapnoSystems recomendados</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistema Avanzado</p>
            <p className="text-sm">para profesionales independientes que brindan servicios de aprendizaje respiratorio a sus clientes</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistema Profesional</p>
            <p className="text-sm">
              para empresas que ofrecen servicios de aprendizaje respiratorio, mientras gestionan
              personas, actividades y tecnología
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistema de Grupo (2 a 6 instrumentos)</p>
            <p className="text-sm">
              para la observación simultánea de la fisiología respiratoria en varios jugadores
              durante interacciones grupales
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Nota:</strong> Puedes agregar Módulos a cualquiera de estos sistemas en cualquier
        momento, p. ej., el Módulo de Músculos (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Avanzado o Profesional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        El CapnoSystem™ Professional es para profesionales, trainers y consultores que brindan
        servicios respiratorios como parte integral de sus negocios, p. ej., consultoría de
        rendimiento. Si cualquier número de las siguientes características/funciones te parecen
        ciertas, te recomendamos un CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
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
        ].map((item) => (
          <div key={item} className="flex items-start">
            <span className="text-black font-bold mr-3">→</span>
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
  ),

  instruments: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Múltiples instrumentos</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Los Módulos de Aplicación son componentes de instrumentos específicos. Una vez
        comprados, se asignan a CapnoHeadsets™ específicos. Cada instrumento requiere su propia
        configuración de Módulos.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Si decides comprar instrumentos adicionales</strong>, puedes
        optar por configurar cuentas <strong>INDEPENDIENTES</strong> para cada uno de ellos{' '}
        <strong>O</strong> incluirlos en la <strong>MISMA</strong> cuenta. Si los incluyes en la
        misma cuenta, los datos de todos ellos se gestionan juntos con las mismas credenciales de
        inicio de sesión. Para configurar múltiples sistemas dentro de la misma cuenta, configura
        cada instrumento CapnoGO con al menos los siguientes tres Módulos:{' '}
        <strong className="italic">Funciones Avanzadas, Clients y Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Si agregas un Módulo HRV a un sistema CapnoGO, por ejemplo, pero no a los demás, el
        trabajo con HRV solo será posible mientras uses ese instrumento. Vincular dos
        instrumentos CapnoGO™ configurados como Sistemas Avanzados, por ejemplo, requiere
        comprar dos Módulos Management, uno para cada Sistema Avanzado.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Productos</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>

      <p className="font-bold italic mt-6">CapnoSystems™ preconfigurados recomendados:</p>
      <p>La compra de un System incluye el Módulo de Funciones Avanzadas de forma gratuita.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          Sistema Avanzado <span className="italic">CapnoGO™</span>:{' '}
          <strong className="text-black">$1,745.00</strong>
        </p>
        <p>
          Sistema Profesional <span className="italic">CapnoGO™</span>:{' '}
          <strong className="text-black">$2,495.00</strong>
        </p>
        <p>
          Sistema de Grupo <span className="italic">CapnoGO™</span> (2 a 6 instrumentos):{' '}
          <strong className="text-black">$1,745 cada uno</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Módulos individuales:</span>{' '}
          <strong className="text-black">$250.00 cada uno</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">$295.00</strong> por paquete de cinco
        </p>
      </div>

      <div className="mt-6">
        <p>
          Garantía extendida: <strong className="text-black">$145.00</strong>
        </p>
        <p>Debe comprarse junto con el CapnoGO™</p>
        <p>Dos años, daño accidental</p>
        <p>No incluye el CapnoSensor™ desechable</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Suscripciones anuales</h2>

      <p className="font-bold">
        Suscripción de Software y Nube: <strong className="text-black">$60.00</strong>
      </p>
      <p className="italic mt-4">Incluye los siguientes servicios:</p>
      <p>Soporte de IA</p>
      <p>Actualizaciones de software</p>
      <p>Revisiones de software</p>
      <p>Cuenta en la Nube de la Base de Datos</p>

      <p className="font-bold mt-6">
        Soporte Técnico en Vivo: <strong className="text-black">$195.00</strong>
      </p>
      <p className="mt-2">Soporte de software y aplicación en vivo con cita previa</p>
      <p>Incluye cuatro citas</p>
      <p>Este servicio NO incluye consultoría respiratoria.</p>
    </div>
  ),

  'system-detail': {
    price: 'Precio',
    includes: 'Incluye',
  },

  'products-label': 'Productos',
  'annual-subscriptions-label': 'Suscripciones Anuales',
}

export default es
