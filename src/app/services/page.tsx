import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { ServicesHero } from "@/components/services/services-hero";
import { ServiceDetailList } from "@/components/services/service-detail-list";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites, booking, automation, analytics, Google Business, social content and AI-assisted workflows — explained in plain business terms.",
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <ServicesHero />
        <ServiceDetailList />
      </main>
    </>
  );
}
