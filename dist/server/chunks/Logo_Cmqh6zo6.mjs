import { N as addAttribute, O as renderTemplate, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
// src/components/layout/Logo.astro
createAstro("https://astro.build");
var $$Logo = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Logo;
	const { size = "sm", showFa = true } = Astro.props;
	const big = size === "lg";
	return renderTemplate`${maybeRenderHead($$result)}<a href="/dashboard" class="group inline-flex items-center gap-2.5 rounded-xl" aria-label="Rozana — روزانه"><span${addAttribute(["grid place-items-center rounded-2xl bg-coral shadow-soft transition-transform duration-200 group-hover:-rotate-6", big ? "size-14" : "size-10"], "class:list")} aria-hidden="true"><svg viewBox="0 0 32 32"${addAttribute(big ? "size-8" : "size-6", "class")} fill="none" stroke="var(--color-text)" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="M8.5 20a7.5 7.5 0 0 1 15 0" fill="var(--color-surface)"></path><path d="M16 6.5v3M7.5 11l2 2M24.5 11l-2 2"></path><path d="M5 20h22M10 25h12"></path></svg></span><span class="flex flex-col leading-none"><span${addAttribute(["font-display font-semibold text-ink", big ? "text-3xl" : "text-xl"], "class:list")} style="font-family: var(--font-display)">Rozana</span>${showFa && renderTemplate`<span${addAttribute(["text-ink-2", big ? "text-base mt-1" : "text-xs mt-0.5"], "class:list")} style="font-family: var(--font-fa)" lang="fa" dir="rtl">روزانه</span>`}</span></a>`;
}, "/home/runner/work/rozana/rozana/src/components/layout/Logo.astro", void 0);
export { $$Logo as t };
