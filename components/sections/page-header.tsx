export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="border-b bg-accent/50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-3xl font-semibold tracking-tight break-words sm:text-4xl">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-foreground/80">{intro}</p>}
      </div>
    </div>
  );
}
