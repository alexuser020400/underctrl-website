import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/button-link";

export async function SiteFooter() {
  const t = await getTranslations("nav");
  const tf = await getTranslations("footer");
  const year = new Date().getFullYear();

  const companyLinks = [
    { label: t("services"), href: "/services" },
    { label: t("portfolio"), href: "/portfolio" },
    { label: t("about"), href: "/about" },
    { label: t("contact"), href: "/contact" },
  ];

  return (
    <footer
      id="site-footer"
      className="relative z-10 border-t border-white/10 bg-[var(--surface)]"
    >
      <div className="site-container py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)]"
              aria-label="Under Ctrl homepage"
            >
              <Image
                src="/logo-icon.png"
                alt=""
                width={386}
                height={254}
                className="h-7 w-auto"
              />
              <span className="display-font text-lg font-bold tracking-[-0.05em]">
                Under Ctrl
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-[0.95rem] leading-7 text-[var(--foreground-secondary)]">
              {tf("tagline")}
            </p>

            <div className="mt-6">
              <ButtonLink href="/contact">{t("startProject")}</ButtonLink>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-[var(--foreground-muted)]">
              {tf("company")}
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[0.95rem] text-[var(--foreground-secondary)] transition-colors hover:text-[var(--lime)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-[var(--foreground-muted)]">
              {tf("contact")}
            </h2>
            <ul className="mt-5 flex flex-col gap-4">
              <li>
                <a
                  href="mailto:hello@underctrl.gr"
                  className="group flex items-center gap-2.5 text-[0.95rem] text-[var(--foreground-secondary)] transition-colors hover:text-[var(--lime)]"
                >
                  <Mail
                    aria-hidden="true"
                    size={16}
                    className="shrink-0 text-[var(--foreground-muted)] transition-colors group-hover:text-[var(--lime)]"
                  />
                  hello@underctrl.gr
                </a>
              </li>
              <li>
                <a
                  href="tel:+306980381771"
                  className="group flex items-center gap-2.5 text-[0.95rem] text-[var(--foreground-secondary)] transition-colors hover:text-[var(--lime)]"
                >
                  <Phone
                    aria-hidden="true"
                    size={16}
                    className="shrink-0 text-[var(--foreground-muted)] transition-colors group-hover:text-[var(--lime)]"
                  />
                  +30 698 038 1771
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-center gap-4 border-t border-white/[0.08] pt-8 text-sm text-[var(--foreground-muted)] sm:flex-row sm:justify-between">
          <p>
            &copy; {year} Under Ctrl. {tf("rights")}
          </p>
          <Link
            href="/privacy"
            className="transition-colors hover:text-[var(--foreground)]"
          >
            {tf("privacyPolicy")}
          </Link>
        </div>

        <p className="mt-6 text-center text-xs text-[var(--foreground-muted)]">
          {tf("madeWith")}
        </p>
      </div>
    </footer>
  );
}
