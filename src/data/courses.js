// The academy's courses. Order = floors of the tower (floor 1 at the bottom).
// status: 'live' = available now, 'presale' = being prepared, sold in early purchase.
export const COURSES = [
  {
    slug: 'rebar', floor: 1, status: 'live',
    title: 'קריאת תכניות ברזל והזמנת ברזל',
    short: '[2–3 שורות קצרות: מה לומדים בקורס ולמי הוא מתאים]',
    intro: '[פסקת הסבר על הקורס: מה הבעיה שהוא פותר, מה יודעים לעשות בסופו, ולמי הוא מיועד]',
    price: '[מחיר]', modules: '[X]', lessons: '38', hours: 'כ-8'
  },
  {
    slug: 'plans', floor: 2, status: 'presale',
    title: 'קריאת תכניות אדריכלות וקונסטרוקציה',
    short: '[2–3 שורות קצרות על הקורס]',
    intro: '[פסקת הסבר על הקורס]',
    price: '[מחיר מוקדם]', fullPrice: '[מחיר צפוי]', opens: '[תאריך]', modules: '[X]'
  },
  {
    slug: 'standards', floor: 3, status: 'presale',
    title: 'תקנים וביצוע',
    short: '[2–3 שורות קצרות על הקורס]',
    intro: '[פסקת הסבר על הקורס]',
    price: '[מחיר מוקדם]', fullPrice: '[מחיר צפוי]', opens: '[תאריך]', modules: '[X]'
  },
  {
    slug: 'quantities', floor: 4, status: 'presale',
    title: 'חישוב כמויות',
    short: '[2–3 שורות קצרות על הקורס]',
    intro: '[פסקת הסבר על הקורס]',
    price: '[מחיר מוקדם]', fullPrice: '[מחיר צפוי]', opens: '[תאריך]', modules: '[X]'
  },
  {
    slug: 'foundations', floor: 5, status: 'presale',
    title: 'פיקוח יסודות',
    short: '[2–3 שורות קצרות על הקורס]',
    intro: '[פסקת הסבר על הקורס]',
    price: '[מחיר מוקדם]', fullPrice: '[מחיר צפוי]', opens: '[תאריך]', modules: '[X]'
  }
];

// "חסכו ברכישה כבאנדל": contents of bundles 1-3 still to be decided by Yuval.
export const BUNDLES = [
  { key: 'b1', title: 'חבילה 1', courses: ['rebar', 'plans'], note: '[שני קורסים משלימים]', price: '[מחיר]', save: '[חיסכון]' },
  { key: 'b2', title: 'חבילה 2', courses: ['standards', 'quantities'], note: '[שני קורסים משלימים]', price: '[מחיר]', save: '[חיסכון]' },
  { key: 'b3', title: 'חבילה 3', courses: ['rebar', 'quantities', 'foundations'], note: '[שלושה קורסים משלימים]', price: '[מחיר]', save: '[חיסכון]' },
  { key: 'all', title: 'גישה לכל הקורסים', courses: ['rebar', 'plans', 'standards', 'quantities', 'foundations'], note: 'כל הקורסים של האקדמיה, כולל אלה שייפתחו', price: '[מחיר]', save: '[חיסכון]', featured: true }
];

// Bundle offered in the popup after "להצטרפות לקורס": this course + a complementary one (contents still to be decided).
export const upsellFor = (slug) => BUNDLES.find((b) => !b.featured && b.courses.includes(slug));
export const courseBySlug = (s) => COURSES.find((c) => c.slug === s);
export const statusLabel = (c) => (c.status === 'live' ? 'זמין לרכישה' : 'מכירה מוקדמת');
