/**
 * Contact form rules, shared by the form (quick feedback) and the server
 * action (the check that counts).
 */
export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  business: 120,
  message: 3000,
} as const;

export type PreferredContact = "email" | "phone";

export type ContactField = keyof typeof CONTACT_LIMITS;

export type ContactInput = {
  name: string;
  email: string;
  /** Empty unless the visitor asked to be contacted by phone. */
  phone: string;
  business: string;
  message: string;
  preferredContact: PreferredContact;
};

export type ContactValidationError = {
  code: "required" | "email" | "phoneRequired" | "phone" | "tooLong";
  field: ContactField;
};

const EMAIL_PATTERN = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;
const PHONE_PATTERN = /^\+?[\d\s().-]+$/;

function readLine(formData: FormData, field: string): string {
  const value = formData.get(field);
  if (typeof value !== "string") return "";

  // Single-line fields end up in the email subject and headers, so line
  // breaks and other control characters are never kept.
  return value.replace(/[\p{Cc}\p{Cf}\u2028\u2029]+/gu, " ").trim();
}

function readMessage(formData: FormData): string {
  const value = formData.get("message");
  if (typeof value !== "string") return "";

  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[^\P{Cc}\n\t]/gu, "")
    .trim();
}

export function parseContactForm(
  formData: FormData,
):
  | { valid: true; input: ContactInput }
  | { valid: false; error: ContactValidationError } {
  const preferredContact: PreferredContact =
    formData.get("preferredContact") === "phone" ? "phone" : "email";

  const input: ContactInput = {
    name: readLine(formData, "name"),
    email: readLine(formData, "email"),
    phone: preferredContact === "phone" ? readLine(formData, "phone") : "",
    business: readLine(formData, "business"),
    message: readMessage(formData),
    preferredContact,
  };

  const fail = (code: ContactValidationError["code"], field: ContactField) =>
    ({ valid: false, error: { code, field } }) as const;

  for (const field of ["name", "email", "message"] as const) {
    if (!input[field]) return fail("required", field);
  }

  for (const field of Object.keys(CONTACT_LIMITS) as ContactField[]) {
    if (input[field].length > CONTACT_LIMITS[field]) {
      return fail("tooLong", field);
    }
  }

  if (!EMAIL_PATTERN.test(input.email)) return fail("email", "email");

  if (preferredContact === "phone") {
    if (!input.phone) return fail("phoneRequired", "phone");

    const digits = input.phone.replace(/\D/g, "").length;
    if (!PHONE_PATTERN.test(input.phone) || digits < 8 || digits > 15) {
      return fail("phone", "phone");
    }
  }

  return { valid: true, input };
}
