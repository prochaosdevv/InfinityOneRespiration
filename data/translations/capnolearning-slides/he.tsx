import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['בטן', 'בחילה, הקאות, התכווצויות, נפיחות בטנית'],
  ['אוטונומי-מתח', 'עייפות חריפה, עייפות כרונית, כאב ראש, כאבי שרירים, חולשה'],
  ['לב וכלי דם', 'דפיקות לב, טכיקרדיה, הפרעות קצב, תסמיני אנגינה, חריגות באק"ג'],
  ['קוגניטיבי', 'ליקויי קשב, קשיי למידה, זיכרון לקוי, ערפול מחשבתי, חוסר יכולת חשיבה'],
  ['תודעה', 'ניתוק, שינוי מצב תודעה, סחרחורת, התעלפות, בלבול, הזיות'],
  ['רגשי', 'חרדה, כעס, פחד, פאניקה, פוביה, חשש, דאגה, בכי, מצב רוח ירוד'],
  ['תנועה', 'ירידה בתיאום, בזמן תגובה, בשיווי משקל, בשיפוט תפיסתי'],
  ['ביצועים', 'דום נשימה בשינה, נדודי שינה, חרדה, קושי בחזרה מנטלית, ריכוז, סיבולת, תפקוד שרירים, עייפות, כאב'],
  ['היקפי', 'עקצוץ, חוסר תחושה, רעד, פרפור שרירים, צמרמורת, קור, הזעה'],
  ['פסיכולוגי', 'שינויים באישיות, בדימוי העצמי, בזיכרון, ברגש, במחשבה'],
  ['נשימתי', 'קוצר נשימה, התנגדות בדרכי הנשימה, כיווץ הסמפונות, תסמיני אסתמה'],
  ['חושי', 'טשטוש ראייה, תחושת ריחוק בשמיעה, סף כאב מופחת, רגישות יתר לגירויים, יובש בפה'],
  ['שרירי השלד', 'טטניה, רפלקסים מוגברים, עווית, חולשה, עייפות, כאב, קושי בבליעה'],
  ['שרירים חלקים', 'כיווץ כלי דם מוחיים, כליליים, סימפונאליים, במעי, בעין, קרביים ושליתיים'],
]

const he: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'התנהגות נשימתית',
    body: (
      <TextSlide
        title="התנהגות נשימתית"
        paragraphs={[
          'הנשימה היא נושא רחב הרבה יותר משיכולת אי פעם לדמיין. מדובר בהרבה יותר ממכניקה פשוטה, שיכולה להיות טובה או פחות טובה, למשל נשימה באמצעות הסרעפת או היעדרה. מדובר בהרבה יותר מכניסת חמצן ויציאת פחמן דו-חמצני. התמקדות בטכניקות נשימה בלבד כדי להרגיש טוב יותר, למשל נשימה איטית להרפיה, מתעלמת מהתפקיד העצום שממלאת הנשימה כהתנהגות בבריאות ובביצועים.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'הרגלי נשימה',
    body: (
      <TextSlide
        title="הרגלי נשימה"
        italicBody
        citation="journal"
        paragraphs={[
          'לכולנו יש הרגלי נשימה, וחלקם עלולים לפגוע בנשימה, כאשר המכניקה הנשימתית מאבדת את ההתאמה שלה לכימיה הנשימתית. ההשפעות שלהם על הפיזיולוגיה עשויות להיות עמוקות, ולגרום לתסמינים גופניים מתישים, לשינויים פסיכולוגיים ולירידה בביצועים. לצערנו, הרגלים הפוגעים בנשימה כמעט אף פעם אינם מזוהים, השפעותיהם מיוחסות בטעות לגורמים אחרים, והפתרונות המוצעים להם הם בעלי אופי מרשם-טיפולי, המתמקד בתסמינים ולא בגורמים, למשל טכניקות הרפיה. הבנת הנשימה כהתנהגות הנשלטת על ידי עקרונות פיזיולוגיים והתנהגותיים כאחד מעמידה את הפערים הללו בפרספקטיבה נכונה, ומציעה פתרונות המבוססים על ניתוח התנהגות נשימתית.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'הרגלים טובים, הרגלים רעים',
    body: (
      <TextSlide
        title="הרגלים טובים, הרגלים רעים"
        italicBody
        citation="book"
        paragraphs={[
          'נשימה היא התנהגות, והיא מונעת באופן פסיכולוגי ולא רק פיזי. פירוש הדבר שכולנו לומדים הרגלי נשימה, רעים וטובים כאחד. נשימה טובה מייעלת את הנשימה ומאזנת את פיזיולוגיית החומצה-בסיס. היא דורשת ניהול רפלקסיבי מדויק של פחמן דו-חמצני (CO₂) בדם (ובמקומות נוספים), המווסת את רמת החומציות (pH) בגוף מרגע לרגע. הרגלי נשימה רעים פוגעים בפיזיולוגיה הזו ועלולים לעורר תוצאות מתישות באופן ערמומי, למשל התקף חרדה. הרגלי נשימה טובים יכולים לייעל פיזיולוגיה זו ולשפר את הבריאות והביצועים הן באופן מיידי והן לטווח הארוך, למשל הצגה פומבית מוצלחת.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'נשימה לקויה',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">נשימה לקויה</h2>
        <div className="space-y-4">
          <p>
            נתונים סטטיסטיים מצביעים על כך שעשרות מיליוני אנשים ברחבי העולם סובלים מהתסמינים
            והליקויים העמוקים והבלתי מובנים של הרגלי נשימה הפוגעים בנשימה.
          </p>
          <p>
            פגיעה זו נובעת בעיקר מ
            <strong className="italic text-[rgb(77,0,77)]">היפוקפניה התנהגותית</strong>, מחסור
            בפחמן דו-חמצני (CO₂) הנגרם על ידי הרגלי נשימה במעגל קסמים.
          </p>
          <p>
            נתוני סקרים מצביעים על כך שהיא אחראית ל-60% מיציאות האמבולנס בערים הגדולות בארה״ב,
            ולתסמינים וליקויים בלתי מוסברים אצל עד 25% מאוכלוסיית ארה״ב.
          </p>
          <p>
            לצערנו, הרגלים אלה כמעט ולא מזוהים על ידי אנשי מקצוע, השפעותיהם מיוחסות בטעות
            לגורמים אחרים, והפתרונות המוצעים להם הם ברובם בעלי אופי מרשם-טיפולי, המתמקד
            בתסמינים ולא בגורמים.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'היפוקפניה התנהגותית',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">היפוקפניה התנהגותית</h2>
        <p className="font-bold text-gray-900 mb-3">השפעות על הבריאות והביצועים</p>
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
    label: 'פסיכופיזיולוגיה של הנשימה',
    body: (
      <TextSlide
        title="פסיכופיזיולוגיה של הנשימה"
        italicBody
        citation="journal"
        paragraphs={[
          'לא ניתן להעריך במלואם את הקשר בין נשימה רצונית לנשימה רפלקסיבית, בין מכניקה לכימיה, ללא הבנת האופי הפסיכולוגי של הפיזיולוגיה עצמה. הנשימה, כמו כל התנהגות אחרת, מונעת ומשתנה כפונקציה של תוצאותיה. הנשימה אינה סתם אוטומציה חסרת מחשבה של הפיזיולוגיה שניתן לתפעל באופן מודע בשם עזרה עצמית. היא באמת הרבה יותר מכך. תפעול פשוט של פיזיולוגיית הנשימה למטרות בעלות כוונה טובה, ללא התחשבות באופייה הפסיכולוגי, אינו עושה צדק עם עושרה ומורכבותה של הנשימה.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'נשימה רצונית ורפלקסיבית',
    body: (
      <TextSlide
        title="נשימה רצונית ורפלקסיבית"
        italicBody
        citation="book"
        paragraphs={[
          'נשימה רצונית ונשימה רפלקסיבית אינן אותו הדבר. נשימה רצונית היא התנהגות. נשימה רפלקסיבית היא בלתי רצונית. הרגלי נשימה פועלים על פי הגורמים המעוררים אותם, המוטיבציה שמאחוריהם והתוצאות הפסיכולוגיות שלהם. כאשר הרגלים אלה אינם מתואמים עם הכימיה הנשימתית, נוצרות בעיות - הרבה מהן. האם ההרגלים שלך פועלים לטובתך או נגדך? כיצד הם משפיעים עליך? מה אתה יכול לעשות בנידון? לצערנו, קיימות אי-הבנות רבות באשר לאופן שבו קשורות זו לזו הנשימה הרצונית והנשימה הרפלקסיבית, ואלה מולידות טכניקות עזרה עצמית שגויות לנשימה הנפוצות בכל מקום.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'ניתוח התנהגות נשימתית',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">ניתוח התנהגות נשימתית</h2>
        <p>
          <strong className="italic text-gray-900">ניתוח התנהגות נשימתית</strong> משלב פיזיולוגיה,
          פסיכולוגיה וטכנולוגיה כדי ליצור כלים רבי עוצמה לזיהוי הרגלי נשימה טובים ורעים, ללמידה
          כיצד לנטרל הרגלים הפוגעים בכשירות הגופנית והמנטלית, וללמידת הרגלי נשימה חדשים המקדמים
          בריאות וביצועים. הבנת הנשימה כהתנהגות היא שמאפשרת זאת.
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
          <strong className="italic text-gray-900">CapnoLearning</strong> משלב עקרונות של ניתוח
          התנהגות נשימתית עם ביופידבק של CO₂ כדי לזהות, לערוך, לנהל, לבטל וללמוד מחדש הרגלי נשימה
          ה<strong className="italic text-gray-900">משפיעים על הנשימה</strong>. הוא מציע פתרונות
          התנהגותיים ללמידת הרגלי נשימה של ויסות עצמי המתייחסים לנשימה, להיפוקפניה התנהגותית
          ולהשפעותיהן על ייעול הנשימה והביצועים.
        </p>
      </div>
    ),
  },
  education: {
    label: 'חינוך',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">חינוך</h2>

        <h4 className="font-bold text-gray-900 mb-3">יישומים אישיים</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">ספר:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">גרסת PDF מסופקת עם ה-CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">תוכנה:</strong> מודול CapnoGO™:{' '}
            <strong className="text-gray-900">Practicums</strong>, אחד מתוך 10 מודולים הזמינים
            לרכישה מ-Better Physiology Ltd.{' '}
            <strong className="text-gray-900">יש להשתמש במודול יחד עם הספר.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">קורס אקדמי:</strong>{' '}
            <em>CapnoLearning®</em>, קורס מקוון אוטומטי המוצע על ידי Professional School of
            Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              היכנסו לאתר{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              כדי להירשם.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">יישומים מקצועיים</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">הסמכה:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, המוצעת על ידי Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              היכנסו לאתר{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              כדי להירשם.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">דיפלומה מקצועית:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, המוצעת על ידי Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              היכנסו לאתר{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              למידע נוסף.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default he
