import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { NewsletterForm } from "@/components/marketing/NewsletterForm";
import { CATEGORIES } from "@/lib/categories";
import { POSTS } from "@/content/journal";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero-table.jpg";
import cushions from "@/assets/lifestyle-cushions.jpg";
import napkins from "@/assets/lifestyle-napkins.jpg";
import teatowels from "@/assets/lifestyle-teatowels.jpg";
import table from "@/assets/lifestyle-table.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zoie & Emma — Linen for a Quieter Home" },
      { name: "description", content: "Premium linen cushion covers, cloth napkins, tea towels and table linen. Earthy, minimal, made slowly in small batches." },
      { property: "og:title", content: "Zoie & Emma — Linen for a Quieter Home" },
      { property: "og:description", content: "Premium linen for cushion covers, napkins, tea towels and table linen." },
      { property: "og:image", content: hero },
      { name: "twitter:image", content: hero },
    ],
  }),
  component: HomePage,
});

const PRESS = ["Kinfolk", "Cereal", "Domino", "The Wall Street Journal", "Vogue Living", "Apartment Therapy"];

const CATEGORY_IMAGES: Record<string, string> = {
  "cushion-covers": cushions,
  "cloth-napkins": napkins,
  "tea-towels": teatowels,
  "table-linen": table,
  "new-arrivals": hero,
  "bundles": cushions,
};

function HomePage() {
  return (
    <SiteLayout>
      {/* Hero with -mt offset to slide under header */}
      <section className="relative -mt-16 lg:-mt-20 overflow-hidden">
        <div className="relative h-[85vh] min-h-[600px] w-full overflow-hidden">
          {/* Ken Burns zooming effect image */}
          <img
            src={hero}
            alt="A linen-set table catching afternoon light"
            className="absolute inset-0 h-full w-full object-cover animate-ken-burns"
            width={1920}
            height={1280}
          />
          {/* Elegant dark vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/20 to-transparent" />
          
          {/* Hero content */}
          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
              <div className="max-w-3xl animate-text-reveal">
                {/* Gold eyebrow badge */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="h-[1px] w-8 bg-flax-gold animate-line-grow" />
                  <p className="eyebrow text-flax-gold tracking-[0.3em] font-semibold">Spring Edition · 2026</p>
                </div>
                
                <h1 className="font-display text-alabaster text-4xl sm:text-6xl lg:text-8xl leading-[1.05] tracking-tight">
                  Linen for the rooms <br className="hidden md:inline" />that <span className="italic font-light">hold</span> you.
                </h1>
                
                <p className="mt-6 text-alabaster/80 text-sm sm:text-base font-sans tracking-wide max-w-md leading-relaxed">
                  Minimal, earthy, and made slowly in small batches. Sustainable pieces designed to age gracefully with your home.
                </p>
                
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link
                    to="/shop"
                    className="inline-flex items-center bg-alabaster text-charcoal px-8 py-4 eyebrow hover:bg-flax-gold hover:text-charcoal transition duration-300 shadow-lg"
                  >
                    Shop the Collection <ArrowRight className="ml-2 h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/bundle-builder"
                    className="inline-flex items-center border border-alabaster text-alabaster px-8 py-4 eyebrow hover:bg-alabaster/10 transition duration-300"
                  >
                    Build a Bundle
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Press strip - More refined style */}
      <section className="border-b border-border bg-alabaster py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <span className="eyebrow text-[10px] text-muted-foreground/60 tracking-[0.3em] uppercase">As featured in</span>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
              {PRESS.map((p) => (
                <span
                  key={p}
                  className="font-display text-lg lg:text-xl text-muted-foreground/50 hover:text-muted-foreground transition duration-300 tracking-wide select-none"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Craftsmanship Section */}
      <section className="bg-background py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Left side: Single Beautiful Image */}
            <div className="lg:col-span-6 overflow-hidden bg-beige aspect-[4/5] shadow-md rounded-[2px]">
              <img
                src={table}
                alt="Crafting pure linen tablecloth"
                className="w-full h-full object-cover hover:scale-103 transition duration-[1.5s]"
                loading="lazy"
              />
            </div>

            {/* Right side: Editorial text block */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="h-[1px] w-6 bg-flax-gold" />
                  <p className="eyebrow text-flax-gold font-semibold tracking-widest">Our Philosophy</p>
                </div>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6.5xl leading-[1.1] tracking-tight">
                  Made slowly to be used <span className="italic font-light">generously</span>.
                </h2>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">
                We believe in cloth that outlasts the trends. Our collection is made from certified European flax, loomed slowly in small batches by weavers we know by name, and hand-finished with hidden closures. 
              </p>
              
              {/* Premium value bullets */}
              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-border">
                <div>
                  <h4 className="font-display text-xl text-foreground font-medium mb-1">100% Belgian Flax</h4>
                  <p className="text-xs text-muted-foreground">Sustainably sourced, woven for generations.</p>
                </div>
                <div>
                  <h4 className="font-display text-xl text-foreground font-medium mb-1">Hand-finished Details</h4>
                  <p className="text-xs text-muted-foreground">Hidden zippers, double-hem stitching.</p>
                </div>
                <div className="pt-2">
                  <h4 className="font-display text-xl text-foreground font-medium mb-1">Pre-washed Softness</h4>
                  <p className="text-xs text-muted-foreground">Soft straight from the packaging.</p>
                </div>
                <div className="pt-2">
                  <h4 className="font-display text-xl text-foreground font-medium mb-1">Zero Plastic Policy</h4>
                  <p className="text-xs text-muted-foreground">Packed in reusable organic cotton pouches.</p>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center text-xs font-semibold uppercase tracking-[0.2em] border-b border-charcoal pb-1 hover:text-flax-gold hover:border-flax-gold transition duration-300"
                >
                  Our Weaving Process &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories - Exhibition Style List & Grid */}
      <section className="border-t border-border bg-alabaster py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-baseline justify-between mb-12 lg:mb-16">
            <div>
              <p className="eyebrow text-flax-gold mb-3 font-semibold">The Catalogue</p>
              <h2 className="font-display text-3xl lg:text-5xl max-w-xl leading-tight">
                A quieter wardrobe for the home.
              </h2>
            </div>
            <Link
              to="/shop"
              className="mt-4 md:mt-0 eyebrow items-center hover:text-flax-gold inline-flex group transition duration-300"
            >
              View All Collection <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {CATEGORIES.slice(0, 6).map((cat, index) => (
              <Link
                key={cat.slug}
                to="/shop/$category"
                params={{ category: cat.slug }}
                className="group block relative"
              >
                {/* Image card with premium border overlay */}
                <div className="aspect-[4/5] bg-beige overflow-hidden mb-6 relative shadow-sm group-hover:shadow-md transition-all duration-700">
                  <img
                    src={CATEGORY_IMAGES[cat.slug]}
                    alt={cat.label}
                    className="w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-charcoal/5 group-hover:bg-charcoal/0 transition-colors duration-500" />
                </div>
                
                {/* Details */}
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm text-flax-gold font-light tracking-widest">
                    0{index + 1}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-2xl tracking-wide group-hover:text-flax-gold transition-colors duration-300">
                        {cat.label}
                      </h3>
                      <ArrowRight className="h-4 w-4 text-muted-foreground/60 transition-transform group-hover:translate-x-2 duration-300" />
                    </div>
                    <p className="text-xs text-muted-foreground/80 mt-1">{cat.blurb}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bundle teaser */}
      <section className="bg-oatmeal relative overflow-hidden">
        <div className="absolute right-[-10%] top-[-10%] w-96 h-96 rounded-full bg-beige/40 blur-3xl pointer-events-none" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1 space-y-6">
            <div className="flex items-center gap-2">
              <span className="h-[1px] w-6 bg-flax-gold" />
              <p className="eyebrow text-flax-gold font-semibold tracking-widest">Save 20% on Curated Bundles</p>
            </div>
            <h2 className="font-display text-4xl lg:text-6xl leading-tight">
              Three pieces. One softer price. A table that belongs together.
            </h2>
            <p className="text-base text-muted-foreground max-w-md leading-relaxed">
              Compose cloth napkins, a runner, and tea towels in one go. The more you add, the deeper the discount — up to 20% off when you build a four-piece custom set.
            </p>
            <div className="pt-4">
              <Link
                to="/bundle-builder"
                className="inline-flex items-center bg-charcoal text-alabaster px-8 py-4 eyebrow hover:bg-flax-gold hover:text-charcoal transition duration-300 shadow-md"
              >
                Start Building <ArrowRight className="ml-2 h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2 aspect-[4/5] lg:aspect-[5/6] overflow-hidden bg-beige shadow-lg">
            <img
              src={table}
              alt="A bundled table setting in linen and clay"
              className="w-full h-full object-cover hover:scale-103 transition duration-[1.5s]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Styled at home */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center mb-16 space-y-3">
          <p className="eyebrow text-flax-gold font-semibold tracking-widest">Styled at home</p>
          <h2 className="font-display text-3xl lg:text-5xl">In rooms much like yours.</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { img: cushions, label: "01 / Fringed Cushions in Sage Dust" },
            { img: napkins, label: "02 / Clay Napkins Set of Four" },
            { img: teatowels, label: "03 / Organic Slub Tea Towel Details" },
            { img: table, label: "04 / Oatmeal Runner & Table Setting" }
          ].map((item, i) => (
            <div
              key={i}
              className={`group overflow-hidden bg-beige relative shadow-sm hover:shadow-md transition-all duration-500 ${
                i % 2 === 1 ? "asymmetric-item-2" : "asymmetric-item-1"
              }`}
            >
              <div className="aspect-square overflow-hidden w-full relative">
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-103"
                  loading="lazy"
                />
                
                <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div className="text-alabaster transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="font-sans text-[11px] uppercase tracking-widest text-flax-gold font-semibold">Linen Detail</p>
                    <h4 className="font-display text-lg mt-1">{item.label}</h4>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Journal preview */}
      <section className="bg-alabaster border-y border-border py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-baseline justify-between mb-12 lg:mb-16">
            <div>
              <p className="eyebrow text-flax-gold mb-3 font-semibold">From the Journal</p>
              <h2 className="font-display text-3xl lg:text-5xl max-w-xl leading-tight">
                Notes on slow living, table styling, and the cloth that lasts.
              </h2>
            </div>
            <Link
              to="/journal"
              className="mt-4 md:mt-0 eyebrow items-center hover:text-flax-gold inline-flex group transition duration-300"
            >
              Read All Journal <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {POSTS.slice(0, 3).map((post) => (
              <Link key={post.slug} to="/journal/$slug" params={{ slug: post.slug }} className="group block space-y-4">
                <div className="aspect-[4/3] overflow-hidden bg-beige shadow-sm group-hover:shadow-md transition-all duration-500">
                  <img
                    src={post.cover}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-102"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="eyebrow text-muted-foreground/60 text-[10px] tracking-[0.2em] mb-2">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="font-display text-xl lg:text-2xl leading-tight group-hover:text-flax-gold transition-colors duration-300">
                    {post.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter band */}
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32 text-center space-y-6">
          <p className="eyebrow text-flax-gold font-semibold tracking-widest">Subscribe</p>
          <h2 className="font-display text-4xl lg:text-6xl leading-tight">
            Letters worth opening, <br className="hidden sm:inline" />
            <span className="italic font-light">ten percent</span> off your first order.
          </h2>
          <p className="text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Quiet updates on new arrivals, seasonal styling, and the occasional behind-the-scenes from our studio. We never spam.
          </p>
          <div className="max-w-md mx-auto pt-4">
            <NewsletterForm source="homepage" />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
