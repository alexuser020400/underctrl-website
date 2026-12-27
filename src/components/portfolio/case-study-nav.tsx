import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/content/projects/types";

const linkClasses =
  "group inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold transition-colors hover:text-[var(--lime)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)] sm:text-base";

export function CaseStudyNav({ next }: { next?: Project }) {
  const t = useTranslations("portfolioPage");

  return (
    <nav aria-label={t("projectNavLabel")} className="pb-20 sm:pb-24">
      <div className="site-container flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
        <Link href="/portfolio" className={linkClasses}>
          <ArrowLeft
            aria-hidden="true"
            size={18}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          {t("backToPortfolio")}
        </Link>
        {next && (
          <Link href={`/portfolio/${next.slug}`} className={linkClasses}>
            {t("nextProject", { name: next.name })}
            <ArrowRight
              aria-hidden="true"
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        )}
      </div>
    </nav>
  );
}
