import { z } from "zod";
import { site } from "@/content/site";

const courseSlugs = site.courses.map((c) => c.slug);

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Please enter a valid email."),
  dates: z.string().trim().optional(),
  divers: z.coerce.number().int().min(1, "At least 1 diver.").max(20, "For more than 20 divers, email us."),
  courseSlug: z
    .string()
    .optional()
    .refine((v) => !v || courseSlugs.includes(v), "Pick a course from the list."),
  message: z.string().trim().min(10, "Tell us a little more (10 characters or more).").max(2000, "Please keep it under 2000 characters."),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryResult = { ok: true; demo: boolean } | { ok: false; error: string };

const FAIL = "We could not send your message. Please try again, or email us directly.";

export async function submitEnquiry(
  data: Enquiry,
  form: { endpoint?: string; accessKey?: string } = {},
): Promise<EnquiryResult> {
  const { endpoint, accessKey } = form;
  if (!endpoint) return { ok: true, demo: true };
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(accessKey ? { ...data, access_key: accessKey } : data),
    });
    return res.ok ? { ok: true, demo: false } : { ok: false, error: FAIL };
  } catch {
    return { ok: false, error: FAIL };
  }
}
