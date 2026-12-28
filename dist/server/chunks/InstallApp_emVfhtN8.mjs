import { c as Button } from "./primitives_BSQXiSbs.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { useEffect, useState } from "react";
import { CheckCircle2, ChevronDown, Download, Share, Smartphone, SquarePlus, X } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/layout/InstallApp.tsx
var DISMISS_KEY = "rozana:install-dismissed";
function isMobile() {
	return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1;
}
function detect() {
	if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true) return "installed";
	if (window.__rozanaInstallPrompt) return "prompt";
	const ua = navigator.userAgent;
	return /iPhone|iPad|iPod/.test(ua) || ua.includes("Macintosh") && navigator.maxTouchPoints > 1 ? "ios" : "manual";
}
function usePlatform() {
	const [platform, setPlatform] = useState(null);
	useEffect(() => {
		setPlatform(detect());
		const onReady = () => setPlatform(detect());
		const onInstalled = () => setPlatform("installed");
		window.addEventListener("rozana:installable", onReady);
		window.addEventListener("appinstalled", onInstalled);
		return () => {
			window.removeEventListener("rozana:installable", onReady);
			window.removeEventListener("appinstalled", onInstalled);
		};
	}, []);
	const install = async () => {
		const ev = window.__rozanaInstallPrompt;
		if (!ev) return;
		await ev.prompt();
		const choice = await ev.userChoice.catch(() => ({ outcome: "dismissed" }));
		window.__rozanaInstallPrompt = null;
		setPlatform(choice.outcome === "accepted" ? "installed" : detect());
	};
	return [platform, install];
}
function Instructions({ platform, t }) {
	if (platform === "ios") return /* @__PURE__ */ jsxs("ol", {
		className: "flex flex-col gap-1.5 text-sm",
		children: [/* @__PURE__ */ jsxs("li", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ jsx(Share, {
				className: "size-4 shrink-0",
				"aria-hidden": true
			}), t("install.ios1")]
		}), /* @__PURE__ */ jsxs("li", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ jsx(SquarePlus, {
				className: "size-4 shrink-0",
				"aria-hidden": true
			}), t("install.ios2")]
		})]
	});
	return /* @__PURE__ */ jsx("p", {
		className: "text-sm",
		children: typeof navigator !== "undefined" && !isMobile() ? t("install.desktop") : t("install.manual")
	});
}
/** Section des paramètres : toujours disponible. */
function InstallSection({ locale }) {
	const t = useTranslations(locale);
	const [platform, install] = usePlatform();
	if (!platform) return null;
	if (platform === "installed") return /* @__PURE__ */ jsxs("p", {
		className: "flex items-center gap-2 text-sm",
		children: [/* @__PURE__ */ jsx(CheckCircle2, {
			className: "size-4 text-sage-strong",
			"aria-hidden": true
		}), t("install.already")]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-3",
		children: [/* @__PURE__ */ jsx("p", {
			className: "text-sm text-ink-2",
			children: t("install.why")
		}), platform === "prompt" ? /* @__PURE__ */ jsx(Button, {
			className: "self-start",
			icon: /* @__PURE__ */ jsx(Download, {
				className: "size-4",
				"aria-hidden": true
			}),
			onClick: () => void install(),
			children: t("install.button")
		}) : /* @__PURE__ */ jsx(Instructions, {
			platform,
			t
		})]
	});
}
/**
* Lien discret sous les formulaires de connexion et d'inscription : rien ne s'ouvre tout seul,
* les explications n'apparaissent que si la personne clique.
*/
function InstallLink({ locale }) {
	const t = useTranslations(locale);
	const [platform, install] = usePlatform();
	const [open, setOpen] = useState(false);
	if (!platform || platform === "installed") return null;
	return /* @__PURE__ */ jsx("div", {
		className: "mt-4 text-center text-sm",
		children: platform === "prompt" ? /* @__PURE__ */ jsxs("button", {
			type: "button",
			onClick: () => void install(),
			className: "inline-flex items-center gap-1.5 text-ink-2 underline-offset-4 hover:text-ink hover:underline",
			children: [/* @__PURE__ */ jsx(Smartphone, {
				className: "size-4",
				"aria-hidden": true
			}), t("install.link")]
		}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("button", {
			type: "button",
			"aria-expanded": open,
			onClick: () => setOpen((o) => !o),
			className: "inline-flex items-center gap-1.5 text-ink-2 underline-offset-4 hover:text-ink hover:underline",
			children: [
				/* @__PURE__ */ jsx(Smartphone, {
					className: "size-4",
					"aria-hidden": true
				}),
				t("install.link"),
				/* @__PURE__ */ jsx(ChevronDown, {
					className: `size-4 transition-transform ${open ? "rotate-180" : ""}`,
					"aria-hidden": true
				})
			]
		}), open && /* @__PURE__ */ jsxs("div", {
			className: "mx-auto mt-3 max-w-sm rounded-2xl border border-line/70 bg-surface/80 p-4 text-start",
			children: [/* @__PURE__ */ jsx("p", {
				className: "mb-2 text-sm text-ink-2",
				children: t("install.why")
			}), /* @__PURE__ */ jsx(Instructions, {
				platform,
				t
			})]
		})] })
	});
}
/** Petite carte d'accueil : une seule fois, fermable définitivement. */
function InstallHint({ locale }) {
	const t = useTranslations(locale);
	const [platform, install] = usePlatform();
	const [hidden, setHidden] = useState(true);
	useEffect(() => {
		try {
			setHidden(localStorage.getItem(DISMISS_KEY) === "1");
		} catch {
			setHidden(false);
		}
	}, []);
	const dismiss = () => {
		setHidden(true);
		try {
			localStorage.setItem(DISMISS_KEY, "1");
		} catch {}
	};
	if (hidden || !platform || platform === "installed") return null;
	return /* @__PURE__ */ jsxs("aside", {
		"aria-label": t("install.title"),
		className: "mb-4 flex animate-fade-up items-start gap-3 rounded-card border border-line/70 bg-surface/90 p-4 shadow-soft",
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "grid size-10 shrink-0 place-items-center rounded-xl bg-coral",
				"aria-hidden": true,
				children: /* @__PURE__ */ jsx(Download, { className: "size-5" })
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "font-medium",
						children: t("install.title")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mb-2 text-sm text-ink-2",
						children: t("install.why")
					}),
					platform === "prompt" ? /* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ jsx(Button, {
							size: "sm",
							onClick: () => void install().then(dismiss),
							children: t("install.button")
						}), /* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "ghost",
							onClick: dismiss,
							children: t("install.noThanks")
						})]
					}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Instructions, {
						platform,
						t
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: dismiss,
						className: "mt-2 text-sm font-medium text-coral-strong hover:underline",
						children: t("install.noThanks")
					})] })
				]
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: dismiss,
				className: "grid size-9 shrink-0 place-items-center rounded-full hover:bg-ink/5",
				"aria-label": t("install.close"),
				children: /* @__PURE__ */ jsx(X, {
					className: "size-4",
					"aria-hidden": true
				})
			})
		]
	});
}
export { InstallLink as n, InstallSection as r, InstallHint as t };
