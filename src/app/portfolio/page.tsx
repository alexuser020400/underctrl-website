import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { PortfolioEmptyState } from "@/components/portfolio/portfolio-empty-state";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Under Ctrl's portfolio — real client work and interactive demos will appear here as they're delivered.",
};

export default function PortfolioPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <PortfolioEmptyState />
      </main>
    </>
  );
}
