import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactPageBody } from "@/components/contact/contact-page-body";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us about your business and what you need — we reply personally with practical next steps.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <ContactHero />
        <ContactPageBody />
      </main>
    </>
  );
}
