import { asset } from "@/lib/asset";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Room } from "@/content/schema";
import { formatPrice } from "@/lib/format";

export function RoomCard({ room }: { room: Room }) {
  return (
    <Card className="h-full overflow-hidden pt-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(room.image)} alt="" className="aspect-[3/2] w-full object-cover" loading="lazy" />
      <CardHeader>
        <CardTitle className="break-words text-lg"><h3>{room.name}</h3></CardTitle>
        <p className="text-sm text-muted-foreground">Sleeps {room.sleeps}</p>
      </CardHeader>
      <CardContent>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {room.features.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </CardContent>
      <CardFooter className="mt-auto text-sm">
        <span className="font-semibold text-primary">{formatPrice(room.priceUsd)}</span>
        {room.priceUsd !== undefined && <span className="ml-1 text-muted-foreground">per night</span>}
      </CardFooter>
    </Card>
  );
}
