// src/lib/server/env.ts
/**
* Variables d'environnement côté serveur, lues À L'EXÉCUTION (process.env) :
* les secrets ne sont jamais figés dans le build ni envoyés au navigateur.
* En développement, Astro/Vite les fournit via import.meta.env.
*/
function serverEnv(name) {
	return (typeof process !== "undefined" ? process.env[name] : void 0) || Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": void 0,
		"SSR": true
	}, {})[name] || void 0;
}
export { serverEnv as t };
