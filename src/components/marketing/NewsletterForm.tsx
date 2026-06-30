import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

export function NewsletterForm({ source = "site" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    setBusy(true);
    await new Promise((r) => setTimeout(r, 350));
    setBusy(false);
    setEmail("");
    toast.success("Welcome to the table", {
      description: "Your 10% off code: HEARTH10. Check your inbox for letters from us.",
    });
    console.info("newsletter signup", { email, source });
  };

  return (
    <form onSubmit={submit} className="flex items-center border-b border-charcoal/40 focus-within:border-charcoal transition">
      <input
        type="email"
        required
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
      />
      <button type="submit" disabled={busy} className="px-2 py-3 hover:text-muted-foreground" aria-label="Subscribe">
        <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
      </button>
    </form>
  );
}