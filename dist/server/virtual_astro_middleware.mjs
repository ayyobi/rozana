import { ot as defineMiddleware, t as sequence } from "./chunks/sequence__f-J77p-.mjs";
import { n as createServerPb, o as secureCookies, r as ensureServerPbUrl, s as writeAuthCookie } from "./chunks/server_C9hOMOQn.mjs";
import { n as LOCALE_COOKIE, s as isLocale } from "./chunks/i18n_Dyh3qwZr.mjs";
import { d as DEFAULT_LAYOUT, t as DEFAULT_TIMEZONE } from "./chunks/dates_C_9Lt4IM.mjs";
import { a as rememberSettings, i as getVerifiedToken, n as forgetToken, o as rememberToken, r as getCachedSettings, s as tokenSecondsLeft } from "./chunks/session-cache_twfzPGIN.mjs";
// src/lib/setup/seed.ts
/** Valeurs par défaut créées à la première connexion (données propres à l'utilisatrice). */
var DEFAULT_CATEGORIES = {
	fr: [
		["École", "#E7D29E"],
		["Travail", "#EAD3BF"],
		["Projets", "#D9A47F"],
		["Personnel", "#C6D3BD"],
		["Rendez-vous", "#C9C2DD"],
		["Finances", "#B9D3D6"]
	],
	en: [
		["School", "#E7D29E"],
		["Work", "#EAD3BF"],
		["Projects", "#D9A47F"],
		["Personal", "#C6D3BD"],
		["Appointments", "#C9C2DD"],
		["Finances", "#B9D3D6"]
	],
	fa: [
		["مدرسه", "#E7D29E"],
		["کار", "#EAD3BF"],
		["پروژه‌ها", "#D9A47F"],
		["شخصی", "#C6D3BD"],
		["قرار ملاقات", "#C9C2DD"],
		["مالی", "#B9D3D6"]
	]
};
/** [nom, emoji, essentiel] — l'essentiel est prioritaire dans la répartition du budget. */
var EXPENSE_CATS = {
	fr: [
		[
			"Logement",
			"🏠",
			true,
			"#D9A47F"
		],
		[
			"Alimentation",
			"🥕",
			true,
			"#C6D3BD"
		],
		[
			"Transport",
			"🚌",
			true,
			"#B9D3D6"
		],
		[
			"Santé",
			"🩺",
			true,
			"#E7D29E"
		],
		[
			"Loisirs",
			"🎨",
			false,
			"#C9C2DD"
		],
		[
			"Shopping",
			"🛍️",
			false,
			"#EAD3BF"
		],
		[
			"Abonnements",
			"📱",
			false,
			"#D7C4B3"
		],
		[
			"Famille",
			"👪",
			true,
			"#E3B9A3"
		],
		[
			"Autres",
			"•",
			false,
			"#D5CFC6"
		]
	],
	en: [
		[
			"Housing",
			"🏠",
			true,
			"#D9A47F"
		],
		[
			"Food",
			"🥕",
			true,
			"#C6D3BD"
		],
		[
			"Transport",
			"🚌",
			true,
			"#B9D3D6"
		],
		[
			"Health",
			"🩺",
			true,
			"#E7D29E"
		],
		[
			"Leisure",
			"🎨",
			false,
			"#C9C2DD"
		],
		[
			"Shopping",
			"🛍️",
			false,
			"#EAD3BF"
		],
		[
			"Subscriptions",
			"📱",
			false,
			"#D7C4B3"
		],
		[
			"Family",
			"👪",
			true,
			"#E3B9A3"
		],
		[
			"Other",
			"•",
			false,
			"#D5CFC6"
		]
	],
	fa: [
		[
			"مسکن",
			"🏠",
			true,
			"#D9A47F"
		],
		[
			"خوراک",
			"🥕",
			true,
			"#C6D3BD"
		],
		[
			"حمل‌ونقل",
			"🚌",
			true,
			"#B9D3D6"
		],
		[
			"سلامت",
			"🩺",
			true,
			"#E7D29E"
		],
		[
			"تفریح",
			"🎨",
			false,
			"#C9C2DD"
		],
		[
			"خرید",
			"🛍️",
			false,
			"#EAD3BF"
		],
		[
			"اشتراک‌ها",
			"📱",
			false,
			"#D7C4B3"
		],
		[
			"خانواده",
			"👪",
			true,
			"#E3B9A3"
		],
		[
			"سایر",
			"•",
			false,
			"#D5CFC6"
		]
	]
};
var INCOME_CATS = {
	fr: [
		["Salaire", "💼"],
		["Bourse", "🎓"],
		["Autres revenus", "✨"]
	],
	en: [
		["Salary", "💼"],
		["Scholarship", "🎓"],
		["Other income", "✨"]
	],
	fa: [
		["حقوق", "💼"],
		["بورسیه", "🎓"],
		["سایر درآمدها", "✨"]
	]
};
var ACCOUNT_NAME = {
	fr: "Compte courant",
	fa: "حساب جاری",
	en: "Current account"
};
/**
* Garantit que l'utilisatrice a ses réglages et ses données de départ.
* Idempotent : ne fait rien si `user_settings` existe déjà.
*/
async function ensureUserSetup(pb, owner, locale, timezone) {
	const existing = await pb.collection("user_settings").getFirstListItem(pb.filter("owner = {:o}", { o: owner })).catch(() => null);
	if (existing) return existing;
	const settings = await pb.collection("user_settings").create({
		owner,
		locale,
		timezone,
		currency: "EUR",
		calendar: "gregory",
		ai_enabled: true,
		ai_finance_consent: false,
		budget_alert_pct: 80,
		notify_tasks: true,
		notify_events: true,
		notify_habits: true,
		notify_finance: true,
		daily_summary: false,
		daily_summary_time: "08:00",
		weekly_summary: false
	});
	const batch = pb.createBatch();
	DEFAULT_CATEGORIES[locale].forEach(([name, color], i) => batch.collection("categories").create({
		owner,
		name,
		color,
		sort: i
	}));
	EXPENSE_CATS[locale].forEach(([name, icon, essential, color], i) => batch.collection("finance_categories").create({
		owner,
		name,
		icon,
		essential,
		color,
		kind: "expense",
		sort: i
	}));
	INCOME_CATS[locale].forEach(([name, icon], i) => batch.collection("finance_categories").create({
		owner,
		name,
		icon,
		kind: "income",
		color: "#C6D3BD",
		sort: i
	}));
	batch.collection("finance_accounts").create({
		owner,
		name: ACCOUNT_NAME[locale],
		type: "checking",
		currency: "EUR",
		opening_balance_cents: 0
	});
	DEFAULT_LAYOUT.forEach((w) => batch.collection("dashboard_widgets").create({
		owner,
		widget: w.id,
		visible: w.visible,
		order: w.order,
		size: w.size
	}));
	try {
		await batch.send();
	} catch {
		for (const [i, [name, color]] of DEFAULT_CATEGORIES[locale].entries()) await pb.collection("categories").create({
			owner,
			name,
			color,
			sort: i
		});
		for (const [i, [name, icon, essential, color]] of EXPENSE_CATS[locale].entries()) await pb.collection("finance_categories").create({
			owner,
			name,
			icon,
			essential,
			color,
			kind: "expense",
			sort: i
		});
		for (const [i, [name, icon]] of INCOME_CATS[locale].entries()) await pb.collection("finance_categories").create({
			owner,
			name,
			icon,
			kind: "income",
			color: "#C6D3BD",
			sort: i
		});
		await pb.collection("finance_accounts").create({
			owner,
			name: ACCOUNT_NAME[locale],
			type: "checking",
			currency: "EUR",
			opening_balance_cents: 0
		});
		for (const w of DEFAULT_LAYOUT) await pb.collection("dashboard_widgets").create({
			owner,
			widget: w.id,
			visible: w.visible,
			order: w.order,
			size: w.size
		});
	}
	return settings;
}
// src/middleware.ts
/** Routes accessibles sans session. Tout le reste est privé. */
var PUBLIC_PATHS = [
	"/connexion",
	"/inscription",
	"/api/auth/login",
	"/api/auth/register",
	"/hors-ligne",
	"/manifest.webmanifest",
	"/sw.js",
	"/favicon.ico"
];
var PUBLIC_PREFIXES = [
	"/_astro/",
	"/icons/",
	"/fonts/"
];
function isPublic(pathname) {
	return PUBLIC_PATHS.includes(pathname) || PUBLIC_PREFIXES.some((p) => pathname.startsWith(p));
}
var onRequest$1 = defineMiddleware(async (context, next) => {
	const { request, cookies, url, locals, redirect } = context;
	const cookieLocale = cookies.get(LOCALE_COOKIE)?.value;
	locals.locale = isLocale(cookieLocale) ? cookieLocale : "fr";
	await ensureServerPbUrl();
	const pb = createServerPb(request.headers.get("cookie"));
	locals.pb = pb;
	locals.user = null;
	let sessionExpired = false;
	let tokenChanged = false;
	if (pb.authStore.isValid) {
		const initialToken = pb.authStore.token;
		const cached = getVerifiedToken(initialToken);
		if (cached && tokenSecondsLeft(initialToken) > 86400) locals.user = cached;
		else try {
			await pb.collection("users").authRefresh();
			locals.user = pb.authStore.record;
			if (locals.user) rememberToken(pb.authStore.token, locals.user);
			tokenChanged = pb.authStore.token !== initialToken;
		} catch {
			forgetToken(initialToken);
			pb.authStore.clear();
			sessionExpired = true;
		}
	} else if (cookies.has("pb_auth")) {
		sessionExpired = true;
		pb.authStore.clear();
	}
	locals.settings = null;
	locals.timezone = DEFAULT_TIMEZONE;
	if (locals.user) try {
		locals.settings = getCachedSettings(locals.user.id) ?? await ensureUserSetup(pb, locals.user.id, locals.locale, "Europe/Paris");
		rememberSettings(locals.settings);
		locals.locale = locals.settings.locale;
		locals.timezone = locals.settings.timezone || "Europe/Paris";
	} catch (err) {
		console.error("[rozana] réglages indisponibles", err);
	}
	if (!locals.user && !isPublic(url.pathname)) {
		if (url.pathname.startsWith("/api/")) return new Response(JSON.stringify({ error: "unauthorized" }), {
			status: 401,
			headers: { "content-type": "application/json" }
		});
		const target = new URL("/connexion", url);
		if (url.pathname !== "/") target.searchParams.set("next", url.pathname);
		if (sessionExpired) target.searchParams.set("expired", "1");
		const res = redirect(target.pathname + target.search, 302);
		cookies.delete("pb_auth", { path: "/" });
		return res;
	}
	const response = await next();
	if (locals.user && tokenChanged) writeAuthCookie(pb, cookies, secureCookies(url));
	response.headers.set("X-Content-Type-Options", "nosniff");
	response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
	response.headers.set("X-Frame-Options", "DENY");
	response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
	return response;
});
// \0virtual:astro:middleware
var onRequest = sequence(onRequest$1);
export { onRequest };
