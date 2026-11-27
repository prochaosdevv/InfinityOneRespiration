import type { ContentBlocksData } from './types'

// Russian translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/ru.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const ru: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Патент находится на рассмотрении</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> — это оздоровительное устройство
        для обучения, изучения, руководства и исследования дыхательного поведения с
        респираторной и поведенческой точек зрения.
      </p>
      <p>
        CapnoGO объединяет респираторную физиологию, технологию CO₂ и поведенческую науку,
        помогая пользователям осваивать модели дыхания и привычки, которые оптимизируют
        дыхание и результативность.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> — это технология для выявления,
        изменения, отключения и изучения дыхательных привычек, которые напрямую влияют на
        регуляцию углекислого газа (CO₂); то есть{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> — это электронная оздоровительная
        гарнитура, которая вместе с CapnoSensor™, CapnoSoftware™ и CapnoDatabase™ обеспечивает
        обратную связь в реальном времени для обучения саморегуляции CO₂ и оптимизации
        дыхания.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> делает гораздо больше, чем
        просто предоставляет интересную и важную информацию о вашем дыхании; он предлагает
        поведенческие решения в реальном времени для оптимизации дыхания.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Применение</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO может помочь любому</strong>, кто
        серьёзно интересуется наукой о дыхании с респираторной и результативной точек зрения,
        включая как профессиональных, так и личных пользователей. CapnoGO™ разработан, чтобы
        помочь людям с дефицитами и симптомами, вызванными поведенчески нарушенным дыханием,
        освоить дыхательные привычки, которые улучшают здоровье и оптимизируют
        результативность.
      </p>
      <p>
        <strong className="italic text-gray-900">Профессиональное применение CapnoGO</strong>,
        когда специалисты консультируют клиентов, актуально для спортивных тренеров,
        корпоративных тренеров, консультантов, специалистов экстренных служб, фитнес-тренеров,
        педагогов в области здоровья, медицинских работников, специалистов социальных служб,
        специалистов в области психического здоровья, консультантов по результативности,
        персональных тренеров, специалистов по самопомощи (например, йога, медитация) и
        преподавателей.
      </p>
      <p>
        <strong className="italic text-gray-900">Личное применение CapnoGO</strong>, когда
        пользователи исследуют собственное дыхание, актуально для всех, кто заинтересован в
        выявлении и изучении дыхательного поведения, привычек и паттернов, влияющих на личное
        здоровье и результативность, включая конкретные дефициты и симптомы (например,
        дефицит внимания во время сдачи экзаменов).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystems™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong> — это системы
        обучения дыханию. Они состоят из CapnoHeadset™, CapnoSensor™, CapnoSoftware™ и
        CapnoDatabase™, которые вместе предоставляют пользователям комплексные учебные
        программы CapnoLearning для обучения саморегуляции CO₂ с целью оптимизации дыхания и
        результативности.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong> вместе с
        электронным <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>{' '}
        <span className="text-red-600">обеспечивает</span> инновационную прорывную технологию
        (патент находится на рассмотрении), которую можно носить где угодно и когда угодно
        для обучения респираторной саморегуляции, включая наблюдение за CO₂, биологическую
        обратную связь и запись данных (например, во время спортивной активности).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> является
        модульным. Он состоит из 10 специальных прикладных модулей, CapnoModules™, для
        использования на компьютерах PC и Apple, планшетах и мобильных телефонах.
        Пользователи могут настраивать или персонализировать уникальные CapnoSystems в
        соответствии со своими потребностями либо приобрести рекомендуемые Systems:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (личные пользователи),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (геймеры),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (практикующие
        специалисты-одиночки), Professional (организации) и{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (руководители групповых
        занятий).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™,</strong> с двумя облачными модулями,
        состоит из двух соответствующих HIPAA приложений для анализа данных (модули Reports и
        Management) для создания, редактирования и управления отчётами о данных дыхания и
        связанной физиологии.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> выглядит
        стильно. Это устройство для обучения повышению эффективности, которое так выглядит и
        так работает. Оно лёгкое (28 г) и удобное. Оно надевается на уши и охватывает затылок.
      </p>
      <p>
        Оно подключается к удобному съёмному{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (микродатчику
        CO₂ с микроэлектроникой), который удобно крепится на носу. Вместе они передают данные
        в реальном времени для немедленного отображения и анализа на компьютерах, планшетах
        и мобильных телефонах, а также собирают и сохраняют данные независимо от внешних
        устройств для последующей загрузки. Этот CapnoSensor™ подключается к CapnoHeadset™
        через узкий гибкий полупрозрачный плоский провод с помощью магнита и заменяется, при
        необходимости или желании, за секунды.
      </p>
      <p>
        Расходных материалов нет (например, канюль), хотя вы можете заменять CapnoSensor™ по
        любой причине в любое время, например, назначая их конкретным людям. Эти датчики не
        требуют ручной калибровки нуля. Вода и частицы никогда не являются проблемой.
        Калибровка CO₂ не требуется; в случае сомнений просто замените CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor — это одноразовый микродатчик. Если ваш инструмент не откалиброван или
        сигнал CO₂ считывается неправильно, выбросьте датчик и замените его другим.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Личное использование</h4>
          <p className="text-sm text-gray-700">
            Вы можете использовать один датчик неограниченно долго для личного использования.
            Вы можете очищать датчик 70%-ным изопропиловым спиртом. Используйте для этого
            распылитель. Следуйте инструкциям, прилагаемым к CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Профессиональное использование</h4>
          <p className="text-sm text-gray-700">
            Назначьте CapnoSensor™ клиенту. Убедитесь, что он понимает, что это только для
            его использования. Включите стоимость в свой гонорар или взимайте её отдельно.
            Отдайте или продайте его своему клиенту. Напишите его имя на пакете, прилагаемом
            к CapnoSensor™. Вы можете использовать его неограниченно долго с одним и тем же
            клиентом. НЕ используйте один и тот же CapnoSensor™ с несколькими клиентами.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Вы можете приобрести упаковки по пять CapnoSensor™ за $295.00.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> работает на компьютерах
          PC и Apple. Его модуль App работает на мобильных телефонах (Android и iPhone) и
          планшетах (включая iPad).
        </p>
        <p>
          Как описано в другом месте, CapnoSoftware является модульным. Оно состоит из
          программных{' '}
          <strong className="italic text-[rgb(77,0,77)]">Модулей</strong> приложений,
          которые образуют системы обучения дыханию,{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong>, которые
          пользователи могут настраивать или приобретать в рекомендуемых конфигурациях в
          соответствии со своими предпочтениями.
        </p>
        <p>
          Оно включает множество экранов немедленной обратной связи по физиологии дыхания в
          реальном времени, включая необработанное PCO₂, график капнограммы, CO₂ в конце
          выдоха (PetCO₂), частоту дыхания, индекс капнии (индекс дефицита CO₂), учащённое
          дыхание, задержку дыхания и прерванные вдохи.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Оно управляет одновременно до шести независимых устройств CapnoHeadset™ и HRV
          </strong>{' '}
          для групповой работы (с модулем Groupwork).{' '}
          <strong className="italic text-gray-900">
            Оно автоматически подключается к носимым устройствам Bluetooth сторонних
            производителей для HRV, EMG и SpO₂,
          </strong>{' '}
          а затем отображает, интегрирует и записывает их сигналы вместе с данными о дыхании
          CapnoGO™ в реальном времени и записанными.
        </p>
        <p>
          <strong className="text-gray-900">ПОМОЩЬ:</strong> Прочитайте{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023),
          посмотрите многочисленные видеоуроки, доступные в программном обеспечении,
          изучите подробное руководство, попросите нашего ИИ дать ответы о работе и функциях
          программного обеспечения, и подпишитесь на наши услуги поддержки программного
          обеспечения с консультацией в реальном времени.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> состоит из двух
        (взаимоисключающих) комплексных облачных систем баз данных, соответствующих HIPAA:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Базовый <span className="text-[rgb(77,0,77)]">модуль Report</span> для:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• просмотра отчётов о данных;</li>
            <li>• редактирования отчётов о данных;</li>
            <li>• загрузки отчётов; и</li>
            <li>• печати отчётов о данных.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Комплексный <span className="text-[rgb(77,0,77)]">модуль Management</span> для:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• создания, просмотра, загрузки, компоновки и печати отчётов;</li>
            <li>• управления и отслеживания нескольких Trainer и их Client;</li>
            <li>• отслеживания нескольких инструментов и деталей арендного бизнеса;</li>
            <li>• отчётов о данных групповой работы;</li>
            <li>• заполнения, сохранения, загрузки, скачивания и печати форм сессий;</li>
            <li>• независимого входа CLIENT для доступа к данным, отчётам и формам;</li>
            <li>• независимого входа TRAINER для доступа к данным, отчётам и формам;</li>
            <li>• офлайн-инструментов анализа данных и создания отчётов; и</li>
            <li>• множества функций редактирования отчётов о данных.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Опции CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Базовые конфигурации</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              для всех, кто интересуется собственным дыханием — осознанность дыхания,
              самоисследование и саморегуляция
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              для профессиональных и серьёзных геймеров — улучшение производительности:
              физической, когнитивной и эмоциональной
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Рекомендуемые CapnoSystems</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Advanced System</p>
            <p className="text-sm">для практикующих специалистов-одиночек, предоставляющих услуги по обучению дыханию своим клиентам</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Professional System</p>
            <p className="text-sm">
              для организаций, предлагающих услуги по обучению дыханию, управляющих людьми,
              деятельностью и технологиями
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Group System (от 2 до 6 инструментов)</p>
            <p className="text-sm">
              для одновременного наблюдения за физиологией дыхания у нескольких игроков во
              время групповых взаимодействий
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Примечание:</strong> Вы можете добавить модули к любой из этих систем в любое
        время, например, модуль Muscles (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced или Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional предназначена для специалистов, trainer и консультантов,
        предоставляющих дыхательные услуги как неотъемлемую часть своего бизнеса, например,
        консультирование по производительности. Если любое количество из следующих
        характеристик/функций верно для вас, мы рекомендуем CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Комплексная система для управления дыхательными услугами кажется нам идеальной.',
          'Мы планируем использовать несколько инструментов в нашем бизнесе, например, в фитнес-центре.',
          'Более одного специалиста будут использовать CapnoGO™.',
          'Мы планируем собирать данные в полевых условиях, а не только на месте.',
          'Клиентам понадобятся собственные учётные записи для просмотра своих данных и отчётов.',
          'Мы планируем сдавать инструменты CapnoGO™ в аренду клиентам.',
          'Настройка и автоматизация отчётов о данных важны для нас.',
          'Важно, чтобы мы могли создавать отчёты о данных офлайн, а не только в облаке.',
          'Встроенные формы интервью для клиентов и trainer были бы для нас полезны.',
          'Мы будем использовать CapnoGO™ в исследовательских целях.',
          'Мультимодальная работа, то есть ЭМГ и HRV, является основой наших услуг.',
          'Групповая работа с несколькими клиентами и инструментами соответствует нашей модели услуг.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Несколько инструментов</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Модули приложений являются компонентами конкретных инструментов. При покупке они
        назначаются конкретным CapnoHeadset™. Каждый инструмент требует собственной
        конфигурации модулей.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Если вы решите приобрести дополнительные инструменты</strong>,
        вы можете выбрать настройку <strong>НЕЗАВИСИМЫХ</strong> учётных записей для каждого
        из них <strong>ИЛИ</strong> включить их в <strong>ТУ ЖЕ</strong> учётную запись. Если
        вы включите их в одну учётную запись, данные всех из них управляются вместе с одними
        и теми же учётными данными для входа. Чтобы настроить несколько систем в рамках одной
        учётной записи, настройте каждый инструмент CapnoGO как минимум со следующими тремя
        модулями:{' '}
        <strong className="italic">Расширенные функции, Clients и Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Если вы добавите модуль HRV к одной системе CapnoGO, например, но не к остальным,
        работа с HRV будет возможна только при использовании этого инструмента. Связывание
        двух инструментов CapnoGO™, настроенных как системы Advanced, например, требует
        приобретения двух модулей Management, по одному для каждой системы Advanced.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Продукты</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>

      <p className="font-bold italic mt-6">Рекомендуемые предварительно настроенные CapnoSystems™:</p>
      <p>При покупке System модуль расширенных функций предоставляется бесплатно.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Advanced System:{' '}
          <strong className="text-black">$1,745.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Professional System:{' '}
          <strong className="text-black">$2,495.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Group System (от 2 до 6 инструментов):{' '}
          <strong className="text-black">$1,745 за каждый</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Отдельные модули:</span> <strong className="text-black">$250.00 за каждый</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">$295.00</strong> за упаковку из пяти
        </p>
      </div>

      <div className="mt-6">
        <p>
          Расширенная гарантия: <strong className="text-black">$145.00</strong>
        </p>
        <p>Должна быть приобретена вместе с CapnoGO™</p>
        <p>Два года, случайные повреждения</p>
        <p>Не включает одноразовый CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Годовые подписки</h2>

      <p className="font-bold">
        Подписка на программное обеспечение и облако: <strong className="text-black">$60.00</strong>
      </p>
      <p className="italic mt-4">Включает следующие услуги:</p>
      <p>Поддержка ИИ</p>
      <p>Обновления программного обеспечения</p>
      <p>Пересмотры программного обеспечения</p>
      <p>Облачная учётная запись базы данных</p>

      <p className="font-bold mt-6">
        Техническая поддержка в реальном времени: <strong className="text-black">$195.00</strong>
      </p>
      <p className="mt-2">Поддержка программного обеспечения и приложения в реальном времени по предварительной записи</p>
      <p>Включает четыре встречи</p>
      <p>Эта услуга НЕ включает консультацию по дыханию.</p>
    </div>
  ),

  'system-detail': {
    price: 'Цена',
    includes: 'Включает',
  },

  'products-label': 'Продукты',
  'annual-subscriptions-label': 'Годовые подписки',
}

export default ru
