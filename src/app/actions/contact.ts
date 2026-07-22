"use server";

import { Resend } from "resend";

const CONTACT_EMAIL_TO = "hello@underctrl.gr";
const CONTACT_EMAIL_FROM = "Under Ctrl Website <enquiries@send.underctrl.gr>";

export type ContactResult =
  | { success: true }
  | { success: false; error: string };

export async function sendContactEmail(
  formData: FormData,
): Promise<ContactResult> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const business = String(formData.get("business") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const preferredContact = String(
    formData.get("preferredContact") ?? "email",
  );
  const consent = formData.get("consent");
  // Honeypot: real visitors never see or fill this field; bots that fill
  // every input in a form will fill it too.
  const honeypot = String(formData.get("company-website") ?? "").trim();

  if (honeypot) {
    return { success: true };
  }

  if (!name || !email || !message) {
    return {
      success: false,
      error: "Please fill in your name, email and a short message.",
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  if (!consent) {
    return {
      success: false,
      error: "Please confirm you're okay with us contacting you back.",
    };
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set — cannot send contact email.");
    return {
      success: false,
      error:
        "Something went wrong on our end. Please email us directly at hello@underctrl.gr.",
    };
  }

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
        business ? `Business: ${business}` : null,
        `Preferred contact method: ${preferredContact}`,
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      console.error("Resend returned an error:", error);
      return {
        success: false,
        error:
          "Something went wrong sending your message. Please email us directly at hello@underctrl.gr.",
      };
    }

    return { success: true };
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return {
      success: false,
      error:
        "Something went wrong sending your message. Please email us directly at hello@underctrl.gr.",
    };
  }
}
