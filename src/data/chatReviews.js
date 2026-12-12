// Original chat screenshots from students (WhatsApp / Instagram).
// They are NOT in this repository: the repository is public, and each student must first agree
// to publication. `node tools/sync-private.mjs` copies them into the working tree
// (images -> public/img/reviews/, list with alt texts -> src/data/private/chat-reviews.json).
// Without them the reviews strip shows placeholder cards.
const found = import.meta.glob('./private/chat-reviews.json', { eager: true, import: 'default' });

/** @type {{ src: string, w: number, h: number, alt: string }[]} */
export const CHAT_REVIEWS = Object.values(found)[0] ?? [];
