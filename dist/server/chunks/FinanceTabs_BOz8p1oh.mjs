import { N as addAttribute, O as renderTemplate, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { a as getDictionary } from "./i18n_Dyh3qwZr.mjs";
// src/components/finance/FinanceTabs.astro
createAstro("https://astro.build");
var $$FinanceTabs = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FinanceTabs;
	const L = getDictionary(Astro.locals.locale).subnav;
	const path = Astro.url.pathname.replace(/\/$/, "");
	const tabs = [
		{
			href: "/finances",
			label: L.overview
		},
		{
			href: "/finances/transactions",
			label: L.transactions
		},
		{
			href: "/finances/budgets",
			label: L.budgets
		},
		{
			href: "/finances/recurrences",
			label: L.recurring
		},
		{
			href: "/finances/epargne",
			label: L.savings
		},
		{
			href: "/finances/transferts",
			label: L.transfers
		},
		{
			href: "/finances/bilans",
			label: L.reports
		}
	];
	return renderTemplate`${maybeRenderHead($$result)}<nav class="no-scrollbar -mx-4 mb-5 overflow-x-auto px-4 pb-1 md:mx-0 md:overflow-visible md:px-0"${addAttribute(getDictionary(Astro.locals.locale).nav.finances, "aria-label")}><ul class="flex w-max gap-2 md:w-auto md:flex-wrap">${tabs.map((tab) => renderTemplate`<li><a${addAttribute(tab.href, "href")}${addAttribute(path === tab.href ? "page" : void 0, "aria-current")}${addAttribute(["inline-flex h-10 items-center rounded-pill px-4 text-sm font-medium whitespace-nowrap transition-colors", path === tab.href ? "bg-coral shadow-soft" : "bg-surface/70 hover:bg-surface"], "class:list")}>${tab.label}</a></li>`)}</ul></nav>`;
}, "/home/runner/work/rozana/rozana/src/components/finance/FinanceTabs.astro", void 0);
export { $$FinanceTabs as t };
