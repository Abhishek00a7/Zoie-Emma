export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  cover: string;
  body: string[];
}

export const POSTS: JournalPost[] = [
  {
    slug: "tablescape-foundations",
    title: "Tablescape Foundations: Building a Table You Want to Linger At",
    excerpt: "Five quiet rules for layering linen, ceramics, and light so guests stay through the second pour.",
    date: "March 14, 2026",
    readTime: "6 min read",
    category: "Styling",
    cover: "https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=1600&q=80",
    body: [
      "A considered table is less about objects than about pacing. Begin with the largest surface — a washed linen runner or a full cloth — and let texture do the first round of speaking.",
      "Layer in restraint. One ceramic finish, one metal, one piece of seasonal foliage. Anything more and the eye begins to fatigue between courses.",
      "Napkins are punctuation, not decoration. A loose roll under each plate, a single sprig of olive — never both.",
      "Light low and warm. Two short tapers will out-perform a single tall one, and they keep faces lit through dessert.",
      "Finally: leave space. A table that breathes invites elbows, refills, and the kind of conversation linen was made to hold.",
    ],
  },
  {
    slug: "seasonal-cushion-swap",
    title: "The Seasonal Cushion Swap, In Three Steps",
    excerpt: "How to refresh a sofa without re-buying it — twice a year, on a single afternoon.",
    date: "February 02, 2026",
    readTime: "4 min read",
    category: "At Home",
    cover: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80",
    body: [
      "Keep two cushion inserts per seat and rotate the covers, not the foam. Inserts last a decade; covers carry the season.",
      "Cool months want weight: heavy linen, brushed cotton, an oatmeal palette grounded by one deeper clay tone.",
      "Warm months want air: lightweight linen, paler neutrals, and a single accent in sage or sky.",
      "Store off-season covers folded flat with a sachet of dried lavender. They'll smell like the cupboard you wish you had.",
    ],
  },
  {
    slug: "linen-care-guide",
    title: "Caring for Linen So It Outlives the Trend",
    excerpt: "Linen rewards patience. A short field guide to washing, drying, and storing the cloth that lasts.",
    date: "January 11, 2026",
    readTime: "5 min read",
    category: "Care",
    cover: "https://images.unsplash.com/photo-1522444690501-83bfb1a73c4d?auto=format&fit=crop&w=1600&q=80",
    body: [
      "Wash cool, on a gentle cycle, with a pH-neutral detergent. Skip the fabric softener — it coats the fibres and dulls their lustre.",
      "Line dry whenever you can. Sun bleaches naturally and leaves linen with the soft hand it's known for.",
      "Iron damp, on the reverse, only if you must. We prefer the lived-in crease.",
      "Store folded, not hung. Hangers stretch the shoulders of cushion covers and table runners both.",
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}