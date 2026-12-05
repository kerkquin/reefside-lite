// Prefixes public file paths with the base path, so images still load when the
// site is hosted in a subfolder. Set NEXT_PUBLIC_BASE_PATH (e.g. "/dive") at build time.
export function asset(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
  return `${base}${path}`;
}
