export function ServiceTags({
  services,
  className = "",
}: {
  services: string[];
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {services.map((service) => (
        <li
          key={service}
          className="rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-1.5 text-xs font-medium text-[var(--foreground-secondary)] sm:text-sm"
        >
          {service}
        </li>
      ))}
    </ul>
  );
}
