"use client";

import { useId, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

const inputClasses =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[0.95rem] text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] transition-colors focus-visible:border-[var(--lime)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)]/40";

const labelClasses =
  "mb-2 block text-sm font-medium text-[var(--foreground-secondary)]";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formHeadingId = useId();
  const consentId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const consent = data.get("consent");

    if (!name || !email || !message) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email and a short message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!consent) {
      setStatus("error");
      setErrorMessage("Please confirm you're okay with us contacting you back.");
      return;
    }

    setStatus("success");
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
          <h3 className="display-font mt-6 text-2xl font-semibold tracking-[-0.02em]">
            Thanks — we&apos;ll be in touch.
          </h3>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-7 text-[var(--foreground-secondary)]">
            Your message has been noted. We read every enquiry personally
            and will get back to you soon.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          aria-labelledby={formHeadingId}
          noValidate
          className="flex flex-col gap-5"
        >
          <h3 id={formHeadingId} className="sr-only">
            Send us a message
          </h3>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={labelClasses}>
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className={inputClasses}
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className={labelClasses}>
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className={inputClasses}
                placeholder="you@business.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-business" className={labelClasses}>
              Business name{" "}
              <span className="text-[var(--foreground-muted)]">
                (optional)
              </span>
            </label>
            <input
              id="contact-business"
              name="business"
              type="text"
              autoComplete="organization"
              className={inputClasses}
              placeholder="Your business name"
            />
          </div>

          <fieldset>
            <legend className={labelClasses}>Preferred contact method</legend>
            <div className="flex gap-6 text-sm text-[var(--foreground-secondary)]">
              <label className="flex min-h-11 items-center gap-2">
                <input
                  type="radio"
                  name="preferredContact"
                  value="email"
                  defaultChecked
                  className="h-4 w-4 accent-[var(--lime)]"
                />
                Email
              </label>
              <label className="flex min-h-11 items-center gap-2">
                <input
                  type="radio"
                  name="preferredContact"
                  value="phone"
                  className="h-4 w-4 accent-[var(--lime)]"
                />
                Phone
              </label>
            </div>
          </fieldset>

          <div>
            <label htmlFor="contact-message" className={labelClasses}>
              Tell us about your business
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              className={`${inputClasses} resize-none`}
              placeholder="What are you hoping to solve or improve?"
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
            I&apos;m okay with Under Ctrl contacting me back about this
            enquiry.
          </label>

          {status === "error" && (
            <p role="alert" className="text-sm text-[#FF6B6B]">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--lime)] px-6 py-3 text-sm font-semibold transition duration-300 hover:scale-[1.02] hover:bg-[#d5ff68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--surface)]"
            style={{ color: "#111315" }}
          >
            Send message
          </button>
        </form>
      )}
    </div>
  );
}
