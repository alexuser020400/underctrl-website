"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import {
  parseContactForm,
  type ContactValidationError,
} from "@/lib/contact-validation";
import { createRateLimiter } from "@/lib/rate-limit";

const CONTACT_EMAIL_TO = "hello@underctrl.gr";
const CONTACT_EMAIL_FROM = "Under Ctrl Website <enquiries@send.underctrl.gr>";

const isAllowed = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

export type ContactResult =
  | { success: true }
  | {
      success: false;
      error: ContactValidationError | { code: "rateLimited" | "sendFailed" };
    };

async function getClientAddress(): Promise<string> {
  const requestHeaders = await headers();

  return (
    requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown"
  );
}

export async function sendContactEmail(
  formData: FormData,
): Promise<ContactResult> {
  // Honeypot: real visitors never see or fill this field; bots that fill
  // every input in a form will fill it too.
  if (formData.get("company-website")) {
    return { success: true };
  }

  const result = parseContactForm(formData);
  if (!result.valid) {
    return { success: false, error: result.error };
  }

  if (!isAllowed(await getClientAddress())) {
    return { success: false, error: { code: "rateLimited" } };
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set — cannot send contact email.");
    return { success: false, error: { code: "sendFailed" } };
  }

  const { name, email, phone, business, message, preferredContact } =
    result.input;

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: CONTACT_EMAIL_FROM,
      to: CONTACT_EMAIL_TO,
      replyTo: email,
      subject: `New enquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        business ? `Business: ${business}` : null,
        `Preferred contact method: ${preferredContact}`,
        "",
        message,
      ]
        .filter((line) => line !== null)
        .join("\n"),
    });

    if (error) {
      // Only the error type: its message can repeat what the visitor typed.
      console.error("Resend returned an error:", error.name);
      return { success: false, error: { code: "sendFailed" } };
    }

    return { success: true };
  } catch (error) {
    console.error(
      "Failed to send contact email:",
      error instanceof Error ? error.name : "unknown error",
    );
    return { success: false, error: { code: "sendFailed" } };
  }
}
