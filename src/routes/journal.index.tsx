import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { POSTS } from "@/content/journal";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      { title: "Journal · Zoie & Emma" },
      { name: "description", content: "Slow living notes, table styling ideas, and care for the cloth that lasts." },
      { property: "og:title", content: "Journal · Zoie & Emma" },
      { property: "og:description", content: "Slow living notes and table styling ideas." },
    ],
  }),
  component: JournalIndex,
});

function JournalIndex() {
  const [featured, ...rest] = POSTS;
  return (
    <SiteLayout>
      <section className="border-b border-border bg-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center">
          <p className="eyebrow text-muted-foreground mb-3">Journal</p>
          <h1 className="font-display text-4xl lg:text-6xl mb-4">Notes on a slower home.</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">Styling, care, and the small rituals that make a room feel held.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {featured && (
          <Link to="/journal/$slug" params={{ slug: featured.slug }} className="group block mb-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="aspect-[4/3] overflow-hidden bg-beige">
              <img src={featured.cover} alt={featured.title} className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]" loading="lazy" />
            </div>
            <div>
              <p className="eyebrow text-muted-foreground mb-3">{featured.category} · {featured.readTime}</p>
              <h2 className="font-display text-3xl lg:text-5xl leading-tight mb-4">{featured.title}</h2>
              <p className="text-muted-foreground mb-4">{featured.excerpt}</p>
              <span className="eyebrow underline underline-offset-4">Read the piece</span>
            </div>
          </Link>
        )}

        <div className="grid md:grid-cols-2 gap-10">
          {rest.map((post) => (
            <Link key={post.slug} to="/journal/$slug" params={{ slug: post.slug }} className="group block">
              <div className="aspect-[4/3] overflow-hidden bg-beige mb-5">
                <img src={post.cover} alt={post.title} className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]" loading="lazy" />
              </div>
              <p className="eyebrow text-muted-foreground mb-2">{post.category} · {post.readTime}</p>
              <h3 className="font-display text-2xl leading-tight">{post.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}