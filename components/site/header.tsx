import Link from "next/link";
import { site } from "@/content/site";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const navItems: { label: string; href: string }[] = ([
  { label: "Courses", href: "/courses/" },
  { label: "Dive sites", href: "/dive-sites/" },
  { label: "Stay", href: "/stay/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "About", href: "/about/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact", href: "/contact/" },
] as const).filter((i) => ["/courses/", "/contact/"].includes(i.href));

export function Header({ items = navItems }: { items?: typeof navItems }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="min-w-0 text-lg font-semibold tracking-tight text-primary">
          {site.brand.logoText}
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href={site.hero.cta.href} className={cn(buttonVariants(), "hidden sm:inline-flex")}>
            {site.hero.cta.label}
          </Link>
          <MobileNav items={items} />
        </div>
      </div>
    </header>
  );
}
