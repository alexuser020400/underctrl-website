/** Dark surface tinted with the project's own colour, behind its screenshots. */
export function DeviceStage({
  accent,
  className = "",
  children,
}: {
  accent: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`relative isolate overflow-hidden rounded-3xl border border-white/10 bg-[var(--surface)] ${className}`}
      style={{
        backgroundImage: `radial-gradient(120% 90% at 85% 0%, ${accent}99, transparent 62%), radial-gradient(80% 70% at 0% 100%, ${accent}40, transparent 70%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10"
      />
      {children}
    </div>
  );
}
