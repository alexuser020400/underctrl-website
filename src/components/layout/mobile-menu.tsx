"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/layout/language-switcher";

export function MobileMenu() {
  const t = useTranslations("nav");
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { label: t("home"), href: "/" },
    { label: t("services"), href: "/services" },
    { label: t("portfolio"), href: "/portfolio" },
    { label: t("about"), href: "/about" },
    { label: t("contact"), href: "/contact" },
  ];

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <>
      <button
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((current) => !current)}
        style={{ touchAction: "manipulation" }}
        className="relative z-[70] flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[var(--foreground)] transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)] lg:hidden"
      >
        {isOpen ? (
          <X aria-hidden="true" size={20} />
        ) : (
          <Menu aria-hidden="true" size={20} />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-[#16191c]/98 lg:hidden"
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="site-container flex min-h-screen flex-col pt-32"
            >
              <div className="flex flex-col">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.05 + index * 0.05,
                      duration: 0.35,
                    }}
                    className="border-b border-white/[0.08]"
                  >
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className="display-font flex min-h-20 items-center justify-between text-3xl font-semibold tracking-[-0.04em] transition-colors hover:text-[var(--lime)]"
                    >
                      <span>{item.label}</span>
                      <span className="text-base text-[var(--foreground-muted)]">
                        0{index + 1}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto pb-10 pt-12">
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  style={{ color: "#111315" }}
                  className="flex min-h-14 w-full items-center justify-center rounded-full bg-[var(--lime)] px-6 font-semibold text-[#111315] transition-transform active:scale-[0.98]"
                >
                  {t("startYourProject")}
                </Link>

                <div className="mt-6 flex items-center justify-between text-sm text-[var(--foreground-secondary)]">
                  <span>Under Ctrl Digital Services</span>
                  <LanguageSwitcher className="min-h-11" />
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
