import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { t as $$BaseLayout } from "./BaseLayout_9_ohLQ1e.mjs";
import { t as $$Logo } from "./Logo_Cmqh6zo6.mjs";
import { c as Button, i as Field } from "./primitives_BSQXiSbs.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { a as Sunrise } from "./illustrations_DvKgN9rL.mjs";
import { i as getSetupStatus } from "./server_C9hOMOQn.mjs";
import { t as $$PbDownNotice } from "./PbDownNotice_CQRwabrK.mjs";
import { n as InstallLink } from "./InstallApp_emVfhtN8.mjs";
import { useState } from "react";
import { Lock } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/auth/SignupForm.tsx
var MESSAGES = {
	invalid: "auth.signupInvalid",
	unavailable: "auth.pbDown",
	too_many: "auth.tooMany",
	closed: "auth.signupClosed",
	mismatch: "auth.passwordMismatch",
	too_short: "auth.passwordTooShort",
	email_taken: "auth.emailTaken",
	bad_invite: "auth.badInvite"
};
function SignupForm({ locale, inviteRequired = false }) {
	const t = useTranslations(locale);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const onSubmit = async (e) => {
		e.preventDefault();
		const form = new FormData(e.currentTarget);
		const password = String(form.get("password") ?? "");
		const passwordConfirm = String(form.get("passwordConfirm") ?? "");
		if (password.length < 10) return setError("too_short");
		if (password !== passwordConfirm) return setError("mismatch");
		setLoading(true);
		setError(null);
		try {
			const res = await fetch("/api/auth/register", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					name: form.get("name") ?? "",
					email: form.get("email"),
					password,
					passwordConfirm,
					invite: form.get("invite") ?? ""
				})
			});
			if (res.ok) {
				window.location.assign("/dashboard");
				return;
			}
			const body = await res.json().catch(() => ({}));
			setError(body.error ?? "invalid");
		} catch {
			setError("unavailable");
		}
		setLoading(false);
	};
	return /* @__PURE__ */ jsxs("form", {
		onSubmit,
		className: "flex flex-col gap-4",
		children: [
			inviteRequired && /* @__PURE__ */ jsx(Field, {
				label: t("auth.invite"),
				name: "invite",
				type: "text",
				autoComplete: "off",
				required: true,
				maxLength: 100,
				dir: "ltr",
				error: error === "bad_invite" ? t("auth.badInvite") : void 0
			}),
			/* @__PURE__ */ jsx(Field, {
				label: t("auth.name"),
				name: "name",
				type: "text",
				autoComplete: "given-name",
				maxLength: 60
			}),
			/* @__PURE__ */ jsx(Field, {
				label: t("auth.email"),
				name: "email",
				type: "email",
				autoComplete: "email",
				inputMode: "email",
				required: true,
				dir: "ltr"
			}),
			/* @__PURE__ */ jsx(Field, {
				label: t("auth.password"),
				name: "password",
				type: "password",
				autoComplete: "new-password",
				minLength: 10,
				required: true,
				dir: "ltr",
				hint: t("auth.passwordHint"),
				error: error === "too_short" ? t("auth.passwordTooShort") : void 0
			}),
			/* @__PURE__ */ jsx(Field, {
				label: t("auth.passwordConfirm"),
				name: "passwordConfirm",
				type: "password",
				autoComplete: "new-password",
				required: true,
				dir: "ltr",
				error: error === "mismatch" ? t("auth.passwordMismatch") : void 0
			}),
			error && error !== "too_short" && error !== "mismatch" && error !== "bad_invite" && /* @__PURE__ */ jsxs("p", {
				role: "alert",
				className: "rounded-2xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger",
				children: [t(MESSAGES[error]), error === "closed" && /* @__PURE__ */ jsxs(Fragment$1, { children: [" ", /* @__PURE__ */ jsx("a", {
					href: "/connexion",
					className: "underline",
					children: t("auth.haveAccount")
				})] })]
			}),
			/* @__PURE__ */ jsx(Button, {
				type: "submit",
				size: "lg",
				loading,
				className: "mt-2 w-full",
				children: loading ? t("auth.signupSubmitting") : t("auth.signupSubmit")
			})
		]
	});
}
// src/pages/inscription.astro
var inscription_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Inscription,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Inscription = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Inscription;
	if (Astro.locals.user) return Astro.redirect("/dashboard");
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	const status = await getSetupStatus(Astro.locals.pb);
	if (status.reachable && !status.signupOpen) return Astro.redirect("/connexion?closed=1");
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": t("auth.signupTitle") }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main class="grid min-h-dvh place-items-center px-5 py-[max(env(safe-area-inset-top),32px)]"><div class="w-full max-w-md animate-fade-up"><div class="mb-8 flex flex-col items-center gap-3 text-center">${renderComponent($$result, "Logo", $$Logo, { "size": "lg" })}<p class="font-display text-lg text-ink">${t("app.tagline")}</p></div><section class="card relative overflow-clip p-7 sm:p-9" aria-labelledby="signup-title"><div class="pointer-events-none absolute -end-8 -top-6 w-32 text-coral-strong/25" aria-hidden="true">${renderComponent($$result, "Sunrise", Sunrise, {})}</div><h1 id="signup-title" class="text-2xl font-semibold">${t("auth.signupTitle")}</h1><p class="mt-1 mb-6 text-ink-2">${t("auth.signupSubtitle")}</p>${!status.reachable && renderTemplate`${renderComponent($$result, "PbDownNotice", $$PbDownNotice, {
		"locale": locale,
		"tried": status.tried
	})}`}${renderComponent($$result, "SignupForm", SignupForm, {
		"client:load": true,
		"locale": locale,
		"inviteRequired": status.reachable && status.inviteRequired,
		"client:component-hydration": "load",
		"client:component-path": "@/components/auth/SignupForm",
		"client:component-export": "default"
	})}<p class="mt-5 text-center text-sm"><a href="/connexion" class="font-medium text-coral-strong underline-offset-4 hover:underline">${t("auth.haveAccount")}</a></p></section><p class="mt-6 flex items-center justify-center gap-1.5 text-sm text-ink">${renderComponent($$result, "Lock", Lock, {
		"className": "size-3.5",
		"aria-hidden": "true"
	})}${t("auth.private")}</p>${renderComponent($$result, "InstallLink", InstallLink, {
		"client:idle": true,
		"locale": locale,
		"client:component-hydration": "idle",
		"client:component-path": "@/components/layout/InstallApp",
		"client:component-export": "InstallLink"
	})}</div></main>` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/inscription.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/inscription.astro";
var $$url = "/inscription";
// \0virtual:astro:page:src/pages/inscription@_@astro
var page = () => inscription_exports;
export { page };
