import { describe, expect, it, vi } from "vitest";
import { postContactToSheet } from "@/lib/submit-contact";

const VALID_WEBHOOK =
  "https://script.google.com/macros/s/example-deployment-id/exec";

describe("postContactToSheet", () => {
  it("posts validated form data as form-urlencoded to Google Sheets", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValue(
        new Response(JSON.stringify({ status: "ok" }), { status: 200 }),
      );

    const result = await postContactToSheet(
      {
        name: "Smit Patel",
        phone: "+91 98765 43210",
        email: "smit@example.com",
        message: "VIP group inquiry",
      },
      VALID_WEBHOOK,
      fetchMock,
    );

    expect(result.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe(VALID_WEBHOOK);
    expect(init?.method).toBe("POST");
    expect(init?.redirect).toBe("follow");
    expect(init?.headers).toEqual({
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
    });

    const params = new URLSearchParams(String(init?.body));
    expect(params.get("name")).toBe("Smit Patel");
    expect(params.get("phone")).toBe("+91 98765 43210");
    expect(params.get("email")).toBe("smit@example.com");
    expect(params.get("message")).toBe("VIP group inquiry");
    expect(params.get("source")).toBe("Aquatown website");
    expect(params.get("timestamp")).toBeTruthy();
  });

  it("allows optional email and message to be omitted", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("ok", { status: 200 }));

    const result = await postContactToSheet(
      {
        name: "Asha",
        phone: "9876543210",
      },
      VALID_WEBHOOK,
      fetchMock,
    );

    expect(result.ok).toBe(true);
    const params = new URLSearchParams(
      String(fetchMock.mock.calls[0]?.[1]?.body),
    );
    expect(params.get("email")).toBe("");
    expect(params.get("message")).toBe("");
  });

  it("rejects webhook URLs that do not end with /exec", async () => {
    const fetchMock = vi.fn<typeof fetch>();

    const result = await postContactToSheet(
      { name: "Smit", phone: "9876543210" },
      `${VALID_WEBHOOK}in`,
      fetchMock,
    );

    expect(result.ok).toBe(false);
    expect(result.message).toContain("/exec");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("validates phone numbers and email addresses before calling webhook", async () => {
    const fetchMock = vi.fn<typeof fetch>();

    const badPhone = await postContactToSheet(
      { name: "Smit", phone: "12345" },
      VALID_WEBHOOK,
      fetchMock,
    );
    expect(badPhone.ok).toBe(false);

    const badEmail = await postContactToSheet(
      { name: "Smit", phone: "9876543210", email: "not-an-email" },
      VALID_WEBHOOK,
      fetchMock,
    );
    expect(badEmail.ok).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("silently ignores submissions with the honeypot field filled", async () => {
    const fetchMock = vi.fn<typeof fetch>();

    const result = await postContactToSheet(
      { name: "Bot", phone: "9876543210", website: "https://spam.example" },
      VALID_WEBHOOK,
      fetchMock,
    );

    expect(result.ok).toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("surfaces a clear error when Apps Script access is restricted", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("", { status: 403 }));

    const result = await postContactToSheet(
      { name: "Smit", phone: "9876543210" },
      VALID_WEBHOOK,
      fetchMock,
    );

    expect(result.ok).toBe(false);
    expect(result.message).toContain("Anyone");
  });
});
