export function EmptyState({ title = "No products yet", body }: { title?: string; body?: string }) {
  return (
    <div className="border border-dashed border-border py-24 px-6 text-center bg-alabaster">
      <p className="eyebrow text-muted-foreground mb-3">The shelf is bare</p>
      <h3 className="font-display text-3xl mb-3">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-md mx-auto">
        {body ?? "Add your first product through the chat — tell us the title, price, category, and a short description."}
      </p>
    </div>
  );
}