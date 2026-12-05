import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

const routes = ["", "courses/", "contact/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.seo.siteUrl.replace(/\/$/, "");
  return routes.map((r) => ({ url: `${base}/${r}` }));
}
