import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { fetchProducts, formatPrice } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { EmptyState } from "@/components/commerce/EmptyState";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/bundle-builder")({
  head: () => ({
    meta: [
      { title: "Bundle Builder · Zoie & Emma" },
      { name: "description", content: "Compose your own linen bundle — napkins, runners, tea towels — and save up to 20%." },
      { property: "og:title", content: "Bundle Builder · Zoie & Emma" },
      { property: "og:description", content: "Build a custom linen bundle and save up to 20%." },
    ],
  }),
  component: BundleBuilder,
});

function discountFor(count: number) {
  if (count >= 4) return 0.2;
  if (count >= 3) return 0.15;
  if (count >= 2) return 0.1;
  return 0;
}

function BundleBuilder() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["shopify-products", "bundle"],
    queryFn: () => fetchProducts({ first: 80 }),
  });
  const [selected, setSelected] = useState<Record<string, true>>({});
  const addItem = useCartStore((s) => s.addItem);
  const cartLoading = useCartStore((s) => s.isLoading);

  const chosen = products.filter((p) => selected[p.node.id]);
  const subtotal = chosen.reduce((s, p) => s + parseFloat(p.node.priceRange.minVariantPrice.amount), 0);
  const discount = discountFor(chosen.length);
  const total = subtotal * (1 - discount);
  const currency = chosen[0]?.node.priceRange.minVariantPrice.currencyCode ?? "USD";

  const toggle = (id: string) =>
    setSelected((s) => {
      const next = { ...s };
      if (next[id]) delete next[id];
      else next[id] = true;
      return next;
    });

  const addAll = async () => {
    for (const p of chosen) {
      const variant = p.node.variants.edges[0]?.node;
      if (!variant) continue;
      await addItem({
        product: p,
        variantId: variant.id,
        variantTitle: variant.title,
        price: variant.price,
        quantity: 1,
        selectedOptions: variant.selectedOptions ?? [],
      });
    }
    toast.success("Bundle added", { description: `${chosen.length} pieces in your cart.` });
    setSelected({});
  };

  const tiers = useMemo(
    () => [
      { label: "2 pieces", value: "10%", reached: chosen.length >= 2 },
      { label: "3 pieces", value: "15%", reached: chosen.length >= 3 },
      { label: "4 pieces", value: "20%", reached: chosen.length >= 4 },
    ],
    [chosen.length],
  );

  return (
    <SiteLayout>
      <section className="border-b border-border bg-oatmeal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center">
          <p className="eyebrow text-muted-foreground mb-3">Bundle Builder</p>
          <h1 className="font-display text-4xl lg:text-6xl mb-4">Build a Table That Belongs Together</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">Pick the pieces that suit your room. The more you add, the deeper the saving.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-[1fr_360px] gap-10 lg:gap-14">
        <div>
          {isLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-[4/5] bg-beige animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <EmptyState body="Add products through the chat first — once a few pieces exist, you'll be able to bundle them here." />
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p) => {
                const node = p.node;
                const img = node.images.edges[0]?.node;
                const active = !!selected[node.id];
                return (
                  <button
                    type="button"
                    key={node.id}
                    onClick={() => toggle(node.id)}
                    className={`group text-left block border transition ${active ? "border-charcoal" : "border-transparent"}`}
                  >
                    <div className="relative aspect-[4/5] bg-beige overflow-hidden">
                      {img && <img src={img.url} alt={node.title} className="w-full h-full object-cover" loading="lazy" />}
                      {active && (
                        <div className="absolute top-3 right-3 h-7 w-7 bg-charcoal text-alabaster inline-flex items-center justify-center">
                          <Check className="h-3.5 w-3.5" />
                        </div>
                      )}
                    </div>
                    <div className="p-3 flex items-baseline justify-between">
                      <span className="font-display text-base">{node.title}</span>
                      <span className="text-xs tabular-nums text-muted-foreground">{formatPrice(node.priceRange.minVariantPrice.amount, node.priceRange.minVariantPrice.currencyCode)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-28 h-fit bg-alabaster border border-border p-6">
          <p className="eyebrow text-muted-foreground mb-2">Your Bundle</p>
          <p className="font-display text-3xl mb-6">{chosen.length} piece{chosen.length === 1 ? "" : "s"}</p>

          <div className="space-y-2 mb-6">
            {tiers.map((t) => (
              <div key={t.label} className={`flex items-center justify-between text-sm py-2 px-3 border ${t.reached ? "border-charcoal bg-charcoal text-alabaster" : "border-border text-muted-foreground"}`}>
                <span>{t.label}</span>
                <span>−{t.value}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm mb-4">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(subtotal, currency)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Bundle saving</span><span>−{formatPrice(subtotal - total, currency)}</span></div>
            <div className="flex justify-between font-display text-xl pt-2 border-t border-border"><span>Total</span><span>{formatPrice(total, currency)}</span></div>
          </div>

          <button
            onClick={addAll}
            disabled={chosen.length === 0 || cartLoading}
            className="w-full h-12 bg-charcoal text-alabaster eyebrow hover:bg-charcoal/90 transition disabled:opacity-50 inline-flex items-center justify-center"
          >
            {cartLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : chosen.length === 0 ? "Pick a piece" : "Add Bundle to Cart"}
          </button>
          <p className="text-xs text-muted-foreground mt-3 text-center">
            Bundle discount applied at checkout via code shown in cart confirmation.
          </p>
        </aside>
      </section>

      <p className="text-xs text-muted-foreground text-center pb-12 px-4">
        Don't see a piece you want bundled? <Link to="/shop" className="underline">Browse the full shop</Link>.
      </p>
    </SiteLayout>
  );
}