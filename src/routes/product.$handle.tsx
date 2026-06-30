import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Loader2, Minus, Plus } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { fetchProductByHandle, formatPrice, type ShopifyProductNode } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

export const Route = createFileRoute("/product/$handle")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.handle.replace(/-/g, " ")} · Zoie & Emma` },
      { name: "description", content: "A considered piece from the Zoie & Emma linen collection." },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { handle } = Route.useParams();
  const { data: product, isLoading, isError } = useQuery({
    queryKey: ["product", handle],
    queryFn: () => fetchProductByHandle(handle),
  });

  if (isLoading) {
    return (
      <SiteLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </div>
      </SiteLayout>
    );
  }

  if (isError || !product) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-3xl px-4 py-32 text-center">
          <h1 className="font-display text-4xl mb-4">Not found</h1>
          <p className="text-muted-foreground mb-8">We couldn't find that product.</p>
          <Link to="/shop" className="eyebrow underline underline-offset-4">Back to shop</Link>
        </div>
      </SiteLayout>
    );
  }

  return <ProductBody product={product} />;
}

function ProductBody({ product }: { product: ShopifyProductNode }) {
  const images = product.images.edges.map((e) => e.node);
  const variants = product.variants.edges.map((e) => e.node);
  const [variantId, setVariantId] = useState(variants[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);

  const variant = useMemo(() => variants.find((v) => v.id === variantId) ?? variants[0], [variants, variantId]);

  useEffect(() => {
    if (!variantId && variants[0]) setVariantId(variants[0].id);
  }, [variantId, variants]);

  const handleAdd = async () => {
    if (!variant) return;
    await addItem({
      product: { node: product },
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: qty,
      selectedOptions: variant.selectedOptions ?? [],
    });
    toast.success("Added to cart", { description: product.title });
  };

  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <Link to="/shop" className="eyebrow text-muted-foreground hover:text-foreground">← Back to shop</Link>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div>
          <div className="aspect-[4/5] bg-beige overflow-hidden mb-3">
            {images[activeImg] && (
              <img src={images[activeImg].url} alt={images[activeImg].altText ?? product.title} className="w-full h-full object-cover" />
            )}
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-5 gap-2">
              {images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)} className={`aspect-square overflow-hidden bg-beige border ${i === activeImg ? "border-charcoal" : "border-transparent"}`}>
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:pt-6">
          {product.productType && <p className="eyebrow text-muted-foreground mb-3">{product.productType}</p>}
          <h1 className="font-display text-4xl lg:text-5xl leading-tight mb-4">{product.title}</h1>
          <p className="text-xl mb-6">{variant && formatPrice(variant.price.amount, variant.price.currencyCode)}</p>
          <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">{product.description}</p>

          {variants.length > 1 && (
            <div className="mb-6">
              <p className="eyebrow text-muted-foreground mb-3">Choose an option</p>
              <div className="flex flex-wrap gap-2">
                {variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setVariantId(v.id)}
                    disabled={!v.availableForSale}
                    className={`px-4 py-2 border text-sm transition ${v.id === variantId ? "border-charcoal bg-charcoal text-alabaster" : "border-border hover:border-charcoal"} ${!v.availableForSale ? "opacity-40 line-through" : ""}`}
                  >
                    {v.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-stretch gap-3 mb-8">
            <div className="inline-flex items-center border border-border">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-12 w-10 inline-flex items-center justify-center hover:bg-beige"><Minus className="h-3 w-3" /></button>
              <span className="w-10 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="h-12 w-10 inline-flex items-center justify-center hover:bg-beige"><Plus className="h-3 w-3" /></button>
            </div>
            <button onClick={handleAdd} disabled={isLoading || !variant?.availableForSale} className="flex-1 h-12 bg-charcoal text-alabaster eyebrow hover:bg-charcoal/90 transition disabled:opacity-60 inline-flex items-center justify-center">
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : variant?.availableForSale ? "Add to Cart" : "Sold Out"}
            </button>
          </div>

          <Accordion type="single" collapsible className="border-t border-border">
            <AccordionItem value="care">
              <AccordionTrigger className="eyebrow">Care</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                Machine wash cool on a gentle cycle with a pH-neutral detergent. Skip the fabric softener. Line dry where possible. See the <Link to="/care-guide" className="underline">full care guide</Link>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="shipping">
              <AccordionTrigger className="eyebrow">Shipping & Returns</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                Complimentary shipping on orders over $120. Most orders ship within 1–2 business days. Returns accepted within 30 days on unwashed pieces.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="reviews">
              <AccordionTrigger className="eyebrow">Reviews</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                No reviews yet. Be the first to share how this piece settled into your home.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </SiteLayout>
  );
}