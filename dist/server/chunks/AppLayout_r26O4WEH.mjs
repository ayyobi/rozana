import { C as renderComponent, N as addAttribute, O as renderTemplate, T as renderSlot, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { t as $$BaseLayout } from "./BaseLayout_9_ohLQ1e.mjs";
import { t as $$Logo } from "./Logo_Cmqh6zo6.mjs";
import { c as useTranslations, o as intlTag, r as baseTag } from "./i18n_Dyh3qwZr.mjs";
import { c as Button, o as RoundCheckbox, u as cn } from "./primitives_BSQXiSbs.mjs";
import { B as parseDay, G as todayIn, c as parseAmountToCents, n as centsToInput } from "./compute_7WKSwjKx.mjs";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import PocketBase, { ClientResponseError } from "pocketbase";
import { AlertTriangle, BarChart3, CalendarDays, CalendarPlus, CheckCircle2, CheckSquare, ChevronDown, CircleAlert, CloudOff, Ellipsis, FolderHeart, FolderPlus, House, Info, LogOut, PiggyBank, Plus, RefreshCw, Settings, Sparkles, Sprout, Trash2, TrendingDown, TrendingUp, Wallet, X } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { atom } from "nanostores";
import { useStore } from "@nanostores/react";
// src/lib/navigation.ts
var NAV_ITEMS = [
	{
		href: "/dashboard",
		label: "nav.dashboard",
		icon: House,
		mobile: true
	},
	{
		href: "/planning",
		label: "nav.planning",
		icon: CalendarDays,
		mobile: true
	},
	{
		href: "/taches",
		label: "nav.tasks",
		icon: CheckSquare,
		mobile: true
	},
	{
		href: "/projets",
		label: "nav.projects",
		icon: FolderHeart
	},
	{
		href: "/habitudes",
		label: "nav.habits",
		icon: Sprout
	},
	{
		href: "/finances",
		label: "nav.finances",
		icon: Wallet,
		mobile: true
	},
	{
		href: "/statistiques",
		label: "nav.stats",
		icon: BarChart3
	},
	{
		href: "/assistant",
		label: "nav.assistant",
		icon: Sparkles
	},
	{
		href: "/parametres",
		label: "nav.settings",
		icon: Settings
	}
];
function isActive(pathname, href) {
	return pathname === href || pathname.startsWith(href + "/");
}
// src/components/layout/Sidebar.astro
createAstro("https://astro.build");
var $$Sidebar = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Sidebar;
	const t = useTranslations(Astro.locals.locale);
	const path = Astro.url.pathname;
	return renderTemplate`${maybeRenderHead($$result)}<aside class="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-8 px-5 py-7 lg:flex"${addAttribute(t("nav.main"), "aria-label")}><div class="px-2">${renderComponent($$result, "Logo", $$Logo, {})}</div><nav class="flex flex-1 flex-col gap-1"${addAttribute(t("nav.main"), "aria-label")}>${NAV_ITEMS.map((item) => {
		const active = isActive(path, item.href);
		const Icon = item.icon;
		return renderTemplate`<a${addAttribute(item.href, "href")}${addAttribute(active ? "page" : void 0, "aria-current")}${addAttribute(["flex h-11 items-center gap-3 rounded-2xl px-3.5 text-[0.95rem] font-medium transition-colors duration-200", active ? "bg-surface text-ink shadow-soft" : "text-ink hover:bg-surface/55"], "class:list")}><span${addAttribute(["grid size-8 place-items-center rounded-xl transition-colors", active ? "bg-coral" : "bg-transparent"], "class:list")}>${renderComponent($$result, "Icon", Icon, {
			"className": "size-[18px]",
			"strokeWidth": 1.9,
			"aria-hidden": "true"
		})}</span>${t(item.label)}</a>`;
	})}</nav><div class="rounded-card bg-surface/70 p-4"><p class="font-display text-sm text-ink">${t("app.tagline")}</p><form method="post" action="/api/auth/logout" class="mt-3"><button type="submit" class="inline-flex h-10 items-center gap-2 rounded-pill px-3 text-sm font-medium text-ink hover:bg-ink/5">${renderComponent($$result, "LogOut", LogOut, {
		"className": "size-4 rtl:-scale-x-100",
		"aria-hidden": "true"
	})}${t("nav.logout")}</button></form></div></aside>`;
}, "/home/runner/work/rozana/rozana/src/components/layout/Sidebar.astro", void 0);
// src/components/layout/BottomNav.astro
createAstro("https://astro.build");
var $$BottomNav = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BottomNav;
	const t = useTranslations(Astro.locals.locale);
	const path = Astro.url.pathname;
	const primary = NAV_ITEMS.filter((i) => i.mobile);
	const secondary = NAV_ITEMS.filter((i) => !i.mobile);
	const moreActive = secondary.some((i) => isActive(path, i.href));
	return renderTemplate`${maybeRenderHead($$result)}<nav class="fixed inset-x-0 bottom-0 z-40 border-t border-line/60 bg-surface/92 backdrop-blur-md pb-safe lg:hidden"${addAttribute(t("nav.main"), "aria-label")} data-astro-cid-rsd2ja6b><ul class="mx-auto grid h-16 max-w-xl grid-cols-5" data-astro-cid-rsd2ja6b>${primary.map((item) => {
		const active = isActive(path, item.href);
		const Icon = item.icon;
		return renderTemplate`<li data-astro-cid-rsd2ja6b><a${addAttribute(item.href, "href")}${addAttribute(active ? "page" : void 0, "aria-current")} class="flex h-full flex-col items-center justify-center gap-0.5 text-[0.7rem] font-medium text-ink" data-astro-cid-rsd2ja6b><span${addAttribute(["grid h-7 w-12 place-items-center rounded-pill transition-colors duration-200", active ? "bg-coral" : ""], "class:list")} data-astro-cid-rsd2ja6b>${renderComponent($$result, "Icon", Icon, {
			"className": "size-5",
			"strokeWidth": active ? 2.2 : 1.8,
			"aria-hidden": "true",
			"data-astro-cid-rsd2ja6b": true
		})}</span>${t(item.label)}</a></li>`;
	})}<li data-astro-cid-rsd2ja6b><button type="button" popovertarget="more-menu" class="flex h-full w-full flex-col items-center justify-center gap-0.5 text-[0.7rem] font-medium text-ink" data-astro-cid-rsd2ja6b><span${addAttribute(["grid h-7 w-12 place-items-center rounded-pill", moreActive ? "bg-coral" : ""], "class:list")} data-astro-cid-rsd2ja6b>${renderComponent($$result, "Ellipsis", Ellipsis, {
		"className": "size-5",
		"aria-hidden": "true",
		"data-astro-cid-rsd2ja6b": true
	})}</span>${t("nav.more")}</button></li></ul></nav><!-- Feuille « Plus » (API Popover native : fonctionne sans JavaScript) --><div id="more-menu" popover class="sheet m-0 mt-auto w-full max-w-none rounded-t-[28px] border-0 bg-surface p-5 text-ink shadow-lift lg:hidden" style="padding-bottom: max(env(safe-area-inset-bottom), 20px)" data-astro-cid-rsd2ja6b><div class="mx-auto mb-4 h-1.5 w-10 rounded-pill bg-ink/15" aria-hidden="true" data-astro-cid-rsd2ja6b></div><ul class="grid grid-cols-3 gap-3" data-astro-cid-rsd2ja6b>${secondary.map((item) => {
		const Icon = item.icon;
		const active = isActive(path, item.href);
		return renderTemplate`<li data-astro-cid-rsd2ja6b><a${addAttribute(item.href, "href")}${addAttribute(active ? "page" : void 0, "aria-current")}${addAttribute(["flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl text-sm font-medium", active ? "bg-coral" : "bg-bg/50 hover:bg-bg/80"], "class:list")} data-astro-cid-rsd2ja6b>${renderComponent($$result, "Icon", Icon, {
			"className": "size-6",
			"strokeWidth": 1.8,
			"aria-hidden": "true",
			"data-astro-cid-rsd2ja6b": true
		})}${t(item.label)}</a></li>`;
	})}<li data-astro-cid-rsd2ja6b><form method="post" action="/api/auth/logout" class="h-full" data-astro-cid-rsd2ja6b><button type="submit" class="flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-2xl bg-bg/50 text-sm font-medium hover:bg-bg/80" data-astro-cid-rsd2ja6b>${renderComponent($$result, "LogOut", LogOut, {
		"className": "size-6 rtl:-scale-x-100",
		"strokeWidth": 1.8,
		"aria-hidden": "true",
		"data-astro-cid-rsd2ja6b": true
	})}${t("nav.logout")}</button></form></li></ul></div>`;
}, "/home/runner/work/rozana/rozana/src/components/layout/BottomNav.astro", void 0);
// src/components/ui/Modal.tsx
/**
* Modale accessible basée sur <dialog> : piège du focus, Échap et fond gérés par le navigateur.
* Sur mobile elle s'affiche comme une feuille ancrée en bas (bottom sheet).
*/
function Modal({ open, onClose, title, closeLabel, children, className }) {
	const ref = useRef(null);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (open && !el.open) el.showModal();
		if (!open && el.open) el.close();
	}, [open]);
	return /* @__PURE__ */ jsxs("dialog", {
		ref,
		onClose,
		onClick: (e) => {
			if (e.target === e.currentTarget) onClose();
		},
		"aria-labelledby": "modal-title",
		className: cn("m-0 mt-auto w-full max-w-none rounded-t-[28px] bg-surface p-0 text-ink shadow-lift", "md:m-auto md:max-w-lg md:rounded-card", "backdrop:bg-[#2f2925]/30 backdrop:backdrop-blur-[2px]", "open:animate-fade-up", className),
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-center justify-between gap-4 px-6 pt-5",
			children: [/* @__PURE__ */ jsx("h2", {
				id: "modal-title",
				className: "text-xl font-semibold",
				children: title
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: onClose,
				className: "grid size-10 place-items-center rounded-full text-ink-2 hover:bg-ink/5",
				"aria-label": closeLabel,
				children: /* @__PURE__ */ jsx(X, {
					className: "size-5",
					"aria-hidden": true
				})
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "px-6 pt-3 pb-[max(env(safe-area-inset-bottom),24px)]",
			children
		})]
	});
}
// src/components/ui/forms.tsx
var fieldClass = "w-full rounded-field border border-line bg-white/70 px-3.5 text-base text-ink placeholder:text-ink-2/70 outline-none transition-[border-color,box-shadow] duration-200 focus:border-coral-strong focus:shadow-[0_0_0_4px_rgb(217_164_127/0.3)] disabled:opacity-60";
function Label({ htmlFor, children, optional }) {
	return /* @__PURE__ */ jsxs("label", {
		htmlFor,
		className: "text-sm font-medium text-ink",
		children: [children, optional && /* @__PURE__ */ jsxs("span", {
			className: "ms-1 font-normal text-ink-2",
			children: [
				"(",
				optional,
				")"
			]
		})]
	});
}
function Input({ label, error, hint, optional, className, ...rest }) {
	const id = useId();
	return /* @__PURE__ */ jsxs("div", {
		className: cn("flex flex-col gap-1.5", className),
		children: [
			/* @__PURE__ */ jsx(Label, {
				htmlFor: id,
				optional,
				children: label
			}),
			/* @__PURE__ */ jsx("input", {
				id,
				"aria-invalid": error ? true : void 0,
				className: cn(fieldClass, "h-11", error && "border-danger"),
				...rest
			}),
			error ? /* @__PURE__ */ jsx("p", {
				className: "text-sm text-danger",
				children: error
			}) : hint ? /* @__PURE__ */ jsx("p", {
				className: "text-xs text-ink-2",
				children: hint
			}) : null
		]
	});
}
function TextArea({ label, error, hint, optional, className, ...rest }) {
	const id = useId();
	return /* @__PURE__ */ jsxs("div", {
		className: cn("flex flex-col gap-1.5", className),
		children: [
			/* @__PURE__ */ jsx(Label, {
				htmlFor: id,
				optional,
				children: label
			}),
			/* @__PURE__ */ jsx("textarea", {
				id,
				rows: 3,
				className: cn(fieldClass, "min-h-20 py-2.5", error && "border-danger"),
				...rest
			}),
			error ? /* @__PURE__ */ jsx("p", {
				className: "text-sm text-danger",
				children: error
			}) : hint ? /* @__PURE__ */ jsx("p", {
				className: "text-xs text-ink-2",
				children: hint
			}) : null
		]
	});
}
function Select({ label, error, hint, optional, className, options, ...rest }) {
	const id = useId();
	return /* @__PURE__ */ jsxs("div", {
		className: cn("flex flex-col gap-1.5", className),
		children: [
			/* @__PURE__ */ jsx(Label, {
				htmlFor: id,
				optional,
				children: label
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "relative",
				children: [/* @__PURE__ */ jsx("select", {
					id,
					className: cn(fieldClass, "h-11 appearance-none pe-9", error && "border-danger"),
					...rest,
					children: options.map((o) => /* @__PURE__ */ jsx("option", {
						value: o.value,
						children: o.label
					}, o.value))
				}), /* @__PURE__ */ jsx(ChevronDown, {
					className: "pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-ink-2",
					"aria-hidden": true
				})]
			}),
			error ? /* @__PURE__ */ jsx("p", {
				className: "text-sm text-danger",
				children: error
			}) : hint ? /* @__PURE__ */ jsx("p", {
				className: "text-xs text-ink-2",
				children: hint
			}) : null
		]
	});
}
function Toggle({ label, checked, onChange, hint, disabled }) {
	const id = useId();
	return /* @__PURE__ */ jsxs("div", {
		className: "flex items-start justify-between gap-4 py-1",
		children: [/* @__PURE__ */ jsxs("label", {
			htmlFor: id,
			className: "flex flex-col",
			children: [/* @__PURE__ */ jsx("span", {
				className: "text-sm font-medium",
				children: label
			}), hint && /* @__PURE__ */ jsx("span", {
				className: "text-xs text-ink-2",
				children: hint
			})]
		}), /* @__PURE__ */ jsx("button", {
			id,
			type: "button",
			role: "switch",
			"aria-checked": checked,
			disabled,
			onClick: () => onChange(!checked),
			className: cn("relative h-7 w-12 shrink-0 rounded-pill transition-colors duration-200 disabled:opacity-50", checked ? "bg-coral-strong" : "bg-ink/15"),
			children: /* @__PURE__ */ jsx("span", { className: cn("absolute top-1 size-5 rounded-full bg-white shadow transition-[inset-inline-start] duration-200", checked ? "start-6" : "start-1") })
		})]
	});
}
/** Boutons segmentés (choix exclusif). */
function Segmented({ value, onChange, options, label, size = "md" }) {
	return /* @__PURE__ */ jsx("div", {
		role: "radiogroup",
		"aria-label": label,
		className: "inline-flex flex-wrap gap-1 rounded-pill bg-surface/70 p-1 shadow-soft",
		children: options.map((o) => /* @__PURE__ */ jsx("button", {
			type: "button",
			role: "radio",
			"aria-checked": value === o.value,
			onClick: () => onChange(o.value),
			className: cn("rounded-pill font-medium transition-colors duration-200", size === "sm" ? "h-8 px-3 text-xs" : "h-9 px-4 text-sm", value === o.value ? "bg-coral text-ink shadow-soft" : "text-ink hover:bg-ink/5"),
			children: o.label
		}, o.value))
	});
}
/** Section « options avancées » dépliable. */
function Disclosure({ title, children, defaultOpen = false }) {
	const [open, setOpen] = useState(defaultOpen);
	return /* @__PURE__ */ jsxs("div", {
		className: "rounded-2xl border border-line/80",
		children: [/* @__PURE__ */ jsxs("button", {
			type: "button",
			"aria-expanded": open,
			onClick: () => setOpen(!open),
			className: "flex w-full items-center justify-between gap-2 px-4 py-3 text-sm font-medium",
			children: [title, /* @__PURE__ */ jsx(ChevronDown, {
				className: cn("size-4 transition-transform duration-200", open && "rotate-180"),
				"aria-hidden": true
			})]
		}), open && /* @__PURE__ */ jsx("div", {
			className: "flex flex-col gap-4 border-t border-line/80 px-4 py-4",
			children
		})]
	});
}
var PALETTE = [
	"#D9A47F",
	"#E7D29E",
	"#EAD3BF",
	"#C6D3BD",
	"#B9D3D6",
	"#C9C2DD",
	"#E3B9A3",
	"#D5CFC6",
	"#9C4F31",
	"#4B6542"
];
function ColorPicker({ label, value, onChange }) {
	return /* @__PURE__ */ jsxs("fieldset", {
		className: "flex flex-col gap-1.5",
		children: [/* @__PURE__ */ jsx("legend", {
			className: "mb-1.5 text-sm font-medium",
			children: label
		}), /* @__PURE__ */ jsx("div", {
			className: "flex flex-wrap gap-2",
			children: PALETTE.map((c) => /* @__PURE__ */ jsx("button", {
				type: "button",
				"aria-label": c,
				"aria-pressed": value === c,
				onClick: () => onChange(c),
				className: cn("size-8 rounded-full border-2 transition-transform", value === c ? "scale-110 border-ink" : "border-white/80"),
				style: { background: c }
			}, c))
		})]
	});
}
/** Confirmation (suppression, etc.). */
function ConfirmDialog({ open, title, message, confirmLabel, cancelLabel, closeLabel, danger = true, onConfirm, onClose }) {
	const [busy, setBusy] = useState(false);
	return /* @__PURE__ */ jsxs(Modal, {
		open,
		onClose,
		title,
		closeLabel,
		children: [/* @__PURE__ */ jsx("p", {
			className: "text-ink-2",
			children: message
		}), /* @__PURE__ */ jsxs("div", {
			className: "mt-6 flex justify-end gap-2",
			children: [/* @__PURE__ */ jsx(Button, {
				variant: "secondary",
				onClick: onClose,
				children: cancelLabel
			}), /* @__PURE__ */ jsx(Button, {
				variant: danger ? "danger" : "primary",
				loading: busy,
				onClick: async () => {
					setBusy(true);
					try {
						await onConfirm();
					} finally {
						setBusy(false);
					}
				},
				children: confirmLabel
			})]
		})]
	});
}
function PageHeader({ title, subtitle, actions }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "mb-5 flex flex-wrap items-end justify-between gap-3",
		children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
			className: "text-3xl font-semibold sm:text-4xl",
			children: title
		}), subtitle && /* @__PURE__ */ jsx("p", {
			className: "mt-1 text-ink-2",
			children: subtitle
		})] }), actions && /* @__PURE__ */ jsx("div", {
			className: "flex flex-wrap items-center gap-2",
			children: actions
		})]
	});
}
// src/lib/utils/format.ts
/** Formate un jour AAAA-MM-JJ (sans décalage de fuseau). */
function fmtDay(day, locale, style = "medium") {
	if (!day) return "";
	const opts = style === "short" ? {
		day: "numeric",
		month: "short"
	} : style === "long" ? {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric"
	} : style === "weekday" ? {
		weekday: "short",
		day: "numeric",
		month: "short"
	} : {
		day: "numeric",
		month: "short",
		year: "numeric"
	};
	return new Intl.DateTimeFormat(intlTag(locale), {
		...opts,
		timeZone: "UTC"
	}).format(parseDay(day));
}
function fmtMonth(day, locale) {
	const s = new Intl.DateTimeFormat(intlTag(locale), {
		month: "long",
		year: "numeric",
		timeZone: "UTC"
	}).format(parseDay(day));
	return s.charAt(0).toUpperCase() + s.slice(1);
}
function fmtNumber(n, locale, opts) {
	return new Intl.NumberFormat(intlTag(locale), opts).format(n);
}
/** « HH:mm » affiché avec les chiffres de la langue. */
function fmtTime(time, locale) {
	if (!time) return "";
	if (locale !== "fa") return time;
	return time.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)] ?? d);
}
function weekdayShort(i, locale) {
	return new Intl.DateTimeFormat(intlTag(locale), {
		weekday: "short",
		timeZone: "UTC"
	}).format(new Date(Date.UTC(2024, 0, 1 + i)));
}
// src/components/forms/shared.tsx
function RecurrenceEditor({ value, onChange, t, locale }) {
	const freq = value?.freq ?? "none";
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-3",
		children: [/* @__PURE__ */ jsx(Select, {
			label: t("fields.recurrence"),
			value: freq,
			onChange: (e) => {
				const v = e.target.value;
				onChange(v === "none" ? null : {
					freq: v,
					interval: value?.interval || 1,
					...value?.until ? { until: value.until } : {}
				});
			},
			options: [
				{
					value: "none",
					label: t("recurrence.none")
				},
				{
					value: "daily",
					label: t("recurrence.freqDaily")
				},
				{
					value: "weekly",
					label: t("recurrence.freqWeekly")
				},
				{
					value: "monthly",
					label: t("recurrence.freqMonthly")
				},
				{
					value: "yearly",
					label: t("recurrence.freqYearly")
				}
			]
		}), value && /* @__PURE__ */ jsxs("div", {
			className: "grid grid-cols-2 gap-3",
			children: [
				/* @__PURE__ */ jsx(Input, {
					label: t("recurrence.interval"),
					type: "number",
					min: 1,
					max: 365,
					value: value.interval || 1,
					onChange: (e) => onChange({
						...value,
						interval: Math.max(1, Number(e.target.value) || 1)
					}),
					hint: t(`recurrence.${value.freq}`, { n: value.interval || 1 })
				}),
				/* @__PURE__ */ jsx(Input, {
					label: t("recurrence.until"),
					optional: t("fields.optional"),
					type: "date",
					value: value.until ?? "",
					onChange: (e) => {
						const { until: _u, ...rest } = value;
						onChange(e.target.value ? {
							...rest,
							until: e.target.value
						} : rest);
					}
				}),
				value.freq === "weekly" && /* @__PURE__ */ jsxs("fieldset", {
					className: "col-span-2",
					children: [/* @__PURE__ */ jsx("legend", {
						className: "mb-1.5 text-sm font-medium",
						children: t("recurrence.days")
					}), /* @__PURE__ */ jsx("div", {
						className: "flex flex-wrap gap-1.5",
						children: [
							0,
							1,
							2,
							3,
							4,
							5,
							6
						].map((d) => {
							const on = value.byweekday?.includes(d) ?? false;
							return /* @__PURE__ */ jsx("button", {
								type: "button",
								"aria-pressed": on,
								onClick: () => {
									const set = new Set(value.byweekday ?? []);
									if (on) set.delete(d);
									else set.add(d);
									const arr = [...set].sort();
									const { byweekday: _b, ...rest } = value;
									onChange(arr.length ? {
										...rest,
										byweekday: arr
									} : rest);
								},
								className: cn("h-9 min-w-11 rounded-pill px-2 text-sm font-medium", on ? "bg-coral" : "bg-bg/60 hover:bg-bg"),
								children: weekdayShort(d, locale)
							}, d);
						})
					})]
				})
			]
		})]
	});
}
function LinksEditor({ value, onChange, t }) {
	return /* @__PURE__ */ jsxs("fieldset", {
		className: "flex flex-col gap-2",
		children: [
			/* @__PURE__ */ jsx("legend", {
				className: "mb-1 text-sm font-medium",
				children: t("fields.links")
			}),
			value.map((l, i) => /* @__PURE__ */ jsxs("div", {
				className: "flex items-end gap-2",
				children: [
					/* @__PURE__ */ jsx(Input, {
						className: "flex-1",
						label: t("fields.linkLabel"),
						value: l.label,
						onChange: (e) => onChange(value.map((x, j) => j === i ? {
							...x,
							label: e.target.value
						} : x))
					}),
					/* @__PURE__ */ jsx(Input, {
						className: "flex-[2]",
						label: t("fields.linkUrl"),
						type: "url",
						dir: "ltr",
						value: l.url,
						onChange: (e) => onChange(value.map((x, j) => j === i ? {
							...x,
							url: e.target.value
						} : x))
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => onChange(value.filter((_, j) => j !== i)),
						className: "mb-1 grid size-9 place-items-center rounded-full hover:bg-ink/5",
						"aria-label": t("actions.delete"),
						children: /* @__PURE__ */ jsx(X, {
							className: "size-4",
							"aria-hidden": true
						})
					})
				]
			}, i)),
			/* @__PURE__ */ jsxs("button", {
				type: "button",
				onClick: () => onChange([...value, {
					label: "",
					url: ""
				}]),
				className: "inline-flex items-center gap-1.5 self-start rounded-pill px-3 py-1.5 text-sm font-medium text-coral-strong hover:bg-coral-soft",
				children: [/* @__PURE__ */ jsx(Plus, {
					className: "size-4",
					"aria-hidden": true
				}), t("fields.addLink")]
			})
		]
	});
}
/** Nettoie les liens : retire les vides, n'accepte que http(s). */
function cleanLinks(links) {
	return links.map((l) => ({
		label: l.label.trim(),
		url: l.url.trim()
	})).filter((l) => /^https?:\/\/\S+$/i.test(l.url)).map((l) => ({
		label: l.label || l.url,
		url: l.url
	}));
}
function reminderOptions(t) {
	return [{
		value: "0",
		label: t("reminderOptions.none")
	}, ...[
		"5",
		"15",
		"30",
		"60",
		"1440"
	].map((v) => ({
		value: v,
		label: t(`reminderOptions.${v}`)
	}))];
}
// src/lib/offline/idb.ts
/**
* Mini-couche IndexedDB (sans dépendance) pour le mode hors ligne :
*  - `cache`  : dernières listes synchronisées (lecture hors ligne) ;
*  - `outbox` : modifications faites hors ligne, en attente d'envoi ;
*  - `conflicts` : modifications refusées car l'enregistrement a changé sur le serveur.
*/
var DB = "rozana";
var VERSION = 1;
function open() {
	return new Promise((resolve, reject) => {
		const req = indexedDB.open(DB, VERSION);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains("cache")) db.createObjectStore("cache");
			if (!db.objectStoreNames.contains("outbox")) db.createObjectStore("outbox", {
				keyPath: "seq",
				autoIncrement: true
			});
			if (!db.objectStoreNames.contains("conflicts")) db.createObjectStore("conflicts", {
				keyPath: "seq",
				autoIncrement: true
			});
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}
async function tx(store, mode, fn) {
	if (typeof indexedDB === "undefined") return void 0;
	const db = await open();
	return new Promise((resolve, reject) => {
		const t = db.transaction(store, mode);
		const req = fn(t.objectStore(store));
		t.oncomplete = () => resolve(req ? req.result : void 0);
		t.onerror = () => reject(t.error);
	});
}
var idb = {
	get: (store, key) => tx(store, "readonly", (s) => s.get(key)),
	put: (store, value, key) => tx(store, "readwrite", (s) => key === void 0 ? s.put(value) : s.put(value, key)),
	add: (store, value) => tx(store, "readwrite", (s) => s.add(value)),
	all: (store) => tx(store, "readonly", (s) => s.getAll()),
	delete: (store, key) => tx(store, "readwrite", (s) => s.delete(key)),
	clear: (store) => tx(store, "readwrite", (s) => s.clear())
};
/** Efface toutes les données locales (déconnexion). */
async function wipeLocalData() {
	if (typeof indexedDB === "undefined") return;
	await Promise.all([
		"cache",
		"outbox",
		"conflicts"
	].map((s) => idb.clear(s).catch(() => void 0)));
}
// src/stores/sync.ts
var $sync = atom({
	online: true,
	pending: 0,
	syncing: false,
	conflicts: 0,
	stale: false
});
function patchSync(p) {
	$sync.set({
		...$sync.get(),
		...p
	});
}
// src/lib/pocketbase/client.ts
var instance = null;
/**
* Adresse de PocketBase pour le navigateur : d'abord celle donnée par le serveur
* (balise meta, lue à l'exécution), sinon celle du build.
*/
function resolvePbUrl() {
	return (typeof document !== "undefined" ? document.querySelector("meta[name=\"rozana-pb-url\"]")?.content : void 0) || "http://127.0.0.1:8090";
}
/** Client PocketBase du navigateur : jeton lu dans le cookie posé par le serveur. */
function pb() {
	if (instance) return instance;
	instance = new PocketBase(resolvePbUrl());
	instance.autoCancellation(false);
	instance.beforeSend = (url, options) => ({
		url,
		options: {
			...options,
			signal: options.signal ?? AbortSignal.timeout(15e3)
		}
	});
	if (typeof document !== "undefined") instance.authStore.loadFromCookie(document.cookie, "pb_auth");
	return instance;
}
function currentUserId() {
	const id = pb().authStore.record?.id;
	if (!id) throw new Error("not_authenticated");
	return id;
}
/** Erreur signalant qu'une modification a été mise en file d'attente (hors ligne). */
var QueuedOffline = class extends Error {
	constructor() {
		super("queued_offline");
	}
};
var isNetworkError = (e) => e instanceof ClientResponseError && e.status === 0;
var offline = () => typeof navigator !== "undefined" && navigator.onLine === false;
/** Prévient les îlots qu'une collection a changé (ils rechargent leurs listes). */
function emitChanged(name) {
	if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("rozana:changed", { detail: name }));
}
async function enqueue(item) {
	await idb.add("outbox", item);
	await refreshCounts();
	throw new QueuedOffline();
}
async function createRecord(name, data) {
	const payload = {
		...data,
		owner: currentUserId()
	};
	const item = {
		op: "create",
		collection: name,
		data: payload,
		at: (/* @__PURE__ */ new Date()).toISOString()
	};
	if (offline()) return enqueue(item);
	try {
		const rec = await pb().collection(name).create(payload);
		emitChanged(name);
		return rec;
	} catch (e) {
		if (isNetworkError(e)) return enqueue(item);
		throw e;
	}
}
async function updateRecord(name, id, data, base) {
	const item = {
		op: "update",
		collection: name,
		id,
		data,
		at: (/* @__PURE__ */ new Date()).toISOString(),
		...base ? { base } : {}
	};
	if (offline()) return enqueue(item);
	try {
		const rec = await pb().collection(name).update(id, data);
		emitChanged(name);
		return rec;
	} catch (e) {
		if (isNetworkError(e)) return enqueue(item);
		throw e;
	}
}
async function deleteRecord(name, id) {
	const item = {
		op: "delete",
		collection: name,
		id,
		at: (/* @__PURE__ */ new Date()).toISOString()
	};
	if (offline()) return enqueue(item);
	try {
		await pb().collection(name).delete(id);
		emitChanged(name);
	} catch (e) {
		if (isNetworkError(e)) return enqueue(item);
		throw e;
	}
}
var queue = [];
var timer = null;
async function flushQueue() {
	const batch = queue;
	queue = [];
	timer = null;
	try {
		const res = await fetch("/api/lists", {
			method: "POST",
			signal: AbortSignal.timeout(2e4),
			headers: { "content-type": "application/json" },
			credentials: "same-origin",
			body: JSON.stringify({ queries: batch.map(({ collection, filter, sort }) => ({
				collection,
				...filter ? { filter } : {},
				...sort ? { sort } : {}
			})) })
		});
		if (res.status === 401) throw new ClientResponseError({ status: 401 });
		if (!res.ok) throw new ClientResponseError({ status: res.status });
		const body = await res.json();
		batch.forEach((q, i) => {
			const r = body.results[i];
			if (r?.items) q.resolve(r.items);
			else q.reject(new ClientResponseError({ status: r?.error ?? 500 }));
		});
	} catch (e) {
		const err = e instanceof ClientResponseError ? e : new ClientResponseError({ status: 0 });
		batch.forEach((q) => q.reject(err));
	}
}
function queuedList(collection, options) {
	return new Promise((resolve, reject) => {
		queue.push({
			collection,
			...options,
			resolve,
			reject
		});
		if (queue.length >= 40) {
			if (timer) clearTimeout(timer);
			flushQueue();
		} else if (!timer) timer = setTimeout(() => void flushQueue(), 15);
	});
}
/** Liste : serveur si possible (et copie locale), sinon dernière copie synchronisée. */
async function listRecords(name, options = {}) {
	const key = `${pb().authStore.record?.id ?? "anon"}:${name}:${JSON.stringify(options)}`;
	try {
		if (offline()) throw new ClientResponseError({ status: 0 });
		const data = await queuedList(name, options);
		idb.put("cache", {
			data,
			at: Date.now()
		}, key).catch(() => void 0);
		if ($sync.get().stale) patchSync({ stale: false });
		return data;
	} catch (e) {
		if (!isNetworkError(e)) throw e;
		const cached = await idb.get("cache", key).catch(() => void 0);
		if (cached) {
			patchSync({
				stale: true,
				online: false
			});
			return cached.data;
		}
		throw e;
	}
}
async function refreshCounts() {
	try {
		const [out, conf] = await Promise.all([idb.all("outbox"), idb.all("conflicts")]);
		patchSync({
			pending: out?.length ?? 0,
			conflicts: conf?.length ?? 0
		});
	} catch {}
}
var flushing = false;
/** Envoie la file hors ligne, dans l'ordre. Conflit → conservé pour décision. */
async function flushOutbox() {
	if (flushing || offline()) return {
		sent: 0,
		conflicts: 0
	};
	const items = await idb.all("outbox").catch(() => []) ?? [];
	if (!items.length) return {
		sent: 0,
		conflicts: 0
	};
	flushing = true;
	patchSync({ syncing: true });
	let sent = 0;
	let conflicts = 0;
	const changed = /* @__PURE__ */ new Set();
	try {
		for (const it of items) try {
			if (it.op === "create") await pb().collection(it.collection).create(it.data ?? {});
			else if (it.op === "delete") await pb().collection(it.collection).delete(it.id).catch((e) => {
				if (!(e instanceof ClientResponseError && e.status === 404)) throw e;
			});
			else {
				const server = await pb().collection(it.collection).getOne(it.id).catch(() => null);
				if (server && it.base && server.updated !== it.base) {
					const conflict = {
						collection: it.collection,
						id: it.id,
						title: String(server.title ?? server.name ?? server.label ?? it.id),
						local: it.data ?? {},
						at: it.at
					};
					await idb.add("conflicts", conflict);
					conflicts++;
				} else if (server) await pb().collection(it.collection).update(it.id, it.data ?? {});
			}
			await idb.delete("outbox", it.seq);
			changed.add(it.collection);
			sent++;
		} catch (e) {
			if (isNetworkError(e)) break;
			console.error("[rozana] modification hors ligne rejetée", it, e);
			await idb.delete("outbox", it.seq);
		}
	} finally {
		flushing = false;
		patchSync({ syncing: false });
		await refreshCounts();
		changed.forEach(emitChanged);
	}
	return {
		sent,
		conflicts
	};
}
async function listConflicts() {
	return await idb.all("conflicts") ?? [];
}
/** Résout un conflit : appliquer ma version locale, ou garder celle du serveur. */
async function resolveConflict(c, keep) {
	if (keep === "mine") await pb().collection(c.collection).update(c.id, c.local);
	await idb.delete("conflicts", c.seq);
	await refreshCounts();
	emitChanged(c.collection);
}
/** Message d'erreur lisible (clé i18n) à partir d'une erreur PocketBase. */
function errorKey(err) {
	if (err instanceof ClientResponseError) {
		if (err.status === 0) return "errors.offline";
		if (err.status === 401) return "errors.session";
		if (err.status === 403 || err.status === 404) return "errors.forbidden";
		if (err.status === 400) return "errors.validation";
	}
	if (err instanceof Error && err.message === "not_authenticated") return "errors.session";
	if (err instanceof Error && "status" in err && err.status === 400) return "errors.validation";
	return "errors.generic";
}
// src/hooks/useList.ts
/**
* Charge une collection côté navigateur et la recharge automatiquement
* quand une modification est signalée (`rozana:changed`).
*/
function useList(name, options = {}, watch = []) {
	const [items, setItems] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const key = JSON.stringify(options);
	const seq = useRef(0);
	const reload = useCallback(async () => {
		const id = ++seq.current;
		try {
			const data = await listRecords(name, options);
			if (id === seq.current) {
				setItems(data);
				setError(null);
			}
		} catch (e) {
			if (id === seq.current) setError(e);
		} finally {
			if (id === seq.current) setLoading(false);
		}
	}, [name, key]);
	useEffect(() => {
		setLoading(true);
		reload();
	}, [reload]);
	useEffect(() => {
		const names = /* @__PURE__ */ new Set([name, ...watch]);
		const onChange = (e) => {
			if (names.has(e.detail)) reload();
		};
		window.addEventListener("rozana:changed", onChange);
		return () => window.removeEventListener("rozana:changed", onChange);
	}, [
		reload,
		name,
		watch.join(",")
	]);
	return {
		items,
		setItems,
		loading,
		error,
		reload
	};
}
// src/hooks/useRefs.ts
/** Données de référence partagées (catégories, projets, sections). */
function usePlanningRefs() {
	const categories = useList("categories", { sort: "sort,name" });
	const projects = useList("projects", {
		sort: "name",
		filter: "status != \"archived\""
	});
	const sections = useList("project_sections", { sort: "sort,name" });
	const catById = useMemo(() => new Map(categories.items.map((c) => [c.id, c])), [categories.items]);
	const projectById = useMemo(() => new Map(projects.items.map((p) => [p.id, p])), [projects.items]);
	return {
		categories: categories.items,
		projects: projects.items,
		sections: sections.items,
		catById,
		projectById,
		loading: categories.loading || projects.loading
	};
}
function useFinanceRefs() {
	const accounts = useList("finance_accounts", {
		sort: "name",
		filter: "archived = false"
	});
	const categories = useList("finance_categories", { sort: "kind,sort,name" });
	const catById = useMemo(() => new Map(categories.items.map((c) => [c.id, c])), [categories.items]);
	const accountById = useMemo(() => new Map(accounts.items.map((a) => [a.id, a])), [accounts.items]);
	return {
		accounts: accounts.items,
		categories: categories.items,
		catById,
		accountById,
		loading: accounts.loading || categories.loading
	};
}
// src/stores/toast.ts
var $toasts = atom([]);
var seq = 0;
function toast(message, kind = "success", duration = 3500) {
	const id = ++seq;
	$toasts.set([...$toasts.get(), {
		id,
		kind,
		message,
		duration
	}]);
	if (duration > 0) setTimeout(() => dismissToast(id), duration);
	return id;
}
function dismissToast(id) {
	$toasts.set($toasts.get().filter((t) => t.id !== id));
}
// src/hooks/useAction.ts
/** Exécute une action et affiche un retour (succès / erreur) cohérent. */
function useAction(t) {
	return useCallback(async (fn, success) => {
		try {
			const result = await fn();
			if (success) toast(t(success), "success");
			return result;
		} catch (err) {
			if (err instanceof QueuedOffline) {
				toast(t("sync.queued"), "offline", 5e3);
				return { queued: true };
			}
			console.error(err);
			const key = errorKey(err);
			toast(t(key), key === "errors.offline" ? "offline" : "error", 6e3);
			if (key === "errors.session") setTimeout(() => window.location.assign("/connexion?expired=1"), 1500);
			return;
		}
	}, [t]);
}
// src/components/forms/TaskForm.tsx
function TaskForm({ locale, task, defaults, onDone }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const refs = usePlanningRefs();
	const init = {
		...defaults,
		...task
	};
	const [title, setTitle] = useState(init.title ?? "");
	const [category, setCategory] = useState(init.category ?? "");
	const [priority, setPriority] = useState(init.priority ?? "normal");
	const [startDate, setStartDate] = useState(init.start_date ?? "");
	const [deadline, setDeadline] = useState(init.deadline ?? "");
	const [description, setDescription] = useState(init.description ?? "");
	const [project, setProject] = useState(init.project ?? "");
	const [section, setSection] = useState(init.section ?? "");
	const [startTime, setStartTime] = useState(init.start_time ?? "");
	const [endDate, setEndDate] = useState(init.end_date ?? "");
	const [endTime, setEndTime] = useState(init.end_time ?? "");
	const [status, setStatus] = useState(init.status ?? "todo");
	const [estimate, setEstimate] = useState(init.estimate_min ? String(init.estimate_min) : "");
	const [reminder, setReminder] = useState(String(init.reminder_min ?? 0));
	const [recurrence, setRecurrence] = useState(init.recurrence ?? null);
	const [links, setLinks] = useState(init.links ?? []);
	const [notes, setNotes] = useState(init.notes ?? "");
	const [newSubs, setNewSubs] = useState([]);
	const [error, setError] = useState("");
	const [busy, setBusy] = useState(false);
	const projectSections = refs.sections.filter((s) => s.project === project);
	async function submit(e) {
		e.preventDefault();
		if (!title.trim()) return setError(t("errors.validation"));
		if (endDate && startDate && endDate < startDate) return setError(t("errors.validation"));
		setBusy(true);
		const data = {
			title: title.trim(),
			category,
			priority,
			start_date: startDate,
			deadline,
			description,
			project,
			section: projectSections.some((s) => s.id === section) ? section : "",
			start_time: startDate ? startTime : "",
			end_date: endDate,
			end_time: endDate ? endTime : "",
			status,
			estimate_min: Math.max(0, Math.round(Number(estimate) || 0)),
			reminder_min: Number(reminder) || 0,
			recurrence,
			links: cleanLinks(links),
			notes,
			completed_at: status === "done" ? task?.completed_at || (/* @__PURE__ */ new Date()).toISOString() : ""
		};
		const saved = await run(async () => {
			const rec = task ? await updateRecord("tasks", task.id, data, task.updated) : await createRecord("tasks", data);
			for (const [i, s] of newSubs.filter((x) => x.trim()).entries()) await createRecord("subtasks", {
				task: rec.id,
				title: s.trim(),
				done: false,
				sort: i
			});
			return rec;
		}, task ? "feedback.saved" : "feedback.created");
		setBusy(false);
		if (saved) onDone(saved);
	}
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: submit,
		className: "flex flex-col gap-4",
		noValidate: true,
		children: [
			/* @__PURE__ */ jsx(Input, {
				label: t("fields.title"),
				value: title,
				onChange: (e) => setTitle(e.target.value),
				required: true,
				maxLength: 200,
				autoFocus: true,
				error: error || void 0
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-3",
				children: [
					/* @__PURE__ */ jsx(Select, {
						label: t("fields.category"),
						value: category,
						onChange: (e) => setCategory(e.target.value),
						options: [{
							value: "",
							label: t("fields.noCategory")
						}, ...refs.categories.map((c) => ({
							value: c.id,
							label: c.name
						}))]
					}),
					/* @__PURE__ */ jsx(Select, {
						label: t("fields.priority"),
						value: priority,
						onChange: (e) => setPriority(e.target.value),
						options: [
							"low",
							"normal",
							"high",
							"urgent"
						].map((p) => ({
							value: p,
							label: t(`priority.${p}`)
						}))
					}),
					/* @__PURE__ */ jsx(Input, {
						label: t("fields.startDate"),
						type: "date",
						value: startDate,
						onChange: (e) => setStartDate(e.target.value)
					}),
					/* @__PURE__ */ jsx(Input, {
						label: t("fields.deadline"),
						type: "date",
						value: deadline,
						onChange: (e) => setDeadline(e.target.value)
					})
				]
			}),
			/* @__PURE__ */ jsxs(Disclosure, {
				title: t("actions.advanced"),
				defaultOpen: !!task,
				children: [
					/* @__PURE__ */ jsx(TextArea, {
						label: t("fields.description"),
						value: description,
						onChange: (e) => setDescription(e.target.value)
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ jsx(Select, {
								label: t("fields.project"),
								value: project,
								onChange: (e) => setProject(e.target.value),
								options: [{
									value: "",
									label: t("fields.noProject")
								}, ...refs.projects.map((p) => ({
									value: p.id,
									label: p.name
								}))]
							}),
							/* @__PURE__ */ jsx(Select, {
								label: t("fields.section"),
								value: section,
								disabled: !projectSections.length,
								onChange: (e) => setSection(e.target.value),
								options: [{
									value: "",
									label: t("fields.noSection")
								}, ...projectSections.map((s) => ({
									value: s.id,
									label: s.name
								}))]
							}),
							/* @__PURE__ */ jsx(Input, {
								label: t("fields.startTime"),
								type: "time",
								value: startTime,
								disabled: !startDate,
								onChange: (e) => setStartTime(e.target.value)
							}),
							/* @__PURE__ */ jsx(Input, {
								label: t("fields.endDate"),
								type: "date",
								value: endDate,
								min: startDate || void 0,
								onChange: (e) => setEndDate(e.target.value)
							}),
							/* @__PURE__ */ jsx(Input, {
								label: t("fields.endTime"),
								type: "time",
								value: endTime,
								disabled: !endDate,
								onChange: (e) => setEndTime(e.target.value)
							}),
							/* @__PURE__ */ jsx(Select, {
								label: t("fields.status"),
								value: status,
								onChange: (e) => setStatus(e.target.value),
								options: [
									"todo",
									"in_progress",
									"done",
									"cancelled"
								].map((s) => ({
									value: s,
									label: t(`status.${s}`)
								}))
							}),
							/* @__PURE__ */ jsx(Input, {
								label: t("fields.estimate"),
								type: "number",
								min: 0,
								inputMode: "numeric",
								value: estimate,
								onChange: (e) => setEstimate(e.target.value)
							}),
							/* @__PURE__ */ jsx(Select, {
								label: t("fields.reminder"),
								value: reminder,
								onChange: (e) => setReminder(e.target.value),
								options: reminderOptions(t)
							})
						]
					}),
					/* @__PURE__ */ jsx(RecurrenceEditor, {
						value: recurrence,
						onChange: setRecurrence,
						t,
						locale
					}),
					task ? /* @__PURE__ */ jsx(SubtasksEditor, {
						taskId: task.id,
						locale
					}) : /* @__PURE__ */ jsx(NewSubtasks, {
						value: newSubs,
						onChange: setNewSubs,
						t
					}),
					/* @__PURE__ */ jsx(LinksEditor, {
						value: links,
						onChange: setLinks,
						t
					}),
					/* @__PURE__ */ jsx(TextArea, {
						label: t("fields.notes"),
						value: notes,
						onChange: (e) => setNotes(e.target.value)
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex justify-end gap-2 pt-1",
				children: [/* @__PURE__ */ jsx(Button, {
					variant: "secondary",
					onClick: () => onDone(),
					children: t("actions.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					type: "submit",
					loading: busy,
					children: task ? t("actions.save") : t("actions.create")
				})]
			})
		]
	});
}
function NewSubtasks({ value, onChange, t }) {
	const [draft, setDraft] = useState("");
	return /* @__PURE__ */ jsxs("fieldset", {
		className: "flex flex-col gap-2",
		children: [
			/* @__PURE__ */ jsx("legend", {
				className: "mb-1 text-sm font-medium",
				children: t("fields.subtasks")
			}),
			value.map((s, i) => /* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-2 rounded-xl bg-bg/40 px-3 py-2 text-sm",
				children: [/* @__PURE__ */ jsx("span", {
					className: "flex-1",
					children: s
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => onChange(value.filter((_, j) => j !== i)),
					"aria-label": t("actions.delete"),
					className: "grid size-7 place-items-center rounded-full hover:bg-ink/5",
					children: /* @__PURE__ */ jsx(Trash2, {
						className: "size-3.5",
						"aria-hidden": true
					})
				})]
			}, i)),
			/* @__PURE__ */ jsx("input", {
				className: "h-10 rounded-xl border border-dashed border-line bg-transparent px-3 text-sm outline-none focus:border-coral-strong",
				placeholder: t("fields.subtaskPlaceholder"),
				"aria-label": t("fields.addSubtask"),
				value: draft,
				onChange: (e) => setDraft(e.target.value),
				onKeyDown: (e) => {
					if (e.key === "Enter") {
						e.preventDefault();
						if (draft.trim()) onChange([...value, draft.trim()]);
						setDraft("");
					}
				}
			})
		]
	});
}
/** Édition directe des sous-tâches d'une tâche existante. */
function SubtasksEditor({ taskId, locale }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const subs = useList("subtasks", {
		filter: pb().filter("task = {:id}", { id: taskId }),
		sort: "sort,created"
	});
	const [draft, setDraft] = useState("");
	return /* @__PURE__ */ jsxs("fieldset", {
		className: "flex flex-col gap-1.5",
		children: [
			/* @__PURE__ */ jsx("legend", {
				className: "mb-1 text-sm font-medium",
				children: t("fields.subtasks")
			}),
			subs.items.map((s) => /* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-3 rounded-xl bg-bg/40 px-3 py-2",
				children: [
					/* @__PURE__ */ jsx(RoundCheckbox, {
						checked: s.done,
						label: s.title,
						onChange: (v) => void run(() => updateRecord("subtasks", s.id, { done: v }))
					}),
					/* @__PURE__ */ jsx("span", {
						className: s.done ? "flex-1 text-sm text-ink-2 line-through" : "flex-1 text-sm",
						children: s.title
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => void run(() => deleteRecord("subtasks", s.id)),
						"aria-label": t("actions.delete"),
						className: "grid size-7 place-items-center rounded-full hover:bg-ink/5",
						children: /* @__PURE__ */ jsx(Trash2, {
							className: "size-3.5",
							"aria-hidden": true
						})
					})
				]
			}, s.id)),
			/* @__PURE__ */ jsx("input", {
				className: "h-10 rounded-xl border border-dashed border-line bg-transparent px-3 text-sm outline-none focus:border-coral-strong",
				placeholder: t("fields.subtaskPlaceholder"),
				"aria-label": t("fields.addSubtask"),
				value: draft,
				onChange: (e) => setDraft(e.target.value),
				onKeyDown: async (e) => {
					if (e.key === "Enter") {
						e.preventDefault();
						const title = draft.trim();
						if (!title) return;
						setDraft("");
						await run(() => createRecord("subtasks", {
							task: taskId,
							title,
							done: false,
							sort: subs.items.length
						}));
					}
				}
			})
		]
	});
}
// src/components/forms/EventForm.tsx
function EventForm({ locale, event, defaults, onDone }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const refs = usePlanningRefs();
	const init = {
		...defaults,
		...event
	};
	const [title, setTitle] = useState(init.title ?? "");
	const [category, setCategory] = useState(init.category ?? "");
	const [allDay, setAllDay] = useState(init.all_day ?? false);
	const [startDate, setStartDate] = useState(init.start_date ?? "");
	const [startTime, setStartTime] = useState(init.start_time || "09:00");
	const [endDate, setEndDate] = useState(init.end_date || init.start_date || "");
	const [endTime, setEndTime] = useState(init.end_time || "10:00");
	const [description, setDescription] = useState(init.description ?? "");
	const [recurrence, setRecurrence] = useState(init.recurrence ?? null);
	const [reminder, setReminder] = useState(String(init.reminder_min ?? 0));
	const [color, setColor] = useState(init.color ?? "");
	const [error, setError] = useState("");
	const [busy, setBusy] = useState(false);
	async function submit(e) {
		e.preventDefault();
		const end = endDate || startDate;
		if (!title.trim() || !startDate) return setError(t("errors.validation"));
		if (end < startDate || !allDay && end === startDate && endTime <= startTime) return setError(t("events.endBeforeStart"));
		setBusy(true);
		const data = {
			title: title.trim(),
			category,
			all_day: allDay,
			start_date: startDate,
			start_time: allDay ? "" : startTime,
			end_date: end,
			end_time: allDay ? "" : endTime,
			description,
			recurrence,
			reminder_min: Number(reminder) || 0,
			color
		};
		const ok = await run(() => event ? updateRecord("events", event.id, data, event.updated) : createRecord("events", data), event ? "feedback.saved" : "feedback.created");
		setBusy(false);
		if (ok) onDone();
	}
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: submit,
		className: "flex flex-col gap-4",
		noValidate: true,
		children: [
			/* @__PURE__ */ jsx(Input, {
				label: t("fields.title"),
				value: title,
				onChange: (e) => setTitle(e.target.value),
				required: true,
				maxLength: 200,
				autoFocus: true
			}),
			/* @__PURE__ */ jsx(Toggle, {
				label: t("fields.allDay"),
				checked: allDay,
				onChange: setAllDay
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-3",
				children: [
					/* @__PURE__ */ jsx(Input, {
						label: t("fields.startDate"),
						type: "date",
						value: startDate,
						required: true,
						onChange: (e) => {
							const v = e.target.value;
							if (!endDate || endDate < v) setEndDate(v);
							setStartDate(v);
						}
					}),
					!allDay && /* @__PURE__ */ jsx(Input, {
						label: t("fields.startTime"),
						type: "time",
						value: startTime,
						onChange: (e) => setStartTime(e.target.value)
					}),
					/* @__PURE__ */ jsx(Input, {
						label: t("fields.endDate"),
						type: "date",
						value: endDate,
						min: startDate || void 0,
						onChange: (e) => setEndDate(e.target.value)
					}),
					!allDay && /* @__PURE__ */ jsx(Input, {
						label: t("fields.endTime"),
						type: "time",
						value: endTime,
						onChange: (e) => setEndTime(e.target.value)
					})
				]
			}),
			/* @__PURE__ */ jsx(Select, {
				label: t("fields.category"),
				value: category,
				onChange: (e) => setCategory(e.target.value),
				options: [{
					value: "",
					label: t("fields.noCategory")
				}, ...refs.categories.map((c) => ({
					value: c.id,
					label: c.name
				}))]
			}),
			error && /* @__PURE__ */ jsx("p", {
				role: "alert",
				className: "text-sm font-medium text-danger",
				children: error
			}),
			/* @__PURE__ */ jsxs(Disclosure, {
				title: t("actions.advanced"),
				defaultOpen: !!event && (!!event.recurrence || !!event.description),
				children: [
					/* @__PURE__ */ jsx(TextArea, {
						label: t("fields.description"),
						value: description,
						onChange: (e) => setDescription(e.target.value)
					}),
					/* @__PURE__ */ jsx(RecurrenceEditor, {
						value: recurrence,
						onChange: setRecurrence,
						t,
						locale
					}),
					/* @__PURE__ */ jsx(Select, {
						label: t("fields.reminder"),
						value: reminder,
						onChange: (e) => setReminder(e.target.value),
						options: reminderOptions(t)
					}),
					/* @__PURE__ */ jsx(ColorPicker, {
						label: t("fields.color"),
						value: color,
						onChange: setColor
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ jsx(Button, {
					variant: "secondary",
					onClick: onDone,
					children: t("actions.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					type: "submit",
					loading: busy,
					children: event ? t("actions.save") : t("actions.create")
				})]
			})
		]
	});
}
// src/components/forms/ProjectForm.tsx
var ICONS$1 = [
	"📁",
	"🎓",
	"💼",
	"🏡",
	"✈️",
	"🎨",
	"💡",
	"📚",
	"🛠️",
	"🌱"
];
function ProjectForm({ locale, project, onDone }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const refs = usePlanningRefs();
	const [name, setName] = useState(project?.name ?? "");
	const [deadline, setDeadline] = useState(project?.deadline ?? "");
	const [color, setColor] = useState(project?.color || "#D9A47F");
	const [icon, setIcon] = useState(project?.icon || "📁");
	const [description, setDescription] = useState(project?.description ?? "");
	const [category, setCategory] = useState(project?.category ?? "");
	const [startDate, setStartDate] = useState(project?.start_date ?? "");
	const [status, setStatus] = useState(project?.status ?? "in_progress");
	const [notes, setNotes] = useState(project?.notes ?? "");
	const [links, setLinks] = useState(project?.links ?? []);
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState("");
	async function submit(e) {
		e.preventDefault();
		if (!name.trim()) return setError(t("errors.validation"));
		setBusy(true);
		const data = {
			name: name.trim(),
			deadline,
			color,
			icon,
			description,
			category,
			start_date: startDate,
			status,
			notes,
			links: cleanLinks(links)
		};
		const saved = await run(() => project ? updateRecord("projects", project.id, data) : createRecord("projects", data), project ? "feedback.saved" : "feedback.created");
		setBusy(false);
		if (saved) onDone(saved);
	}
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: submit,
		className: "flex flex-col gap-4",
		noValidate: true,
		children: [
			/* @__PURE__ */ jsx(Input, {
				label: t("fields.name"),
				value: name,
				onChange: (e) => setName(e.target.value),
				required: true,
				maxLength: 120,
				autoFocus: true,
				error: error || void 0
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ jsx(Input, {
					label: t("fields.deadline"),
					type: "date",
					value: deadline,
					onChange: (e) => setDeadline(e.target.value)
				}), /* @__PURE__ */ jsx(Select, {
					label: t("fields.status"),
					value: status,
					onChange: (e) => setStatus(e.target.value),
					options: [
						"todo",
						"in_progress",
						"done",
						"archived"
					].map((s) => ({
						value: s,
						label: t(`projectStatus.${s}`)
					}))
				})]
			}),
			/* @__PURE__ */ jsxs("fieldset", { children: [/* @__PURE__ */ jsx("legend", {
				className: "mb-1.5 text-sm font-medium",
				children: t("fields.icon")
			}), /* @__PURE__ */ jsx("div", {
				className: "flex flex-wrap gap-1.5",
				children: ICONS$1.map((i) => /* @__PURE__ */ jsx("button", {
					type: "button",
					"aria-pressed": icon === i,
					onClick: () => setIcon(i),
					className: `grid size-10 place-items-center rounded-xl text-lg ${icon === i ? "bg-coral" : "bg-bg/50 hover:bg-bg"}`,
					children: i
				}, i))
			})] }),
			/* @__PURE__ */ jsx(ColorPicker, {
				label: t("fields.color"),
				value: color,
				onChange: setColor
			}),
			/* @__PURE__ */ jsxs(Disclosure, {
				title: t("actions.advanced"),
				defaultOpen: !!project,
				children: [
					/* @__PURE__ */ jsx(TextArea, {
						label: t("fields.description"),
						value: description,
						onChange: (e) => setDescription(e.target.value)
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ jsx(Select, {
							label: t("fields.category"),
							value: category,
							onChange: (e) => setCategory(e.target.value),
							options: [{
								value: "",
								label: t("fields.noCategory")
							}, ...refs.categories.map((c) => ({
								value: c.id,
								label: c.name
							}))]
						}), /* @__PURE__ */ jsx(Input, {
							label: t("fields.startDate"),
							type: "date",
							value: startDate,
							onChange: (e) => setStartDate(e.target.value)
						})]
					}),
					/* @__PURE__ */ jsx(LinksEditor, {
						value: links,
						onChange: setLinks,
						t
					}),
					/* @__PURE__ */ jsx(TextArea, {
						label: t("fields.notes"),
						value: notes,
						onChange: (e) => setNotes(e.target.value)
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ jsx(Button, {
					variant: "secondary",
					onClick: () => onDone(),
					children: t("actions.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					type: "submit",
					loading: busy,
					children: project ? t("actions.save") : t("actions.create")
				})]
			})
		]
	});
}
// src/components/forms/TransactionForm.tsx
function MoneyInput({ label, value, onChange, error, currency, required, optional }) {
	return /* @__PURE__ */ jsx(Input, {
		label: `${label} (${currency})`,
		inputMode: "decimal",
		autoComplete: "off",
		dir: "ltr",
		placeholder: "0,00",
		value,
		required,
		optional,
		onChange: (e) => onChange(e.target.value),
		error
	});
}
function TransactionForm({ locale, tx, defaults, currency, today, onDone }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const refs = useFinanceRefs();
	const init = {
		...defaults,
		...tx
	};
	const [type, setType] = useState(init.type ?? "expense");
	const [amount, setAmount] = useState(init.amount_cents ? centsToInput(init.amount_cents) : "");
	const [category, setCategory] = useState(init.category ?? "");
	const [date, setDate] = useState(init.date ?? today);
	const [description, setDescription] = useState(init.description ?? "");
	const [account, setAccount] = useState(init.account ?? "");
	const [method, setMethod] = useState(init.payment_method ?? "");
	const [status, setStatus] = useState(init.status ?? (date > today ? "planned" : "confirmed"));
	const [error, setError] = useState("");
	const [busy, setBusy] = useState(false);
	const cats = refs.categories.filter((c) => c.kind === type);
	const acc = account || refs.accounts[0]?.id || "";
	const txCurrency = refs.accountById.get(acc)?.currency || currency;
	async function submit(e) {
		e.preventDefault();
		const cents = parseAmountToCents(amount);
		if (!cents || cents <= 0) return setError(t("finance.invalidAmount"));
		if (!date) return setError(t("errors.validation"));
		setBusy(true);
		const data = {
			type,
			amount_cents: cents,
			currency: txCurrency,
			category: cats.some((c) => c.id === category) ? category : "",
			date,
			description: description.trim(),
			account: acc,
			payment_method: method,
			status
		};
		const ok = await run(() => tx ? updateRecord("transactions", tx.id, data) : createRecord("transactions", data), tx ? "feedback.saved" : "feedback.created");
		setBusy(false);
		if (ok) onDone();
	}
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: submit,
		className: "flex flex-col gap-4",
		noValidate: true,
		children: [
			/* @__PURE__ */ jsx(Segmented, {
				label: t("finance.type"),
				value: type,
				onChange: setType,
				options: [{
					value: "expense",
					label: t("finance.expense")
				}, {
					value: "income",
					label: t("finance.income")
				}]
			}),
			/* @__PURE__ */ jsx(MoneyInput, {
				label: t("finance.amount"),
				value: amount,
				onChange: setAmount,
				currency: txCurrency,
				required: true,
				error: error || void 0
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ jsx(Select, {
					label: t("fields.category"),
					value: category,
					onChange: (e) => setCategory(e.target.value),
					options: [{
						value: "",
						label: t("finance.noCategory")
					}, ...cats.map((c) => ({
						value: c.id,
						label: `${c.icon} ${c.name}`
					}))]
				}), /* @__PURE__ */ jsx(Input, {
					label: t("fields.date"),
					type: "date",
					value: date,
					onChange: (e) => {
						setDate(e.target.value);
						if (!tx) setStatus(e.target.value > today ? "planned" : "confirmed");
					},
					required: true
				})]
			}),
			/* @__PURE__ */ jsx(Input, {
				label: t("fields.description"),
				value: description,
				maxLength: 300,
				onChange: (e) => setDescription(e.target.value)
			}),
			/* @__PURE__ */ jsx(Disclosure, {
				title: t("actions.advanced"),
				defaultOpen: !!tx,
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-2 gap-3",
					children: [
						/* @__PURE__ */ jsx(Select, {
							label: t("finance.account"),
							value: acc,
							onChange: (e) => setAccount(e.target.value),
							options: refs.accounts.map((a) => ({
								value: a.id,
								label: a.name
							}))
						}),
						/* @__PURE__ */ jsx(Select, {
							label: t("finance.paymentMethod"),
							value: method,
							onChange: (e) => setMethod(e.target.value),
							options: [{
								value: "",
								label: "—"
							}, ...[
								"card",
								"cash",
								"transfer",
								"direct_debit",
								"check",
								"other"
							].map((m) => ({
								value: m,
								label: t(`finance.methods.${m}`)
							}))]
						}),
						/* @__PURE__ */ jsx(Select, {
							label: t("finance.statusLabel"),
							value: status,
							onChange: (e) => setStatus(e.target.value),
							options: [{
								value: "confirmed",
								label: t("finance.confirmed")
							}, {
								value: "planned",
								label: t("finance.planned")
							}]
						})
					]
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ jsx(Button, {
					variant: "secondary",
					onClick: onDone,
					children: t("actions.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					type: "submit",
					loading: busy,
					children: tx ? t("actions.save") : t("actions.create")
				})]
			})
		]
	});
}
// src/components/forms/HabitForm.tsx
var ICONS = [
	"📖",
	"🏃",
	"📚",
	"💧",
	"☕",
	"😴",
	"🧘",
	"🥗",
	"✍️",
	"🎵",
	"🌿",
	"💊"
];
var COLORS_DEFAULT = "#C6D3BD";
function HabitForm({ locale, habit, onDone }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const [name, setName] = useState(habit?.name ?? "");
	const [icon, setIcon] = useState(habit?.icon || "🌿");
	const [color, setColor] = useState(habit?.color || COLORS_DEFAULT);
	const [frequency, setFrequency] = useState(habit?.frequency ?? "daily");
	const [days, setDays] = useState(habit?.days ?? [
		0,
		1,
		2,
		3,
		4
	]);
	const [reminder, setReminder] = useState(habit?.reminder_time ?? "");
	const [target, setTarget] = useState(habit?.target_qty ? String(habit.target_qty) : "");
	const [unit, setUnit] = useState(habit?.target_unit ?? "");
	const [description, setDescription] = useState(habit?.description ?? "");
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState("");
	async function submit(e) {
		e.preventDefault();
		if (!name.trim() || frequency === "days" && !days.length) return setError(t("errors.validation"));
		setBusy(true);
		const data = {
			name: name.trim(),
			icon,
			color,
			frequency,
			days: frequency === "days" ? [...days].sort() : null,
			reminder_time: reminder,
			target_qty: Math.max(0, Math.round(Number(target) || 0)),
			target_unit: unit.trim(),
			description,
			archived: habit?.archived ?? false
		};
		const ok = await run(() => habit ? updateRecord("habits", habit.id, data) : createRecord("habits", data), habit ? "feedback.saved" : "feedback.created");
		setBusy(false);
		if (ok) onDone();
	}
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: submit,
		className: "flex flex-col gap-4",
		noValidate: true,
		children: [
			/* @__PURE__ */ jsx(Input, {
				label: t("fields.name"),
				value: name,
				onChange: (e) => setName(e.target.value),
				required: true,
				maxLength: 80,
				autoFocus: true,
				hint: habit ? void 0 : t("habits.examples"),
				error: error || void 0
			}),
			/* @__PURE__ */ jsxs("fieldset", { children: [/* @__PURE__ */ jsx("legend", {
				className: "mb-1.5 text-sm font-medium",
				children: t("fields.icon")
			}), /* @__PURE__ */ jsx("div", {
				className: "flex flex-wrap gap-1.5",
				children: ICONS.map((i) => /* @__PURE__ */ jsx("button", {
					type: "button",
					"aria-pressed": icon === i,
					onClick: () => setIcon(i),
					className: cn("grid size-10 place-items-center rounded-xl text-lg", icon === i ? "bg-coral" : "bg-bg/50 hover:bg-bg"),
					children: i
				}, i))
			})] }),
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "text-sm font-medium",
						children: t("habits.frequency")
					}),
					/* @__PURE__ */ jsx(Segmented, {
						label: t("habits.frequency"),
						value: frequency,
						onChange: setFrequency,
						options: [{
							value: "daily",
							label: t("habits.daily")
						}, {
							value: "days",
							label: t("habits.days")
						}]
					}),
					frequency === "days" && /* @__PURE__ */ jsx("div", {
						className: "flex flex-wrap gap-1.5",
						children: [
							0,
							1,
							2,
							3,
							4,
							5,
							6
						].map((d) => /* @__PURE__ */ jsx("button", {
							type: "button",
							"aria-pressed": days.includes(d),
							onClick: () => setDays(days.includes(d) ? days.filter((x) => x !== d) : [...days, d]),
							className: cn("h-9 min-w-11 rounded-pill px-2 text-sm font-medium", days.includes(d) ? "bg-coral" : "bg-bg/60"),
							children: weekdayShort(d, locale)
						}, d))
					})
				]
			}),
			/* @__PURE__ */ jsx(Input, {
				label: t("habits.reminderTime"),
				optional: t("fields.optional"),
				type: "time",
				value: reminder,
				onChange: (e) => setReminder(e.target.value)
			}),
			/* @__PURE__ */ jsxs(Disclosure, {
				title: t("actions.advanced"),
				defaultOpen: !!habit && (!!habit.target_qty || !!habit.description),
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ jsx(Input, {
							label: t("habits.target"),
							type: "number",
							min: 0,
							inputMode: "numeric",
							value: target,
							onChange: (e) => setTarget(e.target.value)
						}), /* @__PURE__ */ jsx(Input, {
							label: t("habits.targetUnit"),
							value: unit,
							maxLength: 20,
							onChange: (e) => setUnit(e.target.value)
						})]
					}),
					/* @__PURE__ */ jsx(ColorPicker, {
						label: t("fields.color"),
						value: color,
						onChange: setColor
					}),
					/* @__PURE__ */ jsx(TextArea, {
						label: t("fields.description"),
						value: description,
						onChange: (e) => setDescription(e.target.value)
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ jsx(Button, {
					variant: "secondary",
					onClick: onDone,
					children: t("actions.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					type: "submit",
					loading: busy,
					children: habit ? t("actions.save") : t("actions.create")
				})]
			})
		]
	});
}
// src/components/layout/QuickAdd.tsx
var ACTIONS = [
	{
		kind: "task",
		key: "quickAdd.task",
		icon: CheckSquare,
		tone: "bg-peach"
	},
	{
		kind: "event",
		key: "quickAdd.event",
		icon: CalendarPlus,
		tone: "bg-apricot"
	},
	{
		kind: "project",
		key: "quickAdd.project",
		icon: FolderPlus,
		tone: "bg-coral-soft"
	},
	{
		kind: "expense",
		key: "quickAdd.expense",
		icon: TrendingDown,
		tone: "bg-coral"
	},
	{
		kind: "income",
		key: "quickAdd.income",
		icon: TrendingUp,
		tone: "bg-sage"
	},
	{
		kind: "habit",
		key: "quickAdd.habit",
		icon: Sprout,
		tone: "bg-sage"
	},
	{
		kind: "savings",
		key: "quickAdd.savings",
		icon: PiggyBank,
		tone: "bg-apricot-soft"
	}
];
/** Bouton + disponible partout : ouvre directement le bon formulaire. */
function QuickAdd({ locale, today, currency }) {
	const t = useTranslations(locale);
	const [open, setOpen] = useState(false);
	const [form, setForm] = useState(null);
	const panelRef = useRef(null);
	const buttonRef = useRef(null);
	useEffect(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") {
				setOpen(false);
				buttonRef.current?.focus();
			}
		};
		const onClick = (e) => {
			const target = e.target;
			if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false);
		};
		document.addEventListener("keydown", onKey);
		document.addEventListener("mousedown", onClick);
		panelRef.current?.querySelector("[role=\"menuitem\"]")?.focus();
		return () => {
			document.removeEventListener("keydown", onKey);
			document.removeEventListener("mousedown", onClick);
		};
	}, [open]);
	const choose = (k) => {
		setOpen(false);
		if (k === "savings") {
			window.location.assign("/finances/epargne?nouveau=1");
			return;
		}
		setForm(k);
	};
	const close = () => setForm(null);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("div", {
		className: "fixed end-4 bottom-[calc(env(safe-area-inset-bottom)+5rem)] z-50 lg:end-8 lg:bottom-8",
		children: [open && /* @__PURE__ */ jsxs("div", {
			ref: panelRef,
			id: "quick-add-menu",
			role: "menu",
			"aria-label": t("quickAdd.title"),
			className: "absolute end-0 bottom-[4.5rem] w-64 origin-bottom-right animate-pop rounded-card border border-line/70 bg-surface p-2 shadow-lift rtl:origin-bottom-left",
			children: [/* @__PURE__ */ jsx("p", {
				className: "px-3 pt-2 pb-1 font-display text-lg font-semibold",
				children: t("quickAdd.title")
			}), /* @__PURE__ */ jsx("ul", { children: ACTIONS.map((a, idx) => {
				const Icon = a.icon;
				return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("button", {
					type: "button",
					role: "menuitem",
					onClick: () => choose(a.kind),
					onKeyDown: (e) => {
						if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
						e.preventDefault();
						const items = Array.from(panelRef.current?.querySelectorAll("[role=\"menuitem\"]") ?? []);
						items[(idx + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length]?.focus();
					},
					className: "flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-start text-[0.95rem] outline-none hover:bg-bg/50 focus-visible:bg-bg/50",
					children: [/* @__PURE__ */ jsx("span", {
						className: cn("grid size-9 shrink-0 place-items-center rounded-xl", a.tone),
						children: /* @__PURE__ */ jsx(Icon, {
							className: "size-[18px]",
							"aria-hidden": true
						})
					}), /* @__PURE__ */ jsx("span", {
						className: "font-medium",
						children: t(a.key)
					})]
				}) }, a.kind);
			}) })]
		}), /* @__PURE__ */ jsx("button", {
			ref: buttonRef,
			type: "button",
			onClick: () => setOpen((v) => !v),
			"aria-haspopup": "menu",
			"aria-expanded": open,
			"aria-controls": "quick-add-menu",
			"aria-label": open ? t("quickAdd.close") : t("quickAdd.open"),
			className: "grid size-15 place-items-center rounded-full bg-coral text-ink shadow-lift transition-transform duration-200 ease-soft hover:scale-105 active:scale-95",
			children: /* @__PURE__ */ jsx(Plus, {
				className: cn("size-7 transition-transform duration-200 ease-soft", open && "rotate-45"),
				strokeWidth: 2.2,
				"aria-hidden": true
			})
		})]
	}), /* @__PURE__ */ jsxs(Modal, {
		open: !!form,
		onClose: close,
		title: form ? t({
			task: "tasks.new",
			event: "events.new",
			project: "projects.new",
			expense: "finance.tx.newExpense",
			income: "finance.tx.newIncome",
			habit: "habits.new",
			savings: "finance.savings.new"
		}[form]) : "",
		closeLabel: t("actions.close"),
		children: [
			form === "task" && /* @__PURE__ */ jsx(TaskForm, {
				locale,
				defaults: { start_date: today },
				onDone: close
			}),
			form === "event" && /* @__PURE__ */ jsx(EventForm, {
				locale,
				defaults: {
					start_date: today,
					end_date: today
				},
				onDone: close
			}),
			form === "project" && /* @__PURE__ */ jsx(ProjectForm, {
				locale,
				onDone: (p) => {
					close();
					if (p?.id) window.location.assign(`/projets/${p.id}`);
				}
			}),
			(form === "expense" || form === "income") && /* @__PURE__ */ jsx(TransactionForm, {
				locale,
				currency,
				today,
				defaults: { type: form },
				onDone: close
			}, form),
			form === "habit" && /* @__PURE__ */ jsx(HabitForm, {
				locale,
				onDone: close
			})
		]
	})] });
}
// src/components/ui/Toaster.tsx
var icons = {
	success: CheckCircle2,
	error: CircleAlert,
	info: Info,
	offline: CloudOff,
	syncing: RefreshCw
};
var tones = {
	success: "bg-[#eef4ea] text-sage-strong",
	error: "bg-[#fbe4e2] text-danger",
	info: "bg-surface text-ink",
	offline: "bg-apricot-soft text-ink",
	syncing: "bg-surface text-ink"
};
function Toaster({ dismissLabel }) {
	const toasts = useStore($toasts);
	return /* @__PURE__ */ jsx("div", {
		className: "pointer-events-none fixed inset-x-0 top-0 z-[60] flex flex-col items-center gap-2 px-4 pt-[max(env(safe-area-inset-top),12px)] md:items-end md:pe-6 md:pt-6",
		"aria-live": "polite",
		"aria-atomic": "false",
		children: toasts.map((t) => {
			const Icon = icons[t.kind];
			return /* @__PURE__ */ jsxs("div", {
				role: t.kind === "error" ? "alert" : "status",
				className: cn("pointer-events-auto flex w-full max-w-sm animate-fade-up items-center gap-3 rounded-2xl border border-line/70 px-4 py-3 shadow-lift", tones[t.kind]),
				children: [
					/* @__PURE__ */ jsx(Icon, {
						className: cn("size-5 shrink-0", t.kind === "syncing" && "animate-spin"),
						"aria-hidden": true
					}),
					/* @__PURE__ */ jsx("p", {
						className: "flex-1 text-sm font-medium text-ink",
						children: t.message
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => dismissToast(t.id),
						className: "grid size-8 place-items-center rounded-full text-ink-2 hover:bg-ink/5",
						"aria-label": dismissLabel,
						children: /* @__PURE__ */ jsx(X, {
							className: "size-4",
							"aria-hidden": true
						})
					})
				]
			}, t.id);
		})
	});
}
// src/components/layout/SyncIndicator.tsx
/** Indique clairement l'état de synchronisation et rejoue la file hors ligne. */
function SyncIndicator({ locale }) {
	const t = useTranslations(locale);
	const s = useStore($sync);
	const [open, setOpen] = useState(false);
	const [conflicts, setConflicts] = useState([]);
	useEffect(() => {
		const sync = async () => {
			patchSync({ online: navigator.onLine });
			if (!navigator.onLine) return;
			const r = await flushOutbox();
			if (r.sent > 0) toast(t("sync.synced", { n: r.sent }), "success");
			if (r.conflicts > 0) toast(t("sync.conflictsFound", { n: r.conflicts }), "error", 8e3);
		};
		const goOffline = () => {
			patchSync({ online: false });
			toast(t("sync.offline"), "offline", 5e3);
		};
		refreshCounts().then(sync);
		window.addEventListener("online", sync);
		window.addEventListener("offline", goOffline);
		const secure = location.protocol === "https:" || ["localhost", "127.0.0.1"].includes(location.hostname);
		if ("serviceWorker" in navigator && secure) navigator.serviceWorker.register("/sw.js").catch(() => void 0);
		return () => {
			window.removeEventListener("online", sync);
			window.removeEventListener("offline", goOffline);
		};
	}, [t]);
	useEffect(() => {
		if (open) listConflicts().then(setConflicts);
	}, [open, s.conflicts]);
	const state = !s.online ? "offline" : s.syncing ? "syncing" : s.conflicts ? "conflict" : s.pending ? "pending" : "ok";
	if (state === "ok" && !s.stale) return null;
	const label = state === "offline" ? s.pending ? t("sync.offlinePending", { n: s.pending }) : t("sync.offlineShort") : state === "syncing" ? t("sync.syncing") : state === "conflict" ? t("sync.conflicts", { n: s.conflicts }) : state === "pending" ? t("sync.pending", { n: s.pending }) : t("sync.stale");
	const Icon = state === "offline" ? CloudOff : state === "syncing" ? RefreshCw : state === "conflict" ? AlertTriangle : state === "pending" ? RefreshCw : CheckCircle2;
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("button", {
		type: "button",
		onClick: () => state === "conflict" ? setOpen(true) : state === "pending" ? void flushOutbox() : void 0,
		className: cn("fixed start-1/2 top-[max(env(safe-area-inset-top),8px)] z-[55] inline-flex -translate-x-1/2 items-center gap-2 rounded-pill px-4 py-1.5 text-sm font-medium shadow-lift rtl:translate-x-1/2", state === "conflict" ? "bg-danger text-white" : "bg-apricot text-ink"),
		role: "status",
		"aria-live": "polite",
		children: [/* @__PURE__ */ jsx(Icon, {
			className: cn("size-4", state === "syncing" && "animate-spin"),
			"aria-hidden": true
		}), label]
	}), /* @__PURE__ */ jsxs(Modal, {
		open,
		onClose: () => setOpen(false),
		title: t("sync.conflictTitle"),
		closeLabel: t("actions.close"),
		children: [/* @__PURE__ */ jsx("p", {
			className: "mb-4 text-sm text-ink-2",
			children: t("sync.conflictHint")
		}), /* @__PURE__ */ jsx("ul", {
			className: "flex flex-col gap-3",
			children: conflicts.map((c) => /* @__PURE__ */ jsxs("li", {
				className: "rounded-2xl bg-white/60 p-3",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "font-medium",
						children: c.title
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mb-2 text-xs text-ink-2",
						children: new Date(c.at).toLocaleString(baseTag(locale))
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ jsx(Button, {
							size: "sm",
							onClick: async () => {
								await resolveConflict(c, "mine");
								setConflicts(await listConflicts());
							},
							children: t("sync.keepMine")
						}), /* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "secondary",
							onClick: async () => {
								await resolveConflict(c, "server");
								setConflicts(await listConflicts());
							},
							children: t("sync.keepServer")
						})]
					})
				]
			}, c.seq))
		})]
	})] });
}
// src/layouts/AppLayout.astro
createAstro("https://astro.build");
var $$AppLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AppLayout;
	const { title } = Astro.props;
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	const today = todayIn(Astro.locals.timezone);
	const currency = Astro.locals.settings?.currency ?? "EUR";
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": title }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<a href="#contenu" class="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[70] focus:rounded-pill focus:bg-surface focus:px-4 focus:py-2">${{
		fr: "Aller au contenu",
		fa: "رفتن به محتوا",
		en: "Skip to content"
	}[locale]}</a><div class="flex min-h-dvh">${renderComponent($$result, "Sidebar", $$Sidebar, {})}<main id="contenu" class="min-w-0 flex-1 px-4 pt-[max(env(safe-area-inset-top),16px)] pb-[calc(env(safe-area-inset-bottom)+7rem)] sm:px-6 lg:px-10 lg:pt-8 lg:pb-12"><div class="mx-auto w-full max-w-7xl">${renderSlot($$result, $$slots["default"])}</div></main></div>${renderComponent($$result, "BottomNav", $$BottomNav, {})}${renderComponent($$result, "QuickAdd", QuickAdd, {
		"client:idle": true,
		"locale": locale,
		"today": today,
		"currency": currency,
		"client:component-hydration": "idle",
		"client:component-path": "@/components/layout/QuickAdd",
		"client:component-export": "default"
	})}${renderComponent($$result, "Toaster", Toaster, {
		"client:idle": true,
		"dismissLabel": t("toast.dismiss"),
		"client:component-hydration": "idle",
		"client:component-path": "@/components/ui/Toaster",
		"client:component-export": "default"
	})}${renderComponent($$result, "SyncIndicator", SyncIndicator, {
		"client:idle": true,
		"locale": locale,
		"client:component-hydration": "idle",
		"client:component-path": "@/components/layout/SyncIndicator",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/layouts/AppLayout.astro", void 0);
export { Select as A, fmtTime as C, Input as D, ConfirmDialog as E, Toggle as M, Modal as N, PageHeader as O, fmtNumber as S, ColorPicker as T, pb as _, ProjectForm as a, fmtDay as b, useAction as c, usePlanningRefs as d, useList as f, listRecords as g, emitChanged as h, TransactionForm as i, TextArea as j, Segmented as k, toast as l, deleteRecord as m, HabitForm as n, EventForm as o, createRecord as p, MoneyInput as r, TaskForm as s, $$AppLayout as t, useFinanceRefs as u, updateRecord as v, weekdayShort as w, fmtMonth as x, wipeLocalData as y };
