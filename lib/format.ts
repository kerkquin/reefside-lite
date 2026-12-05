export function formatPrice(usd: number | undefined): string {
  return usd === undefined ? "Ask us" : `$${usd.toLocaleString("en-US")}`;
}
