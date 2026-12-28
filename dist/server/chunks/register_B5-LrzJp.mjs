import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { i as getSetupStatus, o as secureCookies, s as writeAuthCookie } from "./server_C9hOMOQn.mjs";
import { t as rateLimit } from "./rate-limit_pe5i3ShR.mjs";
import { ClientResponseError } from "pocketbase";
import { z } from "zod";
// src/pages/api/auth/register.ts
var register_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
/**
* Inscription : chaque personne obtient son propre espace.
* La vraie protection est dans PocketBase (pb_hooks/rozana.pb.js) : mode ouvert,
* sur invitation ou fermé — vérifié même si on appelle PocketBase directement.
*/
var schema = z.object({
	name: z.string().trim().max(60).optional().default(""),
	email: z.email().max(254),
	password: z.string().min(10).max(256),
	passwordConfirm: z.string(),
	invite: z.string().trim().max(100).optional().default("")
}).refine((d) => d.password === d.passwordConfirm, {
	path: ["passwordConfirm"],
	message: "mismatch"
});
function json(body, status) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "content-type": "application/json" }
	});
}
var POST = async ({ request, locals, cookies, clientAddress, url }) => {
	if (!rateLimit(`register:${clientAddress}`, 5, 6e5)) return json({ error: "too_many" }, 429);
	const status = await getSetupStatus(locals.pb);
	if (!status.reachable) return json({ error: "unavailable" }, 503);
	if (!status.signupOpen) return json({ error: "closed" }, 403);
	let payload;
	try {
		payload = await request.json();
	} catch {
		return json({ error: "invalid" }, 400);
	}
	const parsed = schema.safeParse(payload);
	if (!parsed.success) {
		const issue = parsed.error.issues[0];
		if (issue?.path[0] === "passwordConfirm") return json({ error: "mismatch" }, 400);
		if (issue?.path[0] === "password") return json({ error: "too_short" }, 400);
		return json({ error: "invalid" }, 400);
	}
	const { name, email, password, passwordConfirm, invite } = parsed.data;
	const { pb } = locals;
	try {
		await pb.collection("users").create({
			name,
			email,
			password,
			passwordConfirm,
			emailVisibility: false,
			invite
		});
		await pb.collection("users").authWithPassword(email, password);
	} catch (err) {
		if (err instanceof ClientResponseError) {
			if (err.status === 0) return json({ error: "unavailable" }, 503);
			if (err.status === 403) return json({ error: status.inviteRequired ? "bad_invite" : "closed" }, 403);
			if (err.status === 400 && err.response?.data?.email) return json({ error: "email_taken" }, 400);
			if (err.status === 400 && err.response?.data?.password) return json({ error: "too_short" }, 400);
		}
		return json({ error: "invalid" }, 400);
	}
	writeAuthCookie(pb, cookies, secureCookies(url));
	return json({ ok: true }, 201);
};
// \0virtual:astro:page:src/pages/api/auth/register@_@ts
var page = () => register_exports;
export { page };
