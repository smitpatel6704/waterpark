import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/submit-contact-Cs585-UD.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var MAX_LENGTHS = {
	name: 100,
	phone: 30,
	email: 160,
	message: 2e3
};
function readField(value, field, required = false) {
	if (value === void 0 || value === null) return required ? null : "";
	if (typeof value !== "string") return required ? null : "";
	const normalized = value.trim();
	if (required && normalized.length === 0 || normalized.length > MAX_LENGTHS[field]) return null;
	return normalized;
}
async function postContactToSheet(rawInput, webhookUrl, fetchImpl = fetch) {
	if (typeof rawInput.website === "string" && rawInput.website.trim().length > 0) return {
		ok: true,
		message: "Thanks! Your message has been sent."
	};
	if (!webhookUrl) return {
		ok: false,
		message: "Contact form storage is not configured."
	};
	let parsedWebhookUrl;
	try {
		parsedWebhookUrl = new URL(webhookUrl);
	} catch {
		return {
			ok: false,
			message: "Google Sheets is not configured correctly. A deployed Apps Script webhook URL is required."
		};
	}
	if (parsedWebhookUrl.protocol !== "https:" || parsedWebhookUrl.hostname !== "script.google.com" || !parsedWebhookUrl.pathname.endsWith("/exec")) return {
		ok: false,
		message: "Google Sheets is not configured correctly. Use the Apps Script Web App URL ending in /exec."
	};
	const name = readField(rawInput.name, "name", true);
	const phone = readField(rawInput.phone, "phone", true);
	const email = readField(rawInput.email, "email", false);
	const message = readField(rawInput.message, "message", false);
	if (!name || !phone || email === null || message === null) return {
		ok: false,
		message: "Please check the form fields and try again."
	};
	const phoneDigits = phone.replace(/\D/g, "");
	if (!/^\+?[\d\s()-]+$/.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) return {
		ok: false,
		message: "Please enter a valid mobile number (10-15 digits)."
	};
	if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return {
		ok: false,
		message: "Please enter a valid email address."
	};
	const sheetPayload = new URLSearchParams({
		timestamp: (/* @__PURE__ */ new Date()).toISOString(),
		name,
		phone,
		email,
		message,
		source: "Aquatown website"
	});
	try {
		const sheetResponse = await fetchImpl(webhookUrl, {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
			body: sheetPayload.toString(),
			redirect: "follow"
		});
		if (sheetResponse.status === 401 || sheetResponse.status === 403 || sheetResponse.url.includes("accounts.google.com")) return {
			ok: false,
			message: "Google Sheets access is restricted. Redeploy the Apps Script Web App with access set to \"Anyone\"."
		};
		if (!sheetResponse.ok) throw new Error(`Google Sheets webhook returned ${sheetResponse.status}`);
		return {
			ok: true,
			message: "Thanks! Your details have been saved."
		};
	} catch (error) {
		console.error("Contact form submission failed:", error);
		return {
			ok: false,
			message: "We couldn't send your message right now. Please try again."
		};
	}
}
var submitContactToSheet_createServerFn_handler = createServerRpc({
	id: "49dbd74a079df791920e00c639f1cb73f93f2f2e353026e16981798937404e12",
	name: "submitContactToSheet",
	filename: "src/lib/submit-contact.ts"
}, (opts) => submitContactToSheet.__executeServer(opts));
var submitContactToSheet = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input !== "object") return {
		name: "",
		phone: ""
	};
	const data = input;
	return {
		name: typeof data["name"] === "string" ? data["name"] : "",
		phone: typeof data["phone"] === "string" ? data["phone"] : "",
		...typeof data["email"] === "string" ? { email: data["email"] } : {},
		...typeof data["message"] === "string" ? { message: data["message"] } : {},
		...typeof data["website"] === "string" ? { website: data["website"] } : {}
	};
}).handler(submitContactToSheet_createServerFn_handler, async ({ data }) => {
	const webhookUrl = processModule.env["GOOGLE_SHEETS_WEBHOOK_URL"];
	return postContactToSheet(data, webhookUrl);
});
//#endregion
export { submitContactToSheet_createServerFn_handler };
