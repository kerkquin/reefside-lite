import { expect, it } from "vitest";
import { formatPrice } from "@/lib/format";

it("formats a dollar price", () => expect(formatPrice(450)).toBe("$450"));
it("shows Ask us when there is no price", () => expect(formatPrice(undefined)).toBe("Ask us"));
