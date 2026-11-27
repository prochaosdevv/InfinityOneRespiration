import type { ContentBlocksData } from './types'

// Bulgarian translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/bg.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const bg: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Патент в процес на регистрация</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> е устройство за уелнес за
        преподаване, учене, насочване и изследване на дихателното поведение от дихателна и
        поведенческа гледна точка.
      </p>
      <p>
        CapnoGO обединява дихателната физиология, технологията за CO₂ и поведенческата наука, за
        да помогне на потребителите да научат дихателно поведение и навици, които оптимизират
        дишането и представянето.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> е технология за идентифициране,
        промяна, отучаване и научаване на дихателни навици, които пряко влияят на регулацията на
        въглеродния диоксид (CO₂); тоест{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> е електронна уелнес слушалка, която
        заедно с CapnoSensor™, CapnoSoftware™ и CapnoDatabase™ предоставя обратна връзка в
        реално време за научаване на саморегулация на CO₂ и оптимизиране на дишането.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> прави много повече от просто
        предоставяне на интересна и важна информация за вашето дишане; предлага поведенчески
        решения в реално време за оптимизиране на дишането.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Приложения</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO може да помогне на всеки</strong>, който
        има сериозен интерес към науката за дишането от дихателна и поведенческа гледна точка,
        независимо дали е професионален или личен потребител. CapnoGO™ е проектиран да помогне на
        хора с дефицити и симптоми от поведенчески компрометирано дишане да научат дихателни
        навици, които подобряват здравето и оптимизират представянето.
      </p>
      <p>
        <strong className="italic text-gray-900">Професионалните приложения на CapnoGO</strong>,
        където практикуващи консултират клиенти, са релевантни за спортни треньори, корпоративни
        треньори, консултанти, парамедици, фитнес треньори, здравни педагози, медицински
        специалисти, доставчици на социални услуги, специалисти по психично здраве, консултанти
        по представяне, лични треньори, специалисти по самопомощ (напр. йога, медитация) и
        учители.
      </p>
      <p>
        <strong className="italic text-gray-900">Личните приложения на CapnoGO</strong>, където
        потребителите изследват собственото си дишане, са релевантни за всеки, който се интересува
        от идентифициране и научаване на дихателно поведение, навици и модели, които влияят на
        личното здраве и представяне, включително конкретни дефицити и симптоми (напр. дефицит на
        внимание по време на изпити).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> са системи за
        обучение по дишане. Те се състоят от CapnoHeadset™, CapnoSensor™, CapnoSoftware™ и
        CapnoDatabase™, които заедно предоставят на потребителите изчерпателни учебни програми
        CapnoLearning за научаване на саморегулация на CO₂ за оптимизиране на дишането и
        представянето.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong> заедно с
        електронния <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>{' '}
        <span className="text-red-600">предоставя</span> иновативна революционна технология
        (патент в процес на регистрация), която може да се носи навсякъде и по всяко време за
        научаване на дихателна саморегулация, включително наблюдение на CO₂, биофийдбек и
        записване на данни (напр. по време на спортна активност).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> е модулен. Състои
        се от 10 специфични модула за приложения, CapnoModules™, за използване на PC и Apple
        компютри, таблети и мобилни телефони. Потребителите могат да конфигурират или
        персонализират уникални CapnoSystem според изискванията си или да закупят препоръчани
        Systems: <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (лични
        потребители), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong>{' '}
        (геймъри), <strong className="italic text-[rgb(77,0,77)]">Advanced</strong>{' '}
        (самостоятелни практикуващи), Professional (фирми) и{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (водещи на семинари).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>, с двата си облачни модула, се
        състои от две приложения за анализ на данни, съвместими с HIPAA (модулите Reports и
        Management), за създаване, редактиране и управление на отчети за дишането и свързаната
        физиология.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> изглежда страхотно.
        Това е учебно устройство за подобряване на представянето, което изглежда и функционира по
        този начин. Лек е (28 г) и удобен. Сяда върху ушите и обхваща задната част на главата.
      </p>
      <p>
        Свързва се с лесно откачащия се{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (микро-CO₂ сензор с
        микроелектроника), който удобно се захваща за носа. Двете заедно предават данни в реално
        време за незабавно показване и анализ на компютри, таблети и мобилни телефони, а също
        така събират и записват данни независимо от външни устройства за по-късно качване. Този
        CapnoSensor™ се свързва с CapnoHeadset™ чрез тънка, гъвкава и леко прозрачна плоска жица
        с магнит и може да бъде заменен за секунди, ако е необходимо или желано.
      </p>
      <p>
        Няма консумативи (напр. канюли), въпреки че можете да замените CapnoSensor™ по всяко
        време и по всяка причина, напр. за да го назначите на конкретно лице. Този сензор не
        изисква ръчна нулева калибровка. Водата и частиците никога не са проблем. Калибровка на
        CO₂ не е необходима; ако имате съмнения, просто заменете CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor е еднократен микросензор. Ако вашият инструмент е некалибриран или сигналът
        за CO₂ не се отчита правилно, изхвърлете сензора и го заменете с друг.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Лична употреба</h4>
          <p className="text-sm text-gray-700">
            Можете да използвате един сензор за неопределено време за лична употреба. Можете да
            почистите сензора с 70% изопропилов алкохол. Използвайте спрей бутилка за целта.
            Следвайте инструкциите, предоставени с CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Професионална употреба</h4>
          <p className="text-sm text-gray-700">
            Определете CapnoSensor™ за клиент. Уверете се, че разбира, че е само за негова
            собствена употреба. Включете разхода в хонорара си или го начислете отделно. Дайте
            го или го продайте на клиента си. Напишете името му на торбичката, предоставена с
            CapnoSensor™. Можете да го използвате за неопределено време със същия клиент. НЕ
            използвайте същия CapnoSensor™ с множество клиенти.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Можете да закупите пакети от пет CapnoSensor™ за 295,00 $.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> работи на PC и Apple
          компютри. Неговият модул App работи на мобилни телефони (Android и iPhone) и таблети
          (включително iPad).
        </p>
        <p>
          Както е описано другаде, CapnoSoftware е модулен. Състои се от софтуерни приложения{' '}
          <strong className="italic text-[rgb(77,0,77)]">Модул</strong>, които формират системата
          за обучение на дишането,{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>, която потребителят
          може да персонализира или закупи в препоръчани конфигурации според предпочитанията си.
        </p>
        <p>
          Включва много екрани за обратна връзка в реално време за дихателна физиология,
          включително необработен PCO₂, капнограмна графика, CO₂ в края на издишването (PetCO₂),
          дихателна честота, капничен индекс (индекс на CO₂ дефицит), задъхване, паузи в
          дишането и прекъснати вдишвания.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Управлява до шест независими CapnoHeadsets™ и HRV устройства едновременно
          </strong>{' '}
          за групова работа (с модула Groupwork).{' '}
          <strong className="italic text-gray-900">
            Автоматично се свързва с носими Bluetooth устройства на трети страни за HRV, EMG и
            SpO₂,
          </strong>{' '}
          след което показва, интегрира и записва техните сигнали заедно с живите и записаните
          CapnoGO™ данни за дишане.
        </p>
        <p>
          <strong className="text-gray-900">ПОМОЩ:</strong> Прочетете книгата{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), гледайте
          многобройните видео уроци, налични в софтуера, изучете подробното ръководство, задайте
          въпроси на нашия ИИ относно работата и функциите на софтуера, и се абонирайте за
          нашата услуга за консултации на живо за софтуерна поддръжка.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> се състои от две изчерпателни,
        съвместими с HIPAA облачни системи за база данни (взаимно изключващи се):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Основния <span className="text-[rgb(77,0,77)]">модул Report</span>, за:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• преглед на отчети с данни;</li>
            <li>• редактиране на отчети с данни;</li>
            <li>• изтегляне на отчети; и</li>
            <li>• печат на отчети с данни.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Изчерпателния <span className="text-[rgb(77,0,77)]">модул Management</span>, за:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• създаване, преглед, изтегляне, съставяне и печат на отчети;</li>
            <li>• управление и проследяване на множество Trainer и техните Client;</li>
            <li>• проследяване на множество инструменти и подробности за отдаване под наем;</li>
            <li>• отчети с данни за групова работа;</li>
            <li>• попълване, запазване, качване, изтегляне и печат на формуляри за сесии;</li>
            <li>• независим CLIENT вход за достъп до данни, отчети и формуляри;</li>
            <li>• независим TRAINER вход за достъп до данни, отчети и формуляри;</li>
            <li>• инструменти за офлайн анализ на данни и създаване на отчети; и</li>
            <li>• множество функции за редактиране на отчети с данни.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Опции за CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Основни конфигурации</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              за всеки, който се интересува от собственото си дишане — самосъзнание на
              дишането, самоизследване и саморегулация
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sport</p>
            <p className="text-sm">
              за професионални и сериозни геймъри — подобряване на представянето: физическо,
              когнитивно и емоционално
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Препоръчани CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">Система CapnoGO™ Advanced</p>
            <p className="text-sm">за независими практикуващи, предлагащи услуги за обучение на дишането на своите клиенти</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Система CapnoGO™ Professional</p>
            <p className="text-sm">
              за фирми, предлагащи услуги за обучение на дишането, докато управляват хора,
              дейности и технологии
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Система CapnoGO™ Group (2 до 6 инструмента)</p>
            <p className="text-sm">
              за едновременно наблюдение на дихателната физиология на множество играчи по време
              на групово взаимодействие
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Забележка:</strong> Можете да добавяте модули към коя да е от тези системи по
        всяко време, напр. Мускулния модул (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced или Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional е за практикуващи, треньори и консултанти, които предлагат
        дихателни услуги като неразделна част от бизнеса си, напр. консултиране по представяне.
        Ако какъвто и да е брой от следните характеристики/функции е верен за вас, препоръчваме
        CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Изчерпателна система за управление на дихателни услуги ни звучи идеално.',
          'Планираме да използваме множество инструменти в бизнеса си, напр. във фитнес център.',
          'Повече от един практикуващ ще използва CapnoGO™.',
          'Планираме да събираме данни на терен, а не само на място.',
          'Клиентите ще се нуждаят от собствен вход, за да видят своите данни и отчети.',
          'Планираме да отдаваме под наем инструменти CapnoGO™ на клиенти.',
          'Персонализирането и автоматичното съставяне на отчети с данни е важно за нас.',
          'Важно е за нас да можем да създаваме отчети с данни офлайн, а не само в облака.',
          'Вграден формуляр за интервю за клиенти и треньори би бил полезен за нас.',
          'Използваме CapnoGO™ за изследователски цели.',
          'Мултимодалната работа, т.е. EMG и HRV, е основа на нашата услуга.',
          'Груповата работа с множество клиенти и инструменти отговаря на нашия сервизен модел.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Множество инструменти</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Модулите за приложение са компоненти на конкретни инструменти. При закупуване те се
        назначават на конкретни CapnoHeadsets™. Всеки инструмент изисква своя собствена
        конфигурация на модули.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Ако решите да закупите допълнителни инструменти</strong>,
        можете да изберете да настроите <strong>НЕЗАВИСИМИ</strong> акаунти за всеки от тях{' '}
        <strong>ИЛИ</strong> да ги включите в <strong>СЪЩИЯ</strong> акаунт. Ако са в един и същ
        акаунт, данните на всички се управляват заедно със същите данни за вход. За да
        конфигурирате множество системи в един и същ акаунт, конфигурирайте всеки инструмент
        CapnoGO с поне тези три модула:{' '}
        <strong className="italic">Разширени функции, Clients и Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Ако добавите модула HRV към една система CapnoGO, но не и към друга, работата с HRV ще
        бъде възможна само при използване на този инструмент. Например, свързването на два
        инструмента CapnoGO™, конфигурирани като системи Advanced, изисква закупуването на два
        модула Management, по един за всяка система Advanced.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Продукти</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sport:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>

      <p className="font-bold italic mt-6">Препоръчани предварително конфигурирани CapnoSystem™:</p>
      <p>Закупуването на System включва Модула за разширени функции безплатно.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Система Advanced:{' '}
          <strong className="text-black">1745,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Система Professional:{' '}
          <strong className="text-black">2495,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Система Group (2 до 6 инструмента):{' '}
          <strong className="text-black">1745 $ на брой</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Отделни модули:</span>{' '}
          <strong className="text-black">250,00 $ на брой</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295,00 $</strong> за пакет от пет
        </p>
      </div>

      <div className="mt-6">
        <p>
          Разширена гаранция: <strong className="text-black">145,00 $</strong>
        </p>
        <p>Трябва да се закупи заедно с CapnoGO™</p>
        <p>Две години, случайна повреда</p>
        <p>Не включва еднократния CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Годишни абонаменти</h2>

      <p className="font-bold">
        Софтуерен и облачен абонамент: <strong className="text-black">60,00 $</strong>
      </p>
      <p className="italic mt-4">Включва следните услуги:</p>
      <p>ИИ поддръжка</p>
      <p>Софтуерни актуализации</p>
      <p>Софтуерни ревизии</p>
      <p>Облачен акаунт за база данни</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">195,00 $</strong>
      </p>
      <p className="mt-2">Софтуерна и приложна поддръжка на живо по уговорка</p>
      <p>Включва четири срещи</p>
      <p>Тази услуга НЕ включва дихателна консултация.</p>
    </div>
  ),

  'system-detail': {
    price: 'Цена',
    includes: 'Включва',
  },

  'products-label': 'Продукти',
  'annual-subscriptions-label': 'Годишни абонаменти',
}

export default bg
