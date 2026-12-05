import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { StoreBanner } from "@/components/site/store-banner";

it("links to the store when a store URL is set", () => {
  render(<StoreBanner store={{ url: "https://payhip.com/b/abc", label: "Get the full template" }} />);
  expect(screen.getByRole("link", { name: "Get the full template" })).toHaveAttribute("href", "https://payhip.com/b/abc");
});

it("renders nothing for a real business site with no store URL", () => {
  const { container } = render(<StoreBanner store={{}} />);
  expect(container).toBeEmptyDOMElement();
});

it("sits inside its own labelled landmark so screen readers can find or skip it", () => {
  render(<StoreBanner store={{ url: "https://payhip.com/b/abc" }} />);
  expect(screen.getByRole("complementary", { name: "Template demo" })).toBeInTheDocument();
});
