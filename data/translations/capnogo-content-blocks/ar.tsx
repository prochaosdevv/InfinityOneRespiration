import type { ContentBlocksData } from './types'

// Arabic (RTL) translations for the CapnoGO content blocks
// (components/capnogo-content-blocks.tsx). Where text overlaps with
// data/slideTranslations/ar.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34), the
// existing translations are reused/adapted for consistency. Every top-level
// wrapper carries dir="rtl", and left/right utility classes are flipped to
// match the RTL convention used in slideTranslations/ar.tsx.
const ar: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed" dir="rtl">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">براءة اختراع قيد التسجيل</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> هو جهاز عافية للتعليم والتعلم والتوجيه
        واستكشاف سلوك التنفس من منظورين فسيولوجي وسلوكي.
      </p>
      <p>
        يجمع CapnoGO بين فسيولوجيا التنفس وتقنية CO₂ وعلم السلوك لمساعدة المستخدمين على تعلم
        سلوكيات وعادات تنفس تُحسّن التنفس والأداء.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> هو تقنية لتحديد وتعديل والتخلص من
        وتعلم عادات التنفس التي تؤثر بشكل مباشر على تنظيم ثاني أكسيد الكربون (CO₂)؛ أي{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> هو سماعة رأس إلكترونية للعافية توفر،
        جنبًا إلى جنب مع CapnoSensor™ وCapnoSoftware™ وCapnoDatabase™، تغذية راجعة في الوقت
        الفعلي لتعلم التنظيم الذاتي لـ CO₂ وتحسين التنفس.
      </p>
      <p>
        يقدم <strong className="italic text-gray-900">CapnoGO™</strong> أكثر بكثير من مجرد
        معلومات مثيرة للاهتمام ومهمة عن تنفسك؛ فهو يقدم حلولاً سلوكية في الوقت الفعلي لتحسين
        التنفس.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">التطبيقات</h2>
      <p>
        <strong className="italic text-gray-900">يمكن لـ CapnoGO مساعدة أي شخص</strong> لديه
        اهتمام جاد بعلم التنفس من منظورين فسيولوجي وأدائي، سواء المستخدمين المحترفين أو
        الشخصيين. تم تصميم CapnoGO™ لمساعدة الأشخاص الذين يعانون من عجز وأعراض ناتجة عن تنفس
        سلوكي مضطرب على تعلم عادات تنفس تحسّن الصحة وتُحسّن الأداء.
      </p>
      <p>
        <strong className="italic text-gray-900">التطبيقات المهنية لـ CapnoGO</strong>، حيث
        يستشير الأخصائيون العملاء، ذات صلة بمدربي الرياضة، ومدربي الشركات، والمستشارين،
        والمستجيبين الأوائل، ومدربي اللياقة البدنية، ومثقفي الصحة، وممارسي الرعاية الصحية،
        ومقدمي الخدمات الإنسانية، وأخصائيي الصحة النفسية، ومستشاري الأداء، والمدربين الشخصيين،
        وأخصائيي المساعدة الذاتية (مثل اليوغا والتأمل)، والمعلمين.
      </p>
      <p>
        <strong className="italic text-gray-900">التطبيقات الشخصية لـ CapnoGO</strong>، حيث
        يستكشف المستخدمون تنفسهم الخاص، ذات صلة بأي شخص مهتم بتحديد وتعلم سلوكيات وعادات وأنماط
        التنفس التي تؤثر على الصحة والأداء الشخصي، بما في ذلك حالات عجز وأعراض محددة (مثل عجز
        الانتباه أثناء الاختبارات).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> هي أنظمة تعلم
        التنفس. تتكون من CapnoHeadset™ وCapnoSensor™ وCapnoSoftware™ وCapnoDatabase™، التي
        توفر معًا للمستخدمين مناهج CapnoLearning شاملة لتعلم التنظيم الذاتي لـ CO₂ لتحسين
        التنفس والأداء.
      </p>
      <p>
        يوفر <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>، جنبًا إلى
        جنب مع <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong> الإلكتروني،{' '}
        <span className="text-red-600">تقنية</span> مبتكرة وثورية (براءة اختراع قيد التسجيل)
        يمكن ارتداؤها في أي مكان وفي أي وقت لتعلم التنظيم الذاتي التنفسي، بما في ذلك مراقبة
        CO₂ والتغذية الراجعة الحيوية وتسجيل البيانات (مثل أثناء النشاط الرياضي).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> معياري. يتكون من
        10 وحدات تطبيقية محددة، CapnoModules™، للاستخدام على أجهزة كمبيوتر PC وApple
        والأجهزة اللوحية والهواتف المحمولة. يمكن للمستخدمين تكوين أو تخصيص CapnoSystem فريدة
        وفقًا لمتطلباتهم أو شراء Systems الموصى بها:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (المستخدمون
        الشخصيون)، <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (اللاعبون)،{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (الممارسون
        المستقلون)، Professional (الشركات)، و{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (قادة ورش العمل).
      </p>
      <p>
        يتكون <strong className="text-gray-900">CapnoDatabase™</strong>، بوحدتيه السحابيتين،
        من تطبيقين لتحليل البيانات متوافقين مع HIPAA (وحدتا Reports وManagement) لإنشاء وتحرير
        وإدارة تقارير بيانات التنفس والفسيولوجيا ذات الصلة.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        يتميز <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> بمظهر
        أنيق. إنه جهاز تعليمي لتحسين الأداء يبدو ويعمل كذلك. إنه خفيف الوزن (28 غرامًا) ومريح.
        يوضع على الأذنين ويلتف حول مؤخرة الرأس.
      </p>
      <p>
        يتصل بمستشعر <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong>{' '}
        القابل للفصل بسهولة (مستشعر CO₂ دقيق مزود بإلكترونيات دقيقة) الذي يثبَّت بشكل مريح على
        الأنف. يقوم الجهازان معًا ببث البيانات في الوقت الفعلي للعرض والتحليل الفوري على أجهزة
        الكمبيوتر والأجهزة اللوحية والهواتف المحمولة، كما يجمعان البيانات ويحفظانها بشكل مستقل
        عن الأجهزة الخارجية لتحميلها لاحقًا. يتصل CapnoSensor™ هذا بـ CapnoHeadset™ عبر سلك
        مسطح ضيق ومرن وشبه شفاف بواسطة مغناطيس، ويمكن استبداله، عند الحاجة أو الرغبة، في ثوانٍ.
      </p>
      <p>
        لا توجد مواد استهلاكية (مثل القنيات)، ولكن يمكنك استبدال CapnoSensor™ لأي سبب وفي أي
        وقت، مثل تخصيصه لأشخاص محددين. لا تتطلب هذه المستشعرات معايرة يدوية للصفر. لا تشكل
        المياه والجسيمات مشكلة أبدًا. معايرة CO₂ غير ضرورية؛ في حالة الشك، ما عليك سوى استبدال
        CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor هو مستشعر دقيق يُستخدم لمرة واحدة. إذا كان جهازك غير معاير أو لم تُقرأ إشارة
        CO₂ بشكل صحيح، تخلص من المستشعر واستبدله بآخر.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">الاستخدام الشخصي</h4>
          <p className="text-sm text-gray-700">
            يمكنك استخدام مستشعر واحد إلى أجل غير مسمى للاستخدام الشخصي. يمكنك تنظيف المستشعر
            بكحول أيزوبروبيل بتركيز 70%. استخدم زجاجة رذاذ للقيام بذلك. اتبع التعليمات المرفقة
            مع CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">الاستخدام المهني</h4>
          <p className="text-sm text-gray-700">
            خصص CapnoSensor™ لعميل. تأكد من فهمه أنه مخصص لاستخدامه فقط. أدرج التكلفة في
            رسومك، أو احسبها بشكل منفصل. أعطه أو بعه لعميلك. اكتب اسمه على الكيس المرفق مع
            CapnoSensor™. يمكنك استخدامه إلى أجل غير مسمى مع نفس العميل. لا تستخدم نفس
            CapnoSensor™ مع عدة عملاء.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        يمكنك شراء عبوات من خمس قطع من CapnoSensor™ مقابل 295.00 دولار.
      </p>
    </div>
  ),

  software: (
    <div dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          يعمل <strong className="text-gray-900">CapnoSoftware™</strong> على أجهزة كمبيوتر PC
          وApple. تعمل وحدة التطبيق الخاصة به على الهواتف المحمولة (Android وiPhone) والأجهزة
          اللوحية (بما في ذلك iPad).
        </p>
        <p>
          كما هو موضح في مكان آخر، فإن CapnoSoftware معياري. يتكون من{' '}
          <strong className="italic text-[rgb(77,0,77)]">وحدات</strong> تطبيقات برمجية تشكل
          أنظمة تعلم التنفس، أي <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>
          ، التي يمكن للمستخدمين تخصيصها أو شراؤها ضمن تكوينات موصى بها وفقًا لتفضيلاتهم.
        </p>
        <p>
          يتضمن العديد من شاشات التغذية الراجعة الفورية لفسيولوجيا التنفس في الوقت الفعلي، بما
          في ذلك PCO₂ الخام، ورسومات مخطط الكابنوغرام، وCO₂ في نهاية الزفير (PetCO₂)، ومعدل
          التنفس، ومؤشر الكابنيا (مؤشر نقص CO₂)، واللهاث، وحبس النفس، والأنفاس المتقطعة.
        </p>
        <p>
          <strong className="italic text-gray-900">
            يدير ما يصل إلى ستة أجهزة CapnoHeadsets™ وأجهزة HRV مستقلة في وقت واحد
          </strong>{' '}
          للعمل الجماعي (باستخدام وحدة Groupwork).{' '}
          <strong className="italic text-gray-900">
            يتصل تلقائيًا بأجهزة Bluetooth القابلة للارتداء من جهات خارجية لقياسات HRV وEMG
            وSpO₂،
          </strong>{' '}
          ثم يعرض إشاراتها ويدمجها ويسجلها مع بيانات التنفس المباشرة والمسجلة الخاصة بـ
          CapnoGO™.
        </p>
        <p>
          <strong className="text-gray-900">المساعدة:</strong> اقرأ كتاب{' '}
          <em>CapnoLearning: An Introductory Guide</em> (ليتشفيلد وريمر 2023)، وشاهد العديد من
          الدروس التعليمية المرئية المتاحة داخل البرنامج، وادرس الدليل التفصيلي، واطلب من
          الذكاء الاصطناعي لدينا إجابات حول تشغيل البرنامج وميزاته، واشترك في خدمات دعم
          البرمجيات باستشارة مباشرة لدينا.
        </p>
      </div>
    </div>
  ),

  database: (
    <div dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        يتكون <strong className="text-gray-900">CapnoDatabase™</strong> من نظامي قاعدة بيانات
        سحابيين شاملين ومتوافقين مع HIPAA (متنافيان):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            وحدة <span className="text-[rgb(77,0,77)]">Report</span> الأساسية، من أجل:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• عرض تقارير البيانات؛</li>
            <li>• تعديل تقارير البيانات؛</li>
            <li>• تنزيل التقارير؛ و</li>
            <li>• طباعة تقارير البيانات.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            وحدة <span className="text-[rgb(77,0,77)]">Management</span> الشاملة، من أجل:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• إنشاء التقارير وعرضها وتنزيلها وتجميعها وطباعتها؛</li>
            <li>• إدارة ومتابعة عدة Trainer وعملائهم (Client)؛</li>
            <li>• متابعة أجهزة متعددة وتفاصيل نشاط التأجير؛</li>
            <li>• تقارير بيانات العمل الجماعي؛</li>
            <li>• ملء نماذج الجلسات وحفظها وتحميلها وتنزيلها وطباعتها؛</li>
            <li>• تسجيل دخول CLIENT مستقل للوصول إلى البيانات والتقارير والنماذج؛</li>
            <li>• تسجيل دخول TRAINER مستقل للوصول إلى البيانات والتقارير والنماذج؛</li>
            <li>• أدوات تحليل بيانات وإنشاء تقارير دون اتصال بالإنترنت؛ و</li>
            <li>• العديد من ميزات تعديل تقارير البيانات.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">خيارات CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">التكوينات الأساسية</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              لأي شخص مهتم بتنفسه الخاص — الوعي الذاتي بالتنفس والاستكشاف الذاتي والتنظيم
              الذاتي
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              للاعبين المحترفين والجادين — تحسين الأداء: البدني والمعرفي والعاطفي
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">CapnoSystem الموصى بها</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">نظام CapnoGO™ Advanced</p>
            <p className="text-sm">للممارسين الفرديين الذين يقدمون خدمات تعلم التنفس لعملائهم</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">نظام CapnoGO™ Professional</p>
            <p className="text-sm">
              للشركات التي تقدم خدمات تعلم التنفس، مع إدارة الأشخاص والأنشطة والتكنولوجيا
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">نظام CapnoGO™ Group (من 2 إلى 6 أجهزة)</p>
            <p className="text-sm">
              للمراقبة المتزامنة لفسيولوجيا التنفس لدى عدة لاعبين أثناء التفاعلات الجماعية
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>ملاحظة:</strong> يمكنك إضافة وحدات إلى أي من هذه الأنظمة في أي وقت، مثل وحدة
        العضلات (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced أم Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        نظام CapnoSystem™ Professional مخصص للأخصائيين والمدربين (Trainer) والمستشارين الذين
        يقدمون خدمات التنفس كجزء أساسي من أعمالهم، مثل استشارات الأداء. إذا كان أي عدد مما يلي
        من الخصائص/الوظائف صحيحًا بالنسبة لك، فإننا نوصي بـ CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'يبدو لنا نظام شامل لإدارة خدمات التنفس مثاليًا.',
          'نخطط لاستخدام أجهزة متعددة في أعمالنا، مثل في مركز لياقة بدنية.',
          'سيستخدم أكثر من أخصائي واحد جهاز CapnoGO™.',
          'نخطط لجمع البيانات في الميدان، وليس فقط في الموقع.',
          'سيحتاج العملاء إلى تسجيلات دخول خاصة بهم لرؤية بياناتهم وتقاريرهم.',
          'نخطط لتأجير أجهزة CapnoGO™ للعملاء.',
          'تخصيص تقارير البيانات وأتمتتها أمر مهم بالنسبة لنا.',
          'من الضروري أن نتمكن من إنشاء تقارير بيانات دون اتصال بالإنترنت، وليس فقط في السحابة.',
          'ستكون نماذج المقابلات المدمجة للعملاء والمدربين مفيدة لنا.',
          'سنستخدم CapnoGO™ لأغراض بحثية.',
          'العمل متعدد الأنماط، أي EMG وHRV، أساسي لخدماتنا.',
          'العمل الجماعي مع عدة عملاء وأجهزة يناسب نموذج خدمتنا.',
        ].map((item) => (
          <div key={item} className="flex items-start">
            <span className="text-black font-bold ml-3">←</span>
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
  ),

  instruments: (
    <div className="bg-white" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">أجهزة متعددة</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        وحدات التطبيق هي مكونات لأجهزة محددة. عند شرائها، يتم تخصيصها لأجهزة CapnoHeadsets™
        محددة. يتطلب كل جهاز تكوين وحدات خاصًا به.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">إذا قررت شراء أجهزة إضافية</strong>، يمكنك اختيار إعداد
        حسابات <strong>مستقلة</strong> لكل منها <strong>أو</strong> تضمينها في{' '}
        <strong>نفس</strong> الحساب. إذا ضمّنتها في نفس الحساب، تتم إدارة بيانات جميعها معًا
        بنفس بيانات اعتماد تسجيل الدخول. لتكوين أنظمة متعددة ضمن نفس الحساب، قم بتكوين كل جهاز
        CapnoGO بثلاث وحدات على الأقل:{' '}
        <strong className="italic">الميزات المتقدمة وClients وManagement.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        إذا أضفت وحدة HRV إلى نظام CapnoGO واحد، على سبيل المثال، ولكن ليس إلى الأنظمة الأخرى،
        فسيكون العمل بـ HRV ممكنًا فقط عند استخدام ذلك الجهاز. على سبيل المثال، يتطلب ربط جهازي
        CapnoGO™ مكونين كنظامي Advanced شراء وحدتي Management، واحدة لكل نظام Advanced.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">المنتجات</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">995.00 $</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">995.00 $</strong>
      </p>

      <p className="font-bold italic mt-6">CapnoSystem™ الموصى بها المُعدة مسبقًا:</p>
      <p>يشمل شراء System وحدة الميزات المتقدمة مجانًا.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          نظام Advanced من <span className="italic">CapnoGO™</span>:{' '}
          <strong className="text-black">1,745.00 $</strong>
        </p>
        <p>
          نظام Professional من <span className="italic">CapnoGO™</span>:{' '}
          <strong className="text-black">2,495.00 $</strong>
        </p>
        <p>
          نظام Group من <span className="italic">CapnoGO™</span> (من 2 إلى 6 أجهزة):{' '}
          <strong className="text-black">1,745 $ لكل جهاز</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>الوحدات الفردية:</span> <strong className="text-black">250.00 $ لكل وحدة</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295.00 $</strong> لعبوة من خمس قطع
        </p>
      </div>

      <div className="mt-6">
        <p>
          الضمان الممتد: <strong className="text-black">145.00 $</strong>
        </p>
        <p>يجب شراؤه مع CapnoGO™</p>
        <p>سنتان، الأضرار العرضية</p>
        <p>لا يشمل CapnoSensor™ ذي الاستخدام الواحد</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">الاشتراكات السنوية</h2>

      <p className="font-bold">
        اشتراك البرنامج والسحابة: <strong className="text-black">60.00 $</strong>
      </p>
      <p className="italic mt-4">يشمل الخدمات التالية:</p>
      <p>دعم الذكاء الاصطناعي</p>
      <p>تحديثات البرنامج</p>
      <p>مراجعات البرنامج</p>
      <p>حساب قاعدة البيانات السحابي</p>

      <p className="font-bold mt-6">
        الدعم الفني المباشر: <strong className="text-black">195.00 $</strong>
      </p>
      <p className="mt-2">دعم مباشر للبرنامج والتطبيق حسب الموعد</p>
      <p>يشمل أربعة مواعيد</p>
      <p>لا تشمل هذه الخدمة استشارة التنفس.</p>
    </div>
  ),

  'system-detail': {
    price: 'السعر',
    includes: 'يشمل',
  },

  'products-label': 'المنتجات',
  'annual-subscriptions-label': 'الاشتراكات السنوية',
}

export default ar
