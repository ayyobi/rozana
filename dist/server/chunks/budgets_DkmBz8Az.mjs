import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { D as Input, N as Modal, _ as pb, c as useAction, f as useList, m as deleteRecord, p as createRecord, r as MoneyInput, t as $$AppLayout, u as useFinanceRefs, v as updateRecord, x as fmtMonth } from "./AppLayout_r26O4WEH.mjs";
import { t as $$FinanceTabs } from "./FinanceTabs_BOz8p1oh.mjs";
import { a as Progress, c as Button, n as Card, s as Skeleton, u as cn } from "./primitives_BSQXiSbs.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { G as todayIn, I as endOfMonth, P as addMonths, c as parseAmountToCents, l as periodTotals, n as centsToInput, p as suggestBudgets, t as budgetStatus } from "./compute_7WKSwjKx.mjs";
import { t as formatCents } from "./money_Ct786AN0.mjs";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Copy, Sparkles } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/finance/BudgetsApp.tsx
function BudgetsApp({ locale, today, currency, alertPct }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const refs = useFinanceRefs();
	const [month, setMonth] = useState(today.slice(0, 7));
	const budgets = useList("monthly_budgets", { filter: pb().filter("month = {:m} || month = {:p}", {
		m: month,
		p: addMonths(`${month}-01`, -1).slice(0, 7)
	}) });
	const txs = useList("transactions", { filter: pb().filter("date >= {:f}", { f: addMonths(`${month}-01`, -4) }) });
	const [draft, setDraft] = useState({});
	const [suggesting, setSuggesting] = useState(false);
	const [busy, setBusy] = useState(false);
	const expenseCats = refs.categories.filter((c) => c.kind === "expense");
	const current = budgets.items.filter((b) => b.month === month);
	const prev = budgets.items.filter((b) => b.month !== month);
	useEffect(() => {
		setDraft(Object.fromEntries(current.map((b) => [b.category, centsToInput(b.amount_cents)])));
	}, [budgets.items, month]);
	const status = useMemo(() => budgetStatus(current, txs.items, month, alertPct), [
		current,
		txs.items,
		month,
		alertPct
	]);
	const money = (c) => formatCents(c, currency, locale);
	async function saveAll(values, source = "manual") {
		setBusy(true);
		await run(async () => {
			for (const c of expenseCats) {
				const raw = (values[c.id] ?? "").trim();
				const existing = current.find((b) => b.category === c.id);
				const cents = raw ? parseAmountToCents(raw) : null;
				if (raw && cents === null) throw Object.assign(/* @__PURE__ */ new Error("invalid"), { status: 400 });
				if (cents === null || cents === 0) {
					if (existing) await deleteRecord("monthly_budgets", existing.id);
				} else if (existing) {
					if (existing.amount_cents !== cents) await updateRecord("monthly_budgets", existing.id, {
						amount_cents: cents,
						source
					});
				} else await createRecord("monthly_budgets", {
					month,
					category: c.id,
					amount_cents: cents,
					source
				});
			}
		}, "feedback.saved");
		setBusy(false);
	}
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-1",
				children: [
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setMonth(addMonths(`${month}-01`, -1).slice(0, 7)),
						className: "grid size-10 place-items-center rounded-full bg-surface/70",
						"aria-label": t("planning.prev"),
						children: /* @__PURE__ */ jsx(ChevronLeft, {
							className: "size-5 rtl:-scale-x-100",
							"aria-hidden": true
						})
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setMonth(addMonths(`${month}-01`, 1).slice(0, 7)),
						className: "grid size-10 place-items-center rounded-full bg-surface/70",
						"aria-label": t("planning.next"),
						children: /* @__PURE__ */ jsx(ChevronRight, {
							className: "size-5 rtl:-scale-x-100",
							"aria-hidden": true
						})
					}),
					/* @__PURE__ */ jsx("p", {
						className: "ms-2 font-display text-lg font-semibold",
						children: fmtMonth(`${month}-01`, locale)
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [prev.length > 0 && /* @__PURE__ */ jsx(Button, {
					variant: "secondary",
					size: "sm",
					icon: /* @__PURE__ */ jsx(Copy, {
						className: "size-4",
						"aria-hidden": true
					}),
					onClick: () => setDraft(Object.fromEntries(prev.map((b) => [b.category, centsToInput(b.amount_cents)]))),
					children: t("finance.budgets.copyPrev")
				}), /* @__PURE__ */ jsx(Button, {
					size: "sm",
					icon: /* @__PURE__ */ jsx(Sparkles, {
						className: "size-4",
						"aria-hidden": true
					}),
					onClick: () => setSuggesting(true),
					children: t("finance.budgets.suggest")
				})]
			})]
		}),
		budgets.loading || refs.loading ? /* @__PURE__ */ jsx(Skeleton, { className: "h-64" }) : /* @__PURE__ */ jsx(Card, {
			className: "p-4 sm:p-5",
			children: /* @__PURE__ */ jsxs("form", {
				onSubmit: (e) => {
					e.preventDefault();
					saveAll(draft);
				},
				children: [/* @__PURE__ */ jsx("ul", {
					className: "flex flex-col gap-3",
					children: expenseCats.map((c) => {
						const line = status.lines.find((l) => l.category === c.id);
						return /* @__PURE__ */ jsxs("li", {
							className: "grid grid-cols-[2.25rem_minmax(0,1fr)_7.5rem] items-center gap-3 sm:grid-cols-[2.25rem_minmax(0,1fr)_minmax(0,1fr)_8rem]",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "grid size-9 place-items-center rounded-xl",
									style: { background: c.color || "#eee" },
									"aria-hidden": true,
									children: c.icon
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ jsxs("p", {
										className: "truncate font-medium",
										children: [c.name, c.essential && /* @__PURE__ */ jsxs("span", {
											className: "ms-1 text-xs text-ink-2",
											children: ["· ", t("finance.categories.essential")]
										})]
									}), line && /* @__PURE__ */ jsxs("p", {
										className: cn("text-xs", line.state === "over" ? "font-semibold text-danger" : "text-ink-2"),
										children: [
											t("finance.budgets.spent"),
											" ",
											money(line.spentCents),
											" · ",
											t("finance.budgets.remaining"),
											" ",
											money(line.remainingCents)
										]
									})]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "hidden sm:block",
									children: line && /* @__PURE__ */ jsx(Progress, {
										value: line.pct,
										label: c.name,
										color: line.state === "over" ? "var(--color-danger)" : line.state === "warning" ? "#B7791F" : void 0
									})
								}),
								/* @__PURE__ */ jsxs("label", {
									className: "flex items-center gap-1",
									children: [/* @__PURE__ */ jsxs("span", {
										className: "sr-only",
										children: [
											t("finance.budgets.budget"),
											" · ",
											c.name
										]
									}), /* @__PURE__ */ jsx("input", {
										inputMode: "decimal",
										dir: "ltr",
										placeholder: "0,00",
										value: draft[c.id] ?? "",
										onChange: (e) => setDraft({
											...draft,
											[c.id]: e.target.value
										}),
										className: "h-10 w-full rounded-xl border border-line bg-white/70 px-3 text-end tabular-nums outline-none focus:border-coral-strong"
									})]
								})
							]
						}, c.id);
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4",
					children: [/* @__PURE__ */ jsxs("p", {
						className: "text-sm",
						children: [
							/* @__PURE__ */ jsxs("span", {
								className: "text-ink-2",
								children: [t("finance.budgets.total"), " : "]
							}),
							/* @__PURE__ */ jsx("span", {
								className: "font-semibold tabular-nums",
								children: money(status.totalBudget)
							}),
							/* @__PURE__ */ jsxs("span", {
								className: "text-ink-2",
								children: [
									" · ",
									t("finance.budgets.spent"),
									" ",
									money(status.totalSpent)
								]
							})
						]
					}), /* @__PURE__ */ jsx(Button, {
						type: "submit",
						loading: busy,
						children: t("finance.budgets.saveAll")
					})]
				})]
			})
		}),
		/* @__PURE__ */ jsx(Modal, {
			open: suggesting,
			onClose: () => setSuggesting(false),
			title: t("finance.budgets.suggestionTitle"),
			closeLabel: t("actions.close"),
			children: suggesting && /* @__PURE__ */ jsx(Suggestion, {
				locale,
				currency,
				month,
				categories: expenseCats,
				txs: txs.items,
				defaultIncome: (() => {
					const p = addMonths(`${month}-01`, -1);
					return periodTotals(txs.items, p, endOfMonth(p)).incomeCents;
				})(),
				onAccept: async (v) => {
					setDraft(v);
					setSuggesting(false);
					await saveAll(v, "suggested");
				},
				onCancel: () => setSuggesting(false)
			})
		})
	] });
}
function Suggestion({ locale, currency, month, categories, txs, defaultIncome, onAccept, onCancel }) {
	const t = useTranslations(locale);
	const [income, setIncome] = useState(centsToInput(defaultIncome));
	const [rate, setRate] = useState("10");
	const [values, setValues] = useState(null);
	const compute = () => {
		const cents = parseAmountToCents(income) ?? 0;
		const s = suggestBudgets({
			expectedIncomeCents: cents,
			categories,
			txs,
			month,
			savingsRatePct: Math.min(90, Math.max(0, Number(rate) || 0))
		});
		setValues(Object.fromEntries([...s.entries()].map(([k, v]) => [k, centsToInput(v)])));
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-sm text-ink-2",
				children: t("finance.budgets.suggestionHint")
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ jsx(MoneyInput, {
					label: t("finance.budgets.expectedIncome"),
					value: income,
					onChange: setIncome,
					currency
				}), /* @__PURE__ */ jsx(Input, {
					label: t("finance.budgets.savingsRate"),
					type: "number",
					min: 0,
					max: 90,
					value: rate,
					onChange: (e) => setRate(e.target.value)
				})]
			}),
			/* @__PURE__ */ jsx(Button, {
				variant: "secondary",
				icon: /* @__PURE__ */ jsx(Sparkles, {
					className: "size-4",
					"aria-hidden": true
				}),
				onClick: compute,
				children: t("finance.budgets.suggest")
			}),
			values && /* @__PURE__ */ jsx("ul", {
				className: "flex flex-col gap-2",
				children: categories.map((c) => /* @__PURE__ */ jsxs("li", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ jsxs("span", {
						className: "flex-1 text-sm",
						children: [
							c.icon,
							" ",
							c.name
						]
					}), /* @__PURE__ */ jsx("input", {
						"aria-label": c.name,
						inputMode: "decimal",
						dir: "ltr",
						value: values[c.id] ?? "",
						onChange: (e) => setValues({
							...values,
							[c.id]: e.target.value
						}),
						className: "h-9 w-32 rounded-xl border border-line bg-white/70 px-3 text-end tabular-nums"
					})]
				}, c.id))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ jsx(Button, {
					variant: "secondary",
					onClick: onCancel,
					children: t("actions.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					disabled: !values,
					onClick: () => values && onAccept(values),
					children: t("finance.budgets.accept")
				})]
			})
		]
	});
}
// src/pages/finances/budgets.astro
var budgets_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Budgets,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Budgets = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Budgets;
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	const today = todayIn(Astro.locals.timezone);
	const currency = Astro.locals.settings?.currency ?? "EUR";
	const alertPct = Astro.locals.settings?.budget_alert_pct || 80;
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("finance.budgets.title") }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h1 class="mb-4 text-3xl font-semibold sm:text-4xl">${t("finance.budgets.title")}</h1>${renderComponent($$result, "FinanceTabs", $$FinanceTabs, {})}${renderComponent($$result, "BudgetsApp", BudgetsApp, {
		"client:load": true,
		"locale": locale,
		"today": today,
		"currency": currency,
		"alertPct": alertPct,
		"client:component-hydration": "load",
		"client:component-path": "@/components/finance/BudgetsApp",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/finances/budgets.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/finances/budgets.astro";
var $$url = "/finances/budgets";
// \0virtual:astro:page:src/pages/finances/budgets@_@astro
var page = () => budgets_exports;
export { page };
