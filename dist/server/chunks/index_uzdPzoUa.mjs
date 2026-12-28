import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { O as PageHeader, S as fmtNumber, b as fmtDay, d as usePlanningRefs, f as useList, k as Segmented, t as $$AppLayout } from "./AppLayout_r26O4WEH.mjs";
import { a as Progress, n as Card, s as Skeleton } from "./primitives_BSQXiSbs.mjs";
import { n as IncomeExpenseChart, r as SimpleBars, t as CategoryBars } from "./charts_uwfXoQi2.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { C as isOpen, G as todayIn, N as addDays, U as startOfWeek, a as lastMonths, d as savingsTotal, m as sumCents, o as monthlySeries, w as isOverdue } from "./compute_7WKSwjKx.mjs";
import { n as isDone, r as scheduledOn, t as habitStats } from "./habits_C9_WFcqt.mjs";
import { t as formatCents } from "./money_Ct786AN0.mjs";
import { n as projectProgress } from "./ProjectsApp_CzDxtUUL.mjs";
import { useMemo, useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/stats/StatsApp.tsx
var MIN_DAYS = 7;
function StatsApp({ locale, today, currency }) {
	const t = useTranslations(locale);
	const [tab, setTab] = useState("productivity");
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx(PageHeader, { title: t("stats.title") }),
		/* @__PURE__ */ jsx("div", {
			className: "mb-5",
			children: /* @__PURE__ */ jsx(Segmented, {
				label: t("stats.title"),
				value: tab,
				onChange: setTab,
				options: [
					"productivity",
					"habits",
					"finances"
				].map((v) => ({
					value: v,
					label: t(`stats.tabs.${v}`)
				}))
			})
		}),
		tab === "productivity" && /* @__PURE__ */ jsx(Productivity, {
			locale,
			today
		}),
		tab === "habits" && /* @__PURE__ */ jsx(Habits, {
			locale,
			today
		}),
		tab === "finances" && /* @__PURE__ */ jsx(Finances, {
			locale,
			today,
			currency
		})
	] });
}
function Kpi({ label, value }) {
	return /* @__PURE__ */ jsxs(Card, {
		className: "p-4",
		children: [/* @__PURE__ */ jsx("p", {
			className: "text-sm text-ink-2",
			children: label
		}), /* @__PURE__ */ jsx("p", {
			className: "font-display text-2xl font-semibold tabular-nums",
			children: value
		})]
	});
}
function NotEnough({ t }) {
	return /* @__PURE__ */ jsx("p", {
		className: "rounded-2xl bg-surface/70 p-5 text-ink-2",
		children: t("stats.notEnough")
	});
}
/** Ancienneté des données : on n'affiche pas de tendance sur moins de MIN_DAYS jours. */
function dataAgeDays(items, today) {
	const first = items.reduce((min, i) => i.created && i.created.slice(0, 10) < min ? i.created.slice(0, 10) : min, today);
	return Math.round((Date.parse(today) - Date.parse(first)) / 864e5);
}
function Productivity({ locale, today }) {
	const t = useTranslations(locale);
	const tasks = useList("tasks", {});
	const projects = useList("projects", { filter: "status != \"archived\"" });
	const refs = usePlanningRefs();
	const s = useMemo(() => {
		const since = addDays(today, -29);
		const done30 = tasks.items.filter((x) => x.status === "done" && x.completed_at.slice(0, 10) >= since);
		const created30 = tasks.items.filter((x) => x.created.slice(0, 10) >= since && x.status !== "cancelled");
		const weekly = Array.from({ length: 8 }, (_, i) => startOfWeek(addDays(today, -7 * (7 - i)))).map((w) => ({
			label: fmtDay(w, locale, "short"),
			value: tasks.items.filter((x) => x.status === "done" && x.completed_at.slice(0, 10) >= w && x.completed_at.slice(0, 10) <= addDays(w, 6)).length
		}));
		const byCat = /* @__PURE__ */ new Map();
		for (const x of tasks.items.filter(isOpen)) byCat.set(x.category, (byCat.get(x.category) ?? 0) + 1);
		return {
			done30: done30.length,
			overdue: tasks.items.filter((x) => isOverdue(x, today)).length,
			open: tasks.items.filter(isOpen).length,
			rate: created30.length >= 3 ? Math.round(created30.filter((x) => x.status === "done").length / created30.length * 100) : null,
			weekly,
			byCat: [...byCat.entries()].map(([id, n]) => ({
				name: refs.catById.get(id)?.name ?? t("fields.noCategory"),
				cents: n
			})),
			age: dataAgeDays(tasks.items, today)
		};
	}, [
		tasks.items,
		refs.catById,
		today,
		locale,
		t
	]);
	if (tasks.loading) return /* @__PURE__ */ jsx(Skeleton, { className: "h-64" });
	return /* @__PURE__ */ jsxs("div", {
		className: "grid gap-4 lg:grid-cols-12",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-4 md:grid-cols-4 lg:col-span-12",
				children: [
					/* @__PURE__ */ jsx(Kpi, {
						label: t("stats.done30"),
						value: fmtNumber(s.done30, locale)
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: t("stats.openNow"),
						value: fmtNumber(s.open, locale)
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: t("stats.overdueNow"),
						value: fmtNumber(s.overdue, locale)
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: t("stats.completionRate"),
						value: s.rate === null ? "—" : `${fmtNumber(s.rate, locale)} %`
					})
				]
			}),
			/* @__PURE__ */ jsxs(Card, {
				className: "p-5 lg:col-span-7",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-3 font-display text-lg font-semibold",
					children: t("stats.weekly")
				}), s.age < MIN_DAYS ? /* @__PURE__ */ jsx(NotEnough, { t }) : /* @__PURE__ */ jsx(SimpleBars, {
					data: s.weekly,
					label: t("stats.weekly")
				})]
			}),
			/* @__PURE__ */ jsxs(Card, {
				className: "p-5 lg:col-span-5",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-3 font-display text-lg font-semibold",
					children: t("stats.byCategory")
				}), s.byCat.length ? /* @__PURE__ */ jsx("ul", {
					className: "flex flex-col gap-2 text-sm",
					children: s.byCat.sort((a, b) => b.cents - a.cents).map((c) => /* @__PURE__ */ jsxs("li", {
						className: "flex justify-between rounded-xl bg-white/55 px-3 py-2",
						children: [/* @__PURE__ */ jsx("span", { children: c.name }), /* @__PURE__ */ jsx("span", {
							className: "font-semibold tabular-nums",
							children: fmtNumber(c.cents, locale)
						})]
					}, c.name))
				}) : /* @__PURE__ */ jsx(NotEnough, { t })]
			}),
			/* @__PURE__ */ jsxs(Card, {
				className: "p-5 lg:col-span-12",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-3 font-display text-lg font-semibold",
					children: t("stats.projects")
				}), projects.items.length === 0 ? /* @__PURE__ */ jsx(NotEnough, { t }) : /* @__PURE__ */ jsx("ul", {
					className: "grid gap-3 md:grid-cols-2",
					children: projects.items.map((p) => {
						const prog = projectProgress(tasks.items.filter((x) => x.project === p.id));
						return /* @__PURE__ */ jsxs("li", {
							className: "rounded-2xl bg-white/55 p-3",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "mb-1.5 flex justify-between text-sm",
								children: [/* @__PURE__ */ jsxs("span", {
									className: "font-medium",
									children: [
										p.icon,
										" ",
										p.name
									]
								}), /* @__PURE__ */ jsxs("span", {
									className: "tabular-nums",
									children: [fmtNumber(prog.pct, locale), " %"]
								})]
							}), /* @__PURE__ */ jsx(Progress, {
								value: prog.pct,
								label: p.name,
								color: p.color || void 0
							})]
						}, p.id);
					})
				})]
			})
		]
	});
}
function Habits({ locale, today }) {
	const t = useTranslations(locale);
	const habits = useList("habits", { filter: "archived = false" });
	const logs = useList("habit_logs", {});
	const s = useMemo(() => {
		const per = habits.items.map((h) => ({
			h,
			st: habitStats(h, logs.items, addDays(today, -29), today, today)
		}));
		const scheduled = per.reduce((a, b) => a + b.st.scheduled, 0);
		const done = per.reduce((a, b) => a + b.st.done, 0);
		const weekly = Array.from({ length: 8 }, (_, i) => startOfWeek(addDays(today, -7 * (7 - i)))).map((w) => {
			let sch = 0;
			let ok = 0;
			for (let d = w; d <= addDays(w, 6) && d < today; d = addDays(d, 1)) for (const h of habits.items) if (scheduledOn(h, d)) {
				sch++;
				if (isDone(h, logs.items.find((l) => l.habit === h.id && l.date === d))) ok++;
			}
			return {
				label: fmtDay(w, locale, "short"),
				value: sch ? Math.round(ok / sch * 100) : 0,
				sch
			};
		});
		return {
			per,
			rate: scheduled >= MIN_DAYS ? Math.round(done / scheduled * 100) : null,
			weekly: weekly.filter((w) => w.sch > 0)
		};
	}, [
		habits.items,
		logs.items,
		today,
		locale
	]);
	if (habits.loading) return /* @__PURE__ */ jsx(Skeleton, { className: "h-64" });
	if (!habits.items.length) return /* @__PURE__ */ jsx(NotEnough, { t });
	return /* @__PURE__ */ jsxs("div", {
		className: "grid gap-4 lg:grid-cols-12",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "lg:col-span-4",
				children: /* @__PURE__ */ jsx(Kpi, {
					label: t("stats.habitRate"),
					value: s.rate === null ? "—" : `${fmtNumber(s.rate, locale)} %`
				})
			}),
			/* @__PURE__ */ jsxs(Card, {
				className: "p-5 lg:col-span-8",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-3 font-display text-lg font-semibold",
					children: t("stats.habitWeek")
				}), s.weekly.length < 2 ? /* @__PURE__ */ jsx(NotEnough, { t }) : /* @__PURE__ */ jsx(SimpleBars, {
					data: s.weekly,
					label: t("stats.habitWeek"),
					valueFormat: (v) => `${v} %`
				})]
			}),
			/* @__PURE__ */ jsx(Card, {
				className: "p-5 lg:col-span-12",
				children: /* @__PURE__ */ jsx("ul", {
					className: "grid gap-3 md:grid-cols-2",
					children: s.per.map(({ h, st }) => /* @__PURE__ */ jsxs("li", {
						className: "rounded-2xl bg-white/55 p-3",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "mb-1.5 flex justify-between text-sm",
							children: [/* @__PURE__ */ jsxs("span", {
								className: "font-medium",
								children: [
									h.icon,
									" ",
									h.name
								]
							}), /* @__PURE__ */ jsx("span", {
								className: "tabular-nums",
								children: st.rate === null ? "—" : `${fmtNumber(st.rate, locale)} %`
							})]
						}), /* @__PURE__ */ jsx(Progress, {
							value: st.rate ?? 0,
							label: h.name,
							color: "var(--color-sage-strong)"
						})]
					}, h.id))
				})
			})
		]
	});
}
function Finances({ locale, today, currency }) {
	const t = useTranslations(locale);
	const txs = useList("transactions", {});
	const contribs = useList("savings_contributions", {});
	const refs = useFinanceRefsLite();
	const s = useMemo(() => {
		const months = lastMonths(today, 12);
		const series = monthlySeries(txs.items, months);
		const complete = series.slice(0, -1).filter((m) => m.incomeCents || m.expenseCents);
		const avg = complete.length ? Math.round(sumCents(complete.map((m) => m.expenseCents)) / complete.length) : null;
		const byCat = /* @__PURE__ */ new Map();
		const since = addDays(today, -365);
		for (const x of txs.items) if (x.type === "expense" && x.status === "confirmed" && x.date >= since) byCat.set(x.category, (byCat.get(x.category) ?? 0) + x.amount_cents);
		return {
			series,
			avg,
			byCat: [...byCat.entries()].map(([id, cents]) => ({
				name: refs.get(id) ?? t("finance.noCategory"),
				cents
			}))
		};
	}, [
		txs.items,
		today,
		refs,
		t
	]);
	if (txs.loading) return /* @__PURE__ */ jsx(Skeleton, { className: "h-64" });
	const has = s.series.some((m) => m.incomeCents || m.expenseCents);
	return /* @__PURE__ */ jsxs("div", {
		className: "grid gap-4 lg:grid-cols-12",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-4 lg:col-span-12",
				children: [/* @__PURE__ */ jsx(Kpi, {
					label: t("stats.savingsTotal"),
					value: formatCents(savingsTotal(contribs.items), currency, locale)
				}), /* @__PURE__ */ jsx(Kpi, {
					label: t("stats.avgExpense"),
					value: s.avg === null ? "—" : formatCents(s.avg, currency, locale)
				})]
			}),
			/* @__PURE__ */ jsxs(Card, {
				className: "p-5 lg:col-span-7",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-3 font-display text-lg font-semibold",
					children: t("stats.incomeVsExpense")
				}), has ? /* @__PURE__ */ jsx(IncomeExpenseChart, {
					data: s.series,
					locale,
					currency,
					t
				}) : /* @__PURE__ */ jsx(NotEnough, { t })]
			}),
			/* @__PURE__ */ jsxs(Card, {
				className: "p-5 lg:col-span-5",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-3 font-display text-lg font-semibold",
					children: t("finance.reports.byCategory")
				}), s.byCat.length ? /* @__PURE__ */ jsx(CategoryBars, {
					data: s.byCat,
					locale,
					currency,
					caption: t("finance.reports.byCategory")
				}) : /* @__PURE__ */ jsx(NotEnough, { t })]
			})
		]
	});
}
function useFinanceRefsLite() {
	const cats = useList("finance_categories", {});
	return useMemo(() => new Map(cats.items.map((c) => [c.id, `${c.icon} ${c.name}`])), [cats.items]);
}
// src/pages/statistiques/index.astro
var statistiques_exports = /* @__PURE__ */ __exportAll({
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
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("nav.stats") }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "StatsApp", StatsApp, {
		"client:load": true,
		"locale": locale,
		"today": todayIn(Astro.locals.timezone),
		"currency": Astro.locals.settings?.currency ?? "EUR",
		"client:component-hydration": "load",
		"client:component-path": "@/components/stats/StatsApp",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/statistiques/index.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/statistiques/index.astro";
var $$url = "/statistiques";
// \0virtual:astro:page:src/pages/statistiques/index@_@astro
var page = () => statistiques_exports;
export { page };
