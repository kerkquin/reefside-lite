import type { Metadata } from "next";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { PageHeader } from "@/components/sections/page-header";
import { site } from "@/content/site";

export const metadata: Metadata = { title: site.pages.contact.title, description: site.pages.contact.description };

export default function ContactPage() {
  const { brand } = site;
  return (
    <>
      <PageHeader title={site.pages.contact.title} intro={site.pages.contact.intro} />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-[2fr_1fr]">
        <EnquiryForm />
        <aside className="space-y-3 text-sm">
          <h2 className="text-lg font-semibold">Other ways to reach us</h2>
          <p><a className="underline-offset-4 hover:underline" href={`mailto:${brand.email}`}>{brand.email}</a></p>
          <p><a className="underline-offset-4 hover:underline" href={`tel:${brand.phone.replace(/\s/g, "")}`}>{brand.phone}</a></p>
          {brand.whatsapp && <p>WhatsApp: {brand.whatsapp}</p>}
          <p className="text-muted-foreground">{brand.address}</p>
          {brand.mapUrl && <p><a className="text-primary underline-offset-4 hover:underline" href={brand.mapUrl}>Open map</a></p>}
        </aside>
      </div>
    </>
  );
}
