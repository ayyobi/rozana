import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { t as PB_COOKIE } from "./server_C9hOMOQn.mjs";
import { n as forgetToken, t as forgetSettings } from "./session-cache_twfzPGIN.mjs";
// src/pages/api/auth/logout.ts
var logout_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = ({ cookies, locals, redirect }) => {
	forgetToken(locals.pb.authStore.token);
	if (locals.user) forgetSettings(locals.user.id);
	locals.pb.authStore.clear();
	cookies.delete(PB_COOKIE, { path: "/" });
	return redirect("/connexion?bye=1", 303);
};
// \0virtual:astro:page:src/pages/api/auth/logout@_@ts
var page = () => logout_exports;
export { page };
