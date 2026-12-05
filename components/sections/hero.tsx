import { asset } from "@/lib/asset";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";

export function Hero() {
  const { hero } = site;
  return (
    <section className="relative isolate overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(hero.image)} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/50 to-black/70" />
      <div className="mx-auto max-w-6xl px-4 py-24 text-white sm:py-32">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight break-words sm:text-6xl">{hero.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-white/85">{hero.subtitle}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={hero.cta.href} className={buttonVariants({ size: "lg" })}>{hero.cta.label}</Link>
          <Link href="/courses/" className={buttonVariants({ size: "lg", variant: "outline", className: "border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white" })}>
            See courses
          </Link>
        </div>
      </div>
    </section>
  );
}
