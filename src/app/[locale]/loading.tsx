export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen items-center justify-center"
    >
      <span className="sr-only">Loading… / Φόρτωση…</span>
      <div className="flex gap-2" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--lime)] motion-safe:animate-pulse" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--cyan)] motion-safe:animate-pulse [animation-delay:150ms]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--lime)] motion-safe:animate-pulse [animation-delay:300ms]" />
      </div>
    </div>
  );
}
