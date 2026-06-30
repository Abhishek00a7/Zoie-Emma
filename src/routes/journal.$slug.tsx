import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { getPost, POSTS } from "@/content/journal";

export const Route = createFileRoute("/journal/$slug")({
  beforeLoad: ({ params }) => {
    if (!getPost(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) return { meta: [{ title: "Journal · Zoie & Emma" }] };
    return {
      meta: [
        { title: `${post.title} · Zoie & Emma Journal` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:image", content: post.cover },
        { property: "og:type", content: "article" },
        { name: "twitter:image", content: post.cover },
      ],
    };
  },
  component: JournalPost,
});

function JournalPost() {
  const { slug } = Route.useParams();
  const post = getPost(slug)!;
  const more = POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <Link to="/journal" className="eyebrow text-muted-foreground hover:text-foreground">← Journal</Link>
        <p className="eyebrow text-muted-foreground mt-8 mb-3">{post.category} · {post.date} · {post.readTime}</p>
        <h1 className="font-display text-4xl lg:text-6xl leading-tight mb-8">{post.title}</h1>
        <div className="aspect-[16/10] overflow-hidden bg-beige mb-10">
          <img src={post.cover} alt={post.title} className="w-full h-full object-cover" />
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-foreground/90">
          {post.body.map((para, i) => <p key={i}>{para}</p>)}
        </div>
      </article>

      <section className="border-t border-border bg-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <p className="eyebrow text-muted-foreground mb-8">Keep reading</p>
          <div className="grid md:grid-cols-2 gap-10">
            {more.map((p) => (
              <Link key={p.slug} to="/journal/$slug" params={{ slug: p.slug }} className="group block">
                <div className="aspect-[4/3] overflow-hidden bg-beige mb-4">
                  <img src={p.cover} alt={p.title} className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]" loading="lazy" />
                </div>
                <h3 className="font-display text-2xl">{p.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}