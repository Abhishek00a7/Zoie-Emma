export interface Category {
  slug: string;
  label: string;
  blurb: string;
  query: string | null;
}

export const CATEGORIES: Category[] = [
  { slug: "cushion-covers", label: "Cushion Covers", blurb: "Linen, organic cotton, hand-finished.", query: "product_type:'Cushion Covers' OR tag:cushion-covers" },
  { slug: "cloth-napkins", label: "Cloth Napkins", blurb: "Sets of four for everyday and gatherings.", query: "product_type:'Cloth Napkins' OR tag:cloth-napkins" },
  { slug: "tea-towels", label: "Tea Towels", blurb: "Absorbent weaves, soft on glass.", query: "product_type:'Tea Towels' OR tag:tea-towels" },
  { slug: "table-linen", label: "Table Linen", blurb: "Runners, tablecloths, placemats.", query: "product_type:'Table Linen' OR tag:table-linen" },
  { slug: "new-arrivals", label: "New Arrivals", blurb: "The most recent additions.", query: "tag:new-arrivals" },
  { slug: "bundles", label: "Bundles", blurb: "Curated sets at a softer price.", query: "product_type:'Bundles' OR tag:bundle" },
];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}