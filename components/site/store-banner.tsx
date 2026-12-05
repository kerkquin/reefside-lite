import type { Site } from "@/content/schema";

// Shown only on the template's own demo. Leave `store: {}` in content/site.ts
// (or leave `url` empty) and this banner disappears.
export function StoreBanner({ store }: { store: Site["store"] }) {
  if (!store.url) return null;
  return (
    <aside aria-label="Template demo" className="bg-foreground px-4 py-2 text-center text-sm text-background">
      This is a demo of the Reefside website template.{" "}
      <a href={store.url} className="font-semibold underline underline-offset-4">
        {store.label ?? "Get the template"}
      </a>
    </aside>
  );
}
