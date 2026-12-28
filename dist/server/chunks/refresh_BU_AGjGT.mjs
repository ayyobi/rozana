import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { t as forgetSettings } from "./session-cache_twfzPGIN.mjs";
// src/pages/api/settings/refresh.ts
var refresh_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
/** Vide le cache serveur des réglages après une modification. */
var POST = ({ locals }) => {
	if (locals.user) forgetSettings(locals.user.id);
	return new Response(null, { status: 204 });
};
// \0virtual:astro:page:src/pages/api/settings/refresh@_@ts
var page = () => refresh_exports;
export { page };
