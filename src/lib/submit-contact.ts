import { createServerFn } from "@tanstack/react-start";

export interface ContactSubmissionInput {
  name: string;
  phone: string;
  email?: string;
  message?: string;
  website?: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  message: string;
}

const MAX_LENGTHS = {
  name: 100,
  phone: 30,
  email: 160,
  message: 2000,
} as const;

function readField(
  value: unknown,
  field: keyof typeof MAX_LENGTHS,
  required = false,
): string | null {
  if (value === undefined || value === null) {
    return required ? null : "";
  }
  if (typeof value !== "string") {
    return required ? null : "";
  }

  const normalized = value.trim();
  if (
    (required && normalized.length === 0) ||
    normalized.length > MAX_LENGTHS[field]
  ) {
    return null;
  }

  return normalized;
}

export async function postContactToSheet(
  rawInput: ContactSubmissionInput,
  webhookUrl: string | undefined,
  fetchImpl: typeof fetch = fetch,
): Promise<ContactSubmissionResult> {
  // Hidden honeypot field filled by bots should remain empty for visitors.
  if (
    typeof rawInput.website === "string" &&
    rawInput.website.trim().length > 0
  ) {
    return { ok: true, message: "Thanks! Your message has been sent." };
  }

  if (!webhookUrl) {
    return { ok: false, message: "Contact form storage is not configured." };
  }

  let parsedWebhookUrl: URL;
  try {
    parsedWebhookUrl = new URL(webhookUrl);
  } catch {
    return {
      ok: false,
      message:
        "Google Sheets is not configured correctly. A deployed Apps Script webhook URL is required.",
    };
  }

  if (
    parsedWebhookUrl.protocol !== "https:" ||
    parsedWebhookUrl.hostname !== "script.google.com" ||
    !parsedWebhookUrl.pathname.endsWith("/exec")
  ) {
    return {
      ok: false,
      message:
        "Google Sheets is not configured correctly. Use the Apps Script Web App URL ending in /exec.",
    };
  }

  const name = readField(rawInput.name, "name", true);
  const phone = readField(rawInput.phone, "phone", true);
  const email = readField(rawInput.email, "email", false);
  const message = readField(rawInput.message, "message", false);

  if (!name || !phone || email === null || message === null) {
    return {
      ok: false,
      message: "Please check the form fields and try again.",
    };
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (
    !/^\+?[\d\s()-]+$/.test(phone) ||
    phoneDigits.length < 10 ||
    phoneDigits.length > 15
  ) {
    return {
      ok: false,
      message: "Please enter a valid mobile number (10-15 digits).",
    };
  }

  if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  const sheetPayload = new URLSearchParams({
    timestamp: new Date().toISOString(),
    name,
    phone,
    email,
    message,
    source: "Aquatown website",
  });

  try {
    const sheetResponse = await fetchImpl(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      },
      body: sheetPayload.toString(),
      redirect: "follow",
    });

    if (
      sheetResponse.status === 401 ||
      sheetResponse.status === 403 ||
      sheetResponse.url.includes("accounts.google.com")
    ) {
      return {
        ok: false,
        message:
          'Google Sheets access is restricted. Redeploy the Apps Script Web App with access set to "Anyone".',
      };
    }

    if (!sheetResponse.ok) {
      throw new Error(`Google Sheets webhook returned ${sheetResponse.status}`);
    }

    return { ok: true, message: "Thanks! Your details have been saved." };
  } catch (error) {
    console.error("Contact form submission failed:", error);
    return {
      ok: false,
      message: "We couldn't send your message right now. Please try again.",
    };
  }
}

export const submitContactToSheet = createServerFn({ method: "POST" })
  .validator((input: unknown): ContactSubmissionInput => {
    if (!input || typeof input !== "object") {
      return { name: "", phone: "" };
    }
    const data = input as Record<string, unknown>;
    return {
      name: typeof data["name"] === "string" ? data["name"] : "",
      phone: typeof data["phone"] === "string" ? data["phone"] : "",
      ...(typeof data["email"] === "string" ? { email: data["email"] } : {}),
      ...(typeof data["message"] === "string"
        ? { message: data["message"] }
        : {}),
      ...(typeof data["website"] === "string"
        ? { website: data["website"] }
        : {}),
    };
  })
  .handler(async ({ data }) => {
    const webhookUrl = process.env["GOOGLE_SHEETS_WEBHOOK_URL"];
    return postContactToSheet(data, webhookUrl);
  });
