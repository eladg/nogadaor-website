// התמונות של מרכז הידע: "אור יום" (נוגה, 2026-12-30). תמונה אחת לכל תוכן, שמתארת את המסר שלו, בכחול עמוק, לבן ונגיעת זהב.
// אותה תמונה מופיעה בכל מקום באתר שבו מופיע התוכן: מרכז הידע, עמוד המאמר, הבית, השאלון והמבזקים. בלי טקסט על התמונה.
// אנשים (נוגה, 2026-12-30): מהגב, או רק ידיים וחפצים. בלי פנים, ובמראה שמתאים לקהל שלה בישראל.
// התמונות נוצרו בבינה מלאכותית, והאנשים בהן לא אמיתיים. לתוכן חדש: להוסיף כאן שורה, קובץ ב-src/assets/guides
// וקובץ שיתוף 1200x630 ב-public/images/covers/photo-<id>.jpg.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/guides/*.webp', { eager: true });

// הסדר כאן הוא הסדר במרכז הידע
const alts: Record<string, string> = {
  'business-trends-2027': 'בעל עסק מסדר פתקים על לוח תכנון שנתי',
  'business-performance-2026': 'בעלת עסק, מהגב, מודדת בסרט מדידה זהוב עמודות בגבהים שונים',
  'manage-the-chat': 'אישה מנצחת על המחשב הנייד כמו על תזמורת',
  'target-audience': 'אישה אחת עם צעיף זהב בפוקוס, בתוך קהל',
  'money-inside-the-business': 'מטבעות זהב שנמצאו בכיס של הז׳קט',
  'winning-business-mindset': 'קפיצה אמיצה מעל רווח בין שני קירות אבן, מעל הים',
  'market-your-way': 'אישה צובעת קיר לבן במשיכת מכחול כחולה וחופשית',
  'business-leadership-marketing': 'מנהל מדבר עם הצוות סביב שולחן, וכולם מקשיבים',
  'business-launch': 'ידיים בונות מבנה מקוביות, מהיסוד ועד קוביית הזהב',
  'organic-marketing-leadership': 'אישה מובילה קבוצה בשביל מעל הים',
  'finding-differentiation': 'אדם עוצם עיניים וצועק אל השמיים',
  'first-automations': 'נגיעה אחת מפעילה שורה שלמה של אבני דומינו',
};
export const guideOrder = Object.keys(alts);

// הרצאות (לפי מזהה יוטיוב), הדרכות מהקטלוג ושירותים: אותו סגנון. לשירותים יש רק קובץ שיתוף, לקוביות בסוף השאלון.
const others: Record<string, string> = {
  'lecture-0ZiGc0Zj0eY': 'עץ זית צעיר עובר מעציץ קטן לעציץ כחול גדול',
  'lecture-ACxJJDosGJM': 'אדם בנעליים צהובות קופץ ממדרגה נמוכה למדרגה גבוהה',
  'lecture-qsF3Xj85XIg': 'מגנט כחול מושך אליו כדורי זהב קטנים',
  'lecture-rj9kPzdhUQ4': 'אדם ממליץ בהתלהבות לחברה ליד שולחן בבית קפה',
  'lecture-HRLotmg20kE': 'שני אנשים הולכים זה לצד זה בשביל אל הים, ואחד מצביע קדימה',
  'lecture-QANXfOW_s-Q': 'ידיים מסדרות על שולחן סט אחיד של תיקיות וכרטיסים',
  'training-marketing-content-design': 'בעל עסק מצלם בטלפון כד צהוב שיצר',
  'training-whatsapp-business-community': 'קבוצת אנשי עסקים צוחקת ומסתכלת יחד בטלפונים',
  'training-networking': 'לחיצת יד וחיוך בין שני אנשים במפגש עסקי',
  'training-decisions-in-motion': 'אדם הולך אל דלת זהב פתוחה בשורה של דלתות סגורות',
  'service-business-consulting': 'ידיים מציירות קו דרך על נייר תכנון',
  'service-ai-automation': 'בעל עסק נשען לאחור ברוגע ליד שולחן מסודר',
  'service-organizational-consulting': 'ארבעה חותרים בסירה חותרים באותו קצב',
  'service-consulting-session': 'יועץ מקשיב וכותב בזמן שאישה מסבירה מולו',
  'service-digital': 'חנות אחת מוארת ברחוב של חנויות סגורות, ואדם עוצר להסתכל',
  'service-financial': 'ידיים מסדרות מטבעות בערימות עולות ליד מחשבון',
};
// תמונות בתוך המאמרים, אחת לכל חלק (בלי קובץ שיתוף)
const inside: Record<string, string> = {
  'trend-1-knowledge': 'ידיים מנוסות מתירות סבך של חבל כחול ומחלצות ממנו קו זהב ישר',
  'trend-2-ai-recommends': 'לקוחה, מהגב, הולכת עם טלפון ביד אל הדלת הצהובה הפתוחה של עסק קטן',
  'trend-3-efficiency': 'רוכבת על אופניים חשמליים עולה בקלות בעלייה, ומאחוריה רוכב מתאמץ על אופניים ישנים',
  'trend-4-relationships': 'שני אנשי עסקים, מהגב, הולכים זה לצד זה בשביל אל הים, ואחד מצביע קדימה',
  'metrics-1-income': 'ידיים ממיינות מטבעות זהב לצנצנות זכוכית, בכל אחת כמות אחרת',
  'metrics-2-pots': 'יד משקה שורת עציצים, ורק אחד מהם פורח',
  'metrics-3-baton': 'מקל זהב עובר מיד ליד במרוץ שליחים',
  'metrics-4-low-fruit': 'יד קוטפת לימון מהענף הנמוך של העץ',
  'metrics-5-bucket': 'מים נשפכים מכד צהוב לדלי מלא חורים ודולפים ממנו החוצה',
  'metrics-6-puzzle': 'ידיים של צוות סביב פאזל כחול, ואחת מניחה את חלק הזהב האחרון',
  'metrics-7-model': 'אדם, מהגב, מניח בניין זהב במרכז דגם של שכונה',
  'trend-5-informed-customer': 'לקוח מניח על שולחן הפגישה תיקייה עמוסה בחומר ובסימניות',
};
// הדרכה באותו נושא של מדריך מקבלת את התמונה שלו
const same: Record<string, string> = {
  'training-managing-the-chat': 'manage-the-chat',
  'training-business-leadership': 'business-leadership-marketing',
};
const altOf = (id: string) => {
  const alt = alts[id] ?? others[id] ?? inside[id];
  if (!alt) throw new Error(`חסר תיאור תמונה ל-"${id}" (src/utils/guidePhotos.ts)`);
  return alt;
};

export function guidePhoto(key: string) {
  const id = same[key] ?? key;
  const file = files[`../assets/guides/${id}.webp`];
  if (!file) throw new Error(`חסרה תמונה לתוכן "${id}" (src/utils/guidePhotos.ts)`);
  return { img: file.default, alt: altOf(id) };
}
export const byHubOrder = (a: { id: string }, b: { id: string }) => guideOrder.indexOf(a.id) - guideOrder.indexOf(b.id);
// תמונה שהוחלפה אחרי פרסום מקבלת שם קובץ חדש, כדי שוואטסאפ ופייסבוק לא יציגו את הישנה
const shareRev: Record<string, string> = { 'business-performance-2026': '-b' };
/** תמונת השיתוף של העמוד (וואטסאפ, פייסבוק, גוגל) */
export function guideShare(key: string) {
  const id = same[key] ?? key;
  return { src: `/images/covers/photo-${id}${shareRev[id] ?? ''}.jpg`, alt: altOf(id), width: 1200, height: 630 };
}
