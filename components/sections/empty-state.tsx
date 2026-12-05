import Link from "next/link";

export function EmptyState() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <p className="text-muted-foreground">
        <Link href="/contact/" className="font-medium text-primary underline-offset-4 hover:underline">Contact us</Link>{" "}
        for details.
      </p>
    </div>
  );
}
