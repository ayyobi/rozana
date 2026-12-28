import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { n as LOCALE_COOKIE, s as isLocale } from "./i18n_Dyh3qwZr.mjs";
import { o as secureCookies } from "./server_C9hOMOQn.mjs";
import { t as forgetSettings } from "./session-cache_twfzPGIN.mjs";
// src/pages/api/preferences/locale.ts
var locale_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
/** Langue : enregistrée dans `user_settings` et dans un cookie (utile avant connexion). */
var POST = async ({ request, cookies, redirect, locals, url }) => {
	const locale = (await request.formData()).get("locale");
	if (!isLocale(locale)) return new Response("Langue invalide", { status: 400 });
	cookies.set(LOCALE_COOKIE, locale, {
		path: "/",
		sameSite: "lax",
		secure: secureCookies(url),
		httpOnly: true,
		maxAge: 31536e3
	});
	if (locals.settings && locals.settings.locale !== locale) await locals.pb.collection("user_settings").update(locals.settings.id, { locale }).catch(() => void 0);
	if (locals.user) forgetSettings(locals.user.id);
	return redirect("/parametres", 303);
};
// \0virtual:astro:page:src/pages/api/preferences/locale@_@ts
var page = () => locale_exports;
export { page };
