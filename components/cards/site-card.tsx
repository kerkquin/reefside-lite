import { asset } from "@/lib/asset";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DiveSite } from "@/content/schema";

export function SiteCard({ diveSite }: { diveSite: DiveSite }) {
  return (
    <Card className="h-full overflow-hidden pt-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(diveSite.image)} alt="" className="aspect-[3/2] w-full object-cover" loading="lazy" />
      <CardHeader>
        <CardTitle className="break-words text-lg"><h3>{diveSite.name}</h3></CardTitle>
        <p className="text-sm text-muted-foreground">{diveSite.depthM} · {diveSite.levelNeeded}</p>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {diveSite.highlights.map((h) => <Badge key={h} variant="outline">{h}</Badge>)}
      </CardContent>
    </Card>
  );
}
