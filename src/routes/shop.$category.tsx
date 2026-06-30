import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/commerce/ProductCard";
import { EmptyState } from "@/components/commerce/EmptyState";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { fetchProducts } from "@/lib/shopify";

export const Route = createFileRoute("/shop/$category")({
  beforeLoad: ({ params }) => {
    if (!getCategory(params.category)) throw notFound();
  },
  head: ({ params }) => {
    const cat = getCategory(params.category);
    const title = cat ? `${cat.label} · Zoie & Emma` : "Shop · Zoie & Emma";
    const desc = cat?.blurb ?? "Browse the linen collection.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useParams();
  const cat = getCategory(category)!;
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["shopify-products", category],
    queryFn: () => fetchProducts({ first: 60, query: cat.query ?? undefined }),
  });

  return (
    <SiteLayout>
      <section className="border-b border-border bg-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20 text-center">
          <p className="eyebrow text-muted-foreground mb-3">Category</p>
          <h1 className="font-display text-4xl lg:text-6xl mb-4">{cat.label}</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">{cat.blurb}</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10">
          <Link to="/shop" className="eyebrow text-muted-foreground hover:text-foreground">All</Link>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to="/shop/$category" params={{ category: c.slug }} className={c.slug === category ? "eyebrow underline underline-offset-4" : "eyebrow text-muted-foreground hover:text-foreground"}>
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
          <EmptyState
            title={`No ${cat.label.toLowerCase()} yet`}
            body={`Add the first ${cat.label.toLowerCase()} product through chat — share a title, price, and a short description.`}
          />
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {products.map((p) => <ProductCard key={p.node.id} product={p} />)}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}