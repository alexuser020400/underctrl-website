import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { MobileMenu } from "@/components/layout/mobile-menu";

const navigation = [
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Showcase", href: "#showcase" },
  { label: "About", href: "#about" },
];

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="site-container flex h-20 items-center justify-between sm:h-24">
        <Link
          href="/"
          className="group inline-flex flex-col leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)]"
          aria-label="APNEXIO homepage"
        >
          <span className="display-font text-xl font-bold tracking-[-0.05em]">
            APNEXIO
          </span>

          <span className="mt-1 text-[0.58rem] font-semibold tracking-[0.28em] text-[var(--foreground-secondary)]">
            DIGITAL HUB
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
  <button
    type="button"
    aria-label="Change language"
    className="hidden min-h-11 rounded-full px-3 text-xs font-semibold tracking-[0.12em] text-[var(--foreground-secondary)] transition-colors hover:text-white sm:inline-flex sm:items-center"
  >
    EN / EL
  </button>

  <div className="hidden sm:block">
    <ButtonLink href="#contact">Start a project</ButtonLink>
  </div>

  <MobileMenu />
</div>
      </div>
    </header>
  );
}