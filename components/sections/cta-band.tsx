import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";

export function CtaBand() {
  if (!site.ctaBand) return null;
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-12 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xl font-semibold">{site.ctaBand.text}</p>
        <Link href={site.hero.cta.href} className={buttonVariants({ variant: "secondary", size: "lg" })}>
          {site.hero.cta.label}
        </Link>
      </div>
    </section>
  );
}
