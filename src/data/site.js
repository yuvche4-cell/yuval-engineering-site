// Site-wide settings. Everything in [brackets] is a placeholder waiting for real content.
export const SITE = {
  name: 'Yuval Engineering',
  academy: 'אקדמיית קליבר',
  academyTagline: 'האקדמיה הדיגיטלית של ענף הבנייה',
  slogan: 'להבין הנדסה מהיסוד',
  // Business phone Yuval gave for the site sign (2026-12-12). Confirm it is also the site's WhatsApp line.
  phone: '052-5515501',
  phoneIntl: '972525515501',
  email: '[כתובת מייל]',
  businessLine: '[פרטי העסק]',
  // Registration / checkout is Yuval's own system; links arrive later.
  registerUrl: '#register-placeholder',
  social: {
    instagram: '#instagram',
    facebook: '#facebook',
    tiktok: '#tiktok',
    youtube: '#youtube'
  }
};

export const NAV = [
  { href: '/', label: 'ראשי', key: 'home' },
  { href: '/academy/', label: 'קורסים', key: 'academy', menu: true },
  { href: '/community/', label: 'קהילת פרימיום', key: 'community', soon: true },
  { href: '/about/', label: 'אודות', key: 'about' },
  { href: '/contact/', label: 'צור קשר', key: 'contact' }
];

export const DOCS = [
  { href: '/terms/', label: 'תקנון', key: 'terms' },
  { href: '/privacy/', label: 'מדיניות פרטיות', key: 'privacy' },
  { href: '/refunds/', label: 'מדיניות ביטולים', key: 'refunds' },
  { href: '/accessibility/', label: 'הצהרת נגישות', key: 'accessibility' }
];

export const waLink = (text = '') => `https://wa.me/${SITE.phoneIntl}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
