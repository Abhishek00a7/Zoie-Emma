import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · Zoie & Emma" },
      { name: "description", content: "Reach the studio — for orders, press, wholesale, or simply to say hello." },
      { property: "og:title", content: "Contact · Zoie & Emma" },
      { property: "og:description", content: "Reach the studio at Zoie & Emma." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    await new Promise((r) => setTimeout(r, 500));
    setBusy(false);
    (e.target as HTMLFormElement).reset();
    toast.success("Message received", { description: "We'll write back within two working days." });
  };

  return (
    <SiteLayout>
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-16">
        <div>
          <p className="eyebrow text-muted-foreground mb-3">Contact</p>
          <h1 className="font-display text-4xl lg:text-6xl leading-tight mb-6">Write to the studio.</h1>
          <p className="text-muted-foreground leading-relaxed mb-8">
            For orders, press, wholesale enquiries, or simply to say hello — we read every note and reply within two working days.
          </p>
          <dl className="space-y-4 text-sm">
            <div><dt className="eyebrow text-muted-foreground">Email</dt><dd>hello@zoieandemma.com</dd></div>
            <div><dt className="eyebrow text-muted-foreground">Studio</dt><dd>Open by appointment · Tues–Fri</dd></div>
            <div><dt className="eyebrow text-muted-foreground">Press &amp; Wholesale</dt><dd>press@zoieandemma.com</dd></div>
          </dl>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <input required name="name" placeholder="Your name" className="w-full bg-transparent border-b border-border py-3 text-sm outline-none focus:border-charcoal transition" />
          <input required type="email" name="email" placeholder="Your email" className="w-full bg-transparent border-b border-border py-3 text-sm outline-none focus:border-charcoal transition" />
          <input name="subject" placeholder="Subject" className="w-full bg-transparent border-b border-border py-3 text-sm outline-none focus:border-charcoal transition" />
          <textarea required name="message" placeholder="A few words" rows={6} className="w-full bg-transparent border-b border-border py-3 text-sm outline-none focus:border-charcoal transition resize-none" />
          <button type="submit" disabled={busy} className="w-full h-12 bg-charcoal text-alabaster eyebrow hover:bg-charcoal/90 transition">
            {busy ? "Sending…" : "Send Message"}
          </button>
        </form>
      </section>
    </SiteLayout>
  );
}