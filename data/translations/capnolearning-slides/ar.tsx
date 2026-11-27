import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['البطن', 'غثيان، قيء، تشنجات، انتفاخ'],
  ['الجهاز العصبي الذاتي والتوتر', 'إرهاق حاد، إرهاق مزمن، صداع، ألم عضلي، ضعف'],
  ['القلب والأوعية الدموية', 'خفقان، تسرع القلب، اضطراب نظم القلب، أعراض الذبحة الصدرية، تشوهات في تخطيط القلب'],
  ['الإدراك', 'نقص الانتباه، صعوبات التعلم، ضعف الذاكرة، ضبابية ذهنية، عجز عن التفكير'],
  ['الوعي', 'انفصال عن الواقع، تغير الحالة الذهنية، دوخة، إغماء، ارتباك، هلوسات'],
  ['المشاعر', 'قلق، غضب، خوف، هلع، رهاب، توجس، قلق مستمر، بكاء، انخفاض المزاج'],
  ['الحركة', 'ضعف التناسق الحركي، بطء زمن رد الفعل، اختلال التوازن، ضعف الحكم الإدراكي'],
  ['الأداء', 'انقطاع النفس النومي، الأرق، القلق، صعوبة التدرب الذهني، التركيز، التحمل، وظيفة العضلات، الإرهاق، الألم'],
  ['الأطراف', 'وخز، خدر، ارتجاف، ارتعاش، قشعريرة، برودة، تعرق'],
  ['النفسية', 'تغيرات في الشخصية، وتقدير الذات، والذاكرة، والانفعال، والتفكير'],
  ['التنفس', 'ضيق التنفس، مقاومة مجرى الهواء، تضيق الشُّعب الهوائية، أعراض الربو'],
  ['الحواس', 'تشوش الرؤية، إحساس بأن الصوت بعيد، انخفاض عتبة الألم، فرط الحساسية، جفاف الفم'],
  ['العضلات الهيكلية', 'تكزز، فرط المنعكسات، تشنج، ضعف، إرهاق، ألم، صعوبة البلع'],
  ['العضلات الملساء', 'تضيق الأوعية الدموية الدماغية والتاجية والشُّعبية والمعوية والعينية والحشوية والمشيمية'],
]

const ar: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'السلوك التنفسي',
    body: (
      <TextSlide
        title="السلوك التنفسي"
        paragraphs={[
          'التنفس موضوع أوسع بكثير مما قد تتخيله. إنه يتجاوز الميكانيكا البسيطة، التي قد تكون جيدة أو غير جيدة، كالتنفس باستخدام الحجاب الحاجز أو عدم استخدامه. وهو يتجاوز أيضًا مجرد دخول الأكسجين وخروج ثاني أكسيد الكربون. إن التركيز فقط على تقنيات التنفس لتحسين الشعور، مثل التنفس البطيء للاسترخاء، يغفل الدور الهائل الذي يؤديه التنفس بوصفه سلوكًا في الصحة والأداء.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'عادات التنفس',
    body: (
      <TextSlide
        title="عادات التنفس"
        italicBody
        citation="journal"
        paragraphs={[
          'جميعنا لدينا عادات تنفسية، وقد يُخلّ بعضها بالتنفس عندما تفقد ميكانيكا التنفس توافقها مع كيمياء التنفس. وقد تكون آثارها على الفسيولوجيا عميقة، فتؤدي إلى أعراض جسدية مُنهِكة، وتغيرات نفسية، وقصور في الأداء. وللأسف، نادرًا ما يتم التعرف على العادات التي تُخلّ بالتنفس، إذ تُعزى آثارها خطأً إلى أسباب أخرى، وتكون حلولها ذات طابع وصفي يركز على الأعراض بدلًا من الأسباب، كتقنيات الاسترخاء. إن فهم التنفس بوصفه سلوكًا تحكمه مبادئ فسيولوجية وسلوكية معًا يضع أوجه القصور هذه في منظورها الصحيح، ويقدّم حلولًا قائمة على تحليل السلوك التنفسي.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'عادات جيدة، عادات سيئة',
    body: (
      <TextSlide
        title="عادات جيدة، عادات سيئة"
        italicBody
        citation="book"
        paragraphs={[
          'التنفس سلوك، وهو مدفوع نفسيًا وليس جسديًا فحسب. وهذا يعني أننا جميعًا نتعلم عادات تنفسية، سيئة وجيدة على حد سواء. فالتنفس الجيد يُحسّن التنفس ويوازن فسيولوجيا التوازن الحمضي القاعدي. وهو يتطلب إدارة انعكاسية دقيقة لثاني أكسيد الكربون (CO₂) في الدم (وفي أماكن أخرى) تنظّم درجة حموضة الجسم (pH) من لحظة إلى أخرى. أما عادات التنفس السيئة فتُخلّ بهذه الفسيولوجيا، ويمكن أن تُحدث نتائج مُنهِكة بشكل خفي، كنوبة الهلع. في حين يمكن لعادات التنفس الجيدة أن تُحسّن هذه الفسيولوجيا وتعزز الصحة والأداء، سواء بشكل فوري أو على المدى الطويل، كتقديم عرض عام ناجح.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'التنفس المُعتل',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">التنفس المُعتل</h2>
        <div className="space-y-4">
          <p>
            تشير الإحصاءات إلى أن عشرات الملايين من الناس حول العالم يعانون من أعراض وأوجه قصور
            عميقة وغير مفهومة ناجمة عن عادات تنفسية تُخلّ بالتنفس.
          </p>
          <p>
            ينتج هذا الاختلال في الأساس عن{' '}
            <strong className="italic text-[rgb(77,0,77)]">نقص ثاني أكسيد الكربون السلوكي</strong>،
            وهو نقص في ثاني أكسيد الكربون (CO₂) تُحدثه عادات تنفسية تدور في حلقة مفرغة.
          </p>
          <p>
            تشير بيانات الاستطلاعات إلى أنه يمثل 60% من استدعاءات سيارات الإسعاف في كبرى مدن
            الولايات المتحدة، وأنه مسؤول عن أعراض وأوجه قصور غير مُفسَّرة لدى ما يصل إلى 25% من سكان
            الولايات المتحدة.
          </p>
          <p>
            للأسف، نادرًا ما يتعرف الممارسون على هذه العادات، إذ تُعزى آثارها خطأً إلى أسباب أخرى،
            وتكون حلولها في الغالب ذات طابع وصفي يركز على الأعراض بدلًا من الأسباب.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'نقص ثاني أكسيد الكربون السلوكي',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">نقص ثاني أكسيد الكربون السلوكي</h2>
        <p className="font-bold text-gray-900 mb-3">الآثار على الصحة والأداء</p>
        <ul className="space-y-1.5 text-sm text-left">
          {hypocapniaEffects.map(([label, text]) => (
            <li key={label}>
              • {label}: {text}
            </li>
          ))}
        </ul>
        <JournalCitation />
      </div>
    ),
  },
  'breathing-psychophysiology': {
    label: 'الفسيولوجيا النفسية للتنفس',
    body: (
      <TextSlide
        title="الفسيولوجيا النفسية للتنفس"
        italicBody
        citation="journal"
        paragraphs={[
          'لا يمكن إدراك العلاقة بين التنفس الإرادي والتنفس الانعكاسي، بين الميكانيكا والكيمياء، إدراكًا كاملًا دون فهم الطبيعة النفسية للفسيولوجيا ذاتها. فالتنفس، شأنه شأن أي سلوك آخر، له دوافعه، ويتغير تبعًا لنتائجه. والتنفس ليس مجرد أتمتة فسيولوجية عشوائية يمكن التحكم بها بوعي باسم مساعدة الذات. إنه في الحقيقة أكثر من ذلك بكثير. فمجرد التحكم بفسيولوجيا التنفس بنوايا حسنة، دون مراعاة طبيعتها النفسية، لا يفي بثراء التنفس وتعقيده حقه.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'التنفس الإرادي والانعكاسي',
    body: (
      <TextSlide
        title="التنفس الإرادي والانعكاسي"
        italicBody
        citation="book"
        paragraphs={[
          'التنفس الإرادي والتنفس الانعكاسي ليسا الشيء نفسه. فالتنفس الإرادي سلوك، أما التنفس الانعكاسي فهو لا إرادي. وتعمل عادات التنفس وفق محفزاتها ودوافعها ونتائجها النفسية. وعندما لا تتوافق هذه العادات مع كيمياء التنفس، تنشأ مشكلات، بل الكثير منها. فهل تعمل عاداتك لصالحك أم ضدك؟ وكيف تؤثر فيك؟ وماذا يمكنك أن تفعل حيالها؟ للأسف، هناك سوء فهم كبير لكيفية ارتباط التنفس الإرادي بالتنفس الانعكاسي، وهو ما يفسح المجال لتقنيات مساعدة ذاتية مضللة للتنفس تُمارَس في كل مكان.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'تحليل السلوك التنفسي',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">تحليل السلوك التنفسي</h2>
        <p>
          يجمع <strong className="italic text-gray-900">تحليل السلوك التنفسي</strong> بين الفسيولوجيا
          وعلم النفس والتكنولوجيا لابتكار أدوات فعّالة تتيح التعرف على عادات التنفس الجيدة والسيئة،
          وتعلّم كيفية التخلي عن العادات التي تُخلّ بالكفاءة الجسدية والعقلية، وتعلّم عادات تنفسية
          جديدة تعزز الصحة والأداء. وإن فهم التنفس بوصفه سلوكًا هو ما يجعل ذلك ممكنًا.
        </p>
      </div>
    ),
  },
  capnolearning: {
    label: 'CapnoLearning®',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold italic text-[rgb(77,0,77)] mb-6 text-center">CapnoLearning®</h2>
        <p>
          يدمج <strong className="italic text-gray-900">CapnoLearning</strong> مبادئ تحليل السلوك
          التنفسي مع التغذية الراجعة الحيوية لثاني أكسيد الكربون (CO₂) من أجل التعرف على عادات التنفس
          التي <strong className="italic text-gray-900">تؤثر في التنفس</strong>، وتعديلها، وإدارتها،
          والتخلي عنها، وتعلّم عادات جديدة. ويقدّم حلولًا سلوكية لتعلّم عادات تنفسية قائمة على التنظيم
          الذاتي تعالج التنفس، ونقص ثاني أكسيد الكربون السلوكي، وآثارهما على تحسين التنفس والأداء.
        </p>
      </div>
    ),
  },
  education: {
    label: 'التعليم',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">التعليم</h2>

        <h4 className="font-bold text-gray-900 mb-3">تطبيقات شخصية</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">كتاب:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">تُقدَّم نسخة PDF مع CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">برنامج:</strong> وحدة CapnoGO™:{' '}
            <strong className="text-gray-900">Practicums</strong>، وهي إحدى الوحدات العشر المتاحة
            للشراء من Better Physiology Ltd.{' '}
            <strong className="text-gray-900">استخدم الوحدة مع الكتاب.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">دورة أكاديمية:</strong>{' '}
            <em>CapnoLearning®</em>، دورة إلكترونية آلية تقدمها Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              انتقل إلى{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              للتسجيل.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">تطبيقات مهنية</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">شهادة اعتماد:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>، تقدمها Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              انتقل إلى{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              للتسجيل.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">دبلوم مهني:</strong>{' '}
            <em>Breathing Behavior Analysis</em>، يقدمه Professional School of Behavioral Health
            Sciences.{' '}
            <strong className="text-gray-900">
              انتقل إلى{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              لمعرفة المزيد.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default ar
