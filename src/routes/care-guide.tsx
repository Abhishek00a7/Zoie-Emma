import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";

export const Route = createFileRoute("/care-guide")({
  head: () => ({
    meta: [
      { title: "Care Guide · Zoie & Emma" },
      { name: "description", content: "How to wash, dry, iron, and store linen so it outlives the trend." },
      { property: "og:title", content: "Care Guide · Zoie & Emma" },
      { property: "og:description", content: "Linen care that keeps cloth beautiful for years." },
    ],
  }),
  component: CarePage,
});

const SECTIONS = [
  { title: "Wash", body: "Machine wash cool, on a gentle cycle, with a pH-neutral detergent. Always close zips and turn covers inside out. Skip the fabric softener — it dulls the linen's natural lustre." },
  { title: "Dry", body: "Line dry whenever you can. Sun bleaches naturally and leaves linen with its signature soft hand. If you must tumble dry, choose low heat and remove while still slightly damp." },
  { title: "Iron", body: "Iron damp, on the reverse side, only when a moment calls for it. We prefer the lived-in crease — it's part of what makes linen beautiful." },
  { title: "Store", body: "Fold flat, store loose, and tuck a sachet of dried lavender beside. Avoid plastic bags and hangers — linen breathes best at rest." },
];

function CarePage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <p className="eyebrow text-muted-foreground mb-3 text-center">Care Guide</p>
        <h1 className="font-display text-4xl lg:text-6xl leading-tight mb-6 text-center">Looking after linen.</h1>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
          Linen rewards patience. A few small rituals will keep every piece in your house beautiful for years.
        </p>

        <div className="divide-y divide-border border-y border-border">
          {SECTIONS.map((s) => (
            <div key={s.title} className="py-10 grid grid-cols-[120px_1fr] gap-6">
              <p className="eyebrow text-muted-foreground">{s.title}</p>
              <p className="text-base leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}