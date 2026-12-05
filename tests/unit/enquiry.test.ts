import { afterEach, describe, expect, it, vi } from "vitest";
import { enquirySchema, submitEnquiry } from "@/lib/enquiry";

const valid = { name: "Ana", email: "ana@example.com", divers: 2, message: "Hello, two divers in May." };

afterEach(() => vi.unstubAllGlobals());

describe("submitEnquiry", () => {
  it("returns demo mode and never calls fetch when no endpoint is set", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    expect(await submitEnquiry(valid)).toEqual({ ok: true, demo: true });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("posts JSON to the endpoint and reports success", async () => {
    const fetchSpy = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchSpy);
    expect(await submitEnquiry(valid, { endpoint: "https://x.test" })).toEqual({ ok: true, demo: false });
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe("https://x.test");
    expect(JSON.parse(init.body)).toMatchObject(valid);
  });

  it("reports an error when the endpoint fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 500 })));
    const result = await submitEnquiry(valid, { endpoint: "https://x.test" });
    expect(result.ok).toBe(false);
  });

  it("reports an error when the network is down", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
    expect((await submitEnquiry(valid, { endpoint: "https://x.test" })).ok).toBe(false);
  });
});

describe("enquirySchema", () => {
  it("rejects a message under 10 characters", () => {
    expect(enquirySchema.safeParse({ ...valid, message: "hi" }).success).toBe(false);
  });
  it("rejects more than 20 divers", () => {
    expect(enquirySchema.safeParse({ ...valid, divers: 21 }).success).toBe(false);
  });
  it("rejects a course slug that is not in the content", () => {
    expect(enquirySchema.safeParse({ ...valid, courseSlug: "made-up" }).success).toBe(false);
  });
});
