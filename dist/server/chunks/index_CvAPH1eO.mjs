import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, N as addAttribute, O as renderTemplate, P as defineScriptVars, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { t as $$BaseLayout } from "./BaseLayout_9_ohLQ1e.mjs";
// src/pages/planning/index.astro
var planning_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const date = Astro.url.searchParams.get("date");
	const q = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? `?date=${date}` : "";
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Planning" }, { "default": ($$result) => renderTemplate`<script>(function(){${defineScriptVars({ q })}
    location.replace((window.innerWidth < 768 ? '/planning/jour' : '/planning/semaine') + q);
  })();<\/script>${maybeRenderHead($$result)}<noscript><meta http-equiv="refresh"${addAttribute(`0;url=/planning/semaine${q}`, "content")}></noscript>` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/planning/index.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/planning/index.astro";
var $$url = "/planning";
// \0virtual:astro:page:src/pages/planning/index@_@astro
var page = () => planning_exports;
export { page };
