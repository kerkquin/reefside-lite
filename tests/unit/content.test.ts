import { describe, expect, it } from "vitest";
import { siteSchema } from "@/content/schema";
import { site } from "@/content/site";

describe("content", () => {
  it("ships valid demo content", () => {
    expect(siteSchema.safeParse(site).success).toBe(true);
  });

  it("allows a site with no rooms, packages, gallery or prices", () => {
    const { rooms, packages, gallery, ...rest } = site;
    void rooms; void packages; void gallery;
    const lean = {
      ...rest,
      courses: site.courses.map(({ priceUsd, ...c }) => (void priceUsd, c)),
    };
    expect(siteSchema.safeParse(lean).success).toBe(true);
  });

  it("rejects a course with no name", () => {
    const broken = {
      ...site,
      courses: [{ ...site.courses[0], name: undefined }],
    };
    expect(siteSchema.safeParse(broken).success).toBe(false);
  });
});
