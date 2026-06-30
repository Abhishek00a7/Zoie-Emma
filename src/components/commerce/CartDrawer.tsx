import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from "@/components/ui/sheet";
import { ShoppingBag, Minus, Plus, Trash2, Loader2, ArrowRight } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { formatPrice } from "@/lib/shopify";

export function CartDrawer() {
  const [open, setOpen] = useState(false);
  const { items, isLoading, isSyncing, updateQuantity, removeItem, getCheckoutUrl, syncCart } = useCartStore();
  const totalItems = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((s, i) => s + parseFloat(i.price.amount) * i.quantity, 0);
  const currency = items[0]?.price.currencyCode ?? "USD";

  useEffect(() => {
    if (open) syncCart();
  }, [open, syncCart]);

  const checkout = () => {
    const url = getCheckoutUrl();
    if (url) {
      window.open(url, "_blank");
      setOpen(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          aria-label="Open cart"
          className="relative inline-flex h-10 w-10 items-center justify-center text-foreground hover:text-foreground/70 transition"
        >
          <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.25} />
          {totalItems > 0 && (
            <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 text-[10px] font-medium bg-charcoal text-alabaster rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md flex flex-col h-full bg-alabaster border-l border-border">
        <SheetHeader className="flex-shrink-0 border-b border-border pb-4">
          <SheetTitle className="font-display text-2xl">Your Cart</SheetTitle>
          <SheetDescription className="eyebrow text-muted-foreground">
            {totalItems === 0 ? "Currently empty" : `${totalItems} item${totalItems !== 1 ? "s" : ""}`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto pt-6 min-h-0">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6">
              <ShoppingBag className="h-10 w-10 text-muted-foreground mb-4" strokeWidth={1} />
              <p className="font-display text-xl mb-2">Nothing here yet</p>
              <p className="text-sm text-muted-foreground">Browse the collection to begin a quieter table.</p>
            </div>
          ) : (
            <div className="space-y-6 pr-1">
              {items.map((item) => {
                const img = item.product.node.images?.edges?.[0]?.node;
                return (
                  <div key={item.variantId} className="flex gap-4 pb-6 border-b border-border last:border-b-0">
                    <div className="w-20 h-24 bg-beige overflow-hidden flex-shrink-0">
                      {img && <img src={img.url} alt={img.altText ?? item.product.node.title} className="w-full h-full object-cover" />}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h4 className="font-display text-base leading-tight">{item.product.node.title}</h4>
                        {item.selectedOptions.length > 0 && (
                          <p className="text-xs text-muted-foreground mt-1">
                            {item.selectedOptions.map((o) => o.value).join(" / ")}
                          </p>
                        )}
                        <p className="text-sm mt-2">{formatPrice(item.price.amount, item.price.currencyCode)}</p>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-border">
                          <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="h-7 w-7 inline-flex items-center justify-center hover:bg-beige">
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="h-7 w-7 inline-flex items-center justify-center hover:bg-beige">
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button onClick={() => removeItem(item.variantId)} className="text-muted-foreground hover:text-foreground p-1">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="flex-shrink-0 border-t border-border pt-4 space-y-4 bg-alabaster">
            <div className="flex justify-between items-baseline">
              <span className="eyebrow text-muted-foreground">Subtotal</span>
              <span className="font-display text-2xl">{formatPrice(subtotal, currency)}</span>
            </div>
            <p className="text-xs text-muted-foreground">Shipping and taxes calculated at checkout.</p>
            <Button
              onClick={checkout}
              disabled={isLoading || isSyncing}
              className="w-full h-12 rounded-none bg-charcoal text-alabaster hover:bg-charcoal/90 eyebrow"
            >
              {isLoading || isSyncing ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Checkout <ArrowRight className="ml-2 h-3.5 w-3.5" />
                </>
              )}
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}