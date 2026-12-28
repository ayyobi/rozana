import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { N as Modal, S as fmtNumber, b as fmtDay, c as useAction, f as useList, i as TransactionForm, t as $$AppLayout, u as useFinanceRefs } from "./AppLayout_r26O4WEH.mjs";
import { t as $$FinanceTabs } from "./FinanceTabs_BOz8p1oh.mjs";
import { a as Progress, c as Button, n as Card, s as Skeleton, u as cn } from "./primitives_BSQXiSbs.mjs";
import { n as FinanceCategoriesManager, r as confirmDue, t as AccountsManager } from "./common_xeeZ4fEG.mjs";
import { n as IncomeExpenseChart, t as CategoryBars } from "./charts_uwfXoQi2.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { G as todayIn, H as startOfMonth, I as endOfMonth, N as addDays, a as lastMonths, d as savingsTotal, f as spendByCategory, h as upcomingDues, l as periodTotals, o as monthlySeries, r as forecastBalance, s as overdueDues, t as budgetStatus, u as recordedBalance } from "./compute_7WKSwjKx.mjs";
import { t as formatCents } from "./money_Ct786AN0.mjs";
import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Info, Minus, Plus, Settings2, Tags } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/finance/FinanceOverview.tsx
function FinanceOverview({ locale, today, currency, alertPct }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const refs = useFinanceRefs();
	const allAccounts = useList("finance_accounts", { sort: "name" });
	const txs = useList("transactions", { sort: "-date" });
	const budgets = useList("monthly_budgets", { filter: `month = "${today.slice(0, 7)}"` });
	const recurring = useList("recurring_transactions", { filter: "active = true" });
	const contribs = useList("savings_contributions", {});
	const [newTx, setNewTx] = useState(null);
	const [manage, setManage] = useState(null);
	const monthFrom = startOfMonth(today);
	const monthTo = endOfMonth(today);
	const money = (c) => formatCents(c, currency, locale);
	const d = useMemo(() => {
		const recorded = recordedBalance(allAccounts.items, txs.items, today);
		const upcomingMonth = upcomingDues(recurring.items, txs.items, today, monthTo);
		const totals = periodTotals(txs.items, monthFrom, monthTo);
		const b = budgetStatus(budgets.items, txs.items, today.slice(0, 7), alertPct);
		const spend = spendByCategory(txs.items, monthFrom, monthTo);
		return {
			recorded,
			forecast: forecastBalance(recorded, upcomingMonth),
			totals,
			budget: b,
			savings: savingsTotal(contribs.items),
			upcoming: upcomingDues(recurring.items, txs.items, today, addDays(today, 45)).filter((u) => u.type === "expense").slice(0, 6),
			overdue: overdueDues(recurring.items, txs.items, today),
			series: monthlySeries(txs.items, lastMonths(today, 6)),
			byCat: [...spend.entries()].map(([id, cents]) => ({
				name: refs.catById.get(id)?.name ?? t("finance.noCategory"),
				cents
			}))
		};
	}, [
		allAccounts.items,
		txs.items,
		recurring.items,
		budgets.items,
		contribs.items,
		today,
		monthFrom,
		monthTo,
		alertPct,
		refs.catById,
		t
	]);
	const alerts = d.budget.lines.filter((l) => l.state !== "ok").map((l) => ({
		over: l.state === "over",
		text: l.state === "over" ? t("finance.overview.budgetOver", {
			name: refs.catById.get(l.category)?.name ?? "?",
			amount: money(-l.remainingCents)
		}) : t("finance.overview.budgetWarning", {
			name: refs.catById.get(l.category)?.name ?? "?",
			pct: fmtNumber(Math.round(l.pct), locale)
		})
	}));
	const confirm = (u) => run(() => confirmDue(u, recurring.items, refs.accounts[0]?.id ?? "", currency), "finance.overview.confirmed");
	if (txs.loading || allAccounts.loading) return /* @__PURE__ */ jsx("div", {
		className: "grid gap-4 md:grid-cols-3",
		children: [
			0,
			1,
			2
		].map((i) => /* @__PURE__ */ jsx(Skeleton, { className: "h-32" }, i))
	});
	const hasSeries = d.series.some((s) => s.incomeCents || s.expenseCents);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap gap-2",
			children: [
				/* @__PURE__ */ jsx(Button, {
					icon: /* @__PURE__ */ jsx(Minus, {
						className: "size-4",
						"aria-hidden": true
					}),
					onClick: () => setNewTx("expense"),
					children: t("finance.tx.newExpense")
				}),
				/* @__PURE__ */ jsx(Button, {
					variant: "secondary",
					icon: /* @__PURE__ */ jsx(Plus, {
						className: "size-4",
						"aria-hidden": true
					}),
					onClick: () => setNewTx("income"),
					children: t("finance.tx.newIncome")
				}),
				/* @__PURE__ */ jsx(Button, {
					variant: "ghost",
					icon: /* @__PURE__ */ jsx(Settings2, {
						className: "size-4",
						"aria-hidden": true
					}),
					onClick: () => setManage("accounts"),
					children: t("finance.overview.manageAccounts")
				}),
				/* @__PURE__ */ jsx(Button, {
					variant: "ghost",
					icon: /* @__PURE__ */ jsx(Tags, {
						className: "size-4",
						"aria-hidden": true
					}),
					onClick: () => setManage("categories"),
					children: t("finance.categories.title")
				})
			]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mb-5 grid gap-4 md:grid-cols-3",
			children: [
				/* @__PURE__ */ jsx(BalanceCard, {
					label: t("finance.overview.recorded"),
					hint: t("finance.overview.recordedHint"),
					value: money(d.recorded),
					tone: "surface"
				}),
				/* @__PURE__ */ jsx(BalanceCard, {
					label: t("finance.overview.budgetLeft"),
					hint: t("finance.overview.budgetLeftHint"),
					value: budgets.items.length ? money(d.budget.remaining) : t("finance.overview.noBudget"),
					muted: !budgets.items.length,
					tone: "apricot",
					negative: budgets.items.length > 0 && d.budget.remaining < 0
				}),
				/* @__PURE__ */ jsx(BalanceCard, {
					label: t("finance.overview.forecast"),
					hint: t("finance.overview.forecastHint"),
					value: money(d.forecast),
					tone: "peach",
					negative: d.forecast < 0
				})
			]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "grid gap-4 lg:grid-cols-12",
			children: [
				/* @__PURE__ */ jsxs(Card, {
					className: "p-5 lg:col-span-4",
					children: [/* @__PURE__ */ jsxs("dl", {
						className: "grid gap-3",
						children: [
							/* @__PURE__ */ jsx(Line, {
								label: t("finance.overview.monthIncome"),
								value: money(d.totals.incomeCents)
							}),
							/* @__PURE__ */ jsx(Line, {
								label: t("finance.overview.monthExpense"),
								value: money(d.totals.expenseCents)
							}),
							/* @__PURE__ */ jsx(Line, {
								label: t("finance.overview.savings"),
								value: money(d.savings)
							})
						]
					}), budgets.items.length > 0 && /* @__PURE__ */ jsxs("div", {
						className: "mt-4",
						children: [/* @__PURE__ */ jsx(Progress, {
							value: d.budget.totalBudget ? d.budget.totalSpent / d.budget.totalBudget * 100 : 0,
							label: t("finance.overview.budgetLeft")
						}), /* @__PURE__ */ jsxs("p", {
							className: "mt-1 text-xs text-ink-2",
							children: [
								money(d.budget.totalSpent),
								" / ",
								money(d.budget.totalBudget)
							]
						})]
					})]
				}),
				/* @__PURE__ */ jsxs(Card, {
					className: "p-5 lg:col-span-4",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "mb-3 font-display text-lg font-semibold",
						children: t("finance.overview.alerts")
					}), alerts.length === 0 && d.overdue.length === 0 ? /* @__PURE__ */ jsxs("p", {
						className: "flex items-center gap-2 text-sm text-ink-2",
						children: [/* @__PURE__ */ jsx(CheckCircle2, {
							className: "size-4 text-sage-strong",
							"aria-hidden": true
						}), t("finance.overview.noAlerts")]
					}) : /* @__PURE__ */ jsxs("ul", {
						className: "flex flex-col gap-2 text-sm",
						children: [
							alerts.map((a, i) => /* @__PURE__ */ jsxs("li", {
								className: cn("flex items-start gap-2 rounded-xl px-3 py-2", a.over ? "bg-danger/10 text-danger" : "bg-apricot-soft"),
								children: [/* @__PURE__ */ jsx(AlertTriangle, {
									className: "mt-0.5 size-4 shrink-0",
									"aria-hidden": true
								}), a.text]
							}, i)),
							d.overdue.length > 0 && /* @__PURE__ */ jsx("li", {
								className: "mt-1 text-xs font-semibold text-ink-2",
								children: t("finance.overview.toConfirm")
							}),
							d.overdue.map((u) => /* @__PURE__ */ jsxs("li", {
								className: "flex items-center gap-2 rounded-xl bg-white/60 px-3 py-2",
								children: [
									/* @__PURE__ */ jsx(Info, {
										className: "size-4 shrink-0",
										"aria-hidden": true
									}),
									/* @__PURE__ */ jsxs("span", {
										className: "flex-1",
										children: [
											u.label,
											" · ",
											fmtDay(u.date, locale, "short")
										]
									}),
									/* @__PURE__ */ jsx("span", {
										className: "tabular-nums",
										children: money(u.amountCents)
									}),
									/* @__PURE__ */ jsx(Button, {
										size: "sm",
										variant: "secondary",
										onClick: () => void confirm(u),
										children: t("finance.overview.confirmPayment")
									})
								]
							}, u.key))
						]
					})]
				}),
				/* @__PURE__ */ jsxs(Card, {
					className: "p-5 lg:col-span-4",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "mb-3 font-display text-lg font-semibold",
						children: t("finance.overview.upcoming")
					}), d.upcoming.length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "text-sm text-ink-2",
						children: t("finance.overview.upcomingEmpty")
					}) : /* @__PURE__ */ jsx("ul", {
						className: "flex flex-col gap-2 text-sm",
						children: d.upcoming.map((u) => /* @__PURE__ */ jsxs("li", {
							className: "flex items-center gap-2 rounded-xl bg-white/60 px-3 py-2",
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
									onClick: () => void confirm(u),
									children: t("finance.overview.confirmPayment")
								})
							]
						}, u.key))
					})]
				}),
				/* @__PURE__ */ jsxs(Card, {
					className: "p-5 lg:col-span-7",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "mb-3 font-display text-lg font-semibold",
						children: t("finance.overview.evolution")
					}), hasSeries ? /* @__PURE__ */ jsx(IncomeExpenseChart, {
						data: d.series,
						locale,
						currency,
						t
					}) : /* @__PURE__ */ jsx("p", {
						className: "text-sm text-ink-2",
						children: t("finance.overview.noData")
					})]
				}),
				/* @__PURE__ */ jsxs(Card, {
					className: "p-5 lg:col-span-5",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "mb-3 font-display text-lg font-semibold",
						children: t("finance.overview.byCategory")
					}), d.byCat.length ? /* @__PURE__ */ jsx(CategoryBars, {
						data: d.byCat,
						locale,
						currency,
						t,
						caption: t("finance.overview.byCategory")
					}) : /* @__PURE__ */ jsx("p", {
						className: "text-sm text-ink-2",
						children: t("finance.overview.noData")
					})]
				})
			]
		}),
		/* @__PURE__ */ jsx(Modal, {
			open: !!newTx,
			onClose: () => setNewTx(null),
			title: newTx === "income" ? t("finance.tx.newIncome") : t("finance.tx.newExpense"),
			closeLabel: t("actions.close"),
			children: newTx && /* @__PURE__ */ jsx(TransactionForm, {
				locale,
				currency,
				today,
				defaults: { type: newTx },
				onDone: () => setNewTx(null)
			})
		}),
		/* @__PURE__ */ jsxs(Modal, {
			open: !!manage,
			onClose: () => setManage(null),
			title: manage === "accounts" ? t("finance.accounts.title") : t("finance.categories.title"),
			closeLabel: t("actions.close"),
			children: [manage === "accounts" && /* @__PURE__ */ jsx(AccountsManager, {
				locale,
				accounts: allAccounts.items,
				txs: txs.items,
				today,
				currency
			}), manage === "categories" && /* @__PURE__ */ jsx(FinanceCategoriesManager, {
				locale,
				categories: refs.categories
			})]
		})
	] });
}
function BalanceCard({ label, hint, value, tone, negative, muted }) {
	return /* @__PURE__ */ jsxs(Card, {
		tone,
		className: "p-5",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-sm font-medium",
				children: label
			}),
			/* @__PURE__ */ jsx("p", {
				className: cn("mt-1 font-display font-semibold tabular-nums", muted ? "text-lg text-ink-2" : "text-3xl", negative && "text-danger"),
				children: value
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-2 text-xs text-ink-2",
				children: hint
			})
		]
	});
}
function Line({ label, value }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "flex items-baseline justify-between gap-2",
		children: [/* @__PURE__ */ jsx("dt", {
			className: "text-sm text-ink-2",
			children: label
		}), /* @__PURE__ */ jsx("dd", {
			className: "font-semibold tabular-nums",
			children: value
		})]
	});
}
// src/pages/finances/index.astro
var finances_exports = /* @__PURE__ */ __exportAll({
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
	const today = todayIn(Astro.locals.timezone);
	const currency = Astro.locals.settings?.currency ?? "EUR";
	const alertPct = Astro.locals.settings?.budget_alert_pct || 80;
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("finance.title") }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h1 class="mb-4 text-3xl font-semibold sm:text-4xl">${t("finance.title")}</h1>${renderComponent($$result, "FinanceTabs", $$FinanceTabs, {})}${renderComponent($$result, "FinanceOverview", FinanceOverview, {
		"client:load": true,
		"locale": locale,
		"today": today,
		"currency": currency,
		"alertPct": alertPct,
		"client:component-hydration": "load",
		"client:component-path": "@/components/finance/FinanceOverview",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/finances/index.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/finances/index.astro";
var $$url = "/finances";
// \0virtual:astro:page:src/pages/finances/index@_@astro
var page = () => finances_exports;
export { page };
