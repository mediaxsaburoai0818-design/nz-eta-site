import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * גרסה עברית של המדריכים (2026-12-19), לפי המודל de-guides.ts.
 * קוראים: מחזיקי דרכון ישראלי — ישראל מופיעה ללא תנאי ברשימת המדינות הפטורות מוויזה
 * (NZeTA, ללא ויזה). ישראל אינה ברשימת ה-eGate → עמדות ביקורת הגבולות המאוישות (מקור: nzeta-eligibility.md).
 * ⚠️ המספרים מגיעים מ-F (data/facts.ts). לא להקליד אותם ידנית בטקסט.
 * ⚠️ שהייה: 3 חודשים לכל כניסה (6 חודשים חלים רק על דרכונים בריטיים).
 */

/* תאריך הבדיקה של עמודי pages-guides.ts (= "15 November 2026") */
const CHECKED = "15 בנובמבר 2026";
/* = F.decisionTypical ("72 hours"). ⚠️ לעדכן אם F משתנה */
const DECISION = "72 שעות";
const ADDED = "2026-11-15";

const INZ_NZETA = {
  label: "Immigration New Zealand — New Zealand Electronic Travel Authority (NZeTA)",
  url: "https://www.immigration.govt.nz/visas/new-zealand-electronic-travel-authority-nzeta/",
};
const INZ_WAIVER = {
  label: "Immigration New Zealand — Visa Waiver Visitor Visa",
  url: "https://www.immigration.govt.nz/visas/visa-waiver-visitor-visa/",
};
const INZ_WAIVER_LIST = {
  label: "Immigration New Zealand — Visa waiver countries and territories",
  url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
};
const APP_STORE = {
  label: "Apple App Store — NZeTA (Ministry of Business, Innovation and Employment)",
  url: "https://apps.apple.com/nz/app/nzeta/id1470900142",
};

export const heGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "required-documents",
    enSlug: "required-documents",
    added: ADDED,
    nav: "מה צריך להכין",
    title: "מה צריך כדי להגיש בקשה ל-NZeTA",
    description:
      "דרכון בתוקף, צילום פנים, כתובת דוא״ל וכרטיס תשלום. אילו דרישות חלות על התמונה ועל מה עוד נשאלים בטופס.",
    related: ["how-to-apply", "passport-validity", "children-and-infants", "processing-time"],
    blocks: [
      { p: `הבקשה ל-NZeTA קצרה. לרוב הנוסעים מספיק להכין מראש את ארבעת הפריטים שלהלן.` },
      {
        p: `ישראל מופיעה ללא כל תנאי ברשימה הרשמית של המדינות והטריטוריות הפטורות מוויזה. לכן מחזיקי דרכון ישראלי מגישים בקשה ל-NZeTA ולא בקשה לוויזה.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "ארבעת הפריטים העיקריים" },
      {
        ul: [
          `דרכון בתוקף לכל תקופת הנסיעה — האישור מקושר אליו.`,
          `צילום פנים, שמצולם במהלך הגשת הבקשה.`,
          `כתובת דוא״ל שאפשר לגשת אליה גם בזמן הנסיעה.`,
          `כרטיס אשראי או כרטיס חיוב לתשלום.`,
        ],
      },
      { h2: "לגבי התמונה" },
      {
        p: `האפליקציה מצלמת את התמונה ישירות. יש להביט ישר למצלמה, לדאוג לתאורה אחידה, להסיר כובע ומשקפי שמש ולבחור רקע שקט. חשוב במיוחד להימנע מצללים על הפנים.`,
      },
      { h2: "שאלות שיש להשיב עליהן" },
      {
        ul: [
          `הרשעות פליליות, גם אם העונש ניתן לפני זמן רב.`,
          `האם גורשתם ממדינה כלשהי או שנמנעה מכם כניסה אליה.`,
          `מטרת הנסיעה, ולנוסעי שייט — שם האונייה.`,
        ],
      },
      {
        note: `יש להשיב בכנות. תשובה שמחייבת בדיקה מעכבת את ההחלטה, ואילו מידע כוזב עלול להוביל לדחיית הבקשה ולהשפיע על בקשות עתידיות.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "status-check",
    enSlug: "status-check",
    added: ADDED,
    nav: "בדיקת סטטוס",
    title: "כיצד בודקים את הסטטוס של ה-NZeTA",
    description:
      "לאן נשלח האישור, כיצד בודקים NZeTA קיים ומה עושים כשהודעת הדוא״ל לא מגיעה.",
    related: ["processing-time", "official-website", "validity", "if-declined"],
    blocks: [
      {
        p: `ההחלטה נשלחת בדוא״ל לכתובת שצוינה בבקשה. אין צורך להדפיס דבר — האישור מקושר באופן אלקטרוני לדרכון.`,
      },
      { h2: "אם הודעת הדוא״ל לא הגיעה" },
      {
        ul: [
          `יש לבדוק תחילה בתיקיית הספאם או בתיקיית הקידומים.`,
          `יש לוודא שאין שגיאת הקלדה בכתובת שהוזנה בבקשה.`,
          `ל-Immigration New Zealand יש דף ייעודי לבדיקת סטטוס: nzeta.immigration.govt.nz/check-status.`,
          `מומלץ להמתין את מלוא זמן הטיפול לפני שמניחים שמשהו השתבש.`,
        ],
      },
      { h2: "בדיקת NZeTA ישן" },
      {
        p: `אם הבקשה הוגשה לפני יותר מ-${F.validYears} שנים, תוקף ה-NZeTA פג. מי שאינו בטוח אם האישור שלו עדיין בתוקף, הדרך הבטוחה ביותר לבדוק היא בערוץ הרשמי של Immigration New Zealand — ולא באתר צד שלישי שמבקש את מספר הדרכון.`,
      },
      {
        note: `כדאי לשים לב היכן מזינים את פרטי הדרכון. הערוצים האמיתיים הם רק immigration.govt.nz והאפליקציה הרשמית.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "six-months-in-12-months",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} חודשים מתוך 12`,
    title: `הכלל שבאמת מגביל את השהייה: ${F.stayMaxInTwelveMonths} חודשים מתוך 12 חודשים`,
    description: `${F.stayMonths} חודשים לכל כניסה אינם כל התמונה: בסך הכול אפשר לשהות בניו זילנד לכל היותר ${F.stayMaxInTwelveMonths} חודשים בתוך 12 חודשים, בלי קשר למספר הביקורים.`,
    related: ["length-of-stay", "leaving-and-returning", "extending-your-stay", "nzeta-or-visitor-visa"],
    blocks: [
      {
        p: `מדריכים רבים עוצרים ב"${F.stayMonths} חודשים לכל כניסה". זה נכון, אבל זו לא המגבלה שבה נוסעים נתקלים בפועל. Immigration New Zealand מגבילה גם את משך השהייה הכולל: מותר לבקר בניו זילנד לכל היותר ${F.stayMaxInTwelveMonths} חודשים בתוך ${2 * F.stayMaxInTwelveMonths} חודשים.`,
      },
      { h2: "למה יש שני מספרים" },
      {
        p: `המגבלה לכל כניסה קובעת כמה זמן יכול להימשך ביקור בודד: עם דרכון ישראלי ${F.stayMonths} חודשים (${F.stayUkMonths} החודשים חלים רק על דרכונים בריטיים). הכלל "${F.stayMaxInTwelveMonths} חודשים מתוך ${2 * F.stayMaxInTwelveMonths}" קובע כמה מתוך השנה אפשר לשהות בארץ בסך הכול. יש לעמוד בשתי המגבלות.`,
      },
      { h2: "מה המשמעות בפועל" },
      {
        ul: [
          `שני ביקורים נפרדים של ${F.stayMonths} חודשים כל אחד בתוך שנה מביאים אתכם לתקרה של ${F.stayMaxInTwelveMonths} חודשים.`,
          `התקופה מתגלגלת ואינה שנה קלנדרית — החישוב נעשה לאחור מהיום שבו מבקשים להיכנס.`,
        ],
      },
      { h2: `אם כבר ניצלתם את ${F.stayMaxInTwelveMonths} החודשים` },
      {
        p: `Immigration New Zealand ברורה בעניין זה: מי ששהה בניו זילנד ${F.stayMaxInTwelveMonths} חודשים בתוך 12 החודשים האחרונים חייב להגיש בקשה לאשרת מבקר (Visitor Visa) לפני הנסיעה. הגעה עם NZeTA אינה אפשרות במקרה כזה, וההחלטה מתקבלת עוד לפני העלייה למטוס.`,
      },
      { source: INZ_WAIVER },
      {
        note: `NZeTA מאושר אינו מבטל את הכלל הזה. הוא מאפשר לכם להגיע, אך אינו מאשר שעדיין לא ניצלתם את מכסת ${F.stayMaxInTwelveMonths} החודשים.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "leaving-and-returning",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "יציאה וכניסה מחדש",
    title: `האם ${F.stayMonths} החודשים מתחילים מחדש אחרי יציאה קצרה?`,
    description: `קפיצה לאוסטרליה וחזרה אינה מעניקה ${F.stayMonths} חודשים חדשים. מה מתחיל מחדש, מה לא, ומדוע כניסות חוזרות מעוררות שאלות.`,
    related: ["six-months-in-12-months", "length-of-stay", "extending-your-stay", "passport-validity"],
    blocks: [
      {
        p: `בכניסה לניו זילנד בפטור מוויזה, הנקודה הזו מובנת לא פעם באופן שגוי. התשובה הקצרה היא לא. קפיצה לאוסטרליה או לאחד מאיי האוקיינוס השקט וחזרה אינה מעניקה ${F.stayMonths} חודשים חדשים.`,
      },
      { h2: "מה מתחיל מחדש ומה לא" },
      {
        ul: [
          `המגבלה לכל כניסה אכן מתחילה מחדש — כל כניסה חדשה היא ביקור חדש של עד ${F.stayMonths} חודשים.`,
          `המגבלה הכוללת לא — היא נשארת לכל היותר ${F.stayMaxInTwelveMonths} חודשים בתוך ${2 * F.stayMaxInTwelveMonths} חודשים.`,
          `ה-NZeTA אינו מושפע מכך בשום מקרה: הוא תקף ${F.validYears} שנים ולכניסות מרובות.`,
        ],
      },
      {
        p: `כלומר, היציאה אינה יוצרת זמן חדש. היא רק מחלקת את הזמן שכבר עומד לרשותכם בין כמה ביקורים. מי שניצל 4 מתוך ${F.stayMaxInTwelveMonths} החודשים, נותרו לו אחרי יציאה וכניסה מחדש 2 חודשים בלבד.`,
      },
      { h2: "הדפוס חשוב לא פחות מהחשבון" },
      {
        p: `קציני הגבולות בוחנים את דפוס הנסיעות כולו, ולא כל כניסה בנפרד. מי שיוצא כל שלושה חודשים לשלושה ימים ומבלה את שאר השנה בניו זילנד — למעשה גר שם, בלי קשר לחותמות. יש לצפות לשאלות על הקשרים לישראל, על העבודה ועל האופן שבו מממנים שהייה ארוכה.`,
      },
      { h2: "מה כדאי שיהיה בידיכם בכניסה מחדש" },
      {
        ul: [
          `כרטיס טיסה להמשך הדרך או לחזרה.`,
          `הוכחה לאמצעים מספיקים — ${F.fundsPerMonth} לחודש, או ${F.fundsPerMonthPrepaid} לחודש אם הלינה כבר שולמה.`,
          `משהו שמראה שתחזרו: מקום עבודה, חוזה שכירות, רישום ללימודים, מחויבויות משפחתיות.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `אם התוכנית שלכם מחייבת באמת יותר מ-${F.stayMaxInTwelveMonths} חודשים בשנה, יש להגיש בקשה לאשרת מבקר לפני הנסיעה במקום להסתמך על כניסות חוזרות.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "extending-your-stay",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "הארכת שהייה",
    title: "האם אפשר להאריך שהייה בפטור מוויזה בניו זילנד?",
    description:
      "את ה-NZeTA עצמו אי אפשר להאריך. אפשר להגיש מתוך ניו זילנד בקשה לאשרת מבקר — ובעניין זה העיתוי קובע.",
    related: ["six-months-in-12-months", "length-of-stay", "nzeta-or-visitor-visa", "medical-treatment"],
    blocks: [
      {
        p: `ה-NZeTA אינו ויזה ואין לו הליך הארכה. האישור, התקף ${F.validYears} שנים, נוגע להיתר לעלות למטוס — לא להיתר להישאר זמן רב יותר. מי שמבקש להישאר מעבר לשהייה בפטור מוויזה זקוק למעמד שהייה אחר: אשרת מבקר (Visitor Visa).`,
      },
      { h2: "יש להגיש את הבקשה לפני שתקופת השהייה מסתיימת" },
      {
        p: `בקשה שמוגשת בזמן שאתם עדיין שוהים בניו זילנד כדין מטופלת באופן שונה לגמרי מבקשה שמוגשת אחרי שתקופת השהייה המותרת הסתיימה. מרגע שחורגים מהמועד, השהייה בארץ אינה חוקית. הדבר משפיע על בקשות עתידיות בניו זילנד ועלול להשליך גם על מדינות אחרות. אל תניחו לתאריך לחלוף בזמן שאתם עדיין שוקלים.`,
      },
      { h2: `התקרה של ${F.stayMaxInTwelveMonths} חודשים עדיין חלה` },
      {
        p: `גם אשרת מבקר כפופה למגבלה הכוללת למבקרים. לפי הנחיות Immigration New Zealand, מבקרים רשאים לשהות בניו זילנד לכל היותר ${F.stayMaxInTwelveMonths} חודשים בתוך ${2 * F.stayMaxInTwelveMonths} חודשים; שהייה ארוכה יותר מחייבת הצדקה מיוחדת.`,
      },
      { h2: "מה נדרש באשרת מבקר ואינו נדרש ב-NZeTA" },
      {
        ul: [
          `הוכחה לאמצעים מספיקים לכל התקופה המוארכת.`,
          `סיבה לשהייה הארוכה שמתאימה לביקור.`,
          `ראיות לכך שתעזבו — קשרים לארץ המוצא.`,
          `במקרים מסוימים מסמכים רפואיים או מסמכים המעידים על אופי.`,
        ],
      },
      { h2: "מה הארכה אינה מעניקה" },
      {
        ul: [
          `זכות לעבוד אצל מעסיק ניו זילנדי.`,
          `לימודים ללא הגבלה — כמבקרים, לימודים מוגבלים ל-${F.studyMonthsInTwelveMonths} חודשים בתוך ${2 * F.stayMaxInTwelveMonths} חודשים.`,
          `זכות תושבות (Residence) או מסלול אליה.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `בקשות מוגשות אך ורק ל-Immigration New Zealand. שום צד שלישי אינו יכול להאריך עבורכם שהייה, ואף שירות בתשלום אינו מזרז את ההחלטה.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "passport-validity",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "תוקף הדרכון",
    title: "כמה זמן צריך הדרכון להיות בתוקף לנסיעה לניו זילנד?",
    description: `הדרכון צריך להיות בתוקף לפחות ${F.passportValidityMonths} חודשים אחרי מועד היציאה המתוכנן מניו זילנד — לא ממועד הכניסה. דרכון חדש מבטל את תוקף ה-NZeTA.`,
    related: ["validity", "dual-nationals", "children-and-infants", "length-of-stay"],
    blocks: [
      {
        p: `Immigration New Zealand דורשת שהדרכון יהיה בתוקף לפחות ${F.passportValidityMonths} חודשים אחרי התאריך שבו אתם מתכוונים לעזוב את ניו זילנד. חשוב לקרוא זאת בעיון: החישוב נעשה ממועד היציאה ולא ממועד הכניסה. דרכון שתוקפו פג ארבעה חודשים אחרי הנחיתה עלול שלא להספיק אם שוהים שלושה חודשים.`,
      },
      { h2: "מחשבים מסוף הנסיעה" },
      {
        ul: [
          `קחו את תאריך היציאה המתוכנן מניו זילנד.`,
          `הוסיפו לו ${F.passportValidityMonths} חודשים.`,
          `בתאריך הזה הדרכון עדיין צריך להיות בתוקף.`,
        ],
      },
      { h2: "דרכון חדש פירושו NZeTA חדש" },
      {
        p: `ה-NZeTA מקושר באופן אלקטרוני לדרכון שאיתו הוגשה הבקשה. כשמחדשים את הדרכון, האישור אינו עובר לדרכון החדש — גם אם ${F.validYears} השנים שלו טרם הסתיימו. יש להגיש בקשה חדשה לפני הנסיעה.`,
      },
      { h2: "נוסעים עם הדרכון שאיתו הוגשה הבקשה" },
      {
        p: `למי שיש יותר מאזרחות אחת, הדרכון שמוצג בצ'ק-אין חייב להיות זה שה-NZeTA מקושר אליו. אם מציגים את הדרכון האחר, המערכת לא מוצאת אישור, ולא ניתן לעלות למטוס.`,
      },
      { source: INZ_WAIVER },
      {
        note: `דרכון פגום הוא סיכון בפני עצמו. עמוד נתונים שנפגע ממים או נקרע עלול להידחות גם אם תאריך התפוגה תקין, וייתכן שהאפליקציה של NZeTA לא תצליח לקרוא את השבב.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "customs-allowances",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "פטור ממכס",
    title: "פטור ממכס בניו זילנד: טובין, אלכוהול, טבק ומזומן",
    description: `טובין בשווי של יותר מ-${F.customsGoodsAllowance}, יותר מ-${F.customsCigarettes} סיגריות ומזומן בסכום של ${F.customsCashThreshold} ומעלה — יש להצהיר עליהם בהגעה.`,
    related: ["biosecurity", "traveller-declaration", "medicines", "money-and-tipping"],
    blocks: [
      {
        p: `מכס וביו-ביטחון (biosecurity) הם שתי בדיקות נפרדות, ולכל אחת כללים משלה. הביו-ביטחון עוסק בכל מה שעלול לפגוע בטבע של ניו זילנד; המכס עוסק במיסים, ב-GST ובטובין אסורים. אפשר לעבור את אחת הבדיקות ולהיעצר בשנייה.`,
      },
      { h2: "טובין שנרכשו בחו״ל" },
      {
        p: `טובין בשווי כולל של יותר מ-${F.customsGoodsAllowance} שרכשתם בחו״ל או בדיוטי פרי — יש להצהיר עליהם, כולל מתנות. נוסעים שמטיילים יחד אינם יכולים לצרף את הפטורים שלהם לסכום גדול יותר.`,
      },
      { h2: "אלכוהול וטבק" },
      {
        ul: [
          `הפטורים לאלכוהול ולטבק חלים רק מגיל ${F.customsAlcoholAgeMin}.`,
          `אלכוהול: יש להצהיר על יותר מ-${F.customsSpiritsBottles} בקבוקי משקאות חריפים (עד 1.125 ליטר כל אחד) ו-${F.customsWineBeerLitres} ליטר יין או בירה.`,
          `טבק: יש להצהיר על יותר מ-${F.customsCigarettes} סיגריות או ${F.customsCigarettes} גרם מוצרי טבק.`,
        ],
      },
      { h2: "מזומן" },
      {
        p: `מי שנושא עמו ${F.customsCashThreshold} או יותר — או סכום שווה ערך במטבע אחר — חייב להצהיר על כך. הדבר כולל גם המחאות נוסעים, המחאות בנקאיות והוראות תשלום, ולא רק שטרות. ההצהרה עצמה אינה בעיה; הימנעות ממנה כן.`,
      },
      { h2: "כמה עולה טעות" },
      {
        p: `הצהרה כוזבת או שגויה גוררת קנס מיידי של ${F.biosecurityInstantFine} — אותו סכום כמו על פריטי סיכון של ביו-ביטחון שלא הוצהרו.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `רכישות דיוטי פרי בדרך לניו זילנד נכללות גם הן בפטור לטובין. העובדה שנרכשו באזור המאובטח אינה משנה זאת.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "medicines",
    enSlug: "medicines",
    added: ADDED,
    nav: "הבאת תרופות",
    title: "הבאת תרופות מרשם לניו זילנד",
    description: `מותר להביא עד ${F.medsMonthsPrescription} חודשי אספקה של תרופות מרשם, ובתרופות שהן סמים מפוקחים רק ${F.medsMonthsControlled} חודש. בשני המקרים נדרשים מסמכים והצהרה.`,
    related: ["customs-allowances", "traveller-declaration", "healthcare-for-visitors", "airport-security-liquids"],
    blocks: [
      {
        p: `ניו זילנד מתייחסת לתרופות לשימוש אישי כאל ייבוא, והכללים תלויים בסוג התרופה. טעות כאן היא אחת הדרכים הבודדות שבהן הגעה פשוטה הופכת לשיחה ארוכה בביקורת הגבולות.`,
      },
      { h2: "שתי המגבלות" },
      {
        ul: [
          `תרופות מרשם: עד ${F.medsMonthsPrescription} חודשי אספקה.`,
          `גלולות למניעת היריון: עד ${F.medsMonthsContraceptive} חודשי אספקה.`,
          `תרופות שהן גם סמים מפוקחים (controlled drugs): אספקה של ${F.medsMonthsControlled} חודש בלבד.`,
        ],
      },
      {
        p: `בסמים המפוקחים העניין רגיש. משככי כאבים חזקים, חלק מהתרופות להפרעת קשב וחלק מתרופות השינה נכללים בקטגוריה זו, גם אם הם נרשמים בארץ כדבר שגרתי לגמרי.`,
      },
      { h2: "מה צריך להיות בידיכם" },
      {
        ul: [
          `עותק של המרשם או מכתב מרופא שמאשר שאתם מטופלים בתרופה.`,
          `התרופה באריזה המקורית עם התווית — לא בקופסת גלולות.`,
          `בסמים מפוקחים, רצוי שהמכתב יציין את שם התרופה ואת המינון.`,
        ],
      },
      { h2: "הצהרה" },
      {
        p: `על תרופות מצהירים ב-New Zealand Traveller Declaration. חובה להצהיר על סמים מפוקחים. ההצהרה אינה בעיה; הגעה עם סם מפוקח שלא הוצהר — כן.`,
      },
      {
        source: {
          label: "Ministry of Health / Medsafe — Bringing medicines into New Zealand",
          url: "https://www.health.govt.nz/regulation-legislation/medicines-control/bringing-medicines-into-new-zealand",
        },
      },
      {
        source: {
          label: "New Zealand Customs Service — Medicines",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/medicines",
        },
      },
      {
        note: `אם הנסיעה ארוכה יותר ממה שהכמות המותרת מכסה, יש לארגן את הטיפול בניו זילנד במקום להביא יותר. מה שחורג מהכמות המותרת נחשב ייבוא ולא עוד שימוש אישי.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "cruise-passengers",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "נוסעי שייט",
    title: "נוסעי שייט צריכים NZeTA — בלי קשר לאזרחות",
    description:
      "בהגעה באוניית שייט, רשימת המדינות הפטורות מוויזה אינה רלוונטית: כל נוסע צריך NZeTA, כולל תינוקות.",
    related: ["validity", "children-and-infants", "how-to-apply", "traveller-declaration"],
    blocks: [
      {
        p: `הכלל הזה פועל אחרת ממה שרבים מצפים. בטיסות, ה-NZeTA מיועד רק לדרכונים של מדינות פטורות מוויזה. בשייט הוא חל על כולם — בלי קשר לדרכון. למחזיקי דרכון ישראלי התוצאה אינה משתנה: בשני המקרים נדרש NZeTA.`,
      },
      { h2: "מדוע זה שונה" },
      {
        p: `אוניית שייט עוגנת בכמה נמלים בתוך ימים ספורים. במקום לבדוק כל נוסע בנפרד בכל נמל, ניו זילנד דורשת את האישור מראש מכל הנוסעים ומטפלת בהגעת האונייה כמכלול.`,
      },
      { h2: "מה המשמעות בפועל" },
      {
        ul: [
          `כל נוסע צריך NZeTA משלו, כולל תינוקות.`,
          `האזרחות אינה פוטרת — רשימת המדינות הפטורות מוויזה אינה אמת המידה כאן.`,
          `יש להגיש בקשה ל-NZeTA לפני העלייה לאונייה, ולא בנמל הניו זילנדי הראשון.`,
        ],
      },
      { h2: "אל תסמכו על חברת השייט" },
      {
        p: `יש חברות שייט שמזכירות לנוסעים, ויש שלא — האחריות בכל מקרה מוטלת עליכם. סירוב עלייה בתחילת שייט גרוע מסירוב בשדה התעופה, כי האונייה מפליגה בלעדיכם.`,
      },
      { source: INZ_NZETA },
      {
        note: `האישור תקף ${F.validYears} שנים. בקשה אחת מכסה אפוא גם הפלגות נוספות בתקופה זו — כל עוד הדרכון לא הוחלף.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "if-declined",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA נדחה",
    title: "מה קורה אם בקשת ה-NZeTA נדחתה",
    description:
      "NZeTA שנדחה אינו סוף הנסיעה. אבל בקשה חדשה עם אותם פרטים לא תשנה את התוצאה. מה עושים הלאה.",
    related: ["processing-time", "nzeta-or-visitor-visa", "status-check", "common-mistakes"],
    blocks: [
      {
        p: `רוב בקשות ה-NZeTA מאושרות באופן אוטומטי. בקשה שלא אושרה מועברת לבדיקה ידנית — מה שפשוט לוקח יותר זמן — או נדחית. אלה שני מצבים שונים, וכל אחד מחייב תגובה אחרת.`,
      },
      { h2: "קודם כול, יש לברר באיזה מצב מדובר" },
      {
        ul: [
          `עדיין בטיפול: ההחלטה מתקבלת בדרך כלל בתוך ${DECISION}, ולפעמים לוקחת יותר. כדאי להמתין במקום להגיש מחדש.`,
          `נדחתה: הבקשה נבדקה ונדחתה. NZeTA נוסף עם אותם פרטים יוביל לאותה תוצאה.`,
        ],
      },
      { h2: "מדוע בקשות NZeTA נדחות" },
      {
        ul: [
          `הדרכון אינו נכלל בפטור מוויזה.`,
          `הפרטים שהוזנו אינם תואמים את הדרכון.`,
          `שאלות על עבר פלילי או על היסטוריית הגירה שמחייבות בדיקה מלאה.`,
          `מכסת זמן הביקור כבר נוצלה.`,
        ],
      },
      { h2: "מה אפשר לעשות במקום" },
      {
        p: `אם הסיבה היא שגיאת הקלדה, לגיטימי לתקן אותה ולהגיש מחדש. אם ה-NZeTA אינו מתאים לכם, הדרך היא אשרת מבקר — בקשה מפורטת יותר שנבדקת על ידי פקיד. אל תגישו בקשת NZeTA אחר בקשה בתקווה לתוצאה אחרת: הדפוס הזה הופך בעצמו לחלק מהתיק שלכם.`,
      },
      { h2: "אל תתנו לגורם שלישי \"לתקן\" את זה" },
      {
        p: `לשום מתווך אין השפעה על ההחלטה, ואף אחד אינו יכול להגיש ערעור בשמכם. בקשות מוגשות אך ורק ל-Immigration New Zealand: ${F.feeApp} באפליקציה או ${F.feeWeb} באתר.`,
      },
      { source: INZ_NZETA },
      {
        note: `גם NZeTA מאושר אינו מבטיח כניסה. ההחלטה על כך מתקבלת בידי רשויות הגבולות בהגעה, וסירוב כניסה בגבול הוא דבר שונה מ-NZeTA שנדחה.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "dual-nationals",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "אזרחות כפולה",
    title: "אזרחות כפולה: עם איזה דרכון מגישים בקשה ל-NZeTA?",
    description:
      "ה-NZeTA קשור לדרכון אחד בדיוק, ואיתו יש לנסוע. אזרחות נוספת אינה בעיה — הדרכון הלא נכון בצ'ק-אין כן.",
    related: ["passport-validity", "validity", "common-mistakes", "how-to-apply"],
    blocks: [
      {
        p: `הכלל קצר: ה-NZeTA מקושר באופן אלקטרוני לדרכון שאיתו הוגשה הבקשה, ועם הדרכון הזה בדיוק יש לנסוע. כל השאר נובע מכך.`,
      },
      { h2: "איזה דרכון לבחור" },
      {
        ul: [
          `הדרכון חייב להיות של מדינה או טריטוריה פטורה מוויזה — אחרת לא ניתן לקבל NZeTA עם המסמך הזה. הדרכון הישראלי עומד בדרישה זו.`,
          `אם רק אחד מהדרכונים שלכם זכאי, יש להשתמש בו.`,
          `אם שניהם זכאים, יש להשתמש בזה שאתם נושאים בפועל ומציגים בצ'ק-אין.`,
        ],
      },
      { h2: "איפה זה משתבש" },
      {
        p: `חברת התעופה משווה את הדרכון שבידכם למרשם. אם ה-NZeTA מקושר לדרכון האחר, המערכת לא מוצאת דבר — ועל כך בדיוק מסתמך צוות הצ'ק-אין.`,
      },
      { h2: "כשמחדשים אחד מהדרכונים" },
      {
        p: `דרכון חדש פירושו NZeTA חדש, גם אם האישור היה תקף בדרך כלל ${F.validYears} שנים. הדבר חל על הדרכון שה-NZeTA מקושר אליו.`,
      },
      { h2: "אזרחות ניו זילנדית" },
      {
        p: `אם אחת מהאזרחויות שלכם היא ניו זילנדית, נוסעים עם הדרכון הניו זילנדי ואין צורך ב-NZeTA כלל. בקשה עם הדרכון האחר אינה משנה זאת.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "children-and-infants",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "ילדים ותינוקות",
    title: "האם ילדים ותינוקות צריכים NZeTA משלהם?",
    description:
      "כן. כל נוסע צריך NZeTA על שמו — גם תינוקות שטסים על ברכי ההורים ואין להם מושב משלהם.",
    related: ["cost", "required-documents", "passport-validity", "cruise-passengers"],
    blocks: [
      {
        p: `כן — כל נוסע צריך אחד, גם תינוקות. אין בקשה משפחתית, ואי אפשר לרשום ילד באישור של אחד ההורים. לכל אדם יש דרכון משלו, ולכן גם NZeTA משלו.`,
      },
      { h2: "הדבר חל גם על" },
      {
        ul: [
          `תינוקות שטסים על ברכי אחד ההורים בלי מושב משלהם.`,
          `ילדים שרשומים בהזמנה של ההורים אך יש להם דרכון משלהם.`,
          `נוסעי שייט בכל גיל.`,
        ],
      },
      { h2: "הגשת בקשה עבור ילד" },
      {
        ul: [
          `יש להשתמש בפרטי הדרכון של הילד, לא של אחד ההורים.`,
          `דרישות התמונה חלות גם על ילדים — אצל תינוקות יש להקפיד על כך במיוחד.`,
          `כל בקשה עולה ${F.feeApp} באפליקציה או ${F.feeWeb} באתר, ובנוסף ההיטל בסך ${F.ivl} במקרים שבהם הוא חל.`,
        ],
      },
      { h2: "חשבו את העלות לכל המשפחה" },
      {
        p: `משפחה בת ארבע נפשות מגישה ארבע בקשות נפרדות ומשלמת את ההיטל ארבע פעמים. מי שמגיש כל בקשה באפליקציה חוסך לכל אדם את ההפרש בין ${F.feeApp} ל-${F.feeWeb} — וזה מצטבר.`,
      },
      { h2: "דרכוני ילדים פגים מוקדם יותר" },
      {
        p: `דרכוני ילדים מונפקים לתקופות קצרות יותר מדרכונים של מבוגרים. NZeTA תקף ${F.validYears} שנים, אבל דרכון של ילד עלול לפוג לפני כן — ואז גם אי אפשר עוד להשתמש ב-NZeTA. יש לבדוק את תאריך התפוגה לפני שמניחים שהאישור מהשנה שעברה מכסה גם את הנסיעה השנה.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "australian-citizens-and-residents",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "מגורים באוסטרליה",
    title: "אזרחי אוסטרליה אינם צריכים NZeTA, תושבי קבע באוסטרליה כן",
    description:
      "אזרחי אוסטרליה אינם צריכים לניו זילנד ויזה או NZeTA. מי שיש לו רק תושבות קבע באוסטרליה צריך NZeTA לפני הטיסה.",
    related: ["dual-nationals", "what-is-nzeta", "how-to-apply", "travel-authorisations-compared"],
    blocks: [
      {
        p: `העמוד הזה רלוונטי לכם אם אתם גרים באוסטרליה או מחזיקים באזרחות אוסטרלית בנוסף לאזרחות הישראלית. ניו זילנד מתייחסת באופן שונה לאזרחות אוסטרלית ולתושבות קבע באוסטרליה (Permanent Residence) — וכדאי לדעת זאת לפני ההזמנה.`,
      },
      { h2: "אם אתם אזרחי אוסטרליה" },
      {
        p: `אינכם צריכים ויזה או NZeTA. Immigration New Zealand מונה את אזרחי אוסטרליה בין הנוסעים שאינם צריכים אף אחד מהם. עם זאת, נוסעים עם הדרכון האוסטרלי וממלאים את הצהרת הנוסע כמו כולם. אם יש לכם גם דרכון ישראלי, הכול תלוי בדרכון שאיתו אתם נוסעים — ראו את העמוד על אזרחות כפולה.`,
      },
      { h2: "אם אתם תושבי קבע באוסטרליה" },
      {
        p: `אתם צריכים NZeTA. תושבות קבע באוסטרליה אינה מעניקה את אותה זכות כניסה כמו אזרחות, וחברות התעופה בודקות לפני העלייה למטוס אם האישור קיים. עם הדרכון הישראלי מגישים את הבקשה כמו כל נוסע אחר — לפני הנסיעה, לא בשדה התעופה.`,
      },
      {
        note: `ויזה אוסטרלית אינה זהה לתושבות קבע באוסטרליה. מי שאינו בטוח מה בידיו, כדאי שיבדוק את מכתב האישור (grant letter) של Department of Home Affairs לפני שהוא מסתמך עליו.`,
      },
      { h2: "המשך נסיעה לאוסטרליה" },
      {
        p: `מי שעובר דרך ניו זילנד בדרכו לאוסטרליה או ממנה צריך לכניסה לאוסטרליה ויזה בתוקף של ממשלת אוסטרליה. ניו זילנד אינה מנפיקה אותה, וה-NZeTA אינו מחליף אותה.`,
      },
      {
        source: {
          label: "Immigration New Zealand — New Zealand Electronic Travel Authority (NZeTA)",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── medical-treatment ── */
  {
    slug: "medical-treatment",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "טיפול רפואי",
    title: "נוסעים לניו זילנד לטיפול רפואי? NZeTA אינו מספיק",
    description:
      "כאשר מטרת הנסיעה היא טיפול רפואי, Immigration New Zealand דורשת Medical Treatment Visitor Visa. ה-NZeTA אינו מכסה זאת.",
    related: ["healthcare-for-visitors", "nzeta-or-visitor-visa", "extending-your-stay", "medicines"],
    blocks: [
      {
        p: `NZeTA מכסה ביקורים רגילים — חופשה, ביקור משפחה, פגישות עסקיות. מי שמגיע במטרה מוצהרת לקבל טיפול רפואי כפוף לכללים אחרים.`,
      },
      { h2: "מה נדרש במקום" },
      {
        p: `Immigration New Zealand מפנה נוסעים שמגיעים לטיפול רפואי ל-Medical Treatment Visitor Visa. זוהי בקשת ויזה עם דרישות משלה, ולא משהו שאפשר להשתמש בו ב-NZeTA.`,
      },
      { h2: "אם חליתם במהלך הנסיעה" },
      {
        p: `זהו מצב אחר. טיפול בבעיה שצצה במהלך הביקור אינו זהה לנסיעה שמטרתה טיפול. אם בעקבות זאת עליכם להישאר זמן רב יותר מהמותר, מדובר בהארכה — ואותה יש להסדיר לפני שתקופת השהייה הנוכחית מסתיימת.`,
      },
      {
        note: `מערכת הבריאות הציבורית של ניו זילנד אינה מכסה את רוב המבקרים. מומלץ לרכוש ביטוח נסיעות עם כיסוי רפואי לפני היציאה, בלי קשר למטרת הנסיעה.`,
      },
      {
        source: {
          label: "Immigration New Zealand — New Zealand Electronic Travel Authority (NZeTA)",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── nzeta-or-visitor-visa ── */
  {
    slug: "nzeta-or-visitor-visa",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA או ויזה?",
    title: "NZeTA או אשרת מבקר: מה באמת צריך?",
    description: `ה-NZeTA מכסה ביקורים קצרים עם דרכון של מדינה פטורה מוויזה. שהייה ארוכה יותר, עבודה, לימודים מעבר ל-${F.studyMonthsInTwelveMonths} חודשים וטיפול רפואי מחייבים ויזה.`,
    related: ["what-is-nzeta", "length-of-stay", "work-and-study", "medical-treatment"],
    blocks: [
      {
        p: `רוב הנוסעים צריכים לענות רק על שתי שאלות: האם הדרכון שלי נכלל בפטור מוויזה, והאם הנסיעה שלי נכנסת למסגרת של ביקור? אם התשובה לשתיהן חיובית, NZeTA הוא הדרך הנכונה. ישראל מופיעה ללא כל תנאי ברשימה הרשמית של המדינות הפטורות מוויזה — לכן מבחינתכם הכול תלוי בשאלה השנייה.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "NZeTA מספיק אם" },
      {
        ul: [
          `יש לכם דרכון של מדינה או טריטוריה פטורה מוויזה (הדרכון הישראלי עומד בכך).`,
          `אתם שוהים בכל פעם עד ${F.stayMonths} חודשים (${F.stayUkMonths} החודשים חלים רק על נוסעים עם דרכון בריטי).`,
          `אינכם עובדים, והלימודים אינם נמשכים יותר מ-${F.studyMonthsInTwelveMonths} חודשים.`,
        ],
      },
      { h2: "במקום זאת נדרשת אשרת מבקר אם" },
      {
        ul: [
          `הדרכון שלכם אינו ברשימת המדינות הפטורות מוויזה.`,
          `אתם מבקשים להישאר יותר ממה שהפטור מוויזה מתיר.`,
          `כבר שהיתם בארץ ${F.stayMaxInTwelveMonths} חודשים ב-12 החודשים האחרונים.`,
          `אתם נוסעים לצורך טיפול רפואי.`,
          `אתם מבצעים קונקשן בשדה תעופה אחר מלבד אוקלנד.`,
        ],
      },
      { h2: "הפער במחיר גדול" },
      {
        p: `NZeTA עולה ${F.feeApp} באפליקציה הרשמית, ובנוסף ההיטל בסך ${F.ivl} — יחד ${F.totalApp}. אשרת מבקר עולה הרבה יותר וההחלטה בה איטית יותר. סיבה נוספת לבדוק מה חל עליכם לפני התשלום.`,
      },
      {
        note: `Immigration New Zealand מציעה כלי בדיקה שעונה בדיוק על השאלה הזו עבור הדרכון והנסיעה שלכם. מומלץ להשתמש בו במקום להסיק מסקנות מסיכום — כולל הסיכום הזה.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (pages-guides.ts באנגלית · נבדק 15 November 2026) ── */
  {
    slug: "common-mistakes",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "טעויות נפוצות",
    title: "טעויות נפוצות ב-NZeTA — וכיצד להימנע מהן",
    description:
      "דרכון לא נכון, פרטים שאינם תואמים, בקשה מאוחרת מדי, NZTD שנשכח: טעויות שעלולות לעלות בעלייה למטוס, כל אחת לפי הנחיות רשמיות.",
    related: ["how-to-apply", "dual-nationals", "traveller-declaration", "nzeta-app"],
    blocks: [
      {
        p: `כל אחת מהנקודות שלהלן מבוססת על מה ש-Immigration New Zealand ורשות המכס של ניו זילנד (New Zealand Customs) מפרסמות. את רובן קל למנוע אם מכירים אותן לפני הגשת הבקשה.`,
      },
      { h2: "1. הגשת בקשה ל-NZeTA עם דרכון אחר" },
      {
        p: `לפי Immigration New Zealand, יש להגיש את הבקשה ל-NZeTA עם דרכון, ודווקא עם אותו דרכון שאיתו נוסעים. למי שיש יותר מדרכון אחד — יש להגיש עם הדרכון שיוצג בצ'ק-אין.`,
      },
      { h2: "2. פרטים שאינם תואמים את הדרכון" },
      {
        p: `הפרטים ב-NZeTA חייבים תמיד להתאים לפרטים בדרכון שאיתו נוסעים לניו זילנד. לפני השליחה יש להשוות את השם, את מספר הדרכון ואת התאריכים לדרכון עצמו.`,
      },
      { h2: "3. הגשת בקשה סמוך מדי לטיסה" },
      {
        p: `Immigration New Zealand מבקשת להקצות ${DECISION}. לדבריה, הבדיקה עשויה להימשך עד 3 ימים, ויותר מכך אם נדרשת בדיקה מעמיקה. מומלץ להגיש את הבקשה ל-NZeTA זמן רב לפני הטיסה.`,
      },
      { h2: "4. הנחה שבקשה אחת מכסה את כל המשפחה" },
      {
        p: `באתר נדרשת בקשה נפרדת לכל נוסע. באפליקציה הרשמית אפשר להגיש בקשות NZeTA עבור עד 10 אנשים בבת אחת.`,
      },
      { h2: "5. הגעה לצ'ק-אין בלי האישור" },
      {
        p: `לפי Immigration New Zealand, יש להחזיק בצ'ק-אין את הודעת האישור של ה-NZeTA שהתקבלה בדוא״ל. כדאי לשמור אותה כך שאפשר יהיה לפתוח אותה בשדה התעופה.`,
      },
      { h2: "6. שימוש בערוץ לא רשמי" },
      {
        p: `Immigration New Zealand ממליצה להגיש את הבקשה ל-NZeTA דרך האתר הרשמי או האפליקציה הרשמית. את הכתובות של שני הערוצים אפשר למצוא בעמוד שלנו על האתר והאפליקציה הרשמיים.`,
      },
      { h2: "7. שכחת ה-New Zealand Traveller Declaration" },
      {
        p: `NZeTA ו-New Zealand Traveller Declaration (NZTD) הם שני דברים נפרדים. לפי New Zealand Customs, כל מי שנכנס לניו זילנד חייב למלא NZTD.`,
      },
      { h2: "8. בלבול בין מעבר (טרנזיט) לעצירת ביניים" },
      {
        ul: [
          `מעבר דרך ניו זילנד אפשרי רק דרך Auckland International Airport.`,
          `יש להישאר באזור המעבר של שדה התעופה.`,
          `מותר לשהות במעבר עד 24 שעות. מי שצריך להישאר יותר מ-24 שעות אינו נוסע במעבר.`,
        ],
      },
      { h2: "9. התעלמות מהמגבלה של 12 חודשים" },
      {
        p: `לפי Immigration New Zealand, מותר לשהות בניו זילנד לכל היותר ${F.stayMaxInTwelveMonths} חודשים בתוך 12 חודשים. לכן יש לסכם את השהיות הקודמות לפני שמתכננים את הנסיעה הבאה. כמו כן, יש להחזיק לפחות ${F.fundsPerMonth} לחודש, או ${F.fundsPerMonthPrepaid} לחודש אם הלינה כבר שולמה.`,
      },
      {
        note: `אם אינכם בטוחים אם אחת הנקודות האלה נוגעת לנסיעה שלכם, בדקו לפני היציאה בעמוד ה-NZeTA של Immigration New Zealand.`,
      },
      { source: INZ_NZETA },
      {
        source: {
          label: "New Zealand Customs Service — Travel by air",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air",
        },
      },
    ],
  },

  /* ── nzeta-app ── */
  {
    slug: "nzeta-app",
    enSlug: "nzeta-app",
    added: ADDED,
    checked: CHECKED,
    nav: "אפליקציית NZeTA",
    title: "אפליקציית NZeTA הרשמית: מה היא עושה ומי מפרסם אותה",
    description:
      "אפליקציית NZeTA החינמית מגיעה ממשרד MBIE של ניו זילנד. ל-iOS ול-Android, עד 10 אנשים בתשלום אחד, וזולה יותר מהאתר.",
    related: ["how-to-apply", "official-website", "children-and-infants", "common-mistakes"],
    blocks: [
      {
        p: `Immigration New Zealand מציעה שתי דרכים להגיש בקשה ל-NZeTA: האתר והאפליקציה לנייד. את האפליקציה מפרסם משרד העסקים, החדשנות והתעסוקה של ניו זילנד (Ministry of Business, Innovation and Employment, MBIE), שמתאר אותה כאפליקציה רשמית וחינמית של ממשלת ניו זילנד.`,
      },
      { h2: "היכן משיגים אותה" },
      {
        ul: [
          `Apple App Store (iOS): רשומה בשם NZeTA, המפתח Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): המפתח Ministry Of Business, Innovation & Employment, שם החבילה nz.govt.mbie.eta.`,
          `קישורים לשתי החנויות נמצאים בעמוד ה-NZeTA של Immigration New Zealand.`,
        ],
      },
      {
        p: `ההורדה חינמית. את הגשת הבקשה ואת תשלום האגרות, כולל International Visitor Conservation and Tourism Levy (IVL), מבצעים באפליקציה.`,
      },
      { h2: "מה האפליקציה עושה" },
      {
        ul: [
          `סורקת את הדרכון ומעבירה כך את הפרטים שלכם.`,
          `סורקת את כרטיס האשראי או החיוב לצורך התשלום.`,
          `מאפשרת להגיש ולשלם עבור עד 10 בקשות NZeTA למשפחה או לקבוצה בתשלום אחד.`,
          `MBIE מתאר את האפליקציה כדרך המהירה ביותר לקבל NZeTA; הבקשה אמורה להימשך פחות מ-5 דקות.`,
        ],
      },
      { h2: "למה האפליקציה ולא האתר" },
      {
        p: `לפי Immigration New Zealand, האפליקציה זולה יותר מהאתר, ואפשר להגיש בה בקשה עבור עד 10 אנשים בבת אחת. באתר כל אדם צריך בקשה נפרדת. Immigration New Zealand מציינת את המחיר "החל מ-${F.feeApp}".`,
      },
      { h2: "חידושים לפי MBIE" },
      {
        ul: [
          `גרסה 1.6.0 (26 באוקטובר 2025): מאז 3 בנובמבר 2025, נוסעים מסין וממדינות Pacific Islands Forum המחזיקים ויזה אוסטרלית זכאית יכולים להגיש בקשה ל-NZeTA לנסיעה מאוסטרליה לניו זילנד.`,
          `גרסה 1.7.8: מסך קליטת פרטי הדרכון שופר, ונוסף מידע על האופן שבו Immigration New Zealand אוספת ושומרת נתונים, ובמיוחד נתונים ביומטריים.`,
        ],
      },
      {
        note: `את הסטטוס של בקשה אפשר לבדוק בעמוד של Immigration New Zealand בכתובת nzeta.immigration.govt.nz/check-status.`,
      },
      { source: INZ_NZETA },
      { source: APP_STORE },
      {
        source: {
          label: "Google Play — NZeTA (Ministry Of Business, Innovation & Employment)",
          url: "https://play.google.com/store/apps/details?id=nz.govt.mbie.eta",
        },
      },
    ],
  },

  /* ── official-website ── */
  {
    slug: "official-website",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "האתר הרשמי",
    title: "האתר והאפליקציה הרשמיים של NZeTA: כיצד מזהים אותם",
    description:
      "שתי דרכים רשמיות לקבל NZeTA: האתר של Immigration New Zealand והאפליקציה שלה. לאילו כתובות לשים לב ואילו עמודים רשמיים.",
    related: ["how-to-apply", "nzeta-app", "status-check", "traveller-declaration"],
    blocks: [
      {
        p: `Immigration New Zealand ממליצה להגיש את הבקשה ל-NZeTA דרך האתר הרשמי או האפליקציה הרשמית. בעמוד זה מפורטות הכתובות של הערוצים האלה, כדי שתוכלו לוודא היכן אתם נמצאים לפני שאתם מזינים פרטי דרכון או כרטיס.`,
      },
      { h2: "הערוצים הרשמיים" },
      {
        ul: [
          `מידע: immigration.govt.nz — עמוד ה-NZeTA מקשר לטופס הבקשה ולאפליקציה.`,
          `טופס הבקשה: nzeta.immigration.govt.nz`,
          `בדיקת סטטוס: nzeta.immigration.govt.nz/check-status`,
          `אפליקציה: NZeTA, המפתח Ministry of Business, Innovation and Employment ב-App Store, החבילה nz.govt.mbie.eta ב-Google Play.`,
        ],
      },
      { h2: "המחיר הרשמי" },
      {
        p: `Immigration New Zealand מציינת את המחיר "החל מ-${F.feeApp}" ומבהירה שהאפליקציה זולה יותר מהאתר. כיצד מתחלקים אגרת הבקשה וההיטל — מוסבר בעמוד שלנו על העלויות.`,
      },
      { h2: "עמודים רשמיים נוספים לנסיעה" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `לפי New Zealand Customs, כל מי שנכנס לניו זילנד חייב להגיש הצהרה, וההגשה אינה כרוכה בתשלום.`,
      },
      {
        note: `אתר זה הוא מדריך עצמאי. הוא אינו מקבל בקשות או תשלומים. בקשות NZeTA מוגשות אך ורק דרך האתר והאפליקציה הרשמיים שצוינו לעיל.`,
      },
      { source: INZ_NZETA },
      { source: APP_STORE },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
    ],
  },

  /* ── news ── */
  {
    slug: "news",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "עדכונים",
    title: "עדכונים על NZeTA ועל הגבולות: שינויים מתוארכים ממקורות רשמיים",
    description:
      "שינויים ב-NZeTA, ב-eGates ובתחבורה משדות התעופה שנוגעים למבקרים בניו זילנד — כל אחד עם תאריך ומקור רשמי.",
    related: ["egate-new-zealand", "what-is-nzeta", "public-transport", "nzeta-app"],
    blocks: [
      {
        p: `כאן מופיעים שינויים שאימתנו באתרים רשמיים של ממשלת ניו זילנד ושל מפעילי התחבורה, החדשים ביותר תחילה. הרשימה אינה מלאה: נכלל בה רק מה שהצלחנו לאמת בעמוד רשמי.`,
      },
      { h2: "23 בנובמבר 2026 — Christchurch Metro מפסיקה לקבל Metrocard ומזומן" },
      {
        p: `באוטובוסים של Metro בקרייסטצ'רץ' עדיין מקבלים Metrocard ומזומן. אולם לפי Christchurch Airport, הם יבוטלו ב-23 בנובמבר 2026. מתאריך זה לא ניתן יהיה לשלם על נסיעות ב-Metro ב-Metrocard או במזומן. Metro משתמשת כעת ב-Motu Move לתשלום ולכרטיסים.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "עד ספטמבר 2027 — החלפת ה-eGates" },
      {
        p: `New Zealand Customs מחליפה עד ספטמבר 2027 את ה-eGates בכל הארץ ומציינת שהדבר עלול לגרום לזמני המתנה ארוכים מהרגיל. לפי המכס, מי שיוצא מהארץ בתקופה זו צריך להקצות זמן נוסף ליציאה ולבדיקות. מחזיקי דרכון ישראלי ממילא אינם ברשימת ה-eGate ועוברים בעמדות ביקורת הגבולות המאוישות, אך גם שם ייתכן עומס.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3 בנובמבר 2025 — NZeTA לאזרחי סין ומדינות Pacific Islands Forum המגיעים מאוסטרליה" },
      {
        p: `אזרחי סין או של מדינה החברה ב-Pacific Islands Forum, הנוסעים מאוסטרליה לניו זילנד עם ויזה אוסטרלית זכאית, יכולים להגיש בקשה ל-NZeTA. לפי הערות הגרסה של MBIE לגרסה 1.6.0 של אפליקציית NZeTA, הדבר חל על נסיעות מ-3 בנובמבר 2025. אילו ויזות אוסטרליות מזכות — קובעת Immigration New Zealand; יש לבדוק זאת בעמוד ה-NZeTA שלה לפני הגשת הבקשה. עבור מחזיקי דרכון ישראלי השינוי הזה אינו משנה דבר.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13 באוקטובר 2025 — eGates ל-11 מדינות וטריטוריות נוספות" },
      {
        p: `המכס פתח את ה-eGates למחזיקי דרכונים מארגנטינה, ברזיל, צ'ילה, מקסיקו, הונג קונג, מלזיה, טייוואן, תאילנד, הפיליפינים, איי סיישל וסן מרינו. ישראל אינה נכללת בהרחבה זו.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "מאי 2025 — eGates ל-11 מדינות וטריטוריות נוספות" },
      {
        p: `המכס הוסיף לרשימת ה-eGate את אנדורה, איסלנד, ליכטנשטיין, מונקו, נורווגיה, קריית הוותיקן, מקאו, עומאן, כווית, בחריין ואיחוד האמירויות הערביות. ישראל אינה נכללת בהרחבה זו.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23 בספטמבר 2024 — eGates לכל 27 המדינות החברות באיחוד האירופי" },
      {
        p: `מאז 23 בספטמבר 2024, מחזיקי דרכון אלקטרוני (ePassport) מכל 27 המדינות החברות באיחוד האירופי יכולים להשתמש ב-eGates של ניו זילנד בכניסה וביציאה. ישראל אינה חברה באיחוד האירופי, והדרכון הישראלי אינו ברשימת ה-eGate — מחזיקיו עוברים בעמדות ביקורת הגבולות המאוישות.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27 במאי 2024 — גיל המינימום ל-eGates הורד מ-12 ל-${F.egateMinAge}` },
      {
        p: `המכס הוריד את גיל המינימום לשימוש ב-eGates מ-12 ל-${F.egateMinAge} ופתח את השערים לשש מדינות נוספות.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for 10-year-olds and six more countries",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-10-year-olds-and-six-more-countries",
        },
      },
    ],
  },
];
