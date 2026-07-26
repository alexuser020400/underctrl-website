"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { LanguageSwitcher } from "@/components/layout/language-switcher";

export function SiteHeader() {
  const t = useTranslations("nav");
  const [isScrolled, setIsScrolled] = useState(false);

  const navigation = [
    { label: t("home"), href: "/" },
    { label: t("services"), href: "/services" },
    { label: t("portfolio"), href: "/portfolio" },
    { label: t("about"), href: "/about" },
    { label: t("contact"), href: "/contact" },
  ];

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 24);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 border-b transition-colors duration-300 ${
          isScrolled
            ? "border-white/[0.06] bg-[var(--background)]/95 sm:bg-[var(--background)]/90 sm:backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      />

      <div className="site-container flex h-20 items-center justify-between sm:h-24">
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
            priority
            className="h-7 w-auto sm:h-8"
          />

          <span className="flex flex-col leading-none">
            <span className="display-font text-xl font-bold tracking-[-0.05em]">
              Under Ctrl
            </span>

            <span className="mt-1 text-[0.58rem] font-semibold tracking-[0.28em] text-[var(--foreground-secondary)]">
              DIGITAL SERVICES
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative text-sm font-medium text-[var(--foreground-secondary)] transition-colors hover:text-[var(--foreground)] after:absolute after:-bottom-2 after:left-0 after:h-px after:w-0 after:bg-[var(--lime)] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher className="hidden min-h-11 sm:inline-flex sm:items-center" />

          <div className="hidden sm:block">
            <ButtonLink href="/contact">{t("startProject")}</ButtonLink>
          </div>

          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
