import type { SlideData } from '../slides'

// Spanish slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const es: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>El <strong className="text-brand">CapnoHeadset™</strong> luce genial. Es un dispositivo de aprendizaje de rendimiento que se ve y actúa como tal. Es ligero (28 g) y cómodo. Se coloca sobre las orejas y se envuelve alrededor de la parte posterior de la cabeza.</p>
        <p>Se conecta a su práctico <strong className="text-brand">CapnoSensor™</strong> (un microsensor de CO₂ con microelectrónica) que se sujeta cómodamente a la nariz. Juntos, transmiten datos en tiempo real para su visualización y análisis inmediato en computadoras, tabletas y celulares, y <em><strong>también recopilan y guardan datos independientemente de dispositivos externos para cargarlos más tarde.</strong></em> Este CapnoSensor™ se conecta al CapnoHeadset™ mediante un cable plano estrecho, flexible y translúcido por magnetismo, y es reemplazable, cuando sea necesario o deseado, en segundos.</p>
        <p>No hay consumibles (p. ej., cánulas), aunque puedes reemplazar los CapnoSensor™ por cualquier motivo y en cualquier momento, p. ej., asignándolos a personas específicas. Estos sensores no requieren calibración manual del cero. El agua y las partículas nunca son un problema. La calibración de CO₂ no es necesaria; en caso de duda, simplemente reemplaza el CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>El CapnoSoftware™ funciona en computadoras PC y Apple. Su Módulo App funciona en celulares (Android e iPhone) y tabletas (incluidos los iPad).</p>
        <p>Como se describe en otra parte, el CapnoSoftware es modular. Está compuesto por <strong className="text-brand">MÓDULOS</strong> de aplicación de software que conforman sistemas de aprendizaje respiratorio, los <strong className="text-brand">CapnoSystem</strong>, que los usuarios pueden personalizar o comprar en configuraciones recomendadas según sus preferencias.</p>
        <p>Incluye numerosas pantallas de retroalimentación inmediata y en tiempo real de la fisiología respiratoria, incluyendo PCO₂ bruta, gráfico de capnograma, CO₂ al final de la espiración (PetCO₂), frecuencia respiratoria, índice de capnia (índice de déficit de CO₂), jadeo, contención de la respiración y respiraciones abortadas.</p>
        <p><em><strong>Gestiona hasta seis CapnoHeadset™ y dispositivos HRV independientes simultáneamente</strong></em> para realizar trabajo en grupo (con el Módulo Groupwork).</p>
        <p><em><strong>Se conecta automáticamente con dispositivos Bluetooth vestibles de terceros para HRV, EMG y SpO₂</strong></em>, y luego muestra, integra y registra sus señales junto con los datos respiratorios de CapnoGO™ en vivo y grabados.</p>
        <p><strong>AYUDA:</strong> Lee <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), mira los numerosos video-tutoriales disponibles dentro del software, estudia el manual detallado, pídele a nuestra IA respuestas sobre el funcionamiento y las funciones del software, y suscríbete a nuestros servicios de soporte de software con consultoría en vivo.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>El CapnoDatabase™ consiste en dos sistemas de base de datos en la nube completos y conformes con HIPAA (mutuamente excluyentes):</p>
        <p><strong>(1) el Módulo Report básico, para:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>ver informes de datos</li>
          <li>editar informes de datos</li>
          <li>descargar informes</li>
          <li>imprimir informes de datos</li>
        </ul>
        <p><strong>(2) el Módulo Management completo, para:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>crear, ver, descargar, ensamblar e imprimir informes</li>
          <li>gestionar y hacer seguimiento de múltiples Trainers y sus Clients</li>
          <li>hacer seguimiento de múltiples instrumentos y detalles del negocio de alquiler</li>
          <li>informes de datos de trabajo en grupo</li>
          <li>completar, guardar, subir, descargar e imprimir formularios de sesión</li>
          <li>inicio de sesión independiente de CLIENT para acceder a datos, informes y formularios</li>
          <li>inicio de sesión independiente de TRAINER para acceder a datos, informes y formularios</li>
          <li>herramientas de análisis de datos e informes fuera de línea</li>
          <li>numerosas funciones de edición de informes de datos</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Módulo Básico',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Incluye software para PC y Apple, y viene con todos los CapnoSystem.</p>
        <p>El Módulo Básico incluye protocolos de prueba respiratoria, desafíos de tareas, pantallas de señal e historial en vivo, herramientas de gestión de pantalla, herramientas de gestión de señal, entrenamiento con plantillas de respiración, pantallas de entrenamiento de biofeedback, captura de imágenes de pantalla y gráficos (capturas), toma de notas de texto en sesión en vivo, toma de notas de audio en sesión en vivo, guardado de notas y capturas en una carpeta del escritorio (independientemente de la grabación de datos), retroalimentación auditiva, retroalimentación verbal, monitoreo en segundo plano (p. ej., mientras trabajas en tu computadora), gestión de umbrales de señal, anotación de gráficos en vivo, integración con sensores Bluetooth SpO₂ de terceros, creación de múltiples registros de datos dentro de sesiones grabadas, y numerosas funciones de pantalla y visualización como congelar señal, eje X en tiempo absoluto vs. tiempo de reloj, ajuste de tamaño de fuente, y alternancia entre PetCO₂ y PaCO₂ estimada.</p>
      </div>
    ),
  },
  13: {
    title: 'Módulo de Funciones Avanzadas',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Incluye muchas funciones útiles, incluida la vinculación (tethering) con otros usuarios.</p>
        <p>Además de las funciones estándar del Módulo Básico, el Módulo de Funciones Avanzadas ofrece numerosas funciones de software adicionales, incluyendo agregar gráficos históricos a las pantallas de señal en vivo (p. ej., respiraciones por minuto e índice de capnia), superposición de múltiples señales en el mismo gráfico (p. ej., PCO₂ con HRV), biofeedback de PetCO₂ arterial estimada (PaCO₂), opciones alternativas de biofeedback visual (cambios de color de señal y fondo), creación/guardado de secuencias de tareas automatizadas (p. ej., línea base, estresor, recuperación), pantallas digitales de múltiples medias o medianas sobre los gráficos en vivo (la Barra de Nombre), presentación digital de valores de señal relacionados sobre los gráficos en vivo, p. ej., respiraciones por minuto (la Barra Corolario), una opción de "borrar pantalla", alternativas de unidad de medida de señal (mmHg, kPa, %), posicionamiento del eje Y (a la izquierda o a la derecha del gráfico), presentación de líneas de cuadrícula en los gráficos (SÍ/NO), opciones de visualización de señal (p. ej., líneas, barras), asignación de color de señal, control de ocultación de señal (ON, OFF), opciones de visualización de umbrales (p. ej., colores y fondo), guardado de opciones predeterminadas alternativas de pantalla inicial, <strong>y vinculación (tethering) con otros propietarios de CapnoGO™</strong>, es decir, guardar los datos provenientes de los instrumentos de los clientes en las cuentas en la nube del profesional.</p>
        <p className="italic font-semibold">El tethering significa vincular tu CapnoGO™ al CapnoGO™ de otra persona. Requiere el Módulo Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'Módulo de Celular',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Practica CapnoLearning en el campo.</p>
        <p>Muchos usuarios prefieren trabajar en tabletas y celulares en lugar de en computadoras. Trabajar en una computadora también puede ser incómodo o incluso imposible. La aplicación para celular funciona tanto con Android como con iPhone y se puede descargar desde la Apple App Store o la Play Store. Los datos se almacenan en el Módulo Report o en el Módulo Management.</p>
        <p>El monitoreo en tiempo real, el biofeedback y el registro de datos del Módulo de Celular incluyen PCO₂ bruta (capnograma), PetCO₂, índice de capnia, respiraciones por minuto, y fisiología de SpO₂ y HRV de terceros <b>(solo con el Módulo HRV)</b>.
        </p>
        <p>
           Las funciones de la aplicación incluyen entrenamiento con plantillas de respiración, protocolos de prueba (p. ej., frecuencias respiratorias), opciones de desafío de tareas, toma de notas de texto y audio, captura de pantalla (capturas), controles de señal y umbral (p. ej., función de congelar), ajustes de retroalimentación verbal, lecturas digitales (p. ej., SpO₂), selección de Client y Trainer (solo con los Módulos Clients y Trainers), y función de carga de datos desde el CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Módulo Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Recopila datos de clientes, notas de texto, notas de audio y capturas. Genera informes.</p>
        <p>Los profesionales que brindan servicios de evaluación y aprendizaje respiratorio necesariamente querrán recopilar datos de sesión y generar informes de sesión para clientes específicos, o en el caso de otros usuarios: familiares, amigos y colegas. Este Módulo brinda esta capacidad. Sin él, solo puedes registrar datos y guardar información bajo un solo nombre (Self).</p>
        <p>Puedes crear y editar Perfiles de Client y guardar datos brutos, notas de sesión, capturas de pantalla y notas de audio en tu Módulo Report de CapnoDatabase™. Puedes seleccionar un Client existente o crear uno nuevo antes o después de ingresar a las pantallas en vivo. También puedes brindar a tu Client un inicio de sesión único de base de datos propio para ver sus propios datos e informes.</p>
      </div>
    ),
  },
  16: {
    title: 'Módulo E-sports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Monitorea la respiración (CO₂) en momentos de fracaso y éxito mientras juegas. Registra el tiempo de reacción, el tiempo de atención y la precisión.</p>
        <p>El Módulo integra CapnoLearning® con los juegos profesionales de E-sports, incluyendo <em>League of Legends</em>, <em>Counter-Strike 2</em> y <em>Dota 2</em>. El Módulo rastrea el CO₂ en tiempo real mientras se juega e identifica hábitos respiratorios provocados por eventos específicos (p. ej., la pérdida de puntos) que comprometen seriamente la respiración — es decir, la hiperventilación que produce hipocapnia.</p>
        <p>Específicamente, mide los efectos de la hipocapnia en el tiempo de reacción, el tiempo de atención y la precisión en los puntos críticos de los juegos. Luego brinda a los jugadores herramientas y prácticas automatizadas para aprender a desactivar hábitos disfuncionales, desactivar los desencadenantes del hábito y establecer nuevos hábitos que optimicen la respiración y mejoren el rendimiento.</p>
        <p>Además de las mediciones de rendimiento mencionadas anteriormente, también puede mejorar la memoria a corto plazo y la toma de decisiones estratégicas, así como reducir la ansiedad de rendimiento y otras emociones comprometedoras, p. ej., la ira provocada por la hipocapnia.</p>
        <p className="font-semibold italic text-gray-600">NOTA: El Sistema CapnoGO™ E-sports también incluye una versión bloqueada del Módulo Básico; usar Módulos adicionales requiere comprar la versión desbloqueada del Módulo Básico ($250.00).</p>
      </div>
    ),
  },
  17: {
    title: 'Módulo Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Trabaja simultáneamente con hasta seis instrumentos CapnoGO, incluido HRV, en entornos de taller.</p>
        <p>Muchos profesionales trabajan con clientes en entornos grupales. En algunos grupos, los miembros comparten su fisiología respiratoria personal entre sí y aprenden unos de otros bajo la guía de un profesional, p. ej., mujeres embarazadas. En otros grupos, los profesionales monitorean la fisiología de sus miembros mientras enfrentan el mismo desafío o realizan la misma actividad, p. ej., socorristas y atletas. Este módulo permite la observación en vivo del comportamiento respiratorio y HRV de hasta seis sujetos a la vez. Los informes únicos de trabajo en grupo, tanto digitales como gráficos, están disponibles en el CapnoDatabase™ (Módulo Management).</p>
        <p className="italic font-semibold">Este Módulo requiere los Módulos Clients y Management.</p>
      </div>
    ),
  },
  18: {
    title: 'Módulo HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Vincula tu CapnoSoftware y el Módulo de Celular con dispositivos HRV de terceros. Integra HRV en vivo con la fisiología respiratoria en vivo y los informes de datos.</p>
        <p>Personas de todo el mundo realizan entrenamiento de HRV, del cual el entrenamiento respiratorio es una parte importante, para la gestión del estrés y las emociones. El Módulo HRV importa datos de ECG o PPG de fabricantes de sensores Bluetooth de terceros, p. ej., la banda Polar (disponible en Amazon), y amplía la capacidad de CapnoSoftware™ para incluir un entrenamiento integral de biofeedback de HRV en combinación con CapnoLearning®.</p>
        <p>Integra aplicaciones personales y profesionales del entrenamiento de HRV con el monitoreo de PCO₂ en computadoras, tabletas y celulares. Los gráficos incluyen frecuencia cardíaca latido a latido en tiempo real, amplitud de arritmia sinusal respiratoria (RSA), historiales de señales (transmisión en vivo de medias o medianas), tiempos de intervalo R-R (taquigrama), gráficos FFT (análisis espectral), bandas de frecuencia individuales (VLF, LF y HF), e índices de activación, tono parasimpático y reserva parasimpática.</p>
        <p>Las pantallas incluyen múltiples gráficos de estas mismas señales junto con la fisiología respiratoria, p. ej., PCO₂ bruta y PetCO₂. La aplicación del Módulo de Celular ofrece una versión simplificada de lo anterior.</p>
        <p className="italic font-semibold">Este Módulo requiere dispositivos Bluetooth HRV de terceros, p. ej., la banda Polar (H9 y H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Módulo Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Ofrece funciones integrales de gestión de la práctica para brindar servicios respiratorios.</p>
        <p>El Módulo Management reemplaza al Módulo Reports y, combinado con los Módulos Clients, Trainers y Groupwork, proporciona una gestión integral de personas, actividades y datos, incluyendo clientes, sesiones, múltiples trainers, múltiples instrumentos, trabajo en grupo, seguimiento en campo, alquiler de instrumentos, vinculación con instrumentos independientes, formularios y su finalización, ensamblaje automatizado de informes y asignación de tareas.</p>
        <p>Los trainers colegas tienen sus propios inicios de sesión y pueden hacer seguimiento a sus propios clientes, quienes también pueden iniciar sesión para ver sus propios datos de sesión, informes del profesional y formularios completados. El ADMIN (propietario) puede hacer seguimiento a todos los trainers, instrumentos, clientes y sesiones. Este Módulo es accesible tanto desde el CapnoSoftware™ de computadora como desde la aplicación de Celular.</p>
        <p>Hay numerosos informes de sesión preconfigurados entre los que elegir, tanto individuales como grupales, que se pueden reconfigurar y guardar. Los profesionales pueden elegir registros específicos y ensamblarlos automáticamente en un único informe integral, p. ej., notas de sesión y de informe, capturas de sesión y de informe, formularios completados, datos numéricos, gráficos y anotaciones.</p>
        <p>Las herramientas de creación de informes de CapnoDatabase™ en la nube <strong>también se pueden usar para crear los mismos informes con datos ubicados fuera de línea en una computadora</strong> en lugar de en la cuenta en la nube.</p>
      </div>
    ),
  },
  20: {
    title: 'Módulo de Músculos (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integra el CapnoSoftware con sensores EMG Bluetooth de terceros. Observa la actividad muscular en vivo durante el CapnoLearning.</p>
        <p>La mayoría de los profesionales de biofeedback incluyen entrenamiento de biofeedback muscular (EMG, electromiográfico) mientras realizan biofeedback respiratorio con sus clientes. Este Módulo importa hasta cuatro señales EMG simultáneamente de fabricantes de sensores EMG Bluetooth de terceros.</p>
        <p>Este Módulo amplía la capacidad de CapnoSoftware™ para incluir entrenamiento de biofeedback EMG multicanal, combinado con la fisiología respiratoria del CapnoGO™ y la fisiología HRV del Módulo HRV (si está presente). Proporciona pantallas de retroalimentación EMG multigráfico, gráficos de historial EMG y gráficos de entrenamiento EMG izquierda-derecha. El Módulo también amplía el CapnoDatabase™ para incluir informes de datos EMG en combinación con la fisiología respiratoria (y HRV, si está presente).</p>
        <p className="italic font-semibold">Los sensores EMG deben comprarse directamente al fabricante, p. ej., ANR en <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Módulo Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Las prácticas presentadas en el libro CapnoLearning están automatizadas para el aprendizaje personal y las tareas asignadas a los clientes.</p>
        <p>El libro <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) describe 14 prácticas (practicums) tanto para la evaluación de hábitos respiratorios propios como de clientes, y para el CapnoLearning®. El Módulo Practicums lleva versiones automatizadas de las 14 prácticas al CapnoSoftware™, junto con instrucciones automatizadas paso a paso y cuestionarios posteriores a la práctica. A medida que se recopilan datos tanto de la práctica como del cuestionario a lo largo de sesiones repetidas, el progreso (o la falta del mismo) se presenta en formatos digitales y gráficos.</p>
        <p>Los informes se pueden acceder tanto dentro del propio software de la computadora como en los Módulos Report y Management de CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Módulo Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Proporciona informes en PDF para todos los CapnoSystem. Si está presente, el Módulo Management reemplaza al Módulo Reports.</p>
        <p>El Módulo Reports incluye informes preconfigurados que se pueden personalizar, guardar como archivos PDF e imprimir; acceso a notas de sesión, notas de audio, capturas y grabaciones de Zoom; numerosos controles de gráficos (p. ej., anotación, desplazamiento, zoom), visualización e impresión de tablas de datos numéricos, vinculación de gráficos, visualización de múltiples registros de datos dentro de sesiones específicas y reproducción de señal en vivo; y toma de notas de informe y capturas de datos grabados para incluir en informes PDF. Este Módulo es accesible tanto desde el CapnoSoftware™ de computadora como desde la aplicación de celular.</p>
      </div>
    ),
  },
  23: {
    title: 'Módulo Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Asocia a los profesionales y sus clientes, que pasan a formar parte de tu CapnoSystem.</p>
        <p>Muchos profesionales trabajan con colegas de la misma organización que pueden estar usando el mismo instrumento CapnoGO™ o instrumentos adicionales propiedad de la misma organización.</p>
        <p>Este Módulo proporciona a múltiples profesionales (Trainers) su propio inicio de sesión en la misma cuenta ADMIN (propietario) para trabajar con sus propios clientes. Esto hace posible hacer seguimiento y revisar el trabajo de los profesionales colegas (trainers) con sus clientes, según lo requiera/desee el ADMIN.</p>
        <p className="italic font-semibold">El Módulo Trainers requiere tanto el Módulo Clients como el Módulo Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para cualquier persona interesada en su propia respiración<br />autoconciencia, autoexploración y autorregulación respiratoria</p>
        <div>
          <p className="font-bold underline mb-2">INCLUYE:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ con un CapnoSensor™</li>
            <li>CapnoSoftware™, Módulo Computer (software Apple y/o PC)</li>
            <li>CapnoDatabase™, Módulo Report (con cuenta en la nube)</li>
            <li>Un año gratis de Suscripción de Software y Nube</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Precio: $995.00</p> */}
          <p className="text-gray-500 text-xs">Suscripción anual de Software y Nube: $60.00 (primer año gratis)</p>
          <p className="text-gray-500 text-xs">(revisiones, actualizaciones, cuenta en la nube)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para jugadores profesionales y serios<br />Mejorar el rendimiento - físico, cognitivo y emocional</p>
        <div>
          <p className="font-bold underline mb-2">INCLUYE:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ con un CapnoSensor™</li>
            <li>CapnoSoftware™, Módulo de Aplicación E-sports (software Apple y/o PC)</li>
            <li>CapnoDatabase™, Módulo Report (cuenta en la nube)</li>
            <li>Un año gratis de Suscripción de Software y Nube</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">NOTA: los clientes de E-sports que compren módulos adicionales también deben comprar el Módulo Básico desbloqueado.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Precio: $995.00</p> */}
          <p className="text-gray-500 text-xs">Suscripción anual de Software y Nube: $60.00 (primer año gratis)</p>
          <p className="text-gray-500 text-xs">(revisiones, actualizaciones, cuenta en la nube)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Sistema Avanzado',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para profesionales independientes que brindan<br />servicios de aprendizaje respiratorio a sus clientes</p>
        <div>
          <p className="font-bold underline mb-2">INCLUYE:</p>
          <p>CapnoGO Basic con</p>
          <p className="font-bold italic mt-1">Cuatro Módulos adicionales</p>
          <ul className="space-y-1 mt-1">
            <li>Módulo de Funciones Avanzadas (gratis)</li>
            <li>Módulo de Celular</li>
            <li>Módulo Clients</li>
            <li>Módulo Practicums</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Precio: $1,745.00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Sistema Profesional',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para empresas que ofrecen servicios de aprendizaje respiratorio,<br />mientras gestionan personas, actividades y tecnología</p>
        <div>
          <p className="font-bold underline mb-2">INCLUYE:</p>
          <p>CapnoGO Basic con</p>
          <p className="font-bold italic mt-1">SIETE Módulos adicionales con servicios adicionales</p>
          <ul className="space-y-1 mt-1">
            <li>Módulo de Funciones Avanzadas (gratis)</li>
            <li>Módulo de Celular</li>
            <li>Módulo Clients</li>
            <li>Módulo HRV</li>
            <li>Módulo Practicums</li>
            <li>Módulo Management (Base de Datos)</li>
            <li>Módulo Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Garantía Extendida (dos años y daño accidental)</li>
            <li>Un año gratis de Soporte Técnico en Vivo - cuatro citas ($195.00 después)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Precio: $2,495.00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: '¿Qué CapnoSystem™ — Avanzado o Profesional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>El CapnoSystem™ Professional es para profesionales, trainers y consultores que brindan servicios respiratorios como parte integral de sus negocios, p. ej., consultoría de rendimiento. Si <strong>cualquier número</strong> de las siguientes características/funciones te parecen ciertas, te recomendamos un CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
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
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-brand flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  30: {
    title: 'CapnoGO™ Sistema de Grupo',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para observación simultánea de la fisiología respiratoria<br />en múltiples jugadores durante interacciones grupales</p>
        <div>
          <p className="font-bold underline mb-2">INCLUYE:</p>
          <p>CapnoGO Basic con</p>
          <p className="font-bold italic mt-1">Cuatro Módulos adicionales</p>
          <ul className="space-y-1 mt-1">
            <li>Módulo de Funciones Avanzadas (gratis)</li>
            <li>Módulo Clients</li>
            <li>Módulo Group</li>
            <li>Módulo Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Precio: $1,745.00, cada CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">cada CapnoGO™</p>
          <p className="text-gray-500 text-xs">De 2 a 6 instrumentos CapnoGO</p>
          <p className="text-gray-500 text-xs">De 2 a 6 sensores Bluetooth HRV (con el Módulo HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'El CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>El CapnoSensor es un microsensor desechable. Si tu instrumento está fuera de calibración o la señal de CO₂ no se lee correctamente, descarta el sensor y reemplázalo por otro.</p>
        <p><strong>Uso personal:</strong> Puedes usar un solo sensor indefinidamente para uso personal. Puedes limpiar el sensor con alcohol isopropílico al 70%. Usa un frasco con atomizador para hacerlo. Sigue las instrucciones que vienen con el CapnoSensor™.</p>
        <p><strong>Uso profesional:</strong> Asigna un CapnoSensor™ a un cliente. Asegúrate de que entiendan que es solo para su uso. Incluye el costo en tu tarifa, o cóbralo por separado. Dáselo o véndeselo a tu cliente. Escribe su nombre en la bolsa que viene con el CapnoSensor™. Puedes usarlo indefinidamente con el mismo cliente. NO uses el mismo CapnoSensor™ con múltiples clientes.</p>
        {/* <p className="font-semibold text-brand">Puedes comprar paquetes de cinco CapnoSensor™ por $295.00.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Múltiples Instrumentos',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Los Módulos de Aplicación son componentes de instrumentos específicos. Una vez comprados, se asignan a CapnoHeadset™ específicos. Cada instrumento requiere su propia configuración de Módulos.</p>
        <p><em><strong>Si decides comprar instrumentos adicionales</strong></em>, puedes optar por configurar cuentas <strong>INDEPENDIENTES</strong> para cada uno de ellos <strong>O</strong> incluirlos en la <strong>MISMA</strong> cuenta. Si los incluyes en la misma cuenta, los datos de todos ellos se gestionan juntos con las mismas credenciales de inicio de sesión. Para configurar múltiples sistemas dentro de la misma cuenta, configura cada instrumento CapnoGO con al menos los siguientes tres Módulos: Funciones Avanzadas, Clients y Management.</p>
        <p>Si agregas un Módulo HRV a un sistema CapnoGO, por ejemplo, pero no a los demás, el trabajo con HRV solo será posible mientras uses ese instrumento. Vincular dos instrumentos CapnoGO™ configurados como Sistemas Avanzados, por ejemplo, requiere comprar dos Módulos Management, uno para cada Sistema Avanzado.</p>
      </div>
    ),
  },
  33: {
    title: 'Suscripciones Anuales',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Suscripción de Software y Nube: $60.00</p>
          <p className="italic mb-2">Incluye los siguientes servicios:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Soporte de IA</li>
            <li>Actualizaciones de software</li>
            <li>Revisiones de software</li>
            <li>Cuenta en la Nube de la Base de Datos</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Soporte Técnico en Vivo: $195.00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Soporte de software y aplicación en vivo con cita previa</li>
            <li>Incluye cuatro citas</li>
            <li className="text-red-600 font-medium">Este servicio NO incluye consultoría respiratoria.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Garantía Extendida',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">MEJORAS</p>
          <ul className="space-y-1">
            <li>Mejora de Básico a Avanzado: $750.00</li>
            <li>Mejora de Básico a Profesional: $1,500</li>
            <li>Mejora de Avanzado a Profesional: $750.00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Paquete de Cinco: $295.00 ($59.00 cada uno)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">GARANTÍA EXTENDIDA</p> */}
          <ul className="space-y-1">
            <li>Debe comprarse junto con el CapnoGO™</li>
            <li>Dos años, $145.00</li>
            <li>Daño accidental</li>
            <li>No incluye el CapnoSensor™ desechable</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default es
