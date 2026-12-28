import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { A as Select, D as Input, E as ConfirmDialog, N as Modal, b as fmtDay, c as useAction, f as useList, i as TransactionForm, m as deleteRecord, t as $$AppLayout, u as useFinanceRefs } from "./AppLayout_r26O4WEH.mjs";
import { t as $$FinanceTabs } from "./FinanceTabs_BOz8p1oh.mjs";
import { c as Button, n as Card, r as EmptyState, s as Skeleton, u as cn } from "./primitives_BSQXiSbs.mjs";
import { t as Coins$1 } from "./illustrations_DvKgN9rL.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { G as todayIn, m as sumCents } from "./compute_7WKSwjKx.mjs";
import { t as formatCents } from "./money_Ct786AN0.mjs";
import { useMemo, useState } from "react";
import { Minus, Plus, Repeat, Search, Send, Trash2 } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/finance/TransactionsApp.tsx
function TransactionsApp({ locale, today, currency }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const refs = useFinanceRefs();
	const txs = useList("transactions", { sort: "-date,-created" });
	const [q, setQ] = useState("");
	const [type, setType] = useState("");
	const [cat, setCat] = useState("");
	const [acc, setAcc] = useState("");
	const [status, setStatus] = useState("");
	const [month, setMonth] = useState(today.slice(0, 7));
	const [form, setForm] = useState(null);
	const [deleting, setDeleting] = useState(null);
	const list = useMemo(() => {
		const s = q.trim().toLocaleLowerCase();
		return txs.items.filter((x) => (!month || x.date.startsWith(month)) && (!type || x.type === type) && (!cat || (cat === "-" ? !x.category : x.category === cat)) && (!acc || x.account === acc) && (!status || x.status === status) && (!s || x.description.toLocaleLowerCase().includes(s) || (refs.catById.get(x.category)?.name ?? "").toLocaleLowerCase().includes(s)));
	}, [
		txs.items,
		q,
		type,
		cat,
		acc,
		status,
		month,
		refs.catById
	]);
	const confirmed = list.filter((x) => x.status === "confirmed");
	const income = sumCents(confirmed.filter((x) => x.type === "income").map((x) => x.amount_cents));
	const expense = sumCents(confirmed.filter((x) => x.type === "expense").map((x) => x.amount_cents));
	const money = (c, cur = currency) => formatCents(c, cur, locale);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap gap-2",
			children: [/* @__PURE__ */ jsx(Button, {
				icon: /* @__PURE__ */ jsx(Minus, {
					className: "size-4",
					"aria-hidden": true
				}),
				onClick: () => setForm({
					tx: null,
					type: "expense"
				}),
				children: t("finance.tx.newExpense")
			}), /* @__PURE__ */ jsx(Button, {
				variant: "secondary",
				icon: /* @__PURE__ */ jsx(Plus, {
					className: "size-4",
					"aria-hidden": true
				}),
				onClick: () => setForm({
					tx: null,
					type: "income"
				}),
				children: t("finance.tx.newIncome")
			})]
		}),
		/* @__PURE__ */ jsxs(Card, {
			className: "mb-4 p-3",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "relative mb-3",
				children: [/* @__PURE__ */ jsx(Search, {
					className: "pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-ink-2",
					"aria-hidden": true
				}), /* @__PURE__ */ jsx("input", {
					type: "search",
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: t("finance.tx.search"),
					"aria-label": t("actions.search"),
					className: "h-10 w-full rounded-pill bg-white/60 ps-9 pe-4 text-sm outline-none"
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-3 md:grid-cols-5",
				children: [
					/* @__PURE__ */ jsx(Input, {
						label: t("finance.month"),
						type: "month",
						value: month,
						onChange: (e) => setMonth(e.target.value)
					}),
					/* @__PURE__ */ jsx(Select, {
						label: t("finance.type"),
						value: type,
						onChange: (e) => setType(e.target.value),
						options: [
							{
								value: "",
								label: t("finance.tx.allTypes")
							},
							{
								value: "expense",
								label: t("finance.expense")
							},
							{
								value: "income",
								label: t("finance.income")
							}
						]
					}),
					/* @__PURE__ */ jsx(Select, {
						label: t("fields.category"),
						value: cat,
						onChange: (e) => setCat(e.target.value),
						options: [
							{
								value: "",
								label: t("actions.all")
							},
							{
								value: "-",
								label: t("finance.noCategory")
							},
							...refs.categories.map((c) => ({
								value: c.id,
								label: `${c.icon} ${c.name}`
							}))
						]
					}),
					/* @__PURE__ */ jsx(Select, {
						label: t("finance.account"),
						value: acc,
						onChange: (e) => setAcc(e.target.value),
						options: [{
							value: "",
							label: t("finance.tx.allAccounts")
						}, ...refs.accounts.map((a) => ({
							value: a.id,
							label: a.name
						}))]
					}),
					/* @__PURE__ */ jsx(Select, {
						label: t("finance.statusLabel"),
						value: status,
						onChange: (e) => setStatus(e.target.value),
						options: [
							{
								value: "",
								label: t("finance.tx.allStatus")
							},
							{
								value: "confirmed",
								label: t("finance.confirmed")
							},
							{
								value: "planned",
								label: t("finance.planned")
							}
						]
					})
				]
			})]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mb-3 grid grid-cols-3 gap-3 text-sm",
			children: [
				/* @__PURE__ */ jsx(Total, {
					label: t("finance.income"),
					value: money(income)
				}),
				/* @__PURE__ */ jsx(Total, {
					label: t("finance.expense"),
					value: money(expense)
				}),
				/* @__PURE__ */ jsx(Total, {
					label: t("finance.reports.net"),
					value: money(income - expense)
				})
			]
		}),
		txs.loading ? /* @__PURE__ */ jsx(Skeleton, { className: "h-48" }) : list.length === 0 ? /* @__PURE__ */ jsx(Card, {
			className: "p-4",
			children: /* @__PURE__ */ jsx(EmptyState, {
				illustration: /* @__PURE__ */ jsx(Coins$1, {}),
				title: t("finance.tx.empty"),
				hint: t("finance.tx.emptyHint")
			})
		}) : /* @__PURE__ */ jsx(Card, {
			className: "divide-y divide-line/60 p-0",
			children: list.map((x) => {
				const c = refs.catById.get(x.category);
				return /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3 px-4 py-3",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "grid size-10 shrink-0 place-items-center rounded-xl text-lg",
							style: { background: c?.color || "#EAD3BF" },
							"aria-hidden": true,
							children: c?.icon || (x.type === "income" ? "＋" : "−")
						}),
						/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => setForm({ tx: x }),
							className: "min-w-0 flex-1 text-start",
							children: [/* @__PURE__ */ jsx("p", {
								className: "truncate font-medium",
								children: x.description || c?.name || t(`finance.${x.type}`)
							}), /* @__PURE__ */ jsxs("p", {
								className: "flex flex-wrap items-center gap-1.5 text-xs text-ink-2",
								children: [
									fmtDay(x.date, locale, "medium"),
									c && ` · ${c.name}`,
									x.status === "planned" && /* @__PURE__ */ jsx("span", {
										className: "rounded-pill bg-apricot px-2 text-ink",
										children: t("finance.planned")
									}),
									x.recurring && /* @__PURE__ */ jsx(Repeat, {
										className: "size-3",
										"aria-label": t("finance.tx.fromRecurring")
									}),
									x.transfer && /* @__PURE__ */ jsx(Send, {
										className: "size-3",
										"aria-label": t("finance.tx.fromTransfer")
									})
								]
							})]
						}),
						/* @__PURE__ */ jsxs("span", {
							className: cn("font-semibold tabular-nums", x.type === "income" ? "text-[#1c5f94]" : "text-ink"),
							children: [x.type === "income" ? "+" : "−", money(x.amount_cents, x.currency)]
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setDeleting(x),
							className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
							"aria-label": `${t("actions.delete")} · ${x.description}`,
							children: /* @__PURE__ */ jsx(Trash2, {
								className: "size-4",
								"aria-hidden": true
							})
						})
					]
				}, x.id);
			})
		}),
		/* @__PURE__ */ jsx(Modal, {
			open: !!form,
			onClose: () => setForm(null),
			title: form?.tx ? t("finance.tx.edit") : form?.type === "income" ? t("finance.tx.newIncome") : t("finance.tx.newExpense"),
			closeLabel: t("actions.close"),
			children: form && /* @__PURE__ */ jsx(TransactionForm, {
				locale,
				currency,
				today,
				tx: form.tx,
				defaults: { type: form.type ?? "expense" },
				onDone: () => setForm(null)
			}, form.tx?.id ?? form.type)
		}),
		/* @__PURE__ */ jsx(ConfirmDialog, {
			open: !!deleting,
			title: t("confirmDelete.title"),
			message: deleting ? t("confirmDelete.message", { name: deleting.description || money(deleting.amount_cents) }) : "",
			confirmLabel: t("actions.delete"),
			cancelLabel: t("actions.cancel"),
			closeLabel: t("actions.close"),
			onClose: () => setDeleting(null),
			onConfirm: async () => {
				if (deleting) await run(() => deleteRecord("transactions", deleting.id), "feedback.deleted");
				setDeleting(null);
			}
		})
	] });
}
function Total({ label, value }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "rounded-2xl bg-surface/80 px-3 py-2 shadow-soft",
		children: [/* @__PURE__ */ jsx("p", {
			className: "text-xs text-ink-2",
			children: label
		}), /* @__PURE__ */ jsx("p", {
			className: "font-semibold tabular-nums",
			children: value
		})]
	});
}
// src/pages/finances/transactions.astro
var transactions_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Transactions,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Transactions = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Transactions;
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	const today = todayIn(Astro.locals.timezone);
	const currency = Astro.locals.settings?.currency ?? "EUR";
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("finance.tx.title") }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h1 class="mb-4 text-3xl font-semibold sm:text-4xl">${t("finance.tx.title")}</h1>${renderComponent($$result, "FinanceTabs", $$FinanceTabs, {})}${renderComponent($$result, "TransactionsApp", TransactionsApp, {
		"client:load": true,
		"locale": locale,
		"today": today,
		"currency": currency,
		"client:component-hydration": "load",
		"client:component-path": "@/components/finance/TransactionsApp",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/finances/transactions.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/finances/transactions.astro";
var $$url = "/finances/transactions";
// \0virtual:astro:page:src/pages/finances/transactions@_@astro
var page = () => transactions_exports;
export { page };
