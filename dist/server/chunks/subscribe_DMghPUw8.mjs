import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { z } from "zod";
// src/pages/api/push/subscribe.ts
var subscribe_exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	POST: () => POST
});
var schema = z.object({
	endpoint: z.url().max(1e3).refine((u) => u.startsWith("https://"), "https"),
	keys: z.object({
		p256dh: z.string().min(10).max(300),
		auth: z.string().min(4).max(100)
	})
});
var json = (b, status = 200) => new Response(JSON.stringify(b), {
	status,
	headers: { "content-type": "application/json" }
});
/** Enregistre (ou met à jour) l'abonnement push de cet appareil. */
var POST = async ({ request, locals }) => {
	const parsed = schema.safeParse(await request.json().catch(() => null));
	if (!parsed.success || !locals.user) return json({ error: "invalid" }, 400);
	const { endpoint, keys } = parsed.data;
	const pb = locals.pb;
	const existing = await pb.collection("push_subscriptions").getFirstListItem(pb.filter("endpoint = {:e}", { e: endpoint })).catch(() => null);
	const data = {
		owner: locals.user.id,
		endpoint,
		p256dh: keys.p256dh,
		auth: keys.auth,
		user_agent: (request.headers.get("user-agent") ?? "").slice(0, 300),
		failures: 0
	};
	if (existing) await pb.collection("push_subscriptions").update(existing.id, data);
	else await pb.collection("push_subscriptions").create(data);
	return json({ ok: true });
};
var DELETE = async ({ request, locals }) => {
	const body = await request.json().catch(() => null);
	if (!body?.endpoint) return json({ error: "invalid" }, 400);
	const pb = locals.pb;
	const existing = await pb.collection("push_subscriptions").getFirstListItem(pb.filter("endpoint = {:e}", { e: body.endpoint })).catch(() => null);
	if (existing) await pb.collection("push_subscriptions").delete(existing.id);
	return json({ ok: true });
};
// \0virtual:astro:page:src/pages/api/push/subscribe@_@ts
var page = () => subscribe_exports;
export { page };
