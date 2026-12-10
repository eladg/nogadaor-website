// מדידה באתר (נוגה, 2026-12-06): Google Search Console ו-Google Analytics (GA4).
//
// gaId: מזהה המדידה של GA4 (מתחיל ב-G-, נמצא ב-Analytics > Admin > Data streams).
//   כל עוד הוא ריק, האתר לא טוען שום דבר מגוגל, אין באנר, ועמוד הפרטיות אומר שאין כלי מדידה.
//   כשממלאים אותו, לעדכן גם את תאריך העדכון בראש src/pages/privacy.astro (הטקסט שם משתנה לבד).
//   מה קורה: באנר הסכמה בתחתית כל עמוד, ו-Analytics נטען רק אחרי "אישור" (ההגדרה נשמרת בדפדפן).
//
// searchConsole: הקוד מתגית האימות של Search Console ("HTML tag", רק הערך של content).
//   נכתב לראש כל עמוד כ-<meta name="google-site-verification">. לא יוצר עוגיות ולא שולח כלום.
//   אפשר לוותר עליו אם האימות נעשה ברשומת DNS של הדומיין.
//
// אירועים שנמדדים (אחרי הסכמה בלבד). ב-Analytics מסמנים אותם כ"אירועים מרכזיים" (Key events):
//   whatsapp_click   – לחיצה על קישור לשיחה עם נוגה בוואטסאפ
//   whatsapp_group_click – הצטרפות לקבוצת הקהילה בוואטסאפ (נפרד מ-2026-12-10)
//   newsletter_signup – הרשמה מוצלחת לרשימת הדיוור בצור קשר
//   quiz_complete    – סיום כל שאלות השאלון
//   generate_lead    – השארת פרטים בשער התוצאה של השאלון
//   הורדת קבצים (למשל שאלון ה-Word) ולחיצות על קישורים חיצוניים נמדדות לבד ב-GA4 (Enhanced measurement).
export const analytics = {
  gaId: 'G-3YBER2J1Z5',
  searchConsole: '',
};
