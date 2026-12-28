import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as $$BaseLayout } from "./BaseLayout_9_ohLQ1e.mjs";
import { t as $$Logo } from "./Logo_Cmqh6zo6.mjs";
import { c as Button, i as Field } from "./primitives_BSQXiSbs.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { a as Sunrise } from "./illustrations_DvKgN9rL.mjs";
import { i as getSetupStatus } from "./server_C9hOMOQn.mjs";
import { t as $$PbDownNotice } from "./PbDownNotice_CQRwabrK.mjs";
import { n as InstallLink } from "./InstallApp_emVfhtN8.mjs";
import { C as renderComponent, O as renderTemplate, j as createRenderInstruction, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { useState } from "react";
import { Lock } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// src/components/auth/LoginForm.tsx
/** Autorise uniquement une redirection interne (évite les redirections ouvertes). */
function safeNext(next) {
	return next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
}
function LoginForm({ locale, next }) {
	const t = useTranslations(locale);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const onSubmit = async (e) => {
		e.preventDefault();
		const form = new FormData(e.currentTarget);
		setLoading(true);
		setError(null);
		try {
			const res = await fetch("/api/auth/login", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					email: form.get("email"),
					password: form.get("password")
				})
			});
			if (res.ok) {
				window.location.assign(safeNext(next));
				return;
			}
			const body = await res.json().catch(() => ({}));
			setError(body.error ?? "invalid");
		} catch {
			setError("unavailable");
		}
		setLoading(false);
	};
	const messages = {
		invalid: t("auth.invalid"),
		unavailable: t("auth.pbDown"),
		too_many: t("auth.tooMany")
	};
	return /* @__PURE__ */ jsxs("form", {
		onSubmit,
		className: "flex flex-col gap-4",
		noValidate: false,
		children: [
			/* @__PURE__ */ jsx(Field, {
				label: t("auth.email"),
				name: "email",
				type: "email",
				autoComplete: "username",
				inputMode: "email",
				required: true,
				dir: "ltr"
			}),
			/* @__PURE__ */ jsx(Field, {
				label: t("auth.password"),
				name: "password",
				type: "password",
				autoComplete: "current-password",
				required: true,
				dir: "ltr"
			}),
			error && /* @__PURE__ */ jsx("p", {
				role: "alert",
				className: "rounded-2xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger",
				children: messages[error]
			}),
			/* @__PURE__ */ jsx(Button, {
				type: "submit",
				size: "lg",
				loading,
				className: "mt-2 w-full",
				children: loading ? t("auth.submitting") : t("auth.submit")
			})
		]
	});
}
// src/pages/connexion.astro
var connexion_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Connexion,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Connexion = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Connexion;
	if (Astro.locals.user) return Astro.redirect("/dashboard");
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	const params = Astro.url.searchParams;
	const notice = params.get("expired") ? t("auth.expired") : params.get("bye") ? t("auth.loggedOut") : params.get("closed") ? t("auth.signupClosed") : null;
	const status = await getSetupStatus(Astro.locals.pb);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": t("auth.title") }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main class="grid min-h-dvh place-items-center px-5 py-[max(env(safe-area-inset-top),32px)]"><div class="w-full max-w-md animate-fade-up"><div class="mb-8 flex flex-col items-center gap-3 text-center">${renderComponent($$result, "Logo", $$Logo, { "size": "lg" })}<p class="font-display text-lg text-ink">${t("app.tagline")}</p></div><section class="card relative overflow-clip p-7 sm:p-9" aria-labelledby="login-title"><div class="pointer-events-none absolute -end-8 -top-6 w-32 text-coral-strong/25" aria-hidden="true">${renderComponent($$result, "Sunrise", Sunrise, {})}</div><h1 id="login-title" class="text-2xl font-semibold">${t("auth.welcome")}</h1><p class="mt-1 mb-6 text-ink-2">${t("auth.subtitle")}</p>${notice && renderTemplate`<p role="status" class="mb-4 rounded-2xl bg-apricot-soft px-4 py-3 text-sm font-medium">${notice}</p>`}${!status.reachable && renderTemplate`${renderComponent($$result, "PbDownNotice", $$PbDownNotice, {
		"locale": locale,
		"tried": status.tried
	})}`}${renderComponent($$result, "LoginForm", LoginForm, {
		"client:load": true,
		"locale": locale,
		"next": params.get("next"),
		"client:component-hydration": "load",
		"client:component-path": "@/components/auth/LoginForm",
		"client:component-export": "default"
	})}${status.reachable && status.signupOpen && renderTemplate`<p class="mt-5 text-center text-sm"><a href="/inscription" class="font-medium text-coral-strong underline-offset-4 hover:underline">${t("auth.signupLink")}</a></p>`}</section><p class="mt-6 flex items-center justify-center gap-1.5 text-sm text-ink">${renderComponent($$result, "Lock", Lock, {
		"className": "size-3.5",
		"aria-hidden": "true"
	})}${t("auth.private")}</p>${renderComponent($$result, "InstallLink", InstallLink, {
		"client:idle": true,
		"locale": locale,
		"client:component-hydration": "idle",
		"client:component-path": "@/components/layout/InstallApp",
		"client:component-export": "InstallLink"
	})}</div></main>${params.get("bye") && renderTemplate`${renderScript($$result, "/home/runner/work/rozana/rozana/src/pages/connexion.astro?astro&type=script&index=0&lang.ts")}`}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/connexion.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/connexion.astro";
var $$url = "/connexion";
// \0virtual:astro:page:src/pages/connexion@_@astro
var page = () => connexion_exports;
export { page };
