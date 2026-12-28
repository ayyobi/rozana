import { t as serverEnv } from "./env_CVH6PQUn.mjs";
import PocketBase from "pocketbase";
// src/lib/pocketbase/server.ts
var PB_COOKIE = "pb_auth";
/** URL PUBLIQUE de PocketBase, lue à l'exécution (transmise au navigateur via une balise meta). */
function publicPbUrl() {
	return serverEnv("PUBLIC_PB_URL") || serverEnv("PUBLIC_POCKETBASE_URL") || "http://127.0.0.1:8090";
}
/** Adresses possibles de PocketBase pour le serveur Astro, dans l'ordre de préférence. */
function serverPbCandidates() {
	const list = [
		serverEnv("PB_INTERNAL_URL"),
		serverEnv("PUBLIC_PB_URL"),
		serverEnv("PUBLIC_POCKETBASE_URL")
	].filter((u) => !!u).map((u) => u.replace(/\/+$/, ""));
	if (!list.length) list.push("http://127.0.0.1:8090");
	return [...new Set(list)];
}
var activeUrl = null;
var checkedAt = 0;
var probing = null;
/** URL de PocketBase vue par le serveur Astro (la dernière qui a répondu). */
function serverPbUrl() {
	return activeUrl ?? serverPbCandidates()[0];
}
var lastProbe = [];
function describeError(err) {
	const e = err;
	if (e?.name === "TimeoutError" || e?.name === "AbortError") return "délai dépassé (8 s)";
	const code = e?.cause?.code;
	if (code === "ECONNREFUSED") return "connexion refusée (rien ne tourne à cette adresse)";
	if (code === "ENOTFOUND" || code === "EAI_AGAIN") return "nom de domaine introuvable (DNS)";
	if (code && /CERT|SSL|TLS/i.test(code)) return `certificat HTTPS refusé (${code})`;
	return code || e?.cause?.message || e?.message || "erreur inconnue";
}
async function probe(url) {
	if (!/^https?:\/\//.test(url)) return {
		url,
		ok: false,
		reason: "adresse invalide (doit commencer par http:// ou https://)"
	};
	try {
		const res = await fetch(`${url}/api/health`, { signal: AbortSignal.timeout(8e3) });
		return {
			url,
			ok: res.status < 500,
			reason: res.status < 500 ? "OK" : `réponse HTTP ${res.status}`
		};
	} catch (err) {
		return {
			url,
			ok: false,
			reason: describeError(err)
		};
	}
}
/**
* Choisit une adresse de PocketBase qui répond : d'abord PB_INTERNAL_URL (même machine, rapide),
* sinon l'adresse publique. Ainsi le site marche aussi bien sur le VPS qu'en local avec le
* PocketBase en ligne, sans rien lancer. Résultat gardé 30 s (5 s si rien ne répond).
*/
function ensureServerPbUrl() {
	if (activeUrl && Date.now() - checkedAt < 3e4) return Promise.resolve(activeUrl);
	probing ??= (async () => {
		const candidates = serverPbCandidates();
		let found = null;
		const results = [];
		for (const url of candidates) {
			const r = await probe(url);
			results.push(r);
			if (r.ok) {
				found = url;
				break;
			}
		}
		lastProbe = results;
		if (!found) console.error("[rozana] PocketBase injoignable :", results.map((r) => `${r.url} → ${r.reason}`).join(" | "));
		if (found && found !== candidates[0] && found !== activeUrl) console.warn(`[rozana] PocketBase injoignable à ${candidates[0]} : utilisation de ${found}.`);
		activeUrl = found ?? candidates[0];
		checkedAt = found ? Date.now() : Date.now() - 25e3;
		return activeUrl;
	})().finally(() => {
		probing = null;
	});
	return probing;
}
/**
* Crée une instance PocketBase propre à la requête (jamais partagée entre requêtes,
* pour éviter toute fuite de session). L'authentification vient du cookie `pb_auth`.
*/
function createServerPb(cookieHeader) {
	const pb = new PocketBase(serverPbUrl());
	pb.autoCancellation(false);
	pb.authStore.loadFromCookie(cookieHeader ?? "", PB_COOKIE);
	return pb;
}
/**
* Écrit le cookie de session. Il n'est PAS httpOnly : le SDK PocketBase du navigateur
* doit lire le jeton pour parler directement à PocketBase (et plus tard synchroniser
* la file hors ligne). Les données restent protégées par les règles d'accès PocketBase,
* vérifiées côté serveur à chaque requête. `SameSite=Lax` + `Secure` en production.
*/
function writeAuthCookie(pb, cookies, secure) {
	if (!pb.authStore.isValid) {
		cookies.delete(PB_COOKIE, { path: "/" });
		return;
	}
	cookies.set(PB_COOKIE, JSON.stringify({
		token: pb.authStore.token,
		record: pb.authStore.record
	}), {
		path: "/",
		httpOnly: false,
		secure,
		sameSite: "lax",
		maxAge: 1209600
	});
}
/** Indique si PocketBase répond et si l'inscription du premier compte est ouverte. */
async function getSetupStatus(pb) {
	try {
		const res = await pb.send("/api/rozana/setup-status", { method: "GET" });
		return {
			reachable: true,
			signupOpen: res.signupOpen === true,
			inviteRequired: res.inviteRequired === true
		};
	} catch (err) {
		const status = err.status;
		if (typeof status === "number" && status > 0) return {
			reachable: true,
			signupOpen: false,
			inviteRequired: false
		};
		return {
			reachable: false,
			tried: lastProbe.some((r) => !r.ok) && !lastProbe.some((r) => r.ok) ? lastProbe : [{
				url: pb.baseURL,
				ok: false,
				reason: describeError(err.originalError ?? err)
			}]
		};
	}
}
/** Cookie `Secure` en HTTPS et en production (sauf test local sur localhost en HTTP). */
function secureCookies(url) {
	if (url.protocol === "https:") return true;
	return !["localhost", "127.0.0.1"].includes(url.hostname);
}
export { publicPbUrl as a, getSetupStatus as i, createServerPb as n, secureCookies as o, ensureServerPbUrl as r, writeAuthCookie as s, PB_COOKIE as t };
