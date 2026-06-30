import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import cushions from "@/assets/lifestyle-cushions.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About · Zoie & Emma" },
      { name: "description", content: "Two sisters, one workshop, and a stubborn belief in cloth that outlasts the trend." },
      { property: "og:title", content: "About · Zoie & Emma" },
      { property: "og:description", content: "Two sisters, one workshop, slow-made linen." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      {/* Editorial Header */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32 text-center space-y-6">
        <div className="flex items-center justify-center gap-2">
          <span className="h-[1px] w-6 bg-flax-gold" />
          <p className="eyebrow text-flax-gold font-semibold tracking-widest">Our story</p>
          <span className="h-[1px] w-6 bg-flax-gold" />
        </div>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7.5xl leading-[1.1] tracking-tight">
          A studio for the cloth <br />
          that <span className="italic font-light">lasts</span>.
        </h1>
        <div className="h-[1px] w-24 bg-border mx-auto my-8" />
        <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-light">
          Zoie &amp; Emma began in a small attic studio with a single bolt of linen, two pairs of scissors, and an argument about napkin hems. Today we make a tight, considered collection of cushion covers, napkins, tea towels, and table linen — slowly, in small batches, with weavers we know by name.
        </p>
      </section>

      {/* Split Story Block */}
      <section className="bg-alabaster border-y border-border py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-6 aspect-[4/5] overflow-hidden bg-beige shadow-md">
            <img src={cushions} alt="The studio workspace with linen cushions" className="w-full h-full object-cover hover:scale-103 transition duration-[1.5s]" loading="lazy" />
          </div>
          <div className="lg:col-span-6 space-y-8 text-base text-muted-foreground leading-relaxed">
            <div className="space-y-4">
              <h2 className="font-display text-3xl lg:text-4.5xl text-foreground leading-tight">The beauty of slowing down.</h2>
              <p>We choose European flax linen and organic cotton because they age beautifully — softer with every wash, never disposable. Flax requires no irrigation and minimal pesticides, making it one of the most sustainable fibers on earth.</p>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-display text-2xl text-foreground">Honest craftsmanship.</h3>
              <p>We design fewer pieces, in deeper colourways, so the things you bring home stay there. We finish every cushion cover with a hidden invisible zip and a tagless interior, because a label inside a pillow has never improved a single room.</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-2xl text-foreground">Direct connection.</h3>
              <p>By bypassing traditional retail markups and working directly with family-run mills, we are able to pay fair wages to our weavers and seamstresses while offering museum-grade linen at a softer price. We write to you only when there is something worth saying.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center mb-16 space-y-3">
          <p className="eyebrow text-flax-gold font-semibold tracking-widest">Our Values</p>
          <h2 className="font-display text-3xl lg:text-5xl">Grounded in sustainability.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div className="space-y-4 border-t border-border pt-6">
            <span className="font-display text-flax-gold text-2xl font-light">01 / Certified Sourcing</span>
            <h3 className="font-display text-2xl">Traceable Flax</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every thread of our linen is sourced from certified French and Belgian growers. It is Oeko-Tex certified, ensuring no harmful chemicals touch the fabric or your home.
            </p>
          </div>
          <div className="space-y-4 border-t border-border pt-6">
            <span className="font-display text-flax-gold text-2xl font-light">02 / Mindful Production</span>
            <h3 className="font-display text-2xl">Artisanal Looming</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We work with generational weavers who loom our fabrics in small batches. This traditional speed minimizes wastage and ensures unmatched weave consistency.
            </p>
          </div>
          <div className="space-y-4 border-t border-border pt-6">
            <span className="font-display text-flax-gold text-2xl font-light">03 / Ethical Wages</span>
            <h3 className="font-display text-2xl">Fair Compensation</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We believe in sustainable livelihoods. Our weavers and tailors receive wages above local industry averages, along with fully subsidized healthcare and safety support.
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}