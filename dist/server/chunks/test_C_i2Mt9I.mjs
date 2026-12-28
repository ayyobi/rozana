import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { t as serverEnv } from "./env_CVH6PQUn.mjs";
import { t as rateLimit } from "./rate-limit_pe5i3ShR.mjs";
import * as webpush from "web-push";
// src/lib/notifications/webpush.ts
function vapidConfigured() {
	return !!(serverEnv("PUBLIC_VAPID_PUBLIC_KEY") && serverEnv("VAPID_PRIVATE_KEY"));
}
var configured = false;
function configure() {
	if (configured) return;
	webpush.setVapidDetails(serverEnv("VAPID_SUBJECT") || "mailto:admin@example.com", serverEnv("PUBLIC_VAPID_PUBLIC_KEY"), serverEnv("VAPID_PRIVATE_KEY"));
	configured = true;
}
/** Envoie une notification à tous les appareils abonnés de l'utilisatrice (via son propre jeton). */
async function sendToUser(pb, payload) {
	configure();
	const subs = await pb.collection("push_subscriptions").getFullList();
	let sent = 0;
	let removed = 0;
	for (const s of subs) try {
		await webpush.sendNotification({
			endpoint: s.endpoint,
			keys: {
				p256dh: s.p256dh,
				auth: s.auth
			}
		}, JSON.stringify(payload), { TTL: 3600 });
		await pb.collection("push_subscriptions").update(s.id, {
			last_success_at: (/* @__PURE__ */ new Date()).toISOString(),
			failures: 0
		});
		sent++;
	} catch (err) {
		const status = err.statusCode;
		if (status === 404 || status === 410) {
			await pb.collection("push_subscriptions").delete(s.id).catch(() => void 0);
			removed++;
		} else await pb.collection("push_subscriptions").update(s.id, { failures: (s.failures || 0) + 1 }).catch(() => void 0);
	}
	return {
		sent,
		removed
	};
}
// src/pages/api/push/test.ts
var test_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST
});
var json = (b, status = 200) => new Response(JSON.stringify(b), {
	status,
	headers: { "content-type": "application/json" }
});
/** Envoie une notification de test à tous les appareils de l'utilisatrice. */
var POST = async ({ locals }) => {
	if (!locals.user) return json({ error: "unauthorized" }, 401);
	if (!vapidConfigured()) return json({ error: "not_configured" }, 503);
	if (!rateLimit(`push-test:${locals.user.id}`, 5, 6e4)) return json({ error: "too_many" }, 429);
	const fr = locals.locale !== "fa";
	return json(await sendToUser(locals.pb, {
		title: "Rozana",
		body: fr ? "Les notifications fonctionnent 🌤" : "اعلان‌ها کار می‌کنند 🌤",
		url: "/parametres",
		tag: "test"
	}));
};
var GET = () => json({
	configured: vapidConfigured(),
	publicKey: serverEnv("PUBLIC_VAPID_PUBLIC_KEY") ?? null
});
// \0virtual:astro:page:src/pages/api/push/test@_@ts
var page = () => test_exports;
export { page };
