import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { EnquiryForm } from "@/components/contact/enquiry-form";

afterEach(() => vi.unstubAllGlobals());

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Name"), "Ana Cruz");
  await user.type(screen.getByLabelText("Email"), "ana@example.com");
  await user.type(screen.getByLabelText("Message"), "Two divers, arriving in May.");
}

it("shows errors under name, email and message when sent empty", async () => {
  const user = userEvent.setup();
  render(<EnquiryForm />);
  await user.click(screen.getByRole("button", { name: "Send enquiry" }));
  expect(screen.getByLabelText("Name")).toHaveAttribute("aria-invalid", "true");
  expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
  expect(screen.getByLabelText("Message")).toHaveAttribute("aria-invalid", "true");
});

it("shows a demo-mode message when no endpoint is set", async () => {
  const user = userEvent.setup();
  render(<EnquiryForm />);
  await fillValid(user);
  await user.click(screen.getByRole("button", { name: "Send enquiry" }));
  expect(await screen.findByText("Demo mode: your message was not sent. Add your form endpoint in content/site.ts.")).toBeInTheDocument();
});

it("shows an error and keeps the message when the endpoint fails", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 500 })));
  const user = userEvent.setup();
  render(<EnquiryForm endpoint="https://x.test" />);
  await fillValid(user);
  await user.click(screen.getByRole("button", { name: "Send enquiry" }));
  expect(await screen.findByText(/could not send your message/i)).toBeInTheDocument();
  expect(screen.getByLabelText("Message")).toHaveValue("Two divers, arriving in May.");
});
