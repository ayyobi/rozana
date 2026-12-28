import { A as renderHead, N as addAttribute, O as renderTemplate, T as renderSlot } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { c as useTranslations, i as dirOf } from "./i18n_Dyh3qwZr.mjs";
import { a as publicPbUrl } from "./server_C9hOMOQn.mjs";
// src/layouts/BaseLayout.astro
createAstro("https://astro.build");
var $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BaseLayout;
	const { title } = Astro.props;
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	const fullTitle = title ? `${title} · Rozana` : `Rozana — ${t("app.tagline")}`;
	return renderTemplate`<html${addAttribute(locale, "lang")}${addAttribute(dirOf(locale), "dir")}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="description"${addAttribute(t("app.tagline"), "content")}><meta name="theme-color" content="#EEE7DD"><meta name="color-scheme" content="light"><meta name="robots" content="noindex, nofollow"><!-- Adresse publique de PocketBase, fournie par le serveur à chaque page (pas figée au build). --><meta name="rozana-pb-url"${addAttribute(publicPbUrl(), "content")}><!-- iOS : application installée sur l'écran d'accueil --><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="Rozana"><link rel="manifest" href="/manifest.webmanifest"><link rel="icon" href="/icons/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/icons/apple-touch-icon.png"><title>${fullTitle}</title><script>
      // Garde l'événement d'installation du navigateur (il arrive avant React) ;
      // il n'est utilisé que si l'utilisatrice clique sur « Installer ».
      window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        window.__rozanaInstallPrompt = e;
        window.dispatchEvent(new Event('rozana:installable'));
      });
    <\/script>${renderHead($$result)}</head><body class="text-ink antialiased">${renderSlot($$result, $$slots["default"])}</body></html>`;
}, "/home/runner/work/rozana/rozana/src/layouts/BaseLayout.astro", void 0);
export { $$BaseLayout as t };
