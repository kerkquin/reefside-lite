import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe("#1 basePath: images follow the subfolder", () => {
  it("asset() prefixes NEXT_PUBLIC_BASE_PATH", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/dive");
    const { asset } = await import("@/lib/asset");
    expect(asset("/images/hero.svg")).toBe("/dive/images/hero.svg");
  });
  it("asset() leaves paths alone with no base path", async () => {
    const { asset } = await import("@/lib/asset");
    expect(asset("/images/hero.svg")).toBe("/images/hero.svg");
  });
  it("asset() leaves full URLs alone", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/dive");
    const { asset } = await import("@/lib/asset");
    expect(asset("https://cdn.example/x.jpg")).toBe("https://cdn.example/x.jpg");
  });
  it("site cards use the prefixed image path", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/dive");
    const { SiteCard } = await import("@/components/cards/site-card");
    const { site } = await import("@/content/site");
    const { container } = render(<SiteCard diveSite={site.diveSites[0]} />);
    expect(container.querySelector("img")?.getAttribute("src")).toBe(`/dive${site.diveSites[0].image}`);
  });
});

describe("#2 content mistakes stop the build", () => {
  it("defineSite throws and names the bad field", async () => {
    const { defineSite } = await import("@/content/schema");
    const { site } = await import("@/content/site");
    expect(() => defineSite({ ...site, brand: { ...site.brand, email: "not-an-email" } })).toThrow(/brand\.email|email/);
  });
});

describe("#4 Web3Forms access key", () => {
  it("adds access_key to the body when set", async () => {
    const fetchSpy = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchSpy);
    const { submitEnquiry } = await import("@/lib/enquiry");
    await submitEnquiry({ name: "Ana", email: "a@b.co", divers: 1, message: "Hello there friends" }, { endpoint: "https://api.web3forms.com/submit", accessKey: "KEY123" });
    expect(JSON.parse(fetchSpy.mock.calls[0][1].body).access_key).toBe("KEY123");
  });
});

describe("#5 visitor copy comes from content", () => {
  it("why-us renders the points it is given and hides when there are none", async () => {
    const { WhyUs } = await import("@/components/sections/why-us");
    const { rerender, container } = render(<WhyUs whyUs={{ title: "Why us", points: [{ title: "Custom point", text: "From content" }] }} />);
    expect(screen.getByText("Custom point")).toBeInTheDocument();
    rerender(<WhyUs whyUs={undefined} />);
    expect(container).toBeEmptyDOMElement();
  });
});
