import { SiteCard } from "@/components/cards/site-card";
import { site } from "@/content/site";
import { Section } from "./section";

export function FeaturedSites() {
  const sites = site.diveSites.slice(0, 3);
  if (sites.length === 0) return null;
  return (
    <Section title={site.featured.sitesTitle} intro={site.featured.sitesIntro}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sites.map((s) => <SiteCard key={s.slug} diveSite={s} />)}
      </div>
    </Section>
  );
}
