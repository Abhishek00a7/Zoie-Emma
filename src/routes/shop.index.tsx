import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/commerce/ProductCard";
import { EmptyState } from "@/components/commerce/EmptyState";
import { CATEGORIES } from "@/lib/categories";
import { fetchProducts } from "@/lib/shopify";

export const Route = createFileRoute("/shop/")({
  head: () => ({
    meta: [
      { title: "Shop · Zoie & Emma" },
      { name: "description", content: "Shop linen cushion covers, cloth napkins, tea towels, and table linen — earthy, considered, made slowly." },
      { property: "og:title", content: "Shop · Zoie & Emma" },
      { property: "og:description", content: "Browse the full linen collection." },
    ],
  }),
  component: ShopAll,
});

function ShopAll() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["shopify-products", "all"],
    queryFn: () => fetchProducts({ first: 60 }),
  });

  return (
    <SiteLayout>
      <section className="border-b border-border bg-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20 text-center">
          <p className="eyebrow text-muted-foreground mb-3">The Collection</p>
          <h1 className="font-display text-4xl lg:text-6xl mb-4">Shop Everything</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">Linen with a long life — cushions, napkins, tea towels, runners, and the bundles that tie them together.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10">
          <Link to="/shop" className="eyebrow underline underline-offset-4">All</Link>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to="/shop/$category" params={{ category: c.slug }} className="eyebrow text-muted-foreground hover:text-foreground">
              {c.label}
            </Link>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i}>
                <div className="aspect-[4/5] bg-beige animate-pulse mb-4" />
                <div className="h-4 bg-beige animate-pulse w-2/3" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {products.map((p) => <ProductCard key={p.node.id} product={p} />)}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}