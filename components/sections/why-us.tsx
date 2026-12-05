import type { Site } from "@/content/schema";
import { Section } from "./section";

export function WhyUs({ whyUs }: { whyUs?: Site["whyUs"] }) {
  if (!whyUs || whyUs.points.length === 0) return null;
  return (
    <Section title={whyUs.title} className="border-y bg-muted/40 max-w-none">
      <ul className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-3">
        {whyUs.points.map((p) => (
          <li key={p.title}>
            <h3 className="font-semibold">{p.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
