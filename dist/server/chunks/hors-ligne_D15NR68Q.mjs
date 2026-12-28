import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { t as $$BaseLayout } from "./BaseLayout_9_ohLQ1e.mjs";
import { t as $$Logo } from "./Logo_Cmqh6zo6.mjs";
import { a as Sunrise } from "./illustrations_DvKgN9rL.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
// src/pages/hors-ligne.astro
var hors_ligne_exports = /* @__PURE__ */ __exportAll({
	default: () => $$HorsLigne,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$HorsLigne = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$HorsLigne;
	const t = useTranslations(Astro.locals.locale);
	Astro.response.headers.set("Cache-Control", "public, max-age=3600");
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": t("offline.title") }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main class="grid min-h-dvh place-items-center px-6 text-center"><div class="flex max-w-sm flex-col items-center gap-4">${renderComponent($$result, "Logo", $$Logo, { "size": "lg" })}<div class="w-32 text-coral-strong/70" aria-hidden="true">${renderComponent($$result, "Sunrise", Sunrise, {})}</div><h1 class="text-2xl font-semibold">${t("offline.title")}</h1><p class="text-ink-2">${t("offline.text")}</p><button type="button" onclick="location.reload()" class="h-11 rounded-pill bg-coral px-6 font-medium">${t("common.retry")}</button></div></main>` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/hors-ligne.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/hors-ligne.astro";
var $$url = "/hors-ligne";
// \0virtual:astro:page:src/pages/hors-ligne@_@astro
var page = () => hors_ligne_exports;
export { page };
