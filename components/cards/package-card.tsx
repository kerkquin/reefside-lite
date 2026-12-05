import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Package } from "@/content/schema";
import { formatPrice } from "@/lib/format";

export function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="break-words text-lg"><h3>{pkg.name}</h3></CardTitle>
        <CardDescription>{pkg.nights} nights · {pkg.dives} dives</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {pkg.includes.map((i) => <li key={i}>{i}</li>)}
        </ul>
      </CardContent>
      <CardFooter className="mt-auto text-lg font-semibold text-primary">{formatPrice(pkg.priceUsd)}</CardFooter>
    </Card>
  );
}
