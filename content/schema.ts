import { z } from "zod";

const image = z.string().min(1);

export const courseSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  level: z.string().min(1),
  days: z.number().int().positive(),
  priceUsd: z.number().nonnegative().optional(),
  summary: z.string().min(1),
  includes: z.array(z.string()),
});

export const diveSiteSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  depthM: z.string().min(1),
  levelNeeded: z.string().min(1),
  highlights: z.array(z.string()),
  image,
});

export const roomSchema = z.object({
  name: z.string().min(1),
  sleeps: z.number().int().positive(),
  priceUsd: z.number().nonnegative().optional(),
  features: z.array(z.string()),
  image,
});

export const packageSchema = z.object({
  name: z.string().min(1),
  nights: z.number().int().positive(),
  dives: z.number().int().nonnegative(),
  priceUsd: z.number().nonnegative(),
  includes: z.array(z.string()),
});

const pageSchema = z.object({
  title: z.string().min(1),
  intro: z.string().optional(),
  description: z.string().min(20),
});

export const siteSchema = z.object({
  brand: z.object({
    name: z.string().min(1),
    tagline: z.string().min(1),
    logoText: z.string().min(1),
    email: z.email(),
    phone: z.string().min(1),
    whatsapp: z.string().optional(),
    address: z.string().min(1),
    mapUrl: z.url().optional(),
    socials: z.array(z.object({ label: z.string().min(1), href: z.url() })),
  }),
  hero: z.object({
    title: z.string().min(1),
    subtitle: z.string().min(1),
    cta: z.object({ label: z.string().min(1), href: z.string().min(1) }),
    image,
  }),
  courses: z.array(courseSchema),
  diveSites: z.array(diveSiteSchema),
  rooms: z.array(roomSchema).optional(),
  packages: z.array(packageSchema).optional(),
  gallery: z.array(z.object({ src: image, alt: z.string().min(1) })).optional(),
  about: z.object({
    story: z.string().min(1),
    team: z.array(
      z.object({ name: z.string().min(1), role: z.string().min(1), certs: z.string() }),
    ),
  }),
  faq: z.array(z.object({ q: z.string().min(1), a: z.string().min(1) })),
  form: z.object({
    endpoint: z.url().optional(),
    accessKey: z.string().optional(),
    successMessage: z.string().min(1),
    noCourseLabel: z.string().min(1),
  }),
  whyUs: z
    .object({ title: z.string().min(1), points: z.array(z.object({ title: z.string().min(1), text: z.string().min(1) })) })
    .optional(),
  ctaBand: z.object({ text: z.string().min(1) }).optional(),
  featured: z.object({
    coursesTitle: z.string().min(1),
    coursesIntro: z.string().optional(),
    sitesTitle: z.string().min(1),
    sitesIntro: z.string().optional(),
  }),
  pages: z.object({
    courses: pageSchema,
    diveSites: pageSchema,
    stay: pageSchema,
    pricing: pageSchema,
    gallery: pageSchema,
    about: pageSchema,
    faq: pageSchema,
    contact: pageSchema,
  }),
  seo: z.object({ siteUrl: z.url(), noindex: z.boolean() }),
  store: z.object({ url: z.url().optional(), label: z.string().optional() }),
});

export type Site = z.infer<typeof siteSchema>;
export type PageCopy = z.infer<typeof pageSchema>;

// Checks content/site.ts when the site builds. A mistake stops the build
// and names the field, e.g. "at brand.email".
export function defineSite(raw: Site): Site {
  const result = siteSchema.safeParse(raw);
  if (!result.success) {
    throw new Error(`content/site.ts has a mistake:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}
export type Course = z.infer<typeof courseSchema>;
export type DiveSite = z.infer<typeof diveSiteSchema>;
export type Room = z.infer<typeof roomSchema>;
export type Package = z.infer<typeof packageSchema>;
