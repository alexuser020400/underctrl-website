import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutHero } from "@/components/about/about-hero";
import { AboutContent } from "@/components/about/about-content";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Under Ctrl's mission, vision and principles — a digital technology studio for small and growing businesses.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <AboutHero />
        <AboutContent />
      </main>
    </>
  );
}
