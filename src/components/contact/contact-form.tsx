"use client";

import { useId, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { sendContactEmail } from "@/app/actions/contact";

const inputClasses =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[0.95rem] text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] transition-colors focus-visible:border-[var(--lime)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)]/40";

const labelClasses =
  "mb-2 block text-sm font-medium text-[var(--foreground-secondary)]";

export function ContactForm({
  headingLevel: Heading = "h3",
}: {
  headingLevel?: "h2" | "h3";
}) {
  const t = useTranslations("contactForm");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "error" | "success"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formHeadingId = useId();
  const consentId = useId();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const consent = data.get("consent");

    if (!name || !email || !message) {
      setStatus("error");
      setErrorMessage(t("errorRequired"));
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMessage(t("errorEmail"));
      return;
    }

    if (!consent) {
      setStatus("error");
      setErrorMessage(t("errorConsent"));
      return;
    }

    setStatus("submitting");
    const result = await sendContactEmail(data);

    if (result.success) {
      setStatus("success");
    } else {
      setStatus("error");
      setErrorMessage(t("errorGeneric"));
    }
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-[var(--surface)] p-6 sm:p-9">
      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="flex min-h-[320px] flex-col items-center justify-center py-10 text-center"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--lime)]/12 text-[var(--lime)]">
            <CheckCircle2 size={28} strokeWidth={1.8} />
          </span>
          <Heading className="display-font mt-6 text-2xl font-semibold tracking-[-0.02em]">
            {t("successTitle")}
          </Heading>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-7 text-[var(--foreground-secondary)]">
            {t("successBody")}
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          aria-labelledby={formHeadingId}
          noValidate
          className="flex flex-col gap-5"
        >
          <Heading id={formHeadingId} className="sr-only">
            {t("send")}
          </Heading>

          <input
            type="text"
            name="company-website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={labelClasses}>
                {t("name")}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className={inputClasses}
                placeholder={t("namePlaceholder")}
              />
            </div>

            <div>
              <label htmlFor="contact-email" className={labelClasses}>
                {t("email")}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className={inputClasses}
                placeholder={t("emailPlaceholder")}
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-business" className={labelClasses}>
              {t("business")}{" "}
              <span className="text-[var(--foreground-muted)]">
                {t("optional")}
              </span>
            </label>
            <input
              id="contact-business"
              name="business"
              type="text"
              autoComplete="organization"
              className={inputClasses}
              placeholder={t("businessPlaceholder")}
            />
          </div>

          <fieldset>
            <legend className={labelClasses}>{t("preferredContact")}</legend>
            <div className="flex gap-6 text-sm text-[var(--foreground-secondary)]">
              <label className="flex min-h-11 items-center gap-2">
                <input
                  type="radio"
                  name="preferredContact"
                  value="email"
                  defaultChecked
                  className="h-4 w-4 accent-[var(--lime)]"
                />
                {t("email")}
              </label>
              <label className="flex min-h-11 items-center gap-2">
                <input
                  type="radio"
                  name="preferredContact"
                  value="phone"
                  className="h-4 w-4 accent-[var(--lime)]"
                />
                {t("phone")}
              </label>
            </div>
          </fieldset>

          <div>
            <label htmlFor="contact-message" className={labelClasses}>
              {t("message")}
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              className={`${inputClasses} resize-none`}
              placeholder={t("messagePlaceholder")}
            />
          </div>

          <label className="flex items-start gap-3 text-sm text-[var(--foreground-secondary)]">
            <input
              id={consentId}
              type="checkbox"
              name="consent"
              required
              className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--lime)]"
            />
            {t("consent")}
          </label>

          {status === "error" && (
            <p role="alert" className="text-sm text-[#FF6B6B]">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--lime)] px-6 py-3 text-sm font-semibold transition duration-300 hover:scale-[1.02] hover:bg-[#d5ff68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--surface)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
            style={{ color: "#111315" }}
          >
            {status === "submitting" ? t("sending") : t("send")}
          </button>
        </form>
      )}
    </div>
  );
}
