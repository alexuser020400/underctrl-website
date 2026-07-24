"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("errorPage");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="display-font text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
        {t("heading")}
      </h1>
      <p className="mt-6 max-w-md text-[0.98rem] leading-7 text-[var(--foreground-secondary)]">
        {t("paragraph")}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-9 inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--lime)] px-6 font-semibold text-[#111315] transition-transform active:scale-[0.98]"
      >
        {t("button")}
      </button>
    </div>
  );
}
