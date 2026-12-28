import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { t as $$AppLayout } from "./AppLayout_r26O4WEH.mjs";
import { t as PlanningApp } from "./PlanningApp_D-znKEEM.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { G as todayIn, L as isDayStr } from "./compute_7WKSwjKx.mjs";
// src/pages/planning/semaine.astro
var semaine_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Semaine,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Semaine = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Semaine;
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	const today = todayIn(Astro.locals.timezone);
	const param = Astro.url.searchParams.get("date");
	const date = isDayStr(param) ? param : today;
	const currency = Astro.locals.settings?.currency ?? "EUR";
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("nav.planning") }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PlanningApp", PlanningApp, {
		"client:load": true,
		"locale": locale,
		"today": today,
		"view": "week",
		"date": date,
		"currency": currency,
		"client:component-hydration": "load",
		"client:component-path": "@/components/calendar/PlanningApp",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/planning/semaine.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/planning/semaine.astro";
var $$url = "/planning/semaine";
// \0virtual:astro:page:src/pages/planning/semaine@_@astro
var page = () => semaine_exports;
export { page };
