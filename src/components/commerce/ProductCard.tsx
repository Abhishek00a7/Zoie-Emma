import { Link } from "@tanstack/react-router";
import { formatPrice, type ShopifyProduct } from "@/lib/shopify";

export function ProductCard({ product }: { product: ShopifyProduct }) {
  const node = product.node;
  const img = node.images?.edges?.[0]?.node;
  const img2 = node.images?.edges?.[1]?.node;
  const price = node.priceRange.minVariantPrice;

  // Extract color option values for swatches
  const colorOption = node.options?.find(
    (o) => o.name.toLowerCase() === "color" || o.name.toLowerCase() === "colorway"
  );
  const colors = colorOption?.values?.slice(0, 3) ?? [];

  // Determine badge text
  const isCustom = node.id.includes("custom");
  const isBundle = node.productType === "Bundles" || node.tags?.includes("bundles");
  const isNew = node.tags?.includes("new-arrivals");

  let badgeText = "";
  if (isBundle) badgeText = "Curated Set";
  else if (isNew) badgeText = "New Arrival";
  else if (isCustom) badgeText = "Belgian Flax";

  return (
    <Link
      to="/product/$handle"
      params={{ handle: node.handle }}
      className="group block relative"
    >
      <div className="relative aspect-[4/5] bg-beige overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-all duration-500 rounded-[2px]">
        {/* Hover image fade/zoom */}
        {img && (
          <img
            src={img.url}
            alt={img.altText ?? node.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-103"
            loading="lazy"
          />
        )}
        {img2 && (
          <img
            src={img2.url}
            alt={img2.altText ?? node.title}
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 ease-in-out group-hover:opacity-100 group-hover:scale-103"
            loading="lazy"
          />
        )}

        {/* Premium Badge */}
        {badgeText && (
          <div className="absolute top-3 left-3 bg-charcoal/90 text-alabaster px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] font-semibold shadow-sm z-10">
            {badgeText}
          </div>
        )}

        {/* Slide up View Details overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center">
          <span className="text-alabaster text-[10px] uppercase tracking-[0.2em] font-semibold border-b border-alabaster/60 pb-0.5">
            View Details
          </span>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-lg tracking-wide text-foreground group-hover:text-flax-gold transition-colors duration-300">
            {node.title}
          </h3>
          <span className="text-sm font-sans tabular-nums text-muted-foreground font-medium">
            {formatPrice(price.amount, price.currencyCode)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          {node.productType && (
            <p className="eyebrow text-[10px] text-muted-foreground/60 tracking-wider">
              {node.productType}
            </p>
          )}

          {/* Swatches indicator */}
          {colors.length > 0 && (
            <div className="flex items-center gap-1.5">
              {colors.map((c, i) => (
                <span
                  key={i}
                  title={c}
                  className="w-2.5 h-2.5 rounded-full border border-border/80 shadow-xs"
                  style={{
                    backgroundColor:
                      c.toLowerCase().includes("oatmeal")
                        ? "#e3decb"
                        : c.toLowerCase().includes("sage")
                          ? "#b3bea9"
                          : c.toLowerCase().includes("clay")
                            ? "#c28e76"
                            : c.toLowerCase().includes("alabaster")
                              ? "#f7f6f0"
                              : c.toLowerCase().includes("natural")
                                ? "#dcd7c5"
                                : "#b5ae9a",
                  }}
                />
              ))}
              {colorOption?.values && colorOption.values.length > 3 && (
                <span className="text-[10px] text-muted-foreground/60 font-medium">
                  +{colorOption.values.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}