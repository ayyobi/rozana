import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { A as Select, D as Input, E as ConfirmDialog, M as Toggle, N as Modal, b as fmtDay, c as useAction, f as useList, k as Segmented, m as deleteRecord, p as createRecord, r as MoneyInput, t as $$AppLayout, u as useFinanceRefs, v as updateRecord } from "./AppLayout_r26O4WEH.mjs";
import { t as $$FinanceTabs } from "./FinanceTabs_BOz8p1oh.mjs";
import { c as Button, n as Card, r as EmptyState, s as Skeleton, t as Badge } from "./primitives_BSQXiSbs.mjs";
import { t as Coins$1 } from "./illustrations_DvKgN9rL.mjs";
import { r as confirmDue } from "./common_xeeZ4fEG.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { G as todayIn, N as addDays, b as recurringDueDates, c as parseAmountToCents, h as upcomingDues, n as centsToInput } from "./compute_7WKSwjKx.mjs";
import { t as formatCents } from "./money_Ct786AN0.mjs";
import { useMemo, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/finance/RecurringApp.tsx
function RecurringApp({ locale, today, currency }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const refs = useFinanceRefs();
	const recurring = useList("recurring_transactions", { sort: "label" });
	const txs = useList("transactions", { filter: "recurring != \"\"" });
	const [form, setForm] = useState(null);
	const [deleting, setDeleting] = useState(null);
	const money = (c, cur = currency) => formatCents(c, cur, locale);
	const dues = useMemo(() => upcomingDues(recurring.items.filter((r) => r.active), txs.items, addDays(today, -60), addDays(today, 31)), [
		recurring.items,
		txs.items,
		today
	]);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center justify-between gap-2",
			children: [/* @__PURE__ */ jsx("p", {
				className: "max-w-2xl text-sm text-ink-2",
				children: t("finance.recurring.notPaidHint")
			}), /* @__PURE__ */ jsx(Button, {
				icon: /* @__PURE__ */ jsx(Plus, {
					className: "size-4",
					"aria-hidden": true
				}),
				onClick: () => setForm("new"),
				children: t("finance.recurring.new")
			})]
		}),
		recurring.loading ? /* @__PURE__ */ jsx(Skeleton, { className: "h-48" }) : recurring.items.length === 0 ? /* @__PURE__ */ jsx(Card, {
			className: "p-4",
			children: /* @__PURE__ */ jsx(EmptyState, {
				illustration: /* @__PURE__ */ jsx(Coins$1, {}),
				title: t("finance.recurring.empty"),
				hint: t("finance.recurring.emptyHint"),
				action: /* @__PURE__ */ jsx(Button, {
					onClick: () => setForm("new"),
					children: t("finance.recurring.new")
				})
			})
		}) : /* @__PURE__ */ jsxs("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ jsx(Card, {
				className: "divide-y divide-line/60 p-0",
				children: recurring.items.map((r) => {
					const next = recurringDueDates(r, today, addDays(today, 400))[0];
					return /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3 px-4 py-3",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ jsxs("p", {
									className: "flex items-center gap-2 font-medium",
									children: [r.label, !r.active && /* @__PURE__ */ jsx(Badge, { children: t("actions.none") })]
								}), /* @__PURE__ */ jsxs("p", {
									className: "text-xs text-ink-2",
									children: [
										t(`finance.recurring.every.${r.frequency}`, { n: r.interval || 1 }),
										" · ",
										refs.catById.get(r.category)?.name ?? t("finance.noCategory"),
										next && ` · ${t("finance.recurring.next", { date: fmtDay(next, locale, "short") })}`
									]
								})]
							}),
							/* @__PURE__ */ jsxs("span", {
								className: "font-semibold tabular-nums",
								children: [r.type === "income" ? "+" : "−", money(r.amount_cents, r.currency)]
							}),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => setForm(r),
								className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
								"aria-label": `${t("actions.edit")} · ${r.label}`,
								children: /* @__PURE__ */ jsx(Pencil, {
									className: "size-4",
									"aria-hidden": true
								})
							}),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => setDeleting(r),
								className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
								"aria-label": `${t("actions.delete")} · ${r.label}`,
								children: /* @__PURE__ */ jsx(Trash2, {
									className: "size-4",
									"aria-hidden": true
								})
							})
						]
					}, r.id);
				})
			}), /* @__PURE__ */ jsxs(Card, {
				className: "p-4",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-3 font-display text-lg font-semibold",
					children: t("finance.recurring.dues")
				}), dues.length === 0 ? /* @__PURE__ */ jsx("p", {
					className: "text-sm text-ink-2",
					children: t("finance.overview.upcomingEmpty")
				}) : /* @__PURE__ */ jsx("ul", {
					className: "flex flex-col gap-2 text-sm",
					children: dues.map((u) => /* @__PURE__ */ jsxs("li", {
						className: `flex items-center gap-2 rounded-xl px-3 py-2 ${u.date < today ? "bg-apricot-soft" : "bg-white/60"}`,
						children: [
							/* @__PURE__ */ jsxs("span", {
								className: "flex-1",
								children: [u.label, /* @__PURE__ */ jsx("span", {
									className: "block text-xs text-ink-2",
									children: fmtDay(u.date, locale, "weekday")
								})]
							}),
							/* @__PURE__ */ jsx("span", {
								className: "font-semibold tabular-nums",
								children: money(u.amountCents)
							}),
							u.date <= today && /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "secondary",
								onClick: () => void run(() => confirmDue(u, recurring.items, refs.accounts[0]?.id ?? "", currency), "finance.overview.confirmed"),
								children: t("finance.overview.confirmPayment")
							})
						]
					}, u.key))
				})]
			})]
		}),
		/* @__PURE__ */ jsx(Modal, {
			open: !!form,
			onClose: () => setForm(null),
			title: form && form !== "new" ? t("finance.recurring.edit") : t("finance.recurring.new"),
			closeLabel: t("actions.close"),
			children: form && /* @__PURE__ */ jsx(RecurringForm, {
				locale,
				rec: form === "new" ? null : form,
				currency,
				today,
				onDone: () => setForm(null)
			}, form === "new" ? "new" : form.id)
		}),
		/* @__PURE__ */ jsx(ConfirmDialog, {
			open: !!deleting,
			title: t("confirmDelete.title"),
			message: deleting ? t("confirmDelete.message", { name: deleting.label }) : "",
			confirmLabel: t("actions.delete"),
			cancelLabel: t("actions.cancel"),
			closeLabel: t("actions.close"),
			onClose: () => setDeleting(null),
			onConfirm: async () => {
				if (deleting) await run(() => deleteRecord("recurring_transactions", deleting.id), "feedback.deleted");
				setDeleting(null);
			}
		})
	] });
}
function RecurringForm({ locale, rec, currency, today, onDone }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const refs = useFinanceRefs();
	const [label, setLabel] = useState(rec?.label ?? "");
	const [type, setType] = useState(rec?.type ?? "expense");
	const [amount, setAmount] = useState(rec ? centsToInput(rec.amount_cents) : "");
	const [frequency, setFrequency] = useState(rec?.frequency ?? "monthly");
	const [interval, setInterval] = useState(String(rec?.interval || 1));
	const [start, setStart] = useState(rec?.start_date ?? today);
	const [end, setEnd] = useState(rec?.end_date ?? "");
	const [category, setCategory] = useState(rec?.category ?? "");
	const [account, setAccount] = useState(rec?.account ?? "");
	const [reminder, setReminder] = useState(String(rec?.reminder_days ?? 2));
	const [active, setActive] = useState(rec?.active ?? true);
	const [err, setErr] = useState("");
	const [busy, setBusy] = useState(false);
	async function submit(e) {
		e.preventDefault();
		const cents = parseAmountToCents(amount);
		if (!label.trim() || !cents) return setErr(t("finance.invalidAmount"));
		setBusy(true);
		const acc = account || refs.accounts[0]?.id || "";
		const data = {
			label: label.trim(),
			type,
			amount_cents: cents,
			currency: refs.accountById.get(acc)?.currency || currency,
			frequency,
			interval: Math.max(1, Number(interval) || 1),
			start_date: start,
			end_date: end,
			category,
			account: acc,
			reminder_days: Math.max(0, Math.min(60, Number(reminder) || 0)),
			active
		};
		const ok = await run(() => rec ? updateRecord("recurring_transactions", rec.id, data) : createRecord("recurring_transactions", data), "feedback.saved");
		setBusy(false);
		if (ok) onDone();
	}
	const cats = refs.categories.filter((c) => c.kind === type);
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
			/* @__PURE__ */ jsx(Input, {
				label: t("finance.recurring.label"),
				value: label,
				maxLength: 120,
				onChange: (e) => setLabel(e.target.value),
				required: true,
				autoFocus: true
			}),
			/* @__PURE__ */ jsx(MoneyInput, {
				label: t("finance.amount"),
				value: amount,
				onChange: setAmount,
				currency,
				required: true,
				error: err || void 0
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-3",
				children: [
					/* @__PURE__ */ jsx(Select, {
						label: t("finance.recurring.frequency"),
						value: frequency,
						onChange: (e) => setFrequency(e.target.value),
						options: [
							"weekly",
							"monthly",
							"yearly",
							"days"
						].map((f) => ({
							value: f,
							label: t(`finance.recurring.${f}`)
						}))
					}),
					/* @__PURE__ */ jsx(Input, {
						label: t("finance.recurring.interval"),
						type: "number",
						min: 1,
						max: 365,
						value: interval,
						onChange: (e) => setInterval(e.target.value),
						hint: t(`finance.recurring.every.${frequency}`, { n: Number(interval) || 1 })
					}),
					/* @__PURE__ */ jsx(Input, {
						label: t("finance.recurring.start"),
						type: "date",
						value: start,
						onChange: (e) => setStart(e.target.value),
						required: true
					}),
					/* @__PURE__ */ jsx(Input, {
						label: t("finance.recurring.end"),
						optional: t("fields.optional"),
						type: "date",
						value: end,
						min: start,
						onChange: (e) => setEnd(e.target.value)
					}),
					/* @__PURE__ */ jsx(Select, {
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
					}),
					/* @__PURE__ */ jsx(Select, {
						label: t("finance.account"),
						value: account || refs.accounts[0]?.id || "",
						onChange: (e) => setAccount(e.target.value),
						options: refs.accounts.map((a) => ({
							value: a.id,
							label: a.name
						}))
					}),
					/* @__PURE__ */ jsx(Input, {
						label: t("finance.recurring.reminderDays"),
						type: "number",
						min: 0,
						max: 60,
						value: reminder,
						onChange: (e) => setReminder(e.target.value)
					})
				]
			}),
			/* @__PURE__ */ jsx(Toggle, {
				label: t("finance.recurring.active"),
				checked: active,
				onChange: setActive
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
					children: rec ? t("actions.save") : t("actions.create")
				})]
			})
		]
	});
}
// src/pages/finances/recurrences.astro
var recurrences_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Recurrences,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Recurrences = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Recurrences;
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	const today = todayIn(Astro.locals.timezone);
	const currency = Astro.locals.settings?.currency ?? "EUR";
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("finance.recurring.title") }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h1 class="mb-4 text-3xl font-semibold sm:text-4xl">${t("finance.recurring.title")}</h1>${renderComponent($$result, "FinanceTabs", $$FinanceTabs, {})}${renderComponent($$result, "RecurringApp", RecurringApp, {
		"client:load": true,
		"locale": locale,
		"today": today,
		"currency": currency,
		"client:component-hydration": "load",
		"client:component-path": "@/components/finance/RecurringApp",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/finances/recurrences.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/finances/recurrences.astro";
var $$url = "/finances/recurrences";
// \0virtual:astro:page:src/pages/finances/recurrences@_@astro
var page = () => recurrences_exports;
export { page };
