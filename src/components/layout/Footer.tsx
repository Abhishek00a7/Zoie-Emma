import { Link } from "@tanstack/react-router";
import { NewsletterForm } from "@/components/marketing/NewsletterForm";
import { CATEGORIES } from "@/lib/categories";

export function Footer() {
  return (
    <footer className="bg-beige border-t border-border mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid gap-12 lg:grid-cols-4">
        <div className="lg:col-span-2 max-w-md">
          <p className="font-display text-3xl lg:text-4xl leading-tight mb-4">
            Ten percent off, the first time you set the table with us.
          </p>
          <p className="text-sm text-muted-foreground mb-6">
            Letters on linen, styling, and the occasional new arrival. No noise.
          </p>
          <NewsletterForm source="footer" />
        </div>

        <div>
          <p className="eyebrow text-muted-foreground mb-4">Shop</p>
          <ul className="space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to="/shop/$category" params={{ category: c.slug }} className="hover:text-muted-foreground">
                  {c.label}
                </Link>
              </li>
            ))}
            <li><Link to="/bundle-builder" className="hover:text-muted-foreground">Bundle Builder</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-muted-foreground mb-4">House</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-muted-foreground">About</Link></li>
            <li><Link to="/journal" className="hover:text-muted-foreground">Journal</Link></li>
            <li><Link to="/care-guide" className="hover:text-muted-foreground">Care Guide</Link></li>
            <li><Link to="/contact" className="hover:text-muted-foreground">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row gap-3 justify-between items-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Zoie &amp; Emma. All rights reserved.</p>
          <p>Made slowly, in small batches.</p>
        </div>
      </div>
    </footer>
  );
}