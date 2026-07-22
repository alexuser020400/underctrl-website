import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: ButtonLinkProps) {
  const baseClasses =
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)]";

  const variantClasses =
    variant === "primary"
      ? "bg-[var(--lime)] text-[#111315] hover:scale-[1.03] hover:bg-[#d5ff68]"
      : "border border-white/15 bg-white/[0.03] text-[var(--foreground)] hover:border-white/30 hover:bg-white/[0.07]";

  return (
    <Link
      href={href}
      className={`${baseClasses} ${variantClasses}`}
      style={variant === "primary" ? { color: "#111315" } : undefined}
    >
      <span>{children}</span>

      <ArrowUpRight
        aria-hidden="true"
        size={17}
        strokeWidth={2}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>
  );
}