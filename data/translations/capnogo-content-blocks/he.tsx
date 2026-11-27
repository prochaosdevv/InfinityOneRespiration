import type { ContentBlocksData } from './types'

// Hebrew (RTL) translations for the CapnoGO content blocks
// (components/capnogo-content-blocks.tsx). Where text overlaps with
// data/slideTranslations/he.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34), the
// existing translations are reused/adapted for consistency. Every top-level
// wrapper carries dir="rtl", and left/right utility classes are flipped to
// match the RTL convention used in slideTranslations/he.tsx.
const he: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed" dir="rtl">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">בקשת פטנט בהמתנה</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> הוא מכשיר בריאות ואיכות חיים
        להוראה, למידה, הכוונה וחקירה של התנהגות נשימתית מנקודת מבט פיזיולוגית והתנהגותית.
      </p>
      <p>
        CapnoGO מאחד פיזיולוגיה נשימתית, טכנולוגיית CO₂ ומדעי ההתנהגות כדי לעזור למשתמשים ללמוד
        התנהגויות והרגלי נשימה שמייעלים את הנשימה והביצועים.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> הוא טכנולוגיה לזיהוי, שינוי, ניתוק
        ולמידה של הרגלי נשימה המשפיעים ישירות על ויסות הפחמן הדו-חמצני (CO₂); כלומר{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> הוא אוזניית בריאות אלקטרונית שמספקת,
        יחד עם CapnoSensor™, CapnoSoftware™ ו-CapnoDatabase™, משוב בזמן אמת ללמידת ויסות עצמי
        של CO₂ ולייעול הנשימה.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> עושה הרבה יותר מלספק מידע
        מעניין וחשוב על הנשימה שלכם; הוא מציע פתרונות התנהגותיים בזמן אמת לייעול הנשימה.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">יישומים</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO יכול לעזור לכל אחד</strong> בעל עניין
        רציני במדע הנשימה מנקודת מבט פיזיולוגית וביצועית, הן משתמשים מקצועיים והן משתמשים
        פרטיים. CapnoGO™ תוכנן כדי לעזור לאנשים עם ליקויים ותסמינים הנובעים מנשימה פגועה
        התנהגותית ללמוד הרגלי נשימה המשפרים את הבריאות ומייעלים את הביצועים.
      </p>
      <p>
        <strong className="italic text-gray-900">היישומים המקצועיים של CapnoGO</strong>, שבהם
        מטפלים מייעצים ללקוחות, רלוונטיים למאמני ספורט, מאמנים ארגוניים, יועצים, מגיבים
        ראשונים, מאמני כושר, מחנכי בריאות, אנשי מקצוע בתחום הבריאות, נותני שירותי אנוש, אנשי
        מקצוע בבריאות הנפש, יועצי ביצועים, מאמנים אישיים, מומחי עזרה עצמית (כגון יוגה, מדיטציה)
        ומורים.
      </p>
      <p>
        <strong className="italic text-gray-900">היישומים האישיים של CapnoGO</strong>, שבהם
        המשתמשים חוקרים את הנשימה שלהם עצמם, רלוונטיים לכל מי שמעוניין לזהות וללמוד על
        התנהגויות, הרגלים ודפוסי נשימה המשפיעים על בריאות וביצועים אישיים, כולל ליקויים
        ותסמינים ספציפיים (למשל ליקוי קשב במהלך מבחנים).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> הן מערכות למידת
        נשימה. הן מורכבות מ-CapnoHeadset™, CapnoSensor™, CapnoSoftware™ ו-CapnoDatabase™,
        המספקות יחד למשתמשים תוכניות לימוד CapnoLearning מקיפות ללמידת ויסות עצמי של CO₂
        לייעול הנשימה והביצועים.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, יחד עם{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong> האלקטרוני,{' '}
        <span className="text-red-600">מספק</span> טכנולוגיה חדשנית ופורצת דרך (בקשת פטנט
        בהמתנה) שניתן ללבוש בכל מקום ובכל זמן ללמידת ויסות עצמי נשימתי, כולל תצפית CO₂,
        ביופידבק ורישום נתונים (למשל במהלך פעילות ספורטיבית).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> הוא מודולרי. הוא
        מורכב מ-10 מודולים ספציפיים ליישומים, CapnoModules™, לשימוש במחשבי PC ו-Apple,
        טאבלטים וטלפונים ניידים. משתמשים יכולים להגדיר או להתאים אישית CapnoSystem ייחודיים
        לפי דרישותיהם או לרכוש Systems מומלצות:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (משתמשים פרטיים),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (גיימרים),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (מטפלים עצמאיים),
        Professional (עסקים), ו-{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (מנחי סדנאות).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>, עם שני המודולים המבוססי
        ענן שלה, מורכב משני יישומי ניתוח נתונים תואמי HIPAA (מודולי Reports ו-Management)
        ליצירה, עריכה וניהול דוחות נתונים על נשימה ופיזיולוגיה קשורה.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        ל-<strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> יש מראה מרשים.
        זהו התקן למידה לשיפור ביצועים שנראה ופועל בהתאם. הוא קל משקל (28 גרם) ונוח. הוא נלבש על
        האוזניים ומתעטף סביב אחורי הראש.
      </p>
      <p>
        הוא מתחבר ל-<strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> הנשלף
        בקלות (מיקרו-חיישן CO₂ עם מיקרואלקטרוניקה) שמתחבר בנוחות לאף. שני הרכיבים יחד משדרים
        נתונים בזמן אמת לתצוגה וניתוח מיידיים במחשבים, טאבלטים וטלפונים ניידים, וגם אוספים
        ושומרים נתונים באופן עצמאי ממכשירים חיצוניים לצורך העלאה מאוחרת יותר. CapnoSensor™ זה
        מתחבר ל-CapnoHeadset™ באמצעות חוט שטוח צר, גמיש וחצי-שקוף דרך מגנט, וניתן להחליפו, בעת
        הצורך או הרצון, תוך שניות.
      </p>
      <p>
        אין חומרים מתכלים (למשל, קנולות), אך ניתן להחליף את ה-CapnoSensor™ מכל סיבה שהיא בכל
        עת, למשל הקצאתו לאנשים ספציפיים. חיישנים אלה אינם דורשים כיול אפס ידני. מים וחלקיקים
        אינם מהווים בעיה לעולם. כיול CO₂ אינו נחוץ; במקרה של ספק, פשוט החליפו את ה-CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor הוא מיקרו-חיישן חד-פעמי. אם המכשיר שלכם אינו מכויל כראוי או שאות ה-CO₂ אינו
        נקרא כהלכה, השליכו את החיישן והחליפו אותו באחר.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">שימוש אישי</h4>
          <p className="text-sm text-gray-700">
            ניתן להשתמש בחיישן יחיד ללא הגבלת זמן לשימוש אישי. ניתן לנקות את החיישן באלכוהול
            איזופרופילי 70%. השתמשו בבקבוק תרסיס לשם כך. פעלו לפי ההוראות המצורפות
            ל-CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">שימוש מקצועי</h4>
          <p className="text-sm text-gray-700">
            הקצו CapnoSensor™ ללקוח. ודאו שהוא מבין שהוא מיועד לשימושו בלבד. כללו את העלות בשכר
            הטרחה שלכם, או חייבו עבורו בנפרד. תנו או מכרו אותו ללקוח שלכם. כתבו את שמו על
            השקית המצורפת ל-CapnoSensor™. ניתן להשתמש בו ללא הגבלת זמן עם אותו לקוח. אין
            להשתמש באותו CapnoSensor™ עם מספר לקוחות.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        ניתן לרכוש חבילות של חמישה CapnoSensor™ תמורת $295.00.
      </p>
    </div>
  ),

  software: (
    <div dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> פועלת במחשבי PC
          ו-Apple. מודול ה-App שלה פועל בטלפונים ניידים (Android ו-iPhone) ובטאבלטים
          (כולל iPad).
        </p>
        <p>
          כפי שתואר במקום אחר, CapnoSoftware היא מודולרית. היא מורכבת מ
          <strong className="italic text-[rgb(77,0,77)]">מודולים</strong> של יישומי תוכנה
          המרכיבים מערכות למידת נשימה,{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>, שמשתמשים יכולים
          להתאים אישית או לרכוש בתצורות מומלצות לפי העדפותיהם.
        </p>
        <p>
          היא כוללת מסכי משוב מיידיים רבים בזמן אמת של פיזיולוגיית הנשימה, כולל PCO₂ גולמי,
          גרפיקת קפנוגרם, CO₂ בסוף נשיפה (PetCO₂), קצב נשימה, מדד קפניה (מדד חוסר CO₂),
          התנשפות, עצירת נשימה ונשימות שנקטעו.
        </p>
        <p>
          <strong className="italic text-gray-900">
            היא מנהלת עד שישה מכשירי CapnoHeadsets™ ו-HRV עצמאיים בו-זמנית
          </strong>{' '}
          לעבודה קבוצתית (עם מודול Groupwork).{' '}
          <strong className="italic text-gray-900">
            היא מתחברת אוטומטית להתקני Bluetooth לביש של צד שלישי עבור HRV, EMG ו-SpO₂,
          </strong>{' '}
          ולאחר מכן מציגה, משלבת ורושמת את פלטי האותות שלהם יחד עם נתוני נשימה חיים ומוקלטים
          של CapnoGO™.
        </p>
        <p>
          <strong className="text-gray-900">עזרה:</strong> קראו את הספר{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), צפו
          במדריכי הווידאו הרבים הזמינים בתוכנה, למדו את המדריך המפורט, בקשו מה-AI שלנו תשובות
          לגבי תפעול התוכנה ותכונותיה, והירשמו לשירותי תמיכת התוכנה שלנו עם ייעוץ חי.
        </p>
      </div>
    </div>
  ),

  database: (
    <div dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> מורכבת משתי מערכות מסד
        נתונים מקיפות מבוססות ענן, תואמות HIPAA (הדדית בלעדיות):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            מודול <span className="text-[rgb(77,0,77)]">Report</span> הבסיסי, עבור:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• צפייה בדוחות נתונים;</li>
            <li>• עריכת דוחות נתונים;</li>
            <li>• הורדת דוחות; ו-</li>
            <li>• הדפסת דוחות נתונים.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            מודול <span className="text-[rgb(77,0,77)]">Management</span> המקיף, עבור:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• יצירה, צפייה, הורדה, הרכבה והדפסה של דוחות;</li>
            <li>• ניהול ומעקב אחר מספר Trainer ו-Client שלהם;</li>
            <li>• מעקב אחר מספר מכשירים ופרטי עסק ההשכרה;</li>
            <li>• דוחות נתונים של עבודה קבוצתית;</li>
            <li>• מילוי, שמירה, העלאה, הורדה והדפסה של טפסי מפגש;</li>
            <li>• כניסה עצמאית של CLIENT לגישה לנתונים, דוחות וטפסים;</li>
            <li>• כניסה עצמאית של TRAINER לגישה לנתונים, דוחות וטפסים;</li>
            <li>• כלי ניתוח נתונים ויצירת דוחות לא מקוונים; ו-</li>
            <li>• תכונות עריכת דוחות נתונים רבות.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">אפשרויות CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">תצורות בסיסיות</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              עבור כל מי שמתעניין בנשימה שלו עצמו — מודעות עצמית לנשימה, חקירה עצמית ורגולציה
              עצמית
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              לגיימרים מקצועיים ורציניים — שיפור ביצועים: פיזיים, קוגניטיביים ורגשיים
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">CapnoSystem מומלצות</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">מערכת CapnoGO™ Advanced</p>
            <p className="text-sm">למטפלים עצמאיים המספקים שירותי למידת נשימה ללקוחותיהם</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">מערכת CapnoGO™ Professional</p>
            <p className="text-sm">
              לעסקים המציעים שירותי למידת נשימה, תוך ניהול אנשים, פעילויות וטכנולוגיה
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">מערכת CapnoGO™ Group (2 עד 6 מכשירים)</p>
            <p className="text-sm">
              לתצפית בו-זמנית בפיזיולוגיית נשימה של מספר שחקנים במהלך אינטראקציות קבוצתיות
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>הערה:</strong> ניתן להוסיף מודולים לכל אחת מהמערכות הללו בכל עת, למשל מודול
        שרירים (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced או Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional מיועד למטפלים, Trainer ויועצים המספקים שירותי נשימה כחלק בלתי
        נפרד מעסקיהם, למשל ייעוץ ביצועים. אם כל מספר מהמאפיינים/הפונקציות הבאים נכון עבורכם,
        אנו ממליצים על CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'מערכת מקיפה לניהול שירותי נשימה נשמעת לנו אידיאלית.',
          'אנו מתכננים להשתמש במספר מכשירים בעסק שלנו, למשל במרכז כושר.',
          'יותר ממטפל אחד ישתמש ב-CapnoGO™.',
          'אנו מתכננים לאסוף נתונים בשטח, לא רק במקום.',
          'לקוחות יזדקקו לכניסות משלהם כדי לראות את הנתונים והדוחות שלהם.',
          'אנו מתכננים להשכיר מכשירי CapnoGO™ ללקוחות.',
          'התאמה אישית ואוטומציה של דוחות נתונים חשובות לנו.',
          'חיוני שנוכל ליצור דוחות נתונים לא מקוונים, לא רק בענן.',
          'טפסי ראיון מובנים ללקוחות ולמטפלים יהיו שימושיים עבורנו.',
          'נשתמש ב-CapnoGO™ למטרות מחקר.',
          'עבודה רב-מודלית, כלומר EMG ו-HRV, היא בסיסית לשירותים שלנו.',
          'עבודה קבוצתית עם מספר לקוחות ומכשירים מתאימה למודל השירות שלנו.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">מספר מכשירים</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        מודולי היישום הם רכיבים של מכשירים ספציפיים. כאשר הם נרכשים, הם מוקצים ל-CapnoHeadsets™
        ספציפיים. כל מכשיר דורש תצורת מודולים משלו.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">אם תחליטו לרכוש מכשירים נוספים</strong>, תוכלו לבחור להגדיר
        חשבונות <strong>עצמאיים</strong> לכל אחד מהם <strong>או</strong> לכלול אותם{' '}
        <strong>באותו</strong> חשבון. אם תכלילו אותם באותו חשבון, הנתונים של כולם מנוהלים יחד
        עם אותם פרטי התחברות. כדי להגדיר מספר מערכות באותו חשבון, הגדירו כל מכשיר CapnoGO עם
        לפחות שלושת המודולים הבאים:{' '}
        <strong className="italic">תכונות מתקדמות, Clients ו-Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        אם תוסיפו מודול HRV למערכת CapnoGO אחת, לדוגמה, אך לא לאחרות, עבודת HRV תהיה אפשרית רק
        בשימוש במכשיר זה. לדוגמה, חיבור שני מכשירי CapnoGO™ המוגדרים כמערכות Advanced דורש
        רכישת שני מודולי Management, אחד לכל מערכת Advanced.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">מוצרים</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">995.00 $</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">995.00 $</strong>
      </p>

      <p className="font-bold italic mt-6">CapnoSystem™ מומלצות שהוגדרו מראש:</p>
      <p>רכישת System כוללת את מודול תכונות מתקדמות בחינם.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          מערכת Advanced של <span className="italic">CapnoGO™</span>:{' '}
          <strong className="text-black">1,745.00 $</strong>
        </p>
        <p>
          מערכת Professional של <span className="italic">CapnoGO™</span>:{' '}
          <strong className="text-black">2,495.00 $</strong>
        </p>
        <p>
          מערכת Group של <span className="italic">CapnoGO™</span> (2 עד 6 מכשירים):{' '}
          <strong className="text-black">1,745 $ לכל אחד</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>מודולים בודדים:</span> <strong className="text-black">250.00 $ לכל אחד</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295.00 $</strong> לחבילה של חמישה
        </p>
      </div>

      <div className="mt-6">
        <p>
          אחריות מורחבת: <strong className="text-black">145.00 $</strong>
        </p>
        <p>חייבת להירכש יחד עם CapnoGO™</p>
        <p>שנתיים, נזק תאונתי</p>
        <p>אינה כוללת CapnoSensor™ חד-פעמי</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed" dir="rtl">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">מנויים שנתיים</h2>

      <p className="font-bold">
        מנוי תוכנה וענן: <strong className="text-black">60.00 $</strong>
      </p>
      <p className="italic mt-4">כולל את השירותים הבאים:</p>
      <p>תמיכת AI</p>
      <p>עדכוני תוכנה</p>
      <p>שדרוגי תוכנה</p>
      <p>חשבון ענן למסד הנתונים</p>

      <p className="font-bold mt-6">
        תמיכה טכנית חיה: <strong className="text-black">195.00 $</strong>
      </p>
      <p className="mt-2">תמיכת תוכנה ואפליקציה חיה בתיאום מראש</p>
      <p>כולל ארבעה תורים</p>
      <p>שירות זה אינו כולל ייעוץ נשימה.</p>
    </div>
  ),

  'system-detail': {
    price: 'מחיר',
    includes: 'כולל',
  },

  'products-label': 'מוצרים',
  'annual-subscriptions-label': 'מנויים שנתיים',
}

export default he
