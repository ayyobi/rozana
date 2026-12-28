import { O as renderTemplate, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
// src/components/auth/PbDownNotice.astro
createAstro("https://astro.build");
var $$PbDownNotice = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PbDownNotice;
	const { locale, tried } = Astro.props;
	const t = useTranslations(locale);
	return renderTemplate`${maybeRenderHead($$result)}<div role="alert" class="mb-4 rounded-2xl bg-danger/10 px-4 py-3 text-sm text-danger"><p class="font-medium">${t("auth.pbDown")}</p>${tried.length > 0 && renderTemplate`<ul class="mt-2 space-y-1 text-xs" dir="ltr">${tried.map((r) => renderTemplate`<li class="break-all"><code>${r.url}</code> → ${r.reason}</li>`)}</ul>`}</div>`;
}, "/home/runner/work/rozana/rozana/src/components/auth/PbDownNotice.astro", void 0);
export { $$PbDownNotice as t };
