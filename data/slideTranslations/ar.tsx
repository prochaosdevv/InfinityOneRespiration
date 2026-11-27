import type { SlideData } from '../slides'

// Arabic slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const ar: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p><strong className="text-brand">CapnoHeadset™</strong> يتميز بمظهر أنيق. إنه جهاز تعليمي لتحسين الأداء يبدو ويعمل كذلك. إنه خفيف الوزن (28 غرامًا) ومريح. يوضع على الأذنين ويلتف حول مؤخرة الرأس.</p>
        <p>يتصل بمستشعر <strong className="text-brand">CapnoSensor™</strong> القابل للفصل بسهولة (مستشعر CO₂ دقيق مزود بإلكترونيات دقيقة) الذي يثبَّت بشكل مريح على الأنف. يقوم الجهازان معًا ببث البيانات في الوقت الفعلي للعرض والتحليل الفوري على أجهزة الكمبيوتر والأجهزة اللوحية والهواتف المحمولة، كما <em><strong>يجمعان البيانات ويحفظانها بشكل مستقل عن الأجهزة الخارجية لتحميلها لاحقًا.</strong></em> يتصل CapnoSensor™ هذا بـ CapnoHeadset™ عبر سلك مسطح ضيق ومرن وشبه شفاف بواسطة مغناطيس، ويمكن استبداله، عند الحاجة أو الرغبة، في ثوانٍ.</p>
        <p>لا توجد مواد استهلاكية (مثل القنيات)، ولكن يمكنك استبدال CapnoSensor™ لأي سبب وفي أي وقت، مثل تخصيصه لأشخاص محددين. لا تتطلب هذه المستشعرات معايرة يدوية للصفر. لا تشكل المياه والجسيمات مشكلة أبدًا. معايرة CO₂ غير ضرورية؛ في حالة الشك، ما عليك سوى استبدال CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p>يعمل CapnoSoftware™ على أجهزة كمبيوتر PC وApple. تعمل وحدة التطبيق الخاصة به على الهواتف المحمولة (Android وiPhone) والأجهزة اللوحية (بما في ذلك iPad).</p>
        <p>كما هو موضح في مكان آخر، فإن CapnoSoftware معياري. يتكون من <strong className="text-brand">وحدات</strong> تطبيقات برمجية تشكل أنظمة تعلم التنفس، أي <strong className="text-brand">CapnoSystem</strong>، التي يمكن للمستخدمين تخصيصها أو شراؤها ضمن تكوينات موصى بها وفقًا لتفضيلاتهم.</p>
        <p>يتضمن العديد من شاشات التغذية الراجعة الفورية لفسيولوجيا التنفس في الوقت الفعلي، بما في ذلك PCO₂ الخام، ورسومات مخطط الكابنوغرام، وCO₂ في نهاية الزفير (PetCO₂)، ومعدل التنفس، ومؤشر الكابنيا (مؤشر نقص CO₂)، واللهاث، وحبس النفس، والأنفاس المتقطعة.</p>
        <p><em><strong>يدير ما يصل إلى ستة أجهزة CapnoHeadset™ وأجهزة HRV مستقلة في وقت واحد</strong></em> للعمل الجماعي (باستخدام وحدة Groupwork).</p>
        <p><em><strong>يتصل تلقائيًا بأجهزة Bluetooth القابلة للارتداء من جهات خارجية</strong></em> لقياسات HRV وEMG وSpO₂، ثم يعرض إشاراتها ويدمجها ويسجلها مع بيانات التنفس المباشرة والمسجلة الخاصة بـ CapnoGO™.</p>
        <p><strong>المساعدة:</strong> اقرأ كتاب <em>CapnoLearning: An Introductory Guide</em> (ليتشفيلد وريمر 2023)، وشاهد العديد من الدروس التعليمية المرئية المتاحة داخل البرنامج، وادرس الدليل التفصيلي، واطلب من الذكاء الاصطناعي لدينا إجابات حول تشغيل البرنامج وميزاته، واشترك في خدمات دعم البرمجيات باستشارة مباشرة لدينا.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p>يتكون CapnoDatabase™ من نظامي قاعدة بيانات سحابيين شاملين ومتوافقين مع HIPAA (متنافيان):</p>
        <p><strong>(1) وحدة Report الأساسية، من أجل:</strong></p>
        <ul className="list-disc pr-5 space-y-1">
          <li>عرض تقارير البيانات</li>
          <li>تعديل تقارير البيانات</li>
          <li>تنزيل التقارير</li>
          <li>طباعة تقارير البيانات</li>
        </ul>
        <p><strong>(2) وحدة Management الشاملة، من أجل:</strong></p>
        <ul className="list-disc pr-5 space-y-1">
          <li>إنشاء التقارير وعرضها وتنزيلها وتجميعها وطباعتها</li>
          <li>إدارة ومتابعة عدة Trainer وعملائهم (Client)</li>
          <li>متابعة أجهزة متعددة وتفاصيل نشاط التأجير</li>
          <li>تقارير بيانات العمل الجماعي</li>
          <li>ملء نماذج الجلسات وحفظها وتحميلها وتنزيلها وطباعتها</li>
          <li>تسجيل دخول CLIENT مستقل للوصول إلى البيانات والتقارير والنماذج</li>
          <li>تسجيل دخول TRAINER مستقل للوصول إلى البيانات والتقارير والنماذج</li>
          <li>أدوات تحليل بيانات وإنشاء تقارير دون اتصال بالإنترنت</li>
          <li>العديد من ميزات تعديل تقارير البيانات</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'الوحدة الأساسية',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">تشمل برنامج PC وApple وتأتي مع جميع أنظمة CapnoSystem.</p>
        <p>تشمل الوحدة الأساسية بروتوكولات اختبار التنفس، وتحديات المهام، وعرض الإشارة والسجل المباشر، وأدوات إدارة العرض، وأدوات إدارة الشاشة، وأدوات إدارة الإشارة، والتدريب بنماذج التنفس، وشاشات تدريب التغذية الراجعة الحيوية، والتقاط صور الشاشة والرسوم البيانية (لقطات)، وتدوين الملاحظات النصية أثناء الجلسة المباشرة، وتسجيل الملاحظات الصوتية أثناء الجلسة المباشرة، وحفظ الملاحظات واللقطات في مجلد سطح المكتب (بشكل مستقل عن تسجيل البيانات)، والتغذية الراجعة السمعية، والتغذية الراجعة اللفظية، والمراقبة في الخلفية (مثل أثناء العمل على جهاز الكمبيوتر)، وإدارة عتبات الإشارة، والتعليق التوضيحي المباشر على الرسم البياني، ودمج مستشعرات SpO₂ من جهات خارجية عبر البلوتوث، وإنشاء سجلات بيانات متعددة ضمن الجلسات المسجلة، والعديد من ميزات الشاشة والعرض مثل تجميد الإشارة، ومحور X بالوقت المطلق مقابل وقت الساعة، وتعديل حجم الخط، والتبديل بين PetCO₂ وPaCO₂ المقدر.</p>
      </div>
    ),
  },
  13: {
    title: 'وحدة الميزات المتقدمة',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">تتضمن العديد من الميزات المفيدة، بما في ذلك الربط (tethering) مع مستخدمين آخرين.</p>
        <p>بالإضافة إلى الميزات القياسية للوحدة الأساسية، توفر وحدة الميزات المتقدمة العديد من الميزات البرمجية الإضافية، بما في ذلك إضافة رسوم بيانية تاريخية مصاحبة لشاشات الإشارة المباشرة (مثل الأنفاس في الدقيقة ومؤشر الكابنيا)، وتراكب إشارات متعددة على نفس الرسم البياني (مثل PCO₂ مع HRV)، والتغذية الراجعة الحيوية لـ PetCO₂ الشرياني المقدر (PaCO₂)، وخيارات بديلة للتغذية الراجعة الحيوية البصرية (تغييرات لون الإشارة والخلفية)، وإنشاء/حفظ تسلسلات مهام آلية (مثل خط الأساس، والمُجهِد، والتعافي)، وعروض رقمية متعددة للمتوسطات أو الوسيطات فوق الرسوم البيانية المباشرة (شريط الاسم)، وعرض رقمي للقيم المرتبطة بالإشارة فوق الرسوم البيانية المباشرة، مثل الأنفاس في الدقيقة (شريط النتيجة)، وخيار "مسح الشاشة"، وبدائل لوحدة قياس الإشارة (mmHg، kPa، %)، وتحديد موضع المحور Y (يسار أو يمين الرسم البياني)، وعرض خطوط الشبكة على الرسوم البيانية (نعم/لا)، وخيارات عرض الإشارة (مثل الخطوط والأشرطة)، وتخصيص لون الإشارة، والتحكم في إخفاء الإشارة (تشغيل، إيقاف)، وخيارات عرض العتبات (مثل الألوان والخلفية)، وحفظ خيارات افتراضية بديلة للشاشة الأولية، <strong>والربط (tethering) مع مالكي CapnoGO™ آخرين</strong>، أي حفظ البيانات القادمة من أجهزة العملاء في الحسابات السحابية للأخصائي.</p>
        <p className="italic font-semibold">الربط (Tethering) يعني ربط جهاز CapnoGO™ الخاص بك بجهاز CapnoGO™ لشخص آخر. يتطلب ذلك وحدة Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'وحدة الهاتف المحمول',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">مارس CapnoLearning أثناء التنقل.</p>
        <p>يفضل العديد من المستخدمين العمل على أجهزتهم اللوحية وهواتفهم المحمولة بدلاً من أجهزة الكمبيوتر الخاصة بهم. قد يكون العمل على جهاز كمبيوتر غير عملي أو حتى مستحيل. يعمل تطبيق الهاتف المحمول مع كل من Android وiPhone ويمكن تنزيله من Apple App Store أو Play Store. يتم تخزين البيانات إما في وحدة Report أو وحدة Management.</p>
        <p>تشمل المراقبة الفورية والتغذية الراجعة الحيوية وتسجيل البيانات في وحدة الهاتف المحمول PCO₂ الخام (كابنوغرام)، وPetCO₂، ومؤشر الكابنيا، والأنفاس في الدقيقة، وفسيولوجيا SpO₂ وHRV من جهات خارجية <b>(مع وحدة HRV فقط)</b>.
        </p>
        <p>
           تشمل ميزات التطبيق التدريب بنماذج التنفس، وبروتوكولات الاختبار (مثل معدلات التنفس)، وخيارات تحدي المهام، وتدوين الملاحظات النصية والصوتية، والتقاط الشاشة (لقطات)، وضوابط الإشارة والعتبة (مثل وظيفة التجميد)، وإعدادات التغذية الراجعة اللفظية، والقراءات الرقمية (مثل SpO₂)، واختيار Client وTrainer (مع وحدتي Clients وTrainers فقط)، ووظيفة تحميل البيانات من CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'وحدة Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">اجمع بيانات العملاء والملاحظات النصية والملاحظات الصوتية واللقطات. أنشئ التقارير.</p>
        <p>سيرغب الأخصائيون الذين يقدمون خدمات تقييم وتعلم التنفس بالضرورة في جمع بيانات الجلسات وإنشاء تقارير الجلسات لعملاء محددين، أو في حالة المستخدمين الآخرين — العائلة والأصدقاء والزملاء. توفر هذه الوحدة هذه الإمكانية. بدونها، يمكنك فقط تسجيل البيانات وحفظ المعلومات تحت اسم واحد (Self).</p>
        <p>يمكنك إنشاء وتعديل ملفات تعريف Client وحفظ البيانات الخام وملاحظات الجلسات ولقطات الشاشة والملاحظات الصوتية في وحدة Report الخاصة بـ CapnoDatabase™. يمكنك اختيار Client موجود أو إنشاء واحد جديد قبل أو بعد الدخول إلى الشاشات المباشرة. يمكنك أيضًا توفير تسجيل دخول فريد لقاعدة البيانات لعميلك لعرض بياناته وتقاريره الخاصة.</p>
      </div>
    ),
  },
  16: {
    title: 'وحدة E-sports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">تتبع التنفس (CO₂) في لحظات الفشل والنجاح أثناء اللعب. سجّل زمن الاستجابة ووقت الانتباه والدقة.</p>
        <p>تدمج الوحدة CapnoLearning® مع ألعاب الرياضات الإلكترونية الاحترافية، بما في ذلك <em>League of Legends</em> و<em>Counter-Strike 2</em> و<em>Dota 2</em>. تتتبع الوحدة CO₂ في الوقت الفعلي أثناء اللعب وتحدد عادات التنفس الناتجة عن أحداث معينة (مثل فقدان النقاط) والتي تؤثر بشدة على التنفس — أي فرط التهوية الذي يؤدي إلى نقص ثاني أكسيد الكربون في الدم.</p>
        <p>تحديدًا، تقيس آثار نقص ثاني أكسيد الكربون في الدم على زمن الاستجابة ووقت الانتباه والدقة في النقاط الحرجة من الألعاب. ثم توفر للاعبين أدوات وتمارين آلية للتعلم على التخلص من العادات المختلة، وتعطيل محفزات العادة، وترسيخ عادات جديدة تحسن التنفس والأداء.</p>
        <p>إلى جانب مقاييس الأداء المذكورة أعلاه، قد يحسن أيضًا الذاكرة قصيرة المدى واتخاذ القرارات الاستراتيجية، فضلاً عن تقليل قلق الأداء والمشاعر الأخرى المؤثرة سلبًا، مثل الغضب الناتج عن نقص ثاني أكسيد الكربون في الدم.</p>
        <p className="font-semibold italic text-gray-600">ملاحظة: يتضمن نظام CapnoGO™ E-sports أيضًا نسخة مقفلة من الوحدة الأساسية؛ يتطلب استخدام وحدات إضافية شراء النسخة غير المقفلة من الوحدة الأساسية (250.00 دولارًا).</p>
      </div>
    ),
  },
  17: {
    title: 'وحدة Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">اعمل في وقت واحد مع ما يصل إلى ستة أجهزة CapnoGO، بما في ذلك HRV، في بيئات ورش العمل.</p>
        <p>يعمل العديد من الأخصائيين مع العملاء في إعدادات جماعية. في بعض المجموعات، يتشارك الأعضاء فسيولوجيا التنفس الشخصية مع بعضهم البعض ويتعلمون من بعضهم البعض تحت إشراف أخصائي، مثل النساء الحوامل. في مجموعات أخرى، يراقب الأخصائيون فسيولوجيا أعضائهم أثناء مواجهتهم لنفس التحدي أو أداء نفس النشاط، مثل المستجيبين الأوائل والرياضيين. توفر هذه الوحدة مراقبة مباشرة لسلوك التنفس وHRV لما يصل إلى ستة أشخاص في وقت واحد. تتوفر بعد ذلك تقارير فريدة للعمل الجماعي، رقمية وبيانية، في CapnoDatabase™ (وحدة Management).</p>
        <p className="italic font-semibold">تتطلب هذه الوحدة وحدتي Clients وManagement.</p>
      </div>
    ),
  },
  18: {
    title: 'وحدة HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">اربط CapnoSoftware ووحدة الهاتف المحمول الخاصة بك بأجهزة HRV من جهات خارجية. ادمج HRV المباشر مع فسيولوجيا التنفس المباشرة وتقارير البيانات.</p>
        <p>يقوم الأشخاص في جميع أنحاء العالم بتدريب HRV، الذي يعد تدريب التنفس جزءًا مهمًا منه، لإدارة التوتر والعواطف. تستورد وحدة HRV بيانات ECG أو PPG من جهات خارجية مصنعة لمستشعرات البلوتوث، مثل حزام Polar (متوفر على Amazon)، وتوسع قدرة CapnoSoftware™ لتشمل تدريبًا شاملاً للتغذية الراجعة الحيوية لـ HRV بالتزامن مع CapnoLearning®.</p>
        <p>تدمج التطبيقات الشخصية والمهنية لتدريب HRV مع مراقبة PCO₂ على أجهزة الكمبيوتر والأجهزة اللوحية والهواتف المحمولة. تشمل الرسوم البيانية معدل ضربات القلب من نبضة إلى نبضة في الوقت الفعلي، وسعة عدم انتظام ضربات القلب الجيبي التنفسي (RSA)، وسجلات الإشارة (البث المباشر للمتوسطات أو الوسيطات)، وأوقات فترات R-R (تخطيط النبض)، ورسومات FFT (التحليل الطيفي)، ونطاقات ترددية فردية (VLF وLF وHF)، ومؤشرات التنشيط والنغمة السمبثاوية الباراسمبثاوية والاحتياطي السمبثاوي الباراسمبثاوي.</p>
        <p>تشمل الشاشات رسومات بيانية متعددة لهذه الإشارات نفسها إلى جانب فسيولوجيا التنفس، مثل PCO₂ الخام وPetCO₂. يوفر تطبيق وحدة الهاتف المحمول نسخة مبسطة مما سبق.</p>
        <p className="italic font-semibold">تتطلب هذه الوحدة أجهزة HRV بلوتوث من جهات خارجية، مثل حزام Polar (H9 وH10).</p>
      </div>
    ),
  },
  19: {
    title: 'وحدة Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">توفر وظائف شاملة لإدارة الممارسة لتقديم خدمات التنفس.</p>
        <p>تحل وحدة Management محل وحدة Reports، وعند دمجها مع وحدات Client وTrainer وGroupwork، توفر إدارة شاملة للأشخاص والأنشطة والبيانات، بما في ذلك العملاء والجلسات وعدة Trainer وأجهزة متعددة والعمل الجماعي والتتبع الميداني وتأجير الأجهزة والربط بأجهزة مستقلة والنماذج وإكمالها والتجميع الآلي للتقارير وتكليف الواجبات المنزلية.</p>
        <p>يمتلك Trainer الزملاء تسجيلات دخول خاصة بهم ويمكنهم تتبع عملائهم الذين يمكنهم أيضًا تسجيل الدخول لمشاهدة بيانات جلساتهم الخاصة وتقارير الأخصائي والنماذج المكتملة. يمكن لـ ADMIN (المالك) تتبع جميع Trainer والأجهزة والعملاء والجلسات. يمكن الوصول إلى هذه الوحدة من داخل كل من CapnoSoftware™ الخاص بالكمبيوتر وتطبيق الهاتف المحمول.</p>
        <p>يتوفر العديد من تقارير الجلسات المعدة مسبقًا للاختيار من بينها، سواء الفردية أو الجماعية، والتي يمكن إعادة تكوينها وحفظها. يمكن للأخصائيين اختيار سجلات محددة وتجميعها تلقائيًا في تقرير شامل واحد، مثل ملاحظات الجلسة والتقرير، ولقطات الجلسة والتقرير، والنماذج المكتملة، والبيانات الرقمية، والرسوم البيانية، والتعليقات التوضيحية.</p>
        <p>يمكن أيضًا استخدام أدوات إنشاء تقارير CapnoDatabase™ في السحابة <strong>لإنشاء نفس التقارير باستخدام بيانات موجودة دون اتصال بالإنترنت على جهاز كمبيوتر</strong> بدلاً من الحساب السحابي.</p>
      </div>
    ),
  },
  20: {
    title: 'وحدة العضلات (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">ادمج CapnoSoftware مع مستشعرات EMG بلوتوث من جهات خارجية. راقب نشاط العضلات مباشرة أثناء CapnoLearning.</p>
        <p>يضمّن معظم أخصائيي التغذية الراجعة الحيوية تدريب التغذية الراجعة الحيوية للعضلات (EMG، تخطيط كهربية العضل) أثناء إجراء التغذية الراجعة الحيوية للتنفس مع عملائهم. تستورد هذه الوحدة ما يصل إلى أربع إشارات EMG في وقت واحد من جهات خارجية مصنعة لمستشعرات EMG بالبلوتوث.</p>
        <p>توسع هذه الوحدة قدرة CapnoSoftware™ لتشمل تدريب التغذية الراجعة الحيوية متعدد القنوات لـ EMG بالتزامن مع فسيولوجيا التنفس الخاصة بـ CapnoGO™ وفسيولوجيا HRV الخاصة بوحدة HRV (إن وُجدت). توفر شاشات تغذية راجعة متعددة الرسوم البيانية لـ EMG، ورسومات بيانية تاريخية لـ EMG، ورسومات بيانية للتدريب على EMG يسار-يمين. كما توسع الوحدة CapnoDatabase™ لتشمل تقارير بيانات EMG بالتزامن مع فسيولوجيا التنفس (وHRV، إن وُجدت).</p>
        <p className="italic font-semibold">يجب شراء مستشعرات EMG مباشرة من الشركة المصنعة، مثل ANR على <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'وحدة Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">التمارين العملية الواردة في كتاب CapnoLearning آلية للتعلم الشخصي والواجبات المنزلية للعملاء.</p>
        <p>يصف كتاب <em>CapnoLearning: An Introductory Guide</em> (ليتشفيلد وريمر 2023) 14 تمرينًا عمليًا (practicums) لكل من التقييم الذاتي وتقييم العملاء لعادات التنفس، ولـ CapnoLearning®. تجلب وحدة Practicums نسخًا آلية من جميع التمارين العملية الـ14 إلى CapnoSoftware™ إلى جانب تعليمات آلية خطوة بخطوة واستبيانات ما بعد التمرين. مع جمع بيانات كل من التمرين العملي والاستبيان عبر جلسات متكررة، يتم عرض التقدم (أو عدمه) بتنسيقات رقمية وبيانية.</p>
        <p>يمكن الوصول إلى التقارير سواء داخل برنامج الكمبيوتر نفسه أو في وحدتي Report وManagement الخاصتين بـ CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'وحدة Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">توفر تقارير PDF لجميع أنظمة CapnoSystem. إذا كانت وحدة Management موجودة، فإنها تحل محل وحدة Reports.</p>
        <p>تشمل وحدة Reports تقارير معدة مسبقًا يمكن تخصيصها وحفظها كملفات PDF وطباعتها؛ والوصول إلى ملاحظات الجلسات والملاحظات الصوتية واللقطات وتسجيلات Zoom؛ والعديد من عناصر التحكم في الرسوم البيانية (مثل التعليق التوضيحي والتمرير والتكبير/التصغير)، وعرض وطباعة جداول البيانات الرقمية، وربط الرسوم البيانية، وعرض سجلات بيانات متعددة ضمن جلسات محددة وإعادة تشغيل الإشارة المباشرة؛ وتدوين ملاحظات التقرير والتقاط لقطات للبيانات المسجلة لتضمينها في تقارير PDF. يمكن الوصول إلى هذه الوحدة من داخل كل من CapnoSoftware™ الخاص بالكمبيوتر وتطبيق الهاتف المحمول.</p>
      </div>
    ),
  },
  23: {
    title: 'وحدة Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">تربط الأخصائيين بعملائهم، الذين يصبحون جزءًا من CapnoSystem الخاص بك.</p>
        <p>يعمل العديد من الأخصائيين مع زملاء من نفس المنظمة قد يستخدمون نفس جهاز CapnoGO™ أو أجهزة إضافية مملوكة لنفس المنظمة.</p>
        <p>توفر هذه الوحدة لعدة أخصائيين (Trainer) تسجيل دخول خاص بهم إلى نفس حساب ADMIN (المالك) للعمل مع عملائهم الخاصين. يجعل هذا من الممكن تتبع ومراجعة عمل الأخصائيين الزملاء (Trainer) مع عملائهم، كما قد يتطلب/يرغب ADMIN.</p>
        <p className="italic font-semibold">تتطلب وحدة Trainers كلاً من وحدة Clients ووحدة Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="italic font-semibold text-center">لأي شخص مهتم بتنفسه الخاص<br />الوعي الذاتي بالتنفس والاستكشاف الذاتي والتنظيم الذاتي</p>
        <div>
          <p className="font-bold underline mb-2">يشمل:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ مع CapnoSensor™ واحد</li>
            <li>CapnoSoftware™، وحدة Computer (برنامج Apple و/أو PC)</li>
            <li>CapnoDatabase™، وحدة Report (مع حساب سحابي)</li>
            <li>اشتراك مجاني لمدة عام في البرنامج والسحابة</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">السعر: 995.00 دولار</p> */}
          <p className="text-gray-500 text-xs">الاشتراك السنوي في البرنامج والسحابة: 60.00 دولار (العام الأول مجانًا)</p>
          <p className="text-gray-500 text-xs">(المراجعات والتحديثات والحساب السحابي)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="italic font-semibold text-center">للاعبين المحترفين والجادين<br />تحسين الأداء - البدني والمعرفي والعاطفي</p>
        <div>
          <p className="font-bold underline mb-2">يشمل:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ مع CapnoSensor™ واحد</li>
            <li>CapnoSoftware™، وحدة تطبيق E-sports (برنامج Apple و/أو PC)</li>
            <li>CapnoDatabase™، وحدة Report (حساب سحابي)</li>
            <li>اشتراك مجاني لمدة عام في البرنامج والسحابة</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">ملاحظة: يجب على عملاء E-sports الذين يشترون وحدات إضافية شراء الوحدة الأساسية غير المقفلة أيضًا.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">السعر: 995.00 دولار</p> */}
          <p className="text-gray-500 text-xs">الاشتراك السنوي في البرنامج والسحابة: 60.00 دولار (العام الأول مجانًا)</p>
          <p className="text-gray-500 text-xs">(المراجعات والتحديثات والحساب السحابي)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'نظام CapnoGO™ Advanced',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="italic font-semibold text-center">للممارسين الفرديين الذين يقدمون<br />خدمات تعلم التنفس لعملائهم</p>
        <div>
          <p className="font-bold underline mb-2">يشمل:</p>
          <p>CapnoGO Basic مع</p>
          <p className="font-bold italic mt-1">أربع وحدات إضافية</p>
          <ul className="space-y-1 mt-1">
            <li>وحدة الميزات المتقدمة (مجانية)</li>
            <li>وحدة الهاتف المحمول</li>
            <li>وحدة Clients</li>
            <li>وحدة Practicums</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">السعر: 1,745.00 دولار</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'نظام CapnoGO™ Professional',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="italic font-semibold text-center">للشركات التي تقدم خدمات تعلم التنفس،<br />مع إدارة الأشخاص والأنشطة والتكنولوجيا</p>
        <div>
          <p className="font-bold underline mb-2">يشمل:</p>
          <p>CapnoGO Basic مع</p>
          <p className="font-bold italic mt-1">سبع وحدات إضافية مع خدمات إضافية</p>
          <ul className="space-y-1 mt-1">
            <li>وحدة الميزات المتقدمة (مجانية)</li>
            <li>وحدة الهاتف المحمول</li>
            <li>وحدة Clients</li>
            <li>وحدة HRV</li>
            <li>وحدة Practicums</li>
            <li>وحدة Management (قاعدة البيانات)</li>
            <li>وحدة Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>ضمان ممتد (سنتان مع الأضرار العرضية)</li>
            <li>دعم فني مباشر مجاني لمدة عام - أربعة مواعيد (195.00 دولار بعد ذلك)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">السعر: 2,495.00 دولار</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'أي CapnoSystem™ — Advanced أم Professional؟',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p>نظام CapnoSystem™ Professional مخصص للأخصائيين والمدربين (Trainer) والمستشارين الذين يقدمون خدمات التنفس كجزء أساسي من أعمالهم، مثل استشارات الأداء. إذا كان <strong>أي عدد</strong> مما يلي من الخصائص/الوظائف صحيحًا بالنسبة لك، فإننا نوصي بـ CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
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
    title: 'نظام CapnoGO™ Group',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="italic font-semibold text-center">للمراقبة المتزامنة لفسيولوجيا التنفس<br />لدى عدة لاعبين أثناء التفاعلات الجماعية</p>
        <div>
          <p className="font-bold underline mb-2">يشمل:</p>
          <p>CapnoGO Basic مع</p>
          <p className="font-bold italic mt-1">أربع وحدات إضافية</p>
          <ul className="space-y-1 mt-1">
            <li>وحدة الميزات المتقدمة (مجانية)</li>
            <li>وحدة Clients</li>
            <li>وحدة Group</li>
            <li>وحدة Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">السعر: 1,745.00 دولار لكل CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">لكل CapnoGO™</p>
          <p className="text-gray-500 text-xs">من 2 إلى 6 أجهزة CapnoGO</p>
          <p className="text-gray-500 text-xs">من 2 إلى 6 مستشعرات HRV بلوتوث (مع وحدة HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'حول CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p>CapnoSensor هو مستشعر دقيق يُستخدم لمرة واحدة. إذا كان جهازك غير معاير أو لم تُقرأ إشارة CO₂ بشكل صحيح، تخلص من المستشعر واستبدله بآخر.</p>
        <p><strong>الاستخدام الشخصي:</strong> يمكنك استخدام مستشعر واحد إلى أجل غير مسمى للاستخدام الشخصي. يمكنك تنظيف المستشعر بكحول أيزوبروبيل بتركيز 70%. استخدم زجاجة رذاذ للقيام بذلك. اتبع التعليمات المرفقة مع CapnoSensor™.</p>
        <p><strong>الاستخدام المهني:</strong> خصص CapnoSensor™ لعميل. تأكد من فهمه أنه مخصص لاستخدامه فقط. أدرج التكلفة في رسومك، أو احسبها بشكل منفصل. أعطه أو بعه لعميلك. اكتب اسمه على الكيس المرفق مع CapnoSensor™. يمكنك استخدامه إلى أجل غير مسمى مع نفس العميل. لا تستخدم نفس CapnoSensor™ مع عدة عملاء.</p>
        {/* <p className="font-semibold text-brand">يمكنك شراء عبوات من خمس قطع من CapnoSensor™ مقابل 295.00 دولار.</p> */}
      </div>
    ),
  },
  32: {
    title: 'أجهزة متعددة',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p>وحدات التطبيق هي مكونات لأجهزة محددة. عند شرائها، يتم تخصيصها لأجهزة CapnoHeadset™ محددة. يتطلب كل جهاز تكوين وحدات خاصًا به.</p>
        <p><em><strong>إذا قررت شراء أجهزة إضافية</strong></em>، يمكنك اختيار إعداد حسابات <strong>مستقلة</strong> لكل منها <strong>أو</strong> تضمينها في <strong>نفس</strong> الحساب. إذا ضمّنتها في نفس الحساب، تتم إدارة بيانات جميعها معًا بنفس بيانات اعتماد تسجيل الدخول. لتكوين أنظمة متعددة ضمن نفس الحساب، قم بتكوين كل جهاز CapnoGO بثلاث وحدات على الأقل: الميزات المتقدمة وClients وManagement.</p>
        <p>إذا أضفت وحدة HRV إلى نظام CapnoGO واحد، على سبيل المثال، ولكن ليس إلى الأنظمة الأخرى، فسيكون العمل بـ HRV ممكنًا فقط عند استخدام ذلك الجهاز. على سبيل المثال، يتطلب ربط جهازي CapnoGO™ مكونين كنظامي Advanced شراء وحدتي Management، واحدة لكل نظام Advanced.</p>
      </div>
    ),
  },
  33: {
    title: 'الاشتراكات السنوية',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">اشتراك البرنامج والسحابة: 60.00 دولار</p>
          <p className="italic mb-2">يشمل الخدمات التالية:</p>
          <ul className="list-disc pr-5 space-y-1">
            <li>دعم الذكاء الاصطناعي</li>
            <li>تحديثات البرنامج</li>
            <li>مراجعات البرنامج</li>
            <li>حساب قاعدة البيانات السحابي</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">الدعم الفني المباشر: 195.00 دولار</p>
          <ul className="list-disc pr-5 space-y-1">
            <li>دعم مباشر للبرنامج والتطبيق حسب الموعد</li>
            <li>يشمل أربعة مواعيد</li>
            <li className="text-red-600 font-medium">لا تشمل هذه الخدمة استشارة التنفس.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'الضمان الممتد',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        {/* <div>
          <p className="font-bold text-brand mb-2">الترقيات</p>
          <ul className="space-y-1">
            <li>الترقية من Basic إلى Advanced: 750.00 دولار</li>
            <li>الترقية من Basic إلى Professional: 1,500 دولار</li>
            <li>الترقية من Advanced إلى Professional: 750.00 دولار</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>عبوة من خمس قطع: 295.00 دولار (59.00 دولار للقطعة)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">الضمان الممتد</p> */}
          <ul className="space-y-1">
            <li>يجب شراؤه مع CapnoGO™</li>
            <li>سنتان، 145.00 دولار</li>
            <li>الأضرار العرضية</li>
            <li>لا يشمل CapnoSensor™ ذي الاستخدام الواحد</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default ar
