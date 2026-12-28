import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { A as Select, D as Input, E as ConfirmDialog, M as Toggle, O as PageHeader, T as ColorPicker, _ as pb, c as useAction, f as useList, g as listRecords, l as toast, m as deleteRecord, p as createRecord, t as $$AppLayout, v as updateRecord, y as wipeLocalData } from "./AppLayout_r26O4WEH.mjs";
import { c as Button, n as Card } from "./primitives_BSQXiSbs.mjs";
import { c as useTranslations, t as LOCALES } from "./i18n_Dyh3qwZr.mjs";
import { r as InstallSection } from "./InstallApp_emVfhtN8.mjs";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Bell, BellOff, Check, Download, Globe2, KeyRound, Languages, Pencil, Plus, Send, Smartphone, Sparkles, Tags, Trash2, X } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/settings/PushSettings.tsx
function urlBase64ToUint8Array(base64) {
	const padding = "=".repeat((4 - base64.length % 4) % 4);
	const raw = atob((base64 + padding).replace(/-/g, "+").replace(/_/g, "/"));
	const out = new Uint8Array(new ArrayBuffer(raw.length));
	for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
	return out;
}
/** Activation des notifications push + page de diagnostic (iPhone compris). */
function PushSettings({ locale }) {
	const t = useTranslations(locale);
	const [d, setD] = useState(null);
	const [publicKey, setPublicKey] = useState(null);
	const [busy, setBusy] = useState(false);
	const refresh = useCallback(async () => {
		const sw = "serviceWorker" in navigator;
		const push = "PushManager" in window;
		let subscribed = false;
		if (sw && push) subscribed = !!await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription();
		let server = null;
		try {
			const j = await (await fetch("/api/push/test")).json();
			server = j.configured;
			setPublicKey(j.publicKey);
		} catch {
			server = null;
		}
		setD({
			secure: window.isSecureContext,
			sw,
			push,
			permission: "Notification" in window ? Notification.permission : "unsupported",
			standalone: window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true,
			ios: /iPhone|iPad|iPod/.test(navigator.userAgent),
			subscribed,
			server
		});
	}, []);
	useEffect(() => {
		refresh();
	}, [refresh]);
	async function enable() {
		if (!publicKey) {
			toast(t("settings.push.notConfigured"), "error", 6e3);
			return;
		}
		setBusy(true);
		try {
			if (await Notification.requestPermission() !== "granted") {
				toast(t("settings.push.denied"), "error", 6e3);
				return;
			}
			const reg = await navigator.serviceWorker.getRegistration() ?? await navigator.serviceWorker.register("/sw.js");
			await navigator.serviceWorker.ready;
			const sub = await reg.pushManager.getSubscription() ?? await reg.pushManager.subscribe({
				userVisibleOnly: true,
				applicationServerKey: urlBase64ToUint8Array(publicKey)
			});
			if (!(await fetch("/api/push/subscribe", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(sub.toJSON())
			})).ok) throw new Error("subscribe failed");
			toast(t("settings.push.enabled"), "success");
		} catch (e) {
			console.error(e);
			toast(t("errors.generic"), "error");
		} finally {
			setBusy(false);
			refresh();
		}
	}
	async function disable() {
		setBusy(true);
		try {
			const sub = await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription();
			if (sub) {
				await fetch("/api/push/subscribe", {
					method: "DELETE",
					headers: { "content-type": "application/json" },
					body: JSON.stringify({ endpoint: sub.endpoint })
				});
				await sub.unsubscribe();
			}
		} finally {
			setBusy(false);
			refresh();
		}
	}
	async function test() {
		setBusy(true);
		try {
			const j = await (await fetch("/api/push/test", { method: "POST" })).json();
			if (j.error === "not_configured") toast(t("settings.push.notConfigured"), "error", 6e3);
			else if (!j.sent) toast(t("settings.push.testNone"), "info");
			else toast(t("settings.push.testSent", { n: j.sent }), "success");
		} catch {
			toast(t("errors.offline"), "offline");
		} finally {
			setBusy(false);
		}
	}
	if (!d) return null;
	const perm = d.permission === "granted" ? t("settings.push.granted") : d.permission === "denied" ? t("settings.push.deniedShort") : d.permission === "default" ? t("settings.push.default") : t("settings.push.no");
	const rows = [
		[t("settings.push.secure"), d.secure],
		[t("settings.push.sw"), d.sw],
		[t("settings.push.pushApi"), d.push],
		[
			t("settings.push.permission"),
			d.permission === "granted" ? true : d.permission === "denied" ? false : null,
			perm
		],
		[t("settings.push.standalone"), d.standalone],
		[t("settings.push.subscribed"), d.subscribed],
		[t("settings.push.server"), d.server]
	];
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-4",
		children: [
			d.ios && !d.standalone && /* @__PURE__ */ jsx("p", {
				className: "rounded-2xl bg-apricot-soft px-4 py-3 text-sm",
				children: t("settings.push.ios")
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [d.subscribed ? /* @__PURE__ */ jsx(Button, {
					variant: "secondary",
					loading: busy,
					icon: /* @__PURE__ */ jsx(BellOff, {
						className: "size-4",
						"aria-hidden": true
					}),
					onClick: () => void disable(),
					children: t("settings.push.disable")
				}) : /* @__PURE__ */ jsx(Button, {
					loading: busy,
					disabled: !d.push || !d.sw,
					icon: /* @__PURE__ */ jsx(Bell, {
						className: "size-4",
						"aria-hidden": true
					}),
					onClick: () => void enable(),
					children: t("settings.push.enable")
				}), /* @__PURE__ */ jsx(Button, {
					variant: "secondary",
					loading: busy,
					icon: /* @__PURE__ */ jsx(Send, {
						className: "size-4",
						"aria-hidden": true
					}),
					onClick: () => void test(),
					children: t("settings.push.test")
				})]
			}),
			/* @__PURE__ */ jsx(Diagnostic, {
				rows,
				t
			})
		]
	});
}
function Diagnostic({ rows, t }) {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
		className: "mb-2 text-sm font-medium",
		children: t("settings.push.diagnostic")
	}), /* @__PURE__ */ jsx("ul", {
		className: "grid gap-1.5 text-sm sm:grid-cols-2",
		children: rows.map(([label, ok, text]) => /* @__PURE__ */ jsxs("li", {
			className: "flex items-center gap-2 rounded-xl bg-white/55 px-3 py-2",
			children: [
				ok === true ? /* @__PURE__ */ jsx(Check, {
					className: "size-4 text-sage-strong",
					"aria-hidden": true
				}) : ok === false ? /* @__PURE__ */ jsx(X, {
					className: "size-4 text-danger",
					"aria-hidden": true
				}) : /* @__PURE__ */ jsx("span", {
					className: "size-4 text-center text-ink-2",
					"aria-hidden": true,
					children: "?"
				}),
				/* @__PURE__ */ jsx("span", {
					className: "flex-1",
					children: label
				}),
				/* @__PURE__ */ jsx("span", {
					className: "text-ink-2",
					children: text ?? (ok === true ? t("settings.push.yes") : ok === false ? t("settings.push.no") : t("settings.push.unknown"))
				})
			]
		}, label))
	})] });
}
// src/components/settings/SettingsApp.tsx
var EXPORTABLE = [
	"user_settings",
	"categories",
	"tasks",
	"subtasks",
	"events",
	"projects",
	"project_sections",
	"habits",
	"habit_logs",
	"finance_accounts",
	"finance_categories",
	"transactions",
	"monthly_budgets",
	"recurring_transactions",
	"savings_goals",
	"savings_contributions",
	"money_transfers",
	"dashboard_widgets",
	"ai_conversations",
	"ai_messages"
];
function SettingsApp({ locale, settings, email }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const [s, setS] = useState(settings);
	async function save(patch, reload = false) {
		const next = {
			...s,
			...patch
		};
		setS(next);
		if (await run(async () => {
			const r = await updateRecord("user_settings", s.id, patch);
			await fetch("/api/settings/refresh", { method: "POST" }).catch(() => void 0);
			return r;
		}, "settings.saved") && reload) {
			if (patch.locale) {
				const f = new FormData();
				f.set("locale", patch.locale);
				await fetch("/api/preferences/locale", {
					method: "POST",
					body: f
				});
			}
			location.reload();
		}
	}
	const zones = useMemo(() => {
		try {
			return Intl.supportedValuesOf("timeZone");
		} catch {
			return [
				"Europe/Paris",
				"Asia/Kabul",
				"Asia/Tehran",
				"UTC"
			];
		}
	}, []);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(PageHeader, { title: t("settings.title") }), /* @__PURE__ */ jsxs("div", {
		className: "grid gap-5 lg:grid-cols-2",
		children: [
			/* @__PURE__ */ jsxs(Section, {
				icon: /* @__PURE__ */ jsx(Languages, { className: "size-5" }),
				title: t("settings.sections.general"),
				children: [
					/* @__PURE__ */ jsx(Select, {
						label: t("settings.language"),
						hint: t("settings.languageHint"),
						value: s.locale,
						onChange: (e) => void save({ locale: e.target.value }, true),
						options: LOCALES.map((l) => ({
							value: l,
							label: t(`settings.${l}`)
						}))
					}),
					/* @__PURE__ */ jsx(Select, {
						label: t("settings.timezone"),
						hint: t("settings.timezoneHint"),
						value: s.timezone,
						onChange: (e) => void save({ timezone: e.target.value }, true),
						options: zones.map((z) => ({
							value: z,
							label: z
						}))
					}),
					/* @__PURE__ */ jsx(CurrencyField, {
						t,
						value: s.currency,
						onSave: (c) => void save({ currency: c }, true)
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "flex items-start gap-2 text-xs text-ink-2",
						children: [/* @__PURE__ */ jsx(Globe2, {
							className: "mt-0.5 size-3.5 shrink-0",
							"aria-hidden": true
						}), t("settings.calendarNote")]
					})
				]
			}),
			/* @__PURE__ */ jsx(Section, {
				icon: /* @__PURE__ */ jsx(Smartphone, { className: "size-5" }),
				title: t("install.title"),
				children: /* @__PURE__ */ jsx(InstallSection, { locale })
			}),
			/* @__PURE__ */ jsxs(Section, {
				icon: /* @__PURE__ */ jsx(Bell, { className: "size-5" }),
				title: t("settings.sections.notifications"),
				children: [/* @__PURE__ */ jsx(PushSettings, { locale }), /* @__PURE__ */ jsxs("div", {
					className: "border-t border-line pt-3",
					children: [
						/* @__PURE__ */ jsx(Toggle, {
							label: t("settings.notifyTasks"),
							checked: s.notify_tasks,
							onChange: (v) => void save({ notify_tasks: v })
						}),
						/* @__PURE__ */ jsx(Toggle, {
							label: t("settings.notifyEvents"),
							checked: s.notify_events,
							onChange: (v) => void save({ notify_events: v })
						}),
						/* @__PURE__ */ jsx(Toggle, {
							label: t("settings.notifyHabits"),
							checked: s.notify_habits,
							onChange: (v) => void save({ notify_habits: v })
						}),
						/* @__PURE__ */ jsx(Toggle, {
							label: t("settings.notifyFinance"),
							checked: s.notify_finance,
							onChange: (v) => void save({ notify_finance: v })
						}),
						/* @__PURE__ */ jsx(Toggle, {
							label: t("settings.dailySummary"),
							checked: s.daily_summary,
							onChange: (v) => void save({ daily_summary: v })
						}),
						s.daily_summary && /* @__PURE__ */ jsx(Input, {
							className: "mt-1 mb-2",
							label: t("settings.dailyTime"),
							type: "time",
							value: s.daily_summary_time || "08:00",
							onChange: (e) => void save({ daily_summary_time: e.target.value })
						}),
						/* @__PURE__ */ jsx(Toggle, {
							label: t("settings.weeklySummary"),
							checked: s.weekly_summary,
							onChange: (v) => void save({ weekly_summary: v })
						}),
						/* @__PURE__ */ jsx(Input, {
							className: "mt-2",
							label: t("settings.budgetAlert"),
							type: "number",
							min: 1,
							max: 100,
							value: s.budget_alert_pct || 80,
							onChange: (e) => setS({
								...s,
								budget_alert_pct: Number(e.target.value)
							}),
							onBlur: () => void save({ budget_alert_pct: Math.min(100, Math.max(1, s.budget_alert_pct || 80)) })
						})
					]
				})]
			}),
			/* @__PURE__ */ jsx(Section, {
				icon: /* @__PURE__ */ jsx(Tags, { className: "size-5" }),
				title: t("settings.sections.categories"),
				children: /* @__PURE__ */ jsx(CategoriesManager, { locale })
			}),
			/* @__PURE__ */ jsxs(Section, {
				icon: /* @__PURE__ */ jsx(Sparkles, { className: "size-5" }),
				title: t("settings.sections.ai"),
				children: [
					/* @__PURE__ */ jsx(Toggle, {
						label: t("settings.ai.enabled"),
						checked: s.ai_enabled,
						onChange: (v) => void save({ ai_enabled: v })
					}),
					/* @__PURE__ */ jsx(Toggle, {
						label: t("settings.ai.consent"),
						checked: !!s.ai_consent_at,
						onChange: (v) => void save({
							ai_consent_at: v ? (/* @__PURE__ */ new Date()).toISOString() : "",
							...v ? {} : { ai_finance_consent: false }
						})
					}),
					/* @__PURE__ */ jsx(Toggle, {
						label: t("settings.ai.finance"),
						disabled: !s.ai_consent_at,
						checked: s.ai_finance_consent,
						onChange: (v) => void save({ ai_finance_consent: v })
					}),
					/* @__PURE__ */ jsx("p", {
						className: "text-xs text-ink-2",
						children: t("settings.ai.hint")
					})
				]
			}),
			/* @__PURE__ */ jsxs(Section, {
				icon: /* @__PURE__ */ jsx(KeyRound, { className: "size-5" }),
				title: t("settings.sections.account"),
				children: [/* @__PURE__ */ jsx("p", {
					className: "text-sm text-ink-2",
					dir: "ltr",
					children: email
				}), /* @__PURE__ */ jsx(PasswordForm, { t })]
			}),
			/* @__PURE__ */ jsx(Section, {
				icon: /* @__PURE__ */ jsx(Download, { className: "size-5" }),
				title: t("settings.sections.data"),
				children: /* @__PURE__ */ jsx(DataTools, { t })
			})
		]
	})] });
}
function Section({ icon, title, children }) {
	return /* @__PURE__ */ jsxs(Card, {
		className: "flex flex-col gap-3 p-5 sm:p-6",
		children: [/* @__PURE__ */ jsxs("h2", {
			className: "mb-1 flex items-center gap-2 text-xl font-semibold",
			children: [/* @__PURE__ */ jsx("span", {
				"aria-hidden": true,
				children: icon
			}), title]
		}), children]
	});
}
function CurrencyField({ t, value, onSave }) {
	const [v, setV] = useState(value);
	const valid = /^[A-Z]{3}$/.test(v);
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: (e) => {
			e.preventDefault();
			if (valid && v !== value) onSave(v);
		},
		className: "flex items-end gap-2",
		children: [/* @__PURE__ */ jsx(Input, {
			className: "flex-1",
			label: t("settings.currency"),
			hint: t("settings.currencyHint"),
			value: v,
			maxLength: 3,
			dir: "ltr",
			onChange: (e) => setV(e.target.value.toUpperCase()),
			error: v && !valid ? t("errors.validation") : void 0
		}), /* @__PURE__ */ jsx(Button, {
			type: "submit",
			variant: "secondary",
			disabled: !valid || v === value,
			className: "mb-5",
			children: t("actions.save")
		})]
	});
}
function CategoriesManager({ locale }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const cats = useList("categories", { sort: "sort,name" });
	const [editing, setEditing] = useState(null);
	const [name, setName] = useState("");
	const [color, setColor] = useState("#D9A47F");
	const [deleting, setDeleting] = useState(null);
	const start = (c) => {
		setEditing(c);
		setName(c === "new" ? "" : c.name);
		setColor(c === "new" ? "#D9A47F" : c.color || "#D9A47F");
	};
	async function submit(e) {
		e.preventDefault();
		if (!name.trim() || !editing) return;
		if (await run(() => editing === "new" ? createRecord("categories", {
			name: name.trim(),
			color,
			sort: cats.items.length
		}) : updateRecord("categories", editing.id, {
			name: name.trim(),
			color
		}), "feedback.saved")) setEditing(null);
	}
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx("ul", {
			className: "flex flex-col gap-1.5",
			children: cats.items.map((c) => /* @__PURE__ */ jsxs("li", {
				className: "flex items-center gap-3 rounded-xl bg-white/60 px-3 py-2",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "size-4 rounded-full",
						style: { background: c.color },
						"aria-hidden": true
					}),
					/* @__PURE__ */ jsx("span", {
						className: "flex-1",
						children: c.name
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => start(c),
						className: "grid size-8 place-items-center rounded-full hover:bg-ink/5",
						"aria-label": `${t("actions.edit")} · ${c.name}`,
						children: /* @__PURE__ */ jsx(Pencil, {
							className: "size-4",
							"aria-hidden": true
						})
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setDeleting(c),
						className: "grid size-8 place-items-center rounded-full hover:bg-ink/5",
						"aria-label": `${t("actions.delete")} · ${c.name}`,
						children: /* @__PURE__ */ jsx(Trash2, {
							className: "size-4",
							"aria-hidden": true
						})
					})
				]
			}, c.id))
		}),
		editing ? /* @__PURE__ */ jsxs("form", {
			onSubmit: submit,
			className: "flex flex-col gap-3 rounded-2xl border border-line p-3",
			children: [
				/* @__PURE__ */ jsx(Input, {
					label: t("fields.name"),
					value: name,
					maxLength: 60,
					onChange: (e) => setName(e.target.value),
					required: true,
					autoFocus: true
				}),
				/* @__PURE__ */ jsx(ColorPicker, {
					label: t("fields.color"),
					value: color,
					onChange: setColor
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex justify-end gap-2",
					children: [/* @__PURE__ */ jsx(Button, {
						variant: "secondary",
						onClick: () => setEditing(null),
						children: t("actions.cancel")
					}), /* @__PURE__ */ jsx(Button, {
						type: "submit",
						children: t("actions.save")
					})]
				})
			]
		}) : /* @__PURE__ */ jsx(Button, {
			variant: "secondary",
			icon: /* @__PURE__ */ jsx(Plus, {
				className: "size-4",
				"aria-hidden": true
			}),
			onClick: () => start("new"),
			children: t("categories.new")
		}),
		/* @__PURE__ */ jsx(ConfirmDialog, {
			open: !!deleting,
			title: t("confirmDelete.title"),
			message: deleting ? `${t("confirmDelete.message", { name: deleting.name })} ${t("confirmDelete.category")}` : "",
			confirmLabel: t("actions.delete"),
			cancelLabel: t("actions.cancel"),
			closeLabel: t("actions.close"),
			onClose: () => setDeleting(null),
			onConfirm: async () => {
				if (deleting) await run(() => deleteRecord("categories", deleting.id), "feedback.deleted");
				setDeleting(null);
			}
		})
	] });
}
function PasswordForm({ t }) {
	const run = useAction(t);
	const [oldPassword, setOld] = useState("");
	const [password, setPw] = useState("");
	const [passwordConfirm, setConfirm] = useState("");
	const [err, setErr] = useState("");
	async function submit(e) {
		e.preventDefault();
		if (password.length < 10) return setErr(t("auth.passwordTooShort"));
		if (password !== passwordConfirm) return setErr(t("auth.passwordMismatch"));
		setErr("");
		if (await run(() => pb().collection("users").update(pb().authStore.record.id, {
			oldPassword,
			password,
			passwordConfirm
		}), "settings.password.changed")) setTimeout(() => location.assign("/connexion"), 1200);
	}
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: submit,
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-sm font-medium",
				children: t("settings.password.title")
			}),
			/* @__PURE__ */ jsx(Input, {
				label: t("settings.password.old"),
				type: "password",
				autoComplete: "current-password",
				value: oldPassword,
				onChange: (e) => setOld(e.target.value),
				required: true,
				dir: "ltr"
			}),
			/* @__PURE__ */ jsx(Input, {
				label: t("settings.password.new"),
				type: "password",
				autoComplete: "new-password",
				value: password,
				onChange: (e) => setPw(e.target.value),
				required: true,
				dir: "ltr",
				hint: t("auth.passwordHint")
			}),
			/* @__PURE__ */ jsx(Input, {
				label: t("settings.password.confirm"),
				type: "password",
				autoComplete: "new-password",
				value: passwordConfirm,
				onChange: (e) => setConfirm(e.target.value),
				required: true,
				dir: "ltr",
				error: err || void 0
			}),
			/* @__PURE__ */ jsx(Button, {
				type: "submit",
				variant: "secondary",
				className: "self-start",
				children: t("actions.save")
			})
		]
	});
}
function DataTools({ t }) {
	const [busy, setBusy] = useState(false);
	const [confirmText, setConfirmText] = useState("");
	const word = t("settings.delete.confirmWord");
	async function exportAll() {
		setBusy(true);
		try {
			const out = {
				app: "Rozana",
				exported_at: (/* @__PURE__ */ new Date()).toISOString(),
				user: pb().authStore.record?.email
			};
			for (const c of EXPORTABLE) out[c] = await listRecords(c, {});
			const blob = new Blob([JSON.stringify(out, null, 2)], { type: "application/json" });
			const a = document.createElement("a");
			a.href = URL.createObjectURL(blob);
			a.download = `rozana-export-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
			a.click();
			URL.revokeObjectURL(a.href);
			toast(t("settings.export.done"), "success");
		} catch {
			toast(t("errors.generic"), "error");
		} finally {
			setBusy(false);
		}
	}
	async function deleteAccount() {
		setBusy(true);
		try {
			await pb().collection("users").delete(pb().authStore.record.id);
			await wipeLocalData();
			const f = new FormData();
			await fetch("/api/auth/logout", {
				method: "POST",
				body: f
			});
			location.assign("/connexion");
		} catch {
			toast(t("errors.generic"), "error");
			setBusy(false);
		}
	}
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx("p", {
			className: "text-sm font-medium",
			children: t("settings.export.title")
		}),
		/* @__PURE__ */ jsx("p", {
			className: "mb-2 text-xs text-ink-2",
			children: t("settings.export.hint")
		}),
		/* @__PURE__ */ jsx(Button, {
			variant: "secondary",
			loading: busy,
			icon: /* @__PURE__ */ jsx(Download, {
				className: "size-4",
				"aria-hidden": true
			}),
			onClick: () => void exportAll(),
			children: t("settings.export.button")
		})
	] }), /* @__PURE__ */ jsxs("div", {
		className: "mt-2 rounded-2xl border border-danger/40 p-4",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-sm font-semibold text-danger",
				children: t("settings.delete.title")
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mb-3 text-xs text-ink-2",
				children: t("settings.delete.hint")
			}),
			/* @__PURE__ */ jsx(Input, {
				label: t("settings.delete.typeToConfirm", { word }),
				value: confirmText,
				onChange: (e) => setConfirmText(e.target.value)
			}),
			/* @__PURE__ */ jsx(Button, {
				variant: "danger",
				className: "mt-3",
				disabled: confirmText.trim() !== word,
				loading: busy,
				icon: /* @__PURE__ */ jsx(Trash2, {
					className: "size-4",
					"aria-hidden": true
				}),
				onClick: () => void deleteAccount(),
				children: t("settings.delete.button")
			})
		]
	})] });
}
// src/pages/parametres/index.astro
var parametres_exports = /* @__PURE__ */ __exportAll({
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
	const settings = Astro.locals.settings;
	if (!settings) return Astro.redirect("/dashboard");
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("settings.title") }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SettingsApp", SettingsApp, {
		"client:load": true,
		"locale": locale,
		"settings": settings,
		"email": String(Astro.locals.user?.email ?? ""),
		"client:component-hydration": "load",
		"client:component-path": "@/components/settings/SettingsApp",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/parametres/index.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/parametres/index.astro";
var $$url = "/parametres";
// \0virtual:astro:page:src/pages/parametres/index@_@astro
var page = () => parametres_exports;
export { page };
