import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { o as secureCookies, s as writeAuthCookie } from "./server_C9hOMOQn.mjs";
import { t as rateLimit } from "./rate-limit_pe5i3ShR.mjs";
import { ClientResponseError } from "pocketbase";
import { z } from "zod";
// src/pages/api/auth/login.ts
var login_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var schema = z.object({
	email: z.email().max(254),
	password: z.string().min(1).max(256)
});
function json(body, status) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "content-type": "application/json" }
	});
}
var POST = async ({ request, locals, cookies, clientAddress, url }) => {
	if (!rateLimit(`login:${clientAddress}`, 8, 6e5)) return json({ error: "too_many" }, 429);
	let payload;
	try {
		payload = await request.json();
	} catch {
		return json({ error: "invalid" }, 400);
	}
	const parsed = schema.safeParse(payload);
	if (!parsed.success) return json({ error: "invalid" }, 400);
	const { pb } = locals;
	try {
		await pb.collection("users").authWithPassword(parsed.data.email, parsed.data.password);
	} catch (err) {
		if (err instanceof ClientResponseError && err.status === 0) return json({ error: "unavailable" }, 503);
		if (err instanceof ClientResponseError && err.status === 429) return json({ error: "too_many" }, 429);
		return json({ error: "invalid" }, 401);
	}
	writeAuthCookie(pb, cookies, secureCookies(url));
	return json({ ok: true }, 200);
};
// \0virtual:astro:page:src/pages/api/auth/login@_@ts
var page = () => login_exports;
export { page };
