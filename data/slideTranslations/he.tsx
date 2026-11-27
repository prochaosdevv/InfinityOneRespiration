import type { SlideData } from '../slides'

// Hebrew slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const he: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p>ל-<strong className="text-brand">CapnoHeadset™</strong> יש מראה מרשים. זהו התקן למידה לשיפור ביצועים שנראה ופועל בהתאם. הוא קל משקל (28 גרם) ונוח. הוא נלבש על האוזניים ומתעטף סביב אחורי הראש.</p>
        <p>הוא מתחבר ל-<strong className="text-brand">CapnoSensor™</strong> הנשלף בקלות (מיקרו-חיישן CO₂ עם מיקרואלקטרוניקה) שמתחבר בנוחות לאף. שני הרכיבים יחד משדרים נתונים בזמן אמת לתצוגה וניתוח מיידיים במחשבים, טאבלטים וטלפונים ניידים, וגם <em><strong>אוספים ושומרים נתונים באופן עצמאי ממכשירים חיצוניים לצורך העלאה מאוחרת יותר.</strong></em> CapnoSensor™ זה מתחבר ל-CapnoHeadset™ באמצעות חוט שטוח צר, גמיש וחצי-שקוף דרך מגנט, וניתן להחליפו, בעת הצורך או הרצון, תוך שניות.</p>
        <p>אין חומרים מתכלים (למשל, קנולות), אך ניתן להחליף את ה-CapnoSensor™ מכל סיבה שהיא בכל עת, למשל הקצאתו לאנשים ספציפיים. חיישנים אלה אינם דורשים כיול אפס ידני. מים וחלקיקים אינם מהווים בעיה לעולם. כיול CO₂ אינו נחוץ; במקרה של ספק, פשוט החליפו את ה-CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p>CapnoSoftware™ פועלת במחשבי PC ו-Apple. מודול ה-App שלה פועל בטלפונים ניידים (Android ו-iPhone) ובטאבלטים (כולל iPad).</p>
        <p>כפי שתואר במקום אחר, CapnoSoftware היא מודולרית. היא מורכבת מ<strong className="text-brand">מודולים</strong> של יישומי תוכנה המרכיבים מערכות למידת נשימה, <strong className="text-brand">CapnoSystem</strong>, שמשתמשים יכולים להתאים אישית או לרכוש בתצורות מומלצות לפי העדפותיהם.</p>
        <p>היא כוללת מסכי משוב מיידיים רבים בזמן אמת של פיזיולוגיית הנשימה, כולל PCO₂ גולמי, גרפיקת קפנוגרם, CO₂ בסוף נשיפה (PetCO₂), קצב נשימה, מדד קפניה (מדד חוסר CO₂), התנשפות, עצירת נשימה ונשימות שנקטעו.</p>
        <p><em><strong>היא מנהלת עד שישה מכשירי CapnoHeadset™ ו-HRV עצמאיים בו-זמנית</strong></em> לעבודה קבוצתית (עם מודול Groupwork).</p>
        <p><em><strong>היא מתחברת אוטומטית להתקני Bluetooth לביש של צד שלישי</strong></em> עבור HRV, EMG ו-SpO₂, ולאחר מכן מציגה, משלבת ורושמת את פלטי האותות שלהם יחד עם נתוני נשימה חיים ומוקלטים של CapnoGO™.</p>
        <p><strong>עזרה:</strong> קראו את הספר <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), צפו במדריכי הווידאו הרבים הזמינים בתוכנה, למדו את המדריך המפורט, בקשו מה-AI שלנו תשובות לגבי תפעול התוכנה ותכונותיה, והירשמו לשירותי תמיכת התוכנה שלנו עם ייעוץ חי.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p>CapnoDatabase™ מורכבת משתי מערכות מסד נתונים מקיפות מבוססות ענן, תואמות HIPAA (הדדית בלעדיות):</p>
        <p><strong>(1) מודול Report הבסיסי, עבור:</strong></p>
        <ul className="list-disc pr-5 space-y-1">
          <li>צפייה בדוחות נתונים</li>
          <li>עריכת דוחות נתונים</li>
          <li>הורדת דוחות</li>
          <li>הדפסת דוחות נתונים</li>
        </ul>
        <p><strong>(2) מודול Management המקיף, עבור:</strong></p>
        <ul className="list-disc pr-5 space-y-1">
          <li>יצירה, צפייה, הורדה, הרכבה והדפסה של דוחות</li>
          <li>ניהול ומעקב אחר מספר Trainer ו-Client שלהם</li>
          <li>מעקב אחר מספר מכשירים ופרטי עסק ההשכרה</li>
          <li>דוחות נתונים של עבודה קבוצתית</li>
          <li>מילוי, שמירה, העלאה, הורדה והדפסה של טפסי מפגש</li>
          <li>כניסה עצמאית של CLIENT לגישה לנתונים, דוחות וטפסים</li>
          <li>כניסה עצמאית של TRAINER לגישה לנתונים, דוחות וטפסים</li>
          <li>כלי ניתוח נתונים ויצירת דוחות לא מקוונים</li>
          <li>תכונות עריכת דוחות נתונים רבות</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'המודול הבסיסי',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">כולל תוכנה עבור PC ו-Apple ומגיע עם כל ה-CapnoSystem.</p>
        <p>המודול הבסיסי כולל פרוטוקולי בדיקת נשימה, אתגרי משימות, תצוגות אות והיסטוריה חיות, כלי ניהול תצוגה, כלי ניהול מסך, כלי ניהול אותות, אימון בתבניות נשימה, מסכי אימון ביופידבק, לכידת תמונות מסך וגרפים (צילומי מסך), רישום הערות טקסט במהלך מפגש חי, רישום הערות קוליות במהלך מפגש חי, שמירת הערות וצילומי מסך בתיקיית שולחן עבודה (ללא תלות ברישום נתונים), משוב שמיעתי, משוב מילולי, ניטור ברקע (למשל בזמן עבודה במחשב), ניהול סף אותות, הערות גרף חיות, שילוב חיישני SpO₂ Bluetooth של צד שלישי, יצירת מספר רשומות נתונים במסגרת מפגשים מוקלטים, ותכונות מסך ותצוגה רבות כגון הקפאת אות, ציר X בזמן מוחלט לעומת זמן שעון, התאמת גודל גופן, ומעבר בין PetCO₂ ל-PaCO₂ משוער.</p>
      </div>
    ),
  },
  13: {
    title: 'מודול תכונות מתקדמות',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">כולל תכונות שימושיות רבות, כולל קישור (tethering) עם משתמשים אחרים.</p>
        <p>בנוסף לתכונות הסטנדרטיות של המודול הבסיסי, מודול תכונות מתקדמות מציע תכונות תוכנה נוספות רבות, כולל הוספת גרפים היסטוריים נלווים למסכי אות חיים (למשל נשימות לדקה ומדד קפניה), הצבת מספר אותות זה על גבי זה באותו גרף (למשל PCO₂ עם HRV), ביופידבק PetCO₂ עורקי משוער (PaCO₂), אפשרויות ביופידבק חזותי חלופיות (שינויי צבע אות ורקע), יצירה/שמירה של רצפי משימות אוטומטיים (למשל בסיס, גורם לחץ, התאוששות), תצוגות דיגיטליות מרובות של ממוצעים או חציונים מעל גרפים חיים (סרגל השם), הצגה דיגיטלית של ערכי אות קשורים מעל גרפים חיים, למשל נשימות לדקה (סרגל הקורולריום), אפשרות "נקה מסך", יחידות מדידת אות חלופיות (mmHg, kPa, %), מיקום ציר Y (משמאל או מימין לגרף), הצגת קווי רשת בגרפים (כן/לא), אפשרויות תצוגת אות (למשל קווים, עמודות), הקצאת צבע אות, בקרת הסתרת אות (פועל, כבוי), אפשרויות תצוגת סף (למשל צבעים ורקע), שמירת אפשרויות ברירת מחדל חלופיות למסך ההתחלה, <strong>וקישור (tethering) לבעלי CapnoGO™ אחרים</strong>, כלומר שמירת נתונים המגיעים ממכשירי לקוחות בחשבונות הענן של המטפל.</p>
        <p className="italic font-semibold">קישור (Tethering) פירושו חיבור ה-CapnoGO™ שלכם ל-CapnoGO™ של אדם אחר. נדרש מודול Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'מודול הטלפון הנייד',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">תרגלו CapnoLearning בשטח.</p>
        <p>ישנם משתמשים רבים המעדיפים לעבוד על הטאבלטים והטלפונים הניידים שלהם ולא על המחשבים שלהם. עבודה במחשב עלולה גם להיות לא נוחה או אף בלתי אפשרית. אפליקציית הטלפון הנייד פועלת הן ב-Android והן ב-iPhone וניתן להוריד אותה מ-Apple App Store או Play Store. הנתונים מאוחסנים במודול Report או במודול Management.</p>
        <p>הניטור בזמן אמת, הביופידבק ורישום הנתונים של מודול הטלפון הנייד כוללים PCO₂ גולמי (קפנוגרם), PetCO₂, מדד קפניה, נשימות לדקה, ופיזיולוגיית SpO₂ ו-HRV של צד שלישי <b>(רק עם מודול HRV)</b>.
        </p>
        <p>
           תכונות האפליקציה כוללות אימון בתבניות נשימה, פרוטוקולי בדיקה (למשל קצבי נשימה), אפשרויות אתגר משימות, רישום הערות טקסט וקול, לכידת מסך (צילומי מסך), בקרות אות וסף (למשל פונקציית הקפאה), הגדרות משוב מילולי, קריאות דיגיטליות (למשל SpO₂), בחירת Client ו-Trainer (רק עם מודולי Clients ו-Trainers), ופונקציית העלאת נתונים מ-CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'מודול Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">אספו נתוני לקוחות, הערות טקסט, הערות קוליות וצילומי מסך. צרו דוחות.</p>
        <p>מטפלים המספקים שירותי הערכה ולמידה של נשימה ירצו בהכרח לאסוף נתוני מפגש וליצור דוחות מפגש עבור לקוחות ספציפיים, או במקרה של משתמשים אחרים — משפחה, חברים ועמיתים. מודול זה מספק יכולת זו. בלעדיו, ניתן לרשום נתונים ולשמור מידע רק תחת שם אחד (Self).</p>
        <p>ניתן ליצור ולערוך פרופילי Client ולשמור נתונים גולמיים, הערות מפגש, צילומי מסך והערות קוליות במודול Report של CapnoDatabase™. ניתן לבחור Client קיים או ליצור חדש לפני או אחרי כניסה למסכים חיים. ניתן גם לספק ל-Client כניסה ייחודית משלו למסד הנתונים לצפייה בנתונים ובדוחות שלו.</p>
      </div>
    ),
  },
  16: {
    title: 'מודול E-sports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">עקבו אחר הנשימה (CO₂) ברגעי כישלון והצלחה במהלך המשחק. תעדו זמן תגובה, זמן קשב ודיוק.</p>
        <p>המודול משלב את CapnoLearning® עם משחקי E-sports מקצועיים, כולל <em>League of Legends</em>, <em>Counter-Strike 2</em> ו-<em>Dota 2</em>. המודול עוקב אחר CO₂ בזמן אמת במהלך המשחק ומזהה הרגלי נשימה המופעלים על ידי אירועים ספציפיים (למשל אובדן נקודות) הפוגעים קשות בנשימה — כלומר היפרונטילציה הגורמת להיפוקפניה.</p>
        <p>באופן ספציפי, המודול מודד את השפעות ההיפוקפניה על זמן תגובה, זמן קשב ודיוק ברגעים קריטיים במשחקים. לאחר מכן הוא מספק לשחקנים כלים ותרגולים אוטומטיים ללמוד לנתק הרגלים דיספונקציונליים, לבטל את הגורמים המפעילים את ההרגל, ולבסס הרגלים חדשים המייעלים את הנשימה ומשפרים את הביצועים.</p>
        <p>מלבד מדדי הביצועים המפורטים לעיל, הוא עשוי גם לשפר זיכרון לטווח קצר וקבלת החלטות אסטרטגית, כמו גם להפחית חרדת ביצועים ורגשות פוגעניים אחרים, למשל כעס המופעל על ידי היפוקפניה.</p>
        <p className="font-semibold italic text-gray-600">הערה: מערכת CapnoGO™ E-sports כוללת גם גרסה נעולה של המודול הבסיסי; שימוש במודולים נוספים מחייב רכישת הגרסה הפתוחה של המודול הבסיסי (250.00$).</p>
      </div>
    ),
  },
  17: {
    title: 'מודול Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">עבדו בו-זמנית עם עד שישה מכשירי CapnoGO, כולל HRV, בסביבות סדנה.</p>
        <p>מטפלים רבים עובדים עם לקוחות בהגדרות קבוצתיות. בקבוצות מסוימות, החברים חולקים ביניהם את הפיזיולוגיה האישית של הנשימה שלהם ולומדים זה מזה בהדרכת מטפל, למשל נשים בהריון. בקבוצות אחרות, מטפלים מנטרים את הפיזיולוגיה של חבריהם בעודם מתמודדים עם אותו אתגר או מבצעים את אותה פעילות, למשל מגיבים ראשונים וספורטאים. מודול זה מאפשר תצפית חיה של התנהגות נשימתית ו-HRV של עד שישה נבדקים בו-זמנית. דוחות עבודה קבוצתית ייחודיים, הן דיגיטליים והן גרפיים, זמינים לאחר מכן ב-CapnoDatabase™ (מודול Management).</p>
        <p className="italic font-semibold">מודול זה דורש את מודולי Clients ו-Management.</p>
      </div>
    ),
  },
  18: {
    title: 'מודול HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">חברו את ה-CapnoSoftware ומודול הטלפון הנייד שלכם להתקני HRV של צד שלישי. שלבו HRV חי עם פיזיולוגיית נשימה חיה ודוחות נתונים.</p>
        <p>אנשים ברחבי העולם מבצעים אימון HRV, שבו אימון נשימה הוא חלק חשוב, לניהול לחץ ורגשות. מודול HRV מייבא נתוני ECG או PPG מיצרני חיישני Bluetooth של צד שלישי, למשל רצועת Polar (זמינה באמזון), ומרחיב את יכולת CapnoSoftware™ לכלול אימון ביופידבק HRV מקיף בשילוב עם CapnoLearning®.</p>
        <p>הוא משלב יישומים אישיים ומקצועיים של אימון HRV עם ניטור PCO₂ במחשבים, טאבלטים וטלפונים ניידים. הגרפים כוללים קצב לב בזמן אמת מפעימה לפעימה, משרעת הפרעת קצב סינוסית נשימתית (RSA), היסטוריות אותות (הזרמה חיה של ממוצעים או חציונים), זמני מרווח R-R (טכוגרם), גרפיקת FFT (ניתוח ספקטרלי), רצועות תדר בודדות (VLF, LF ו-HF), ומדדי הפעלה, טונוס פאראסימפתטי ורזרבה פאראסימפתטית.</p>
        <p>המסכים כוללים מספר גרפים של אותם אותות יחד עם פיזיולוגיית נשימה, למשל PCO₂ גולמי ו-PetCO₂. אפליקציית מודול הטלפון הנייד מציעה גרסה פשוטה יותר של האמור לעיל.</p>
        <p className="italic font-semibold">מודול זה דורש התקני HRV Bluetooth של צד שלישי, למשל רצועת Polar (H9 ו-H10).</p>
      </div>
    ),
  },
  19: {
    title: 'מודול Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">מספק פונקציות ניהול פרקטיקה מקיפות למתן שירותי נשימה.</p>
        <p>מודול Management מחליף את מודול Reports ובשילוב עם מודולי Client, Trainer ו-Groupwork מספק ניהול מקיף של אנשים, פעילויות ונתונים, כולל לקוחות, מפגשים, מספר Trainer, מספר מכשירים, עבודה קבוצתית, מעקב בשטח, השכרת מכשירים, קישור למכשירים עצמאיים, טפסים והשלמתם, הרכבת דוחות אוטומטית והקצאת שיעורי בית.</p>
        <p>ל-Trainer עמיתים יש כניסות משלהם וניתן לעקוב אחר הלקוחות שלהם עצמם, שיכולים גם להתחבר כדי לראות את נתוני המפגש שלהם, דוחות המטפל וטפסים שהושלמו. ADMIN (הבעלים) יכול לעקוב אחר כל ה-Trainer, המכשירים, הלקוחות והמפגשים. ניתן לגשת למודול זה הן מתוך CapnoSoftware™ של המחשב והן מאפליקציית הטלפון הנייד.</p>
        <p>ישנם דוחות מפגש מוגדרים מראש רבים לבחירה, הן אישיים והן קבוצתיים, שניתן להגדיר מחדש ולשמור. מטפלים יכולים לבחור רשומות ספציפיות ולהרכיב אותן אוטומטית לדוח מקיף אחד, למשל הערות מפגש ודוח, צילומי מסך של מפגש ודוח, טפסים שהושלמו, נתונים מספריים, גרפים והערות.</p>
        <p>כלי יצירת הדוחות של CapnoDatabase™ בענן <strong>ניתנים לשימוש גם ליצירת אותם דוחות עם נתונים הממוקמים לא מקוונים במחשב</strong>, ולא רק בחשבון הענן.</p>
      </div>
    ),
  },
  20: {
    title: 'מודול שרירים (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">שלבו את CapnoSoftware עם חיישני EMG Bluetooth של צד שלישי. צפו בפעילות שרירים בזמן אמת במהלך CapnoLearning.</p>
        <p>רוב מטפלי הביופידבק משלבים אימון ביופידבק שרירים (EMG, אלקטרומיוגרפי) תוך כדי ביצוע ביופידבק נשימתי עם לקוחותיהם. מודול זה מייבא עד ארבעה אותות EMG בו-זמנית מיצרני חיישני EMG Bluetooth של צד שלישי.</p>
        <p>מודול זה מרחיב את יכולת CapnoSoftware™ לכלול אימון ביופידבק EMG רב-ערוצי, בשילוב עם פיזיולוגיית הנשימה של CapnoGO™ ופיזיולוגיית ה-HRV של מודול HRV (אם קיים). הוא מספק מסכי משוב EMG רב-גרפיים, גרפי היסטוריית EMG וגרפי אימון EMG שמאל-ימין. המודול גם מרחיב את CapnoDatabase™ לכלול דוחות נתוני EMG בשילוב עם פיזיולוגיית נשימה (ו-HRV, אם קיים).</p>
        <p className="italic font-semibold">יש לרכוש את חיישני ה-EMG ישירות מהיצרן, למשל ANR בכתובת <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'מודול Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">התרגילים המעשיים המוצגים בספר CapnoLearning אוטומטיים ללמידה אישית ולשיעורי בית ללקוחות.</p>
        <p>הספר <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) מתאר 14 תרגילים מעשיים (practicums) הן להערכה עצמית והן להערכת הרגלי נשימה של לקוחות, ועבור CapnoLearning®. מודול Practicums מביא גרסאות אוטומטיות של כל 14 התרגילים המעשיים ל-CapnoSoftware™ יחד עם הוראות שלב-אחר-שלב אוטומטיות ושאלונים לאחר התרגיל. ככל שנתוני התרגיל המעשי והשאלון נאספים במהלך מפגשים חוזרים, ההתקדמות (או היעדרה) מוצגת הן בפורמט דיגיטלי והן בפורמט גרפי.</p>
        <p>ניתן לגשת לדוחות הן בתוך תוכנת המחשב עצמה והן במודולי Report ו-Management של CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'מודול Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">מספק דוחות PDF עבור כל ה-CapnoSystem. אם קיים מודול Management, הוא מחליף את מודול Reports.</p>
        <p>מודול Reports כולל דוחות מוגדרים מראש שניתן להתאים אישית, לשמור כקבצי PDF ולהדפיס; גישה להערות מפגש, הערות קוליות, צילומי מסך והקלטות Zoom; בקרות גרף רבות (למשל הערה, גלילה, זום), צפייה והדפסה של טבלאות נתונים מספריות, קישור גרפים, צפייה במספר רשומות נתונים במסגרת מפגשים ספציפיים והפעלה חוזרת של אות חי; וכן רישום הערות דוח וצילומי מסך של נתונים מוקלטים לכלול בדוחות PDF. ניתן לגשת למודול זה הן מתוך CapnoSoftware™ של המחשב והן מאפליקציית הטלפון הנייד.</p>
      </div>
    ),
  },
  23: {
    title: 'מודול Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">מקשר בין מטפלים ולקוחותיהם, שהופכים לחלק מה-CapnoSystem שלכם.</p>
        <p>מטפלים רבים עובדים עם עמיתים מאותו הארגון שעשויים להשתמש באותו מכשיר CapnoGO™ או במכשירים נוספים בבעלות אותו הארגון.</p>
        <p>מודול זה מספק למספר מטפלים (Trainer) כניסה משלהם לאותו חשבון ADMIN (הבעלים) כדי לעבוד עם הלקוחות שלהם עצמם. הדבר מאפשר לעקוב ולבחון את עבודתם של מטפלים עמיתים (Trainer) עם לקוחותיהם, כפי שעשוי להידרש/להירצות על ידי ADMIN.</p>
        <p className="italic font-semibold">מודול Trainers דורש הן את מודול Clients והן את מודול Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="italic font-semibold text-center">עבור כל מי שמתעניין בנשימה שלו עצמו<br />מודעות עצמית לנשימה, חקירה עצמית ורגולציה עצמית</p>
        <div>
          <p className="font-bold underline mb-2">כולל:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ עם CapnoSensor™ אחד</li>
            <li>CapnoSoftware™, מודול Computer (תוכנת Apple ו/או PC)</li>
            <li>CapnoDatabase™, מודול Report (עם חשבון ענן)</li>
            <li>שנה חינם של מנוי תוכנה וענן</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">מחיר: $995.00</p> */}
          <p className="text-gray-500 text-xs">מנוי תוכנה וענן שנתי: $60.00 (שנה ראשונה חינם)</p>
          <p className="text-gray-500 text-xs">(עדכונים, שדרוגים, חשבון ענן)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="italic font-semibold text-center">לגיימרים מקצועיים ורציניים<br />שיפור ביצועים - פיזיים, קוגניטיביים ורגשיים</p>
        <div>
          <p className="font-bold underline mb-2">כולל:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ עם CapnoSensor™ אחד</li>
            <li>CapnoSoftware™, מודול יישום E-sports (תוכנת Apple ו/או PC)</li>
            <li>CapnoDatabase™, מודול Report (חשבון ענן)</li>
            <li>שנה חינם של מנוי תוכנה וענן</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">הערה: לקוחות E-sports הרוכשים מודולים נוספים חייבים לרכוש גם את המודול הבסיסי הפתוח.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">מחיר: $995.00</p> */}
          <p className="text-gray-500 text-xs">מנוי תוכנה וענן שנתי: $60.00 (שנה ראשונה חינם)</p>
          <p className="text-gray-500 text-xs">(עדכונים, שדרוגים, חשבון ענן)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'מערכת CapnoGO™ Advanced',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="italic font-semibold text-center">למטפלים עצמאיים המספקים<br />שירותי למידת נשימה ללקוחותיהם</p>
        <div>
          <p className="font-bold underline mb-2">כולל:</p>
          <p>CapnoGO Basic עם</p>
          <p className="font-bold italic mt-1">ארבעה מודולים נוספים</p>
          <ul className="space-y-1 mt-1">
            <li>מודול תכונות מתקדמות (חינם)</li>
            <li>מודול הטלפון הנייד</li>
            <li>מודול Clients</li>
            <li>מודול Practicums</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">מחיר: $1,745.00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'מערכת CapnoGO™ Professional',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="italic font-semibold text-center">לעסקים המציעים שירותי למידת נשימה,<br />תוך ניהול אנשים, פעילויות וטכנולוגיה</p>
        <div>
          <p className="font-bold underline mb-2">כולל:</p>
          <p>CapnoGO Basic עם</p>
          <p className="font-bold italic mt-1">שבעה מודולים נוספים עם שירותים נוספים</p>
          <ul className="space-y-1 mt-1">
            <li>מודול תכונות מתקדמות (חינם)</li>
            <li>מודול הטלפון הנייד</li>
            <li>מודול Clients</li>
            <li>מודול HRV</li>
            <li>מודול Practicums</li>
            <li>מודול Management (מסד נתונים)</li>
            <li>מודול Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>אחריות מורחבת (שנתיים, כולל נזק תאונתי)</li>
            <li>שנה חינם של תמיכה טכנית חיה - ארבעה תורים ($195.00 לאחר מכן)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">מחיר: $2,495.00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'איזה CapnoSystem™ — Advanced או Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p>CapnoSystem™ Professional מיועד למטפלים, Trainer ויועצים המספקים שירותי נשימה כחלק בלתי נפרד מעסקיהם, למשל ייעוץ ביצועים. אם <strong>כל מספר</strong> מהמאפיינים/הפונקציות הבאים נכון עבורכם, אנו ממליצים על CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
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
    title: 'מערכת CapnoGO™ Group',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p className="italic font-semibold text-center">לתצפית בו-זמנית בפיזיולוגיית נשימה<br />של מספר שחקנים במהלך אינטראקציות קבוצתיות</p>
        <div>
          <p className="font-bold underline mb-2">כולל:</p>
          <p>CapnoGO Basic עם</p>
          <p className="font-bold italic mt-1">ארבעה מודולים נוספים</p>
          <ul className="space-y-1 mt-1">
            <li>מודול תכונות מתקדמות (חינם)</li>
            <li>מודול Clients</li>
            <li>מודול Group</li>
            <li>מודול Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">מחיר: $1,745.00, לכל CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">לכל CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 עד 6 מכשירי CapnoGO</p>
          <p className="text-gray-500 text-xs">2 עד 6 חיישני Bluetooth HRV (עם מודול HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'אודות CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p>CapnoSensor הוא מיקרו-חיישן חד-פעמי. אם המכשיר שלכם אינו מכויל כראוי או שאות ה-CO₂ אינו נקרא כהלכה, השליכו את החיישן והחליפו אותו באחר.</p>
        <p><strong>שימוש אישי:</strong> ניתן להשתמש בחיישן יחיד ללא הגבלת זמן לשימוש אישי. ניתן לנקות את החיישן באלכוהול איזופרופילי 70%. השתמשו בבקבוק תרסיס לשם כך. פעלו לפי ההוראות המצורפות ל-CapnoSensor™.</p>
        <p><strong>שימוש מקצועי:</strong> הקצו CapnoSensor™ ללקוח. ודאו שהוא מבין שהוא מיועד לשימושו בלבד. כללו את העלות בשכר הטרחה שלכם, או חייבו עבורו בנפרד. תנו או מכרו אותו ללקוח שלכם. כתבו את שמו על השקית המצורפת ל-CapnoSensor™. ניתן להשתמש בו ללא הגבלת זמן עם אותו לקוח. אין להשתמש באותו CapnoSensor™ עם מספר לקוחות.</p>
        {/* <p className="font-semibold text-brand">ניתן לרכוש חבילות של חמישה CapnoSensor™ תמורת $295.00.</p> */}
      </div>
    ),
  },
  32: {
    title: 'מספר מכשירים',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <p>מודולי היישום הם רכיבים של מכשירים ספציפיים. כאשר הם נרכשים, הם מוקצים ל-CapnoHeadset™ ספציפיים. כל מכשיר דורש תצורת מודולים משלו.</p>
        <p><em><strong>אם תחליטו לרכוש מכשירים נוספים</strong></em>, תוכלו לבחור להגדיר חשבונות <strong>עצמאיים</strong> לכל אחד מהם <strong>או</strong> לכלול אותם באותו חשבון. אם תכלילו אותם באותו חשבון, הנתונים של כולם מנוהלים יחד עם אותם פרטי התחברות. כדי להגדיר מספר מערכות באותו חשבון, הגדירו כל מכשיר CapnoGO עם לפחות שלושת המודולים הבאים: תכונות מתקדמות, Clients ו-Management.</p>
        <p>אם תוסיפו מודול HRV למערכת CapnoGO אחת, לדוגמה, אך לא לאחרות, עבודת HRV תהיה אפשרית רק בשימוש במכשיר זה. לדוגמה, חיבור שני מכשירי CapnoGO™ המוגדרים כמערכות Advanced דורש רכישת שני מודולי Management, אחד לכל מערכת Advanced.</p>
      </div>
    ),
  },
  33: {
    title: 'מנויים שנתיים',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">מנוי תוכנה וענן: $60.00</p>
          <p className="italic mb-2">כולל את השירותים הבאים:</p>
          <ul className="list-disc pr-5 space-y-1">
            <li>תמיכת AI</li>
            <li>עדכוני תוכנה</li>
            <li>שדרוגי תוכנה</li>
            <li>חשבון ענן למסד הנתונים</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">תמיכה טכנית חיה: $195.00</p>
          <ul className="list-disc pr-5 space-y-1">
            <li>תמיכת תוכנה ואפליקציה חיה בתיאום מראש</li>
            <li>כולל ארבעה תורים</li>
            <li className="text-red-600 font-medium">שירות זה אינו כולל ייעוץ נשימה.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'אחריות מורחבת',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed" dir="rtl">
        {/* <div>
          <p className="font-bold text-brand mb-2">שדרוגים</p>
          <ul className="space-y-1">
            <li>שדרוג מ-Basic ל-Advanced: $750.00</li>
            <li>שדרוג מ-Basic ל-Professional: $1,500</li>
            <li>שדרוג מ-Advanced ל-Professional: $750.00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>חבילה של חמישה: $295.00 ($59.00 ליחידה)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">אחריות מורחבת</p> */}
          <ul className="space-y-1">
            <li>חייבת להירכש יחד עם CapnoGO™</li>
            <li>שנתיים, $145.00</li>
            <li>נזק תאונתי</li>
            <li>אינה כוללת CapnoSensor™ חד-פעמי</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default he
