import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  const { brand } = site;
  return (
    <footer className="mt-auto border-t bg-muted/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-semibold text-primary">{brand.logoText}</p>
          <p className="mt-2 text-sm text-muted-foreground">{brand.tagline}</p>
        </div>
        <address className="text-sm not-italic text-muted-foreground">
          <p>{brand.address}</p>
          <p className="mt-2">
            <a href={`mailto:${brand.email}`} className="underline-offset-4 hover:underline">{brand.email}</a>
          </p>
          <p>
            <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className="underline-offset-4 hover:underline">{brand.phone}</a>
          </p>
        </address>
        <div className="text-sm">
          {brand.socials.length > 0 && (
            <ul className="flex flex-wrap gap-4">
              {brand.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="underline-offset-4 hover:underline" rel="noopener noreferrer" target="_blank">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <Link href={site.hero.cta.href} className="mt-4 inline-block font-medium text-primary underline-offset-4 hover:underline">
            {site.hero.cta.label}
          </Link>
        </div>
      </div>
      <p className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {brand.name}
      </p>
    </footer>
  );
}
