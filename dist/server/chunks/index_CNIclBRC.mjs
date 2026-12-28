import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { t as $$AppLayout } from "./AppLayout_r26O4WEH.mjs";
import { t as ProjectsApp } from "./ProjectsApp_CzDxtUUL.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { G as todayIn } from "./compute_7WKSwjKx.mjs";
// src/pages/projets/index.astro
var projets_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("nav.projects") }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ProjectsApp", ProjectsApp, {
		"client:load": true,
		"locale": locale,
		"today": todayIn(Astro.locals.timezone),
		"client:component-hydration": "load",
		"client:component-path": "@/components/projects/ProjectsApp",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/projets/index.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/projets/index.astro";
var $$url = "/projets";
// \0virtual:astro:page:src/pages/projets/index@_@astro
var page = () => projets_exports;
export { page };
