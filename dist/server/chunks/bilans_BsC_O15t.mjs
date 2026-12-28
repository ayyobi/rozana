import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { S as fmtNumber, b as fmtDay, f as useList, k as Segmented, t as $$AppLayout, u as useFinanceRefs, x as fmtMonth } from "./AppLayout_r26O4WEH.mjs";
import { t as $$FinanceTabs } from "./FinanceTabs_BOz8p1oh.mjs";
import { n as Card, s as Skeleton, u as cn } from "./primitives_BSQXiSbs.mjs";
import { t as CategoryBars } from "./charts_uwfXoQi2.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { G as todayIn, H as startOfMonth, I as endOfMonth, N as addDays, P as addMonths, U as startOfWeek, d as savingsTotal, f as spendByCategory, l as periodTotals, t as budgetStatus } from "./compute_7WKSwjKx.mjs";
import { t as formatCents } from "./money_Ct786AN0.mjs";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Lightbulb, TrendingDown, TrendingUp } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/finance/ReportsApp.tsx
function ReportsApp({ locale, today, currency, alertPct }) {
	const t = useTranslations(locale);
	const refs = useFinanceRefs();
	const txs = useList("transactions", {});
	const contribs = useList("savings_contributions", {});
	const budgets = useList("monthly_budgets", {});
	const [kind, setKind] = useState("month");
	const [anchor, setAnchor] = useState(today);
	const money = (c) => formatCents(c, currency, locale);
	const period = useMemo(() => {
		if (kind === "week") {
			const from = startOfWeek(anchor);
			return {
				from,
				to: addDays(from, 6),
				prevFrom: addDays(from, -7),
				prevTo: addDays(from, -1),
				label: `${fmtDay(from, locale, "short")} – ${fmtDay(addDays(from, 6), locale, "medium")}`
			};
		}
		const from = startOfMonth(anchor);
		const prev = addMonths(from, -1);
		return {
			from,
			to: endOfMonth(from),
			prevFrom: prev,
			prevTo: endOfMonth(prev),
			label: fmtMonth(from, locale)
		};
	}, [
		kind,
		anchor,
		locale
	]);
	const r = useMemo(() => {
		const cur = periodTotals(txs.items, period.from, period.to);
		const prev = periodTotals(txs.items, period.prevFrom, period.prevTo);
		const saved = savingsTotal(contribs.items.filter((c) => c.date >= period.from && c.date <= period.to));
		const byCat = [...spendByCategory(txs.items, period.from, period.to).entries()].map(([id, cents]) => ({
			id,
			name: refs.catById.get(id)?.name ?? t("finance.noCategory"),
			cents
		})).sort((a, b) => b.cents - a.cents);
		const over = kind === "month" ? budgetStatus(budgets.items, txs.items, period.from.slice(0, 7), alertPct).lines.filter((l) => l.state === "over") : [];
		const delta = prev.expenseCents > 0 ? Math.round((cur.expenseCents - prev.expenseCents) / prev.expenseCents * 100) : null;
		const advice = [];
		if (cur.expenseCents === 0 && cur.incomeCents === 0) advice.push(t("finance.reports.adviceNoData"));
		else {
			for (const o of over) advice.push(t("finance.reports.adviceOver", { name: refs.catById.get(o.category)?.name ?? "?" }));
			if (delta !== null && delta >= 10) advice.push(t("finance.reports.adviceUp", { pct: fmtNumber(delta, locale) }));
			if (delta !== null && delta <= -10) advice.push(t("finance.reports.adviceDown", { pct: fmtNumber(-delta, locale) }));
			const top = byCat[0];
			if (top && cur.expenseCents > 0 && byCat.length > 1) {
				const pct = Math.round(top.cents / cur.expenseCents * 100);
				if (pct >= 40) advice.push(t("finance.reports.adviceTopCat", {
					name: top.name,
					pct: fmtNumber(pct, locale)
				}));
			}
			if (cur.netCents > 0 && saved < cur.netCents) advice.push(t("finance.reports.adviceSave", { amount: money(Math.floor((cur.netCents - saved) / 2)) }));
		}
		return {
			cur,
			prev,
			saved,
			byCat,
			over,
			delta,
			advice
		};
	}, [
		txs.items,
		contribs.items,
		budgets.items,
		period,
		refs.catById,
		kind,
		alertPct,
		t,
		locale
	]);
	const move = (dir) => setAnchor((a) => kind === "week" ? addDays(a, 7 * dir) : addMonths(a, dir));
	if (txs.loading) return /* @__PURE__ */ jsx(Skeleton, { className: "h-64" });
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ jsx(Segmented, {
				label: t("finance.reports.title"),
				value: kind,
				onChange: setKind,
				options: [{
					value: "week",
					label: t("finance.reports.weekly")
				}, {
					value: "month",
					label: t("finance.reports.monthly")
				}]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-1",
				children: [
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => move(-1),
						className: "grid size-10 place-items-center rounded-full bg-surface/70",
						"aria-label": t("planning.prev"),
						children: /* @__PURE__ */ jsx(ChevronLeft, {
							className: "size-5 rtl:-scale-x-100",
							"aria-hidden": true
						})
					}),
					/* @__PURE__ */ jsx("p", {
						className: "min-w-40 text-center font-display font-semibold",
						children: period.label
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => move(1),
						className: "grid size-10 place-items-center rounded-full bg-surface/70",
						"aria-label": t("planning.next"),
						children: /* @__PURE__ */ jsx(ChevronRight, {
							className: "size-5 rtl:-scale-x-100",
							"aria-hidden": true
						})
					})
				]
			})]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "grid gap-4 md:grid-cols-4",
			children: [
				/* @__PURE__ */ jsx(Kpi, {
					label: t("finance.reports.income"),
					value: money(r.cur.incomeCents),
					prev: money(r.prev.incomeCents),
					t
				}),
				/* @__PURE__ */ jsx(Kpi, {
					label: t("finance.reports.expenses"),
					value: money(r.cur.expenseCents),
					prev: money(r.prev.expenseCents),
					t,
					delta: r.delta
				}),
				/* @__PURE__ */ jsx(Kpi, {
					label: t("finance.reports.net"),
					value: money(r.cur.netCents),
					prev: money(r.prev.netCents),
					t,
					negative: r.cur.netCents < 0
				}),
				/* @__PURE__ */ jsx(Kpi, {
					label: t("finance.reports.savingsDone"),
					value: money(r.saved),
					t
				})
			]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mt-4 grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ jsxs(Card, {
				className: "p-5",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-3 font-display text-lg font-semibold",
					children: t("finance.reports.byCategory")
				}), r.byCat.length ? /* @__PURE__ */ jsx(CategoryBars, {
					data: r.byCat,
					locale,
					currency,
					t,
					caption: t("finance.reports.byCategory")
				}) : /* @__PURE__ */ jsx("p", {
					className: "text-sm text-ink-2",
					children: t("finance.overview.noData")
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-4",
				children: [kind === "month" && /* @__PURE__ */ jsxs(Card, {
					className: "p-5",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "mb-2 font-display text-lg font-semibold",
						children: t("finance.reports.overBudgets")
					}), r.over.length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "text-sm text-ink-2",
						children: t("finance.reports.noneOver")
					}) : /* @__PURE__ */ jsx("ul", {
						className: "flex flex-col gap-1.5 text-sm",
						children: r.over.map((o) => /* @__PURE__ */ jsxs("li", {
							className: "flex justify-between rounded-xl bg-danger/10 px-3 py-2 text-danger",
							children: [/* @__PURE__ */ jsx("span", { children: refs.catById.get(o.category)?.name }), /* @__PURE__ */ jsxs("span", {
								className: "tabular-nums",
								children: ["+", money(-o.remainingCents)]
							})]
						}, o.category))
					})]
				}), /* @__PURE__ */ jsxs(Card, {
					tone: "apricot",
					className: "p-5",
					children: [/* @__PURE__ */ jsxs("h2", {
						className: "mb-2 flex items-center gap-2 font-display text-lg font-semibold",
						children: [/* @__PURE__ */ jsx(Lightbulb, {
							className: "size-5",
							"aria-hidden": true
						}), t("finance.reports.advice")]
					}), /* @__PURE__ */ jsx("ul", {
						className: "flex list-disc flex-col gap-1.5 ps-5 text-sm",
						children: r.advice.map((a, i) => /* @__PURE__ */ jsx("li", { children: a }, i))
					})]
				})]
			})]
		})
	] });
}
function Kpi({ label, value, prev, delta, negative, t }) {
	return /* @__PURE__ */ jsxs(Card, {
		className: "p-4",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-sm text-ink-2",
				children: label
			}),
			/* @__PURE__ */ jsx("p", {
				className: cn("font-display text-2xl font-semibold tabular-nums", negative && "text-danger"),
				children: value
			}),
			prev !== void 0 && /* @__PURE__ */ jsxs("p", {
				className: "mt-1 flex items-center gap-1 text-xs text-ink-2",
				children: [
					delta !== void 0 && delta !== null && (delta > 0 ? /* @__PURE__ */ jsx(TrendingUp, {
						className: "size-3.5",
						"aria-hidden": true
					}) : /* @__PURE__ */ jsx(TrendingDown, {
						className: "size-3.5",
						"aria-hidden": true
					})),
					t("finance.reports.prevPeriod"),
					" : ",
					prev
				]
			})
		]
	});
}
// src/pages/finances/bilans.astro
var bilans_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Bilans,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Bilans = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Bilans;
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	const today = todayIn(Astro.locals.timezone);
	const currency = Astro.locals.settings?.currency ?? "EUR";
	const alertPct = Astro.locals.settings?.budget_alert_pct || 80;
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("finance.reports.title") }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h1 class="mb-4 text-3xl font-semibold sm:text-4xl">${t("finance.reports.title")}</h1>${renderComponent($$result, "FinanceTabs", $$FinanceTabs, {})}${renderComponent($$result, "ReportsApp", ReportsApp, {
		"client:load": true,
		"locale": locale,
		"today": today,
		"currency": currency,
		"alertPct": alertPct,
		"client:component-hydration": "load",
		"client:component-path": "@/components/finance/ReportsApp",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/finances/bilans.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/finances/bilans.astro";
var $$url = "/finances/bilans";
// \0virtual:astro:page:src/pages/finances/bilans@_@astro
var page = () => bilans_exports;
export { page };
