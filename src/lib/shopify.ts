import { toast } from "sonner";
import cushions from "../assets/lifestyle-cushions.jpg";
import napkins from "../assets/lifestyle-napkins.jpg";
import teatowels from "../assets/lifestyle-teatowels.jpg";
import table from "../assets/lifestyle-table.jpg";
import hero from "../assets/hero-table.jpg";

export const SHOPIFY_API_VERSION = "2025-07";
export const SHOPIFY_STORE_PERMANENT_DOMAIN = "sage-linen-c6tps.myshopify.com";
export const SHOPIFY_STOREFRONT_URL = `https://${SHOPIFY_STORE_PERMANENT_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`;
export const SHOPIFY_STOREFRONT_TOKEN = "8f2b3f72d50e0894e601716573925656";

export interface ShopifyImage {
  url: string;
  altText: string | null;
}

export interface ShopifyVariant {
  id: string;
  title: string;
  price: { amount: string; currencyCode: string };
  availableForSale: boolean;
  selectedOptions: Array<{ name: string; value: string }>;
}

export interface ShopifyProductNode {
  id: string;
  title: string;
  description: string;
  handle: string;
  productType?: string;
  tags?: string[];
  priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
  images: { edges: Array<{ node: ShopifyImage }> };
  variants: { edges: Array<{ node: ShopifyVariant }> };
  options: Array<{ name: string; values: string[] }>;
}

export interface ShopifyProduct {
  node: ShopifyProductNode;
}

export async function storefrontApiRequest(query: string, variables: Record<string, unknown> = {}) {
  const response = await fetch(SHOPIFY_STOREFRONT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (response.status === 402) {
    toast.error("Shopify: Payment required", {
      description: "Your Shopify store needs an active billing plan. Visit admin.shopify.com to upgrade.",
    });
    return null;
  }

  if (!response.ok) {
    throw new Error(`Shopify HTTP ${response.status}`);
  }

  const data = await response.json();
  if (data.errors) {
    throw new Error(`Shopify error: ${data.errors.map((e: { message: string }) => e.message).join(", ")}`);
  }
  return data;
}

export const PRODUCTS_QUERY = `
  query GetProducts($first: Int!, $query: String) {
    products(first: $first, query: $query) {
      edges {
        node {
          id
          title
          description
          handle
          productType
          tags
          priceRange { minVariantPrice { amount currencyCode } }
          images(first: 6) { edges { node { url altText } } }
          variants(first: 25) {
            edges {
              node {
                id
                title
                price { amount currencyCode }
                availableForSale
                selectedOptions { name value }
              }
            }
          }
          options { name values }
        }
      }
    }
  }
`;

export const PRODUCT_BY_HANDLE_QUERY = `
  query GetProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      title
      description
      handle
      productType
      tags
      priceRange { minVariantPrice { amount currencyCode } }
      images(first: 10) { edges { node { url altText } } }
      variants(first: 25) {
        edges {
          node {
            id
            title
            price { amount currencyCode }
            availableForSale
            selectedOptions { name value }
          }
        }
      }
      options { name values }
    }
  }
`;

export const CUSTOM_PRODUCTS: ShopifyProduct[] = [
  {
    node: {
      id: "gid://shopify/Product/custom-1",
      title: "Earthy Woven Cushion Cover",
      description: "A softly textured cushion cover made from 100% Belgian flax linen. Loomed slowly in small batches, it features a raw fringed edge and a hidden brass zipper. Brings a quiet, organic element to your living space or reading nook. Pair with our feather inserts for the perfect drape.",
      handle: "earthy-woven-cushion-cover",
      productType: "Cushion Covers",
      tags: ["cushion-covers", "new-arrivals"],
      priceRange: {
        minVariantPrice: { amount: "48.00", currencyCode: "USD" }
      },
      images: {
        edges: [
          { node: { url: cushions, altText: "Earthy woven linen cushion cover catching soft light" } },
          { node: { url: table, altText: "Close-up detail of Belgian linen fabric weave" } }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/custom-1-v1",
              title: "Standard / Warm Oatmeal",
              price: { amount: "48.00", currencyCode: "USD" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "Standard" },
                { name: "Color", value: "Warm Oatmeal" }
              ]
            }
          },
          {
            node: {
              id: "gid://shopify/ProductVariant/custom-1-v2",
              title: "Standard / Sage Dust",
              price: { amount: "48.00", currencyCode: "USD" },
              availableForSale: true,
              selectedOptions: [
                { name: "Size", value: "Standard" },
                { name: "Color", value: "Sage Dust" }
              ]
            }
          }
        ]
      },
      options: [
        { name: "Size", values: ["Standard"] },
        { name: "Color", values: ["Warm Oatmeal", "Sage Dust"] }
      ]
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-2",
      title: "Washed Linen Napkins (Set of 4)",
      description: "Simple, honest linens for everyday tables. Pre-washed for a soft drape and crinkled texture that only gets softer with use. Features a delicate double-stitch hem. Made from certified Oeko-Tex European flax. Elegant enough for celebratory dinners, durable enough for breakfast crumbs.",
      handle: "washed-linen-napkins",
      productType: "Cloth Napkins",
      tags: ["cloth-napkins", "new-arrivals"],
      priceRange: {
        minVariantPrice: { amount: "36.00", currencyCode: "USD" }
      },
      images: {
        edges: [
          { node: { url: napkins, altText: "Set of four washed linen cloth napkins in clay" } },
          { node: { url: hero, altText: "Napkins laid out on a linen-set dining table" } }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/custom-2-v1",
              title: "Clay / Set of 4",
              price: { amount: "36.00", currencyCode: "USD" },
              availableForSale: true,
              selectedOptions: [
                { name: "Color", value: "Clay" },
                { name: "Pack", value: "Set of 4" }
              ]
            }
          },
          {
            node: {
              id: "gid://shopify/ProductVariant/custom-2-v2",
              title: "Alabaster / Set of 4",
              price: { amount: "36.00", currencyCode: "USD" },
              availableForSale: true,
              selectedOptions: [
                { name: "Color", value: "Alabaster" },
                { name: "Pack", value: "Set of 4" }
              ]
            }
          }
        ]
      },
      options: [
        { name: "Color", values: ["Clay", "Alabaster"] },
        { name: "Pack", values: ["Set of 4"] }
      ]
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-3",
      title: "Organic Slub Tea Towels",
      description: "Thick, highly absorbent tea towels woven in a heavy slub organic cotton yarn. Designed with a convenient hanging loop. The texture provides superior drying capability while maintaining a rustic, artisanal appearance that looks beautiful hung over an oven rail or laid out on a counter.",
      handle: "organic-slub-tea-towels",
      productType: "Tea Towels",
      tags: ["tea-towels", "new-arrivals"],
      priceRange: {
        minVariantPrice: { amount: "24.00", currencyCode: "USD" }
      },
      images: {
        edges: [
          { node: { url: teatowels, altText: "Organic slub tea towel next to wooden kitchen utensils" } },
          { node: { url: cushions, altText: "Artisanal tea towel details close up" } }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/custom-3-v1",
              title: "Natural Flax / Set of 2",
              price: { amount: "24.00", currencyCode: "USD" },
              availableForSale: true,
              selectedOptions: [
                { name: "Color", value: "Natural Flax" },
                { name: "Pack", value: "Set of 2" }
              ]
            }
          }
        ]
      },
      options: [
        { name: "Color", values: ["Natural Flax"] },
        { name: "Pack", values: ["Set of 2"] }
      ]
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-4",
      title: "Minimalist Linen Table Runner",
      description: "A understated backdrop for your meals. This medium-weight linen runner adds immediate warmth and grounding to any wood, stone, or glass dining table. Pre-shrunk and double-hemmed for a beautiful structural finish that gracefully overhangs the table edge.",
      handle: "minimalist-linen-table-runner",
      productType: "Table Linen",
      tags: ["table-linen"],
      priceRange: {
        minVariantPrice: { amount: "42.00", currencyCode: "USD" }
      },
      images: {
        edges: [
          { node: { url: table, altText: "Linen table runner running down a warm wooden table" } },
          { node: { url: hero, altText: "Dinner table styled with linen runner and earthen plates" } }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/custom-4-v1",
              title: "72 inch / Oatmeal",
              price: { amount: "42.00", currencyCode: "USD" },
              availableForSale: true,
              selectedOptions: [
                { name: "Length", value: "72 inch" },
                { name: "Color", value: "Oatmeal" }
              ]
            }
          },
          {
            node: {
              id: "gid://shopify/ProductVariant/custom-4-v2",
              title: "90 inch / Oatmeal",
              price: { amount: "52.00", currencyCode: "USD" },
              availableForSale: true,
              selectedOptions: [
                { name: "Length", value: "90 inch" },
                { name: "Color", value: "Oatmeal" }
              ]
            }
          }
        ]
      },
      options: [
        { name: "Length", values: ["72 inch", "90 inch"] },
        { name: "Color", values: ["Oatmeal"] }
      ]
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-5",
      title: "The Quiet Home Bundle",
      description: "A complete styling solution for the thoughtful kitchen. Includes a matching set of 4 cloth napkins, 2 absorbent tea towels, and a classic table runner. Buy them together for a coordinated linen look at a softer, bundled price. Perfect for gifting or housewarming.",
      handle: "quiet-home-bundle",
      productType: "Bundles",
      tags: ["bundles"],
      priceRange: {
        minVariantPrice: { amount: "88.00", currencyCode: "USD" }
      },
      images: {
        edges: [
          { node: { url: hero, altText: "Linen napkins, runners and towels coordinated on a table" } },
          { node: { url: napkins, altText: "Close-up of linen fabric texture bundle" } }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/custom-5-v1",
              title: "Warm Oatmeal & Clay",
              price: { amount: "88.00", currencyCode: "USD" },
              availableForSale: true,
              selectedOptions: [
                { name: "Colorway", value: "Warm Oatmeal & Clay" }
              ]
            }
          }
        ]
      },
      options: [
        { name: "Colorway", values: ["Warm Oatmeal & Clay"] }
      ]
    }
  }
];

export async function fetchProducts(opts: { first?: number; query?: string } = {}): Promise<ShopifyProduct[]> {
  let shopifyProducts: ShopifyProduct[] = [];
  try {
    const data = await storefrontApiRequest(PRODUCTS_QUERY, {
      first: opts.first ?? 50,
      query: opts.query ?? null,
    });
    shopifyProducts = data?.data?.products?.edges ?? [];
  } catch (error) {
    console.warn("Shopify storefront query failed, using custom local products.", error);
  }

  // Filter custom products locally based on query criteria
  let filteredCustom = [...CUSTOM_PRODUCTS];
  if (opts.query) {
    const q = opts.query.toLowerCase();
    
    // Check if category tag filter
    if (q.includes("product_type:'cushion covers'") || q.includes("tag:cushion-covers")) {
      filteredCustom = filteredCustom.filter(p => p.node.productType === "Cushion Covers" || p.node.tags?.includes("cushion-covers"));
    } else if (q.includes("product_type:'cloth napkins'") || q.includes("tag:cloth-napkins")) {
      filteredCustom = filteredCustom.filter(p => p.node.productType === "Cloth Napkins" || p.node.tags?.includes("cloth-napkins"));
    } else if (q.includes("product_type:'tea towels'") || q.includes("tag:tea-towels")) {
      filteredCustom = filteredCustom.filter(p => p.node.productType === "Tea Towels" || p.node.tags?.includes("tea-towels"));
    } else if (q.includes("product_type:'table linen'") || q.includes("tag:table-linen")) {
      filteredCustom = filteredCustom.filter(p => p.node.productType === "Table Linen" || p.node.tags?.includes("table-linen"));
    } else if (q.includes("product_type:'bundles'") || q.includes("tag:bundle") || q.includes("tag:bundles")) {
      filteredCustom = filteredCustom.filter(p => p.node.productType === "Bundles" || p.node.tags?.includes("bundles"));
    } else if (q.includes("tag:new-arrivals")) {
      filteredCustom = filteredCustom.filter(p => p.node.tags?.includes("new-arrivals"));
    } else {
      // General search filtering
      const searchTerms = q.replace(/[^a-z0-9\s]/g, "").trim().split(/\s+/);
      if (searchTerms.length > 0 && searchTerms[0] !== "") {
        filteredCustom = filteredCustom.filter(p => 
          searchTerms.every(term => 
            p.node.title.toLowerCase().includes(term) ||
            p.node.description.toLowerCase().includes(term) ||
            p.node.productType?.toLowerCase().includes(term)
          )
        );
      }
    }
  }

  return [...shopifyProducts, ...filteredCustom];
}

export async function fetchProductByHandle(handle: string): Promise<ShopifyProductNode | null> {
  // Check our local custom products first
  const custom = CUSTOM_PRODUCTS.find(p => p.node.handle === handle);
  if (custom) {
    return custom.node;
  }

  try {
    const data = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
    if (!data) return null;
    return data?.data?.productByHandle ?? null;
  } catch (error) {
    console.error("Shopify fetch product by handle failed:", error);
    return null;
  }
}

export function formatPrice(amount: string | number, currencyCode = "USD") {
  const value = typeof amount === "string" ? parseFloat(amount) : amount;
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: currencyCode }).format(value);
  } catch {
    return `${currencyCode} ${value.toFixed(2)}`;
  }
}