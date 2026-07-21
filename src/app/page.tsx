import { HeroSection } from "@/components/home/hero-section";
import { SiteHeader } from "@/components/layout/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <HeroSection />

        <section
          id="services"
          className="site-container flex min-h-[60vh] items-center py-28"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--lime)]">
              What comes next
            </p>

            <h2 className="display-font mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
              Running a business should not feel chaotic.
            </h2>
          </div>
        </section>
      </main>
    </>
  );
}