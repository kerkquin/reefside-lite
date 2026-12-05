"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/content/site";
import { enquirySchema, submitEnquiry, type EnquiryResult } from "@/lib/enquiry";
import { DEMO_MESSAGE, ERROR_CLASS, NOTE_CLASS } from "./messages";

type Errors = Partial<Record<"name" | "email" | "dates" | "divers" | "courseSlug" | "message", string>>;


export function EnquiryForm({
  endpoint = site.form.endpoint,
  accessKey = site.form.accessKey,
}: {
  endpoint?: string;
  accessKey?: string;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<EnquiryResult | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const parsed = enquirySchema.safeParse({
      ...raw,
      dates: raw.dates || undefined,
      courseSlug: raw.courseSlug || undefined,
    });
    setResult(null);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setPending(true);
    const res = await submitEnquiry(parsed.data, { endpoint, accessKey });
    setPending(false);
    setResult(res);
    if (res.ok && !res.demo) form.reset();
  }

  const fieldProps = (name: keyof Errors) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <FieldGroup>
        <Field data-invalid={!!errors.name || undefined}>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input {...fieldProps("name")} autoComplete="name" />
          <FieldError id="name-error">{errors.name}</FieldError>
        </Field>
        <Field data-invalid={!!errors.email || undefined}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input {...fieldProps("email")} type="email" autoComplete="email" />
          <FieldError id="email-error">{errors.email}</FieldError>
        </Field>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="dates">Dates (optional)</FieldLabel>
            <Input {...fieldProps("dates")} placeholder="e.g. 12-18 May" />
          </Field>
          <Field data-invalid={!!errors.divers || undefined}>
            <FieldLabel htmlFor="divers">Number of divers</FieldLabel>
            <Input {...fieldProps("divers")} type="number" min={1} max={20} defaultValue={1} />
            <FieldError id="divers-error">{errors.divers}</FieldError>
          </Field>
        </div>
        <Field data-invalid={!!errors.courseSlug || undefined}>
          <FieldLabel htmlFor="courseSlug">Course (optional)</FieldLabel>
          <select
            {...fieldProps("courseSlug")}
            defaultValue=""
            className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none dark:bg-input/30"
          >
            <option value="">{site.form.noCourseLabel}</option>
            {site.courses.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
          <FieldError id="courseSlug-error">{errors.courseSlug}</FieldError>
        </Field>
        <Field data-invalid={!!errors.message || undefined}>
          <FieldLabel htmlFor="message">Message</FieldLabel>
          <Textarea {...fieldProps("message")} rows={5} />
          <FieldError id="message-error">{errors.message}</FieldError>
        </Field>
      </FieldGroup>
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Sending..." : "Send enquiry"}
      </Button>
      <div aria-live="polite" className="text-sm">
        {result?.ok && result.demo && <p className={NOTE_CLASS}>{DEMO_MESSAGE}</p>}
        {result?.ok && !result.demo && <p className={NOTE_CLASS}>{site.form.successMessage}</p>}
        {result && !result.ok && <p className={ERROR_CLASS}>{result.error}</p>}
      </div>
    </form>
  );
}
