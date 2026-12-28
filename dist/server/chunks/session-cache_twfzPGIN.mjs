// src/lib/server/session-cache.ts
/**
* Petits caches mémoire côté serveur pour éviter deux allers-retours vers
* PocketBase à chaque page :
*  - jetons déjà vérifiés (60 s) : un jeton révoqué reste accepté au plus 60 s ;
*  - réglages de l'utilisatrice (60 s), vidés dès qu'elle les modifie.
* Une seule instance du serveur Astro : un Map suffit.
*/
var TTL = 6e4;
var MAX = 500;
var tokens = /* @__PURE__ */ new Map();
var settings = /* @__PURE__ */ new Map();
function prune(m) {
	if (m.size < MAX) return;
	const now = Date.now();
	for (const [k, v] of m) if (v.until < now) m.delete(k);
	if (m.size >= MAX) m.clear();
}
function getVerifiedToken(token) {
	const hit = tokens.get(token);
	if (!hit) return null;
	if (hit.until < Date.now()) {
		tokens.delete(token);
		return null;
	}
	return hit.record;
}
function rememberToken(token, record) {
	prune(tokens);
	tokens.set(token, {
		record,
		until: Date.now() + TTL
	});
}
function forgetToken(token) {
	tokens.delete(token);
}
function getCachedSettings(userId) {
	const hit = settings.get(userId);
	if (!hit || hit.until < Date.now()) return null;
	return hit.value;
}
function rememberSettings(value) {
	prune(settings);
	settings.set(value.owner, {
		value,
		until: Date.now() + TTL
	});
}
function forgetSettings(userId) {
	settings.delete(userId);
}
/** Durée de validité restante d'un jeton (secondes), lue sans vérifier la signature. */
function tokenSecondsLeft(token) {
	try {
		const payload = JSON.parse(Buffer.from(token.split(".")[1] ?? "", "base64url").toString("utf8"));
		return payload.exp ? payload.exp - Date.now() / 1e3 : 0;
	} catch {
		return 0;
	}
}
export { rememberSettings as a, getVerifiedToken as i, forgetToken as n, rememberToken as o, getCachedSettings as r, tokenSecondsLeft as s, forgetSettings as t };
