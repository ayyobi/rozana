import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, N as addAttribute, O as renderTemplate, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { C as fmtTime, N as Modal, _ as pb, b as fmtDay, c as useAction, d as usePlanningRefs, f as useList, m as deleteRecord, p as createRecord, t as $$AppLayout, v as updateRecord } from "./AppLayout_r26O4WEH.mjs";
import { t as $$Logo } from "./Logo_Cmqh6zo6.mjs";
import { a as getDictionary, c as useTranslations, r as baseTag } from "./i18n_Dyh3qwZr.mjs";
import { G as todayIn, H as startOfMonth$1, I as endOfMonth$1, N as addDays$1, d as savingsTotal, g as buildCalendarItems, h as upcomingDues, j as topPriorities, l as periodTotals, s as overdueDues, t as budgetStatus, v as itemsOnDay, w as isOverdue, z as monthGridDays } from "./compute_7WKSwjKx.mjs";
import { t as formatCents } from "./money_Ct786AN0.mjs";
import { a as formatMonthYear, c as nowIn, d as DEFAULT_LAYOUT, i as formatLongDate, l as weekdayInitials, n as dayIndex, o as greetingKey, r as formatDayNumber, s as monthGrid, u as ALLOWED_SIZES } from "./dates_C_9Lt4IM.mjs";
import { a as Progress, c as Button, n as Card, o as RoundCheckbox, r as EmptyState, s as Skeleton, t as Badge, u as cn } from "./primitives_BSQXiSbs.mjs";
import { a as Sunrise, i as Sprout$1, n as Cup, r as Folder, t as Coins$1 } from "./illustrations_DvKgN9rL.mjs";
import { t as useTaskActions } from "./useTaskActions_CsTDyi9E.mjs";
import { n as isDone, r as scheduledOn } from "./habits_C9_WFcqt.mjs";
import { t as InstallHint } from "./InstallApp_emVfhtN8.mjs";
import { useEffect, useMemo, useRef, useState } from "react";
import { addMonths, format } from "date-fns";
import { AlertTriangle, ArrowDown, ArrowRight, ArrowUp, Bell, CalendarClock, CalendarDays, ChevronLeft, ChevronRight, Clock, Coins, Eye, EyeOff, Flag, FolderHeart, LayoutGrid, Leaf, LogOut, Send, Settings, TriangleAlert, Wallet } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/layout/NotificationsBell.tsx
/** Cloche : alertes réelles calculées à partir des données (retards, budgets, échéances). */
function NotificationsBell({ locale, today, currency, alertPct }) {
	const t = useTranslations(locale);
	const [open, setOpen] = useState(false);
	const ref = useRef(null);
	const tasks = useList("tasks", { filter: "status = \"todo\" || status = \"in_progress\"" });
	const budgets = useList("monthly_budgets", { filter: `month = "${today.slice(0, 7)}"` });
	const txs = useList("transactions", { filter: `date >= "${today.slice(0, 7)}-01" || recurring != "" || status = "planned"` });
	const recurring = useList("recurring_transactions", { filter: "active = true" });
	const transfers = useList("money_transfers", { filter: `status = "planned" && date <= "${addDays$1(today, 3)}"` });
	const cats = useList("finance_categories", {});
	const alerts = useMemo(() => {
		const out = [];
		const late = tasks.items.filter((x) => isOverdue(x, today));
		if (late.length) out.push({
			key: "late",
			icon: TriangleAlert,
			text: t("notif.overdue", { n: late.length }),
			href: "/taches",
			tone: "danger"
		});
		const catName = new Map(cats.items.map((c) => [c.id, c.name]));
		for (const l of budgetStatus(budgets.items, txs.items, today.slice(0, 7), alertPct).lines) {
			if (l.state === "ok") continue;
			out.push({
				key: `b-${l.category}`,
				icon: AlertTriangle,
				text: l.state === "over" ? t("finance.overview.budgetOver", {
					name: catName.get(l.category) ?? "?",
					amount: formatCents(-l.remainingCents, currency, locale)
				}) : t("finance.overview.budgetWarning", {
					name: catName.get(l.category) ?? "?",
					pct: Math.round(l.pct)
				}),
				href: "/finances/budgets",
				tone: l.state === "over" ? "danger" : "warn"
			});
		}
		const toConfirm = overdueDues(recurring.items, txs.items, today);
		if (toConfirm.length) out.push({
			key: "confirm",
			icon: Coins,
			text: t("notif.toConfirm", { n: toConfirm.length }),
			href: "/finances",
			tone: "warn"
		});
		for (const u of upcomingDues(recurring.items, txs.items, today, addDays$1(today, 3))) {
			const r = recurring.items.find((x) => x.id === u.recurringId);
			if (r && u.date > addDays$1(today, r.reminder_days)) continue;
			out.push({
				key: `u-${u.key}`,
				icon: CalendarClock,
				text: t("notif.due", {
					label: u.label,
					date: fmtDay(u.date, locale, "short"),
					amount: formatCents(u.amountCents, currency, locale)
				}),
				href: "/finances/recurrences",
				tone: "info"
			});
		}
		for (const tr of transfers.items) out.push({
			key: `tr-${tr.id}`,
			icon: Send,
			text: t("notif.transfer", {
				name: tr.recipient,
				date: fmtDay(tr.date, locale, "short")
			}),
			href: "/finances/transferts",
			tone: "info"
		});
		return out;
	}, [
		tasks.items,
		budgets.items,
		txs.items,
		recurring.items,
		transfers.items,
		cats.items,
		today,
		alertPct,
		currency,
		locale,
		t
	]);
	useEffect(() => {
		if (!open) return;
		const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
		const esc = (e) => e.key === "Escape" && setOpen(false);
		document.addEventListener("mousedown", close);
		document.addEventListener("keydown", esc);
		return () => {
			document.removeEventListener("mousedown", close);
			document.removeEventListener("keydown", esc);
		};
	}, [open]);
	return /* @__PURE__ */ jsxs("div", {
		className: "relative",
		ref,
		children: [/* @__PURE__ */ jsxs("button", {
			type: "button",
			onClick: () => setOpen(!open),
			"aria-expanded": open,
			"aria-haspopup": "dialog",
			className: "relative grid size-11 place-items-center rounded-full bg-surface/80 shadow-soft hover:bg-surface",
			"aria-label": `${t("header.notifications")}${alerts.length ? ` (${alerts.length})` : ""}`,
			children: [/* @__PURE__ */ jsx(Bell, {
				className: "size-5",
				strokeWidth: 1.9,
				"aria-hidden": true
			}), alerts.length > 0 && /* @__PURE__ */ jsx("span", {
				className: "absolute end-1.5 top-1.5 grid min-w-4 place-items-center rounded-full bg-danger px-1 text-[0.6rem] font-bold text-white",
				"aria-hidden": true,
				children: alerts.length
			})]
		}), open && /* @__PURE__ */ jsxs("div", {
			role: "dialog",
			"aria-label": t("header.notifications"),
			className: "absolute end-0 top-13 z-40 w-80 max-w-[calc(100vw-2rem)] animate-pop rounded-card border border-line bg-surface p-4 text-ink shadow-lift",
			children: [/* @__PURE__ */ jsx("p", {
				className: "mb-2 font-display text-lg font-semibold",
				children: t("header.notifications")
			}), alerts.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "text-sm text-ink-2",
				children: t("header.noNotifications")
			}) : /* @__PURE__ */ jsx("ul", {
				className: "flex flex-col gap-1.5",
				children: alerts.map((a) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
					href: a.href,
					className: `flex items-start gap-2 rounded-xl px-3 py-2 text-sm hover:brightness-95 ${a.tone === "danger" ? "bg-danger/10 text-danger" : a.tone === "warn" ? "bg-apricot-soft" : "bg-white/60"}`,
					children: [/* @__PURE__ */ jsx(a.icon, {
						className: "mt-0.5 size-4 shrink-0",
						"aria-hidden": true
					}), a.text]
				}) }, a.key))
			})]
		})]
	});
}
// src/components/dashboard/DashboardHeader.astro
createAstro("https://astro.build");
var $$DashboardHeader = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DashboardHeader;
	const { now, timeZone } = Astro.props;
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	const quotes = getDictionary(locale).quotes;
	const quote = quotes[dayIndex(now, quotes.length)];
	const user = Astro.locals.user;
	const displayName = (user?.name)?.trim() || "";
	const initial = (displayName || user?.email || "R").charAt(0).toUpperCase();
	return renderTemplate`${maybeRenderHead($$result)}<header class="mb-6 flex flex-col gap-5 lg:mb-8" data-astro-cid-zt3ifkvg><div class="flex items-center justify-between gap-3" data-astro-cid-zt3ifkvg><div class="lg:hidden" data-astro-cid-zt3ifkvg>${renderComponent($$result, "Logo", $$Logo, { "data-astro-cid-zt3ifkvg": true })}</div><p class="hidden text-sm font-medium text-ink first-letter:uppercase lg:block" data-astro-cid-zt3ifkvg><time${addAttribute(now.toISOString(), "datetime")} data-astro-cid-zt3ifkvg>${formatLongDate(now, locale, timeZone)}</time></p><div class="flex items-center gap-2" data-astro-cid-zt3ifkvg>${renderComponent($$result, "NotificationsBell", NotificationsBell, {
		"client:idle": true,
		"locale": locale,
		"today": todayIn(timeZone),
		"currency": Astro.locals.settings?.currency ?? "EUR",
		"alertPct": Astro.locals.settings?.budget_alert_pct || 80,
		"data-astro-cid-zt3ifkvg": true,
		"client:component-hydration": "idle",
		"client:component-path": "@/components/layout/NotificationsBell",
		"client:component-export": "default"
	})}<button type="button" popovertarget="profile-pop" class="grid size-11 place-items-center rounded-full bg-peach font-display text-lg font-semibold shadow-soft"${addAttribute(t("header.profile"), "aria-label")} data-astro-cid-zt3ifkvg>${initial}</button></div></div><div class="relative overflow-clip rounded-[28px] bg-surface/75 px-6 py-6 shadow-soft sm:px-8 sm:py-8" data-astro-cid-zt3ifkvg><svg class="pointer-events-none absolute -end-4 -bottom-2 hidden w-64 text-ink/20 sm:block" viewBox="0 0 240 120" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true" data-astro-cid-zt3ifkvg><circle cx="150" cy="96" r="44" fill="var(--color-apricot-soft)" stroke="none" data-astro-cid-zt3ifkvg></circle><path d="M150 34v-12M112 50l-8-8M188 50l8-8M96 82H84M216 82h-12" data-astro-cid-zt3ifkvg></path><path d="M0 96c40-18 70-18 110-6s80 14 130-4" fill="var(--color-peach-soft)" stroke="none" data-astro-cid-zt3ifkvg></path><path d="M0 108c50-14 90-12 130-2s70 8 110-4" fill="var(--color-sage)" stroke="none" opacity="0.55" data-astro-cid-zt3ifkvg></path></svg><p class="text-sm text-ink first-letter:uppercase lg:hidden" data-astro-cid-zt3ifkvg><time${addAttribute(now.toISOString(), "datetime")} data-astro-cid-zt3ifkvg>${formatLongDate(now, locale, timeZone)}</time></p><h1 class="mt-1 text-3xl font-semibold sm:text-4xl" data-astro-cid-zt3ifkvg>${t(`greeting.${greetingKey(now)}`)}${displayName ? `, ${displayName}` : ""}</h1><p class="mt-2 text-base text-ink sm:text-lg" data-astro-cid-zt3ifkvg>${t("greeting.subtitle")}</p>${quote && renderTemplate`<p class="mt-4 max-w-md text-sm text-ink-2" data-astro-cid-zt3ifkvg>« ${quote} »</p>`}</div></header><!-- Popovers natifs : fonctionnent sans JavaScript --><div id="profile-pop" popover class="pop m-0 w-72 max-w-[calc(100vw-2rem)] rounded-card border border-line bg-surface p-2 text-ink shadow-lift" data-astro-cid-zt3ifkvg><div class="px-3 py-2" data-astro-cid-zt3ifkvg>${displayName && renderTemplate`<p class="font-medium" data-astro-cid-zt3ifkvg>${displayName}</p>`}<p class="truncate text-sm text-ink-2" data-astro-cid-zt3ifkvg>${user?.email}</p></div><a href="/parametres" class="flex h-11 items-center gap-3 rounded-2xl px-3 hover:bg-bg/50" data-astro-cid-zt3ifkvg>${renderComponent($$result, "Settings", Settings, {
		"className": "size-4",
		"aria-hidden": "true",
		"data-astro-cid-zt3ifkvg": true
	})}${t("nav.settings")}</a><form method="post" action="/api/auth/logout" data-astro-cid-zt3ifkvg><button type="submit" class="flex h-11 w-full items-center gap-3 rounded-2xl px-3 text-start hover:bg-bg/50" data-astro-cid-zt3ifkvg>${renderComponent($$result, "LogOut", LogOut, {
		"className": "size-4 rtl:-scale-x-100",
		"aria-hidden": "true",
		"data-astro-cid-zt3ifkvg": true
	})}${t("nav.logout")}</button></form></div>`;
}, "/home/runner/work/rozana/rozana/src/components/dashboard/DashboardHeader.astro", void 0);
// src/components/dashboard/widgets.tsx
function WidgetFrame({ title, icon, href, t, tone = "surface", className, children }) {
	const id = `w-${title.replace(/\s+/g, "-")}`;
	return /* @__PURE__ */ jsxs(Card, {
		tone,
		className: cn("flex animate-fade-up flex-col p-5", className),
		"aria-labelledby": id,
		children: [/* @__PURE__ */ jsxs("header", {
			className: "mb-3 flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ jsxs("h2", {
				id,
				className: "flex min-w-0 items-center gap-2 text-lg leading-tight font-semibold",
				children: [/* @__PURE__ */ jsx("span", {
					className: "grid size-8 place-items-center rounded-xl bg-white/60",
					"aria-hidden": true,
					children: icon
				}), title]
			}), href && /* @__PURE__ */ jsxs("a", {
				href,
				className: "inline-flex shrink-0 items-center gap-1 rounded-pill px-2.5 py-1 text-sm font-medium whitespace-nowrap text-coral-strong hover:bg-white/50",
				children: [t("widgets.seeAll"), /* @__PURE__ */ jsx(ArrowRight, {
					className: "size-3.5 rtl:-scale-x-100",
					"aria-hidden": true
				})]
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "flex-1",
			children
		})]
	});
}
var priorityTone = {
	low: "sage",
	normal: "neutral",
	high: "apricot",
	urgent: "danger"
};
function PrioritiesWidget({ items, t, onToggle }) {
	return /* @__PURE__ */ jsx(WidgetFrame, {
		title: t("widgets.priorities.title"),
		icon: /* @__PURE__ */ jsx(Flag, { className: "size-4" }),
		href: "/taches",
		t,
		className: "h-full",
		children: items.length === 0 ? /* @__PURE__ */ jsx(EmptyState, {
			compact: true,
			illustration: /* @__PURE__ */ jsx(Sunrise, {}),
			title: t("widgets.priorities.empty"),
			hint: t("widgets.priorities.emptyHint")
		}) : /* @__PURE__ */ jsx("ul", {
			className: "flex flex-col gap-2",
			children: items.slice(0, 3).map((task) => {
				const done = task.done;
				return /* @__PURE__ */ jsxs("li", {
					className: "flex items-center gap-3 rounded-2xl bg-white/55 px-3.5 py-3",
					children: [
						/* @__PURE__ */ jsx(RoundCheckbox, {
							checked: done,
							label: task.title,
							onChange: (v) => onToggle(task.id, v)
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ jsx("p", {
								className: cn("truncate font-medium transition-colors", done && "text-ink-2 line-through decoration-coral-strong/60"),
								children: task.title
							}), /* @__PURE__ */ jsxs("div", {
								className: "mt-1 flex flex-wrap items-center gap-1.5",
								children: [task.category && /* @__PURE__ */ jsx(Badge, {
									style: { background: task.category.color },
									children: task.category.name
								}), /* @__PURE__ */ jsx(Badge, {
									tone: priorityTone[task.priority],
									children: t(`priority.${task.priority}`)
								})]
							})]
						}),
						task.due && /* @__PURE__ */ jsxs("span", {
							className: "flex shrink-0 items-center gap-1 text-sm text-ink-2",
							children: [/* @__PURE__ */ jsx(Clock, {
								className: "size-3.5",
								"aria-hidden": true
							}), /* @__PURE__ */ jsx("time", { children: task.due })]
						})
					]
				}, task.id);
			})
		})
	});
}
function AgendaWidget({ items, t }) {
	return /* @__PURE__ */ jsx(WidgetFrame, {
		title: t("widgets.planning.title"),
		icon: /* @__PURE__ */ jsx(CalendarClock, { className: "size-4" }),
		href: "/planning/jour",
		t,
		tone: "apricot",
		className: "h-full",
		children: items.length === 0 ? /* @__PURE__ */ jsx(EmptyState, {
			compact: true,
			illustration: /* @__PURE__ */ jsx(Cup, {}),
			title: t("widgets.planning.empty"),
			hint: t("widgets.planning.emptyHint")
		}) : /* @__PURE__ */ jsx("ol", {
			className: "relative flex flex-col gap-3 ps-4 before:absolute before:inset-y-2 before:start-[5px] before:w-px before:bg-ink/15",
			children: items.map((it) => /* @__PURE__ */ jsxs("li", {
				className: "relative",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: cn("absolute -start-4 top-1.5 size-2.5 rounded-full ring-4 ring-apricot-soft", it.kind === "task" ? "rounded-[3px] bg-coral-strong" : "bg-ink"),
						"aria-hidden": true
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "text-sm text-ink-2",
						children: [/* @__PURE__ */ jsx("time", { children: it.allDay ? t("agenda.allDay") : it.end ? `${it.start} – ${it.end}` : it.start }), /* @__PURE__ */ jsxs("span", {
							className: "sr-only",
							children: [" · ", t(it.kind === "task" ? "agenda.task" : "agenda.event")]
						})]
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "flex items-center gap-2 font-medium",
						children: [it.title, it.kind === "task" && /* @__PURE__ */ jsx(Badge, {
							tone: "coral",
							children: t("agenda.task")
						})]
					})
				]
			}, it.id))
		})
	});
}
function ProjectsWidget({ items, t }) {
	return /* @__PURE__ */ jsx(WidgetFrame, {
		title: t("widgets.projects.title"),
		icon: /* @__PURE__ */ jsx(FolderHeart, { className: "size-4" }),
		href: "/projets",
		t,
		className: "h-full",
		children: items.length === 0 ? /* @__PURE__ */ jsx(EmptyState, {
			compact: true,
			illustration: /* @__PURE__ */ jsx(Folder, {}),
			title: t("widgets.projects.empty"),
			hint: t("widgets.projects.emptyHint")
		}) : /* @__PURE__ */ jsx("ul", {
			className: "flex flex-col gap-3",
			children: items.map((p) => {
				const pct = p.total > 0 ? Math.round(p.done / p.total * 100) : 0;
				return /* @__PURE__ */ jsxs("li", {
					className: "rounded-2xl bg-white/55 p-3.5",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "mb-2 flex items-baseline justify-between gap-2",
							children: [/* @__PURE__ */ jsxs("p", {
								className: "flex items-center gap-2 font-medium",
								children: [/* @__PURE__ */ jsx("span", {
									className: "size-2.5 rounded-full",
									style: { background: p.color },
									"aria-hidden": true
								}), p.name]
							}), /* @__PURE__ */ jsxs("span", {
								className: "text-sm font-semibold tabular-nums",
								children: [pct, "%"]
							})]
						}),
						/* @__PURE__ */ jsx(Progress, {
							value: pct,
							label: p.name
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "mt-2 text-xs text-ink-2",
							children: [t("widgets.projects.count", {
								done: p.done,
								total: p.total
							}), p.deadline && ` · ${t("widgets.projects.deadline", { date: p.deadline })}`]
						})
					]
				}, p.id);
			})
		})
	});
}
function HabitsWidget({ items, t, onToggle }) {
	return /* @__PURE__ */ jsx(WidgetFrame, {
		title: t("widgets.habits.title"),
		icon: /* @__PURE__ */ jsx(Leaf, { className: "size-4" }),
		href: "/habitudes",
		t,
		tone: "sage",
		className: "h-full",
		children: items.length === 0 ? /* @__PURE__ */ jsx(EmptyState, {
			compact: true,
			illustration: /* @__PURE__ */ jsx(Sprout$1, {}),
			title: t("widgets.habits.empty"),
			hint: t("widgets.habits.emptyHint")
		}) : /* @__PURE__ */ jsx("ul", {
			className: "grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3",
			children: items.map((h) => {
				const done = h.done;
				return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("button", {
					type: "button",
					role: "checkbox",
					"aria-checked": done,
					"aria-label": h.name,
					onClick: () => onToggle(h.id, !done),
					className: cn("flex w-full items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-start transition-all duration-200 ease-soft", done ? "border-sage-strong/40 bg-white/80" : "border-transparent bg-white/50 hover:bg-white/70"),
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "grid size-9 place-items-center rounded-xl text-lg",
							style: { background: h.color },
							"aria-hidden": true,
							children: h.emoji
						}),
						/* @__PURE__ */ jsx("span", {
							className: "flex-1 text-sm font-medium",
							children: h.name
						}),
						/* @__PURE__ */ jsx("span", {
							className: cn("size-5 rounded-full border-2 transition-colors", done ? "border-sage-strong bg-sage-strong" : "border-ink-2/40"),
							"aria-hidden": true
						})
					]
				}) }, h.id);
			})
		})
	});
}
function FinanceWidget({ data, t, locale }) {
	const fmt = (c) => data ? formatCents(c, data.currency, locale) : t("widgets.finances.noData");
	const rows = [
		{
			label: t("widgets.finances.income"),
			value: data ? fmt(data.incomeCents) : "—",
			tone: "text-sage-strong"
		},
		{
			label: t("widgets.finances.expenses"),
			value: data ? fmt(data.expenseCents) : "—"
		},
		{
			label: t("widgets.finances.budgetLeft"),
			value: data && data.budgetLeftCents !== null ? fmt(data.budgetLeftCents) : "—"
		},
		{
			label: t("widgets.finances.savings"),
			value: data ? fmt(data.savingsCents) : "—"
		}
	];
	return /* @__PURE__ */ jsxs(WidgetFrame, {
		title: t("widgets.finances.title"),
		icon: /* @__PURE__ */ jsx(Wallet, { className: "size-4" }),
		href: "/finances",
		t,
		tone: "peach",
		className: "h-full",
		children: [/* @__PURE__ */ jsx("dl", {
			className: "grid grid-cols-2 gap-2",
			children: rows.map((r) => /* @__PURE__ */ jsxs("div", {
				className: "rounded-2xl bg-white/55 p-3",
				children: [/* @__PURE__ */ jsx("dt", {
					className: "text-xs text-ink-2",
					children: r.label
				}), /* @__PURE__ */ jsx("dd", {
					className: cn("mt-0.5 font-display text-lg font-semibold tabular-nums", r.tone),
					children: r.value
				})]
			}, r.label))
		}), data?.nextDue ? /* @__PURE__ */ jsxs("p", {
			className: "mt-3 flex items-center justify-between gap-3 rounded-2xl bg-white/40 px-3 py-2 text-sm",
			children: [/* @__PURE__ */ jsxs("span", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ jsxs("span", {
						className: "text-ink-2",
						children: [t("widgets.finances.nextDue"), " · "]
					}),
					/* @__PURE__ */ jsx("span", {
						className: "font-medium",
						children: data.nextDue.label
					}),
					" ",
					/* @__PURE__ */ jsxs("span", {
						className: "text-ink-2",
						children: [
							"(",
							data.nextDue.date,
							")"
						]
					})
				]
			}), /* @__PURE__ */ jsx("span", {
				className: "font-semibold tabular-nums",
				children: fmt(data.nextDue.amountCents)
			})]
		}) : !data && /* @__PURE__ */ jsxs("div", {
			className: "mt-3 flex items-center gap-3 rounded-2xl bg-white/40 px-3 py-2",
			children: [/* @__PURE__ */ jsx("span", {
				className: "w-10 shrink-0 text-coral-strong/80",
				"aria-hidden": true,
				children: /* @__PURE__ */ jsx(Coins$1, {})
			}), /* @__PURE__ */ jsx("p", {
				className: "text-sm text-ink-2",
				children: t("widgets.finances.emptyHint")
			})]
		})]
	});
}
// src/components/dashboard/MiniCalendar.tsx
function MiniCalendar({ locale, todayIso, timeZone, dots }) {
	const t = useTranslations(locale);
	const today = useMemo(() => {
		const [y, m, d] = todayIso.split("-").map(Number);
		return new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1);
	}, [todayIso]);
	const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
	const cells = useMemo(() => monthGrid(month, today), [month, today]);
	const initials = useMemo(() => weekdayInitials(locale), [locale]);
	const isCurrentMonth = month.getMonth() === today.getMonth() && month.getFullYear() === today.getFullYear();
	return /* @__PURE__ */ jsxs(WidgetFrame, {
		title: t("widgets.calendar.title"),
		icon: /* @__PURE__ */ jsx(CalendarDays, { className: "size-4" }),
		href: "/planning/mois",
		t,
		className: "h-full",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "mb-2 flex items-center justify-between",
				children: [/* @__PURE__ */ jsx("p", {
					className: "font-display text-base font-semibold first-letter:uppercase",
					"aria-live": "polite",
					children: formatMonthYear(month, locale)
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-1",
					children: [
						!isCurrentMonth && /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setMonth(new Date(today.getFullYear(), today.getMonth(), 1)),
							className: "h-8 rounded-pill px-2.5 text-xs font-medium hover:bg-ink/5",
							children: t("header.today")
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setMonth((m) => addMonths(m, -1)),
							className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
							"aria-label": t("widgets.calendar.prev"),
							children: /* @__PURE__ */ jsx(ChevronLeft, {
								className: "size-4 rtl:-scale-x-100",
								"aria-hidden": true
							})
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setMonth((m) => addMonths(m, 1)),
							className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
							"aria-label": t("widgets.calendar.next"),
							children: /* @__PURE__ */ jsx(ChevronRight, {
								className: "size-4 rtl:-scale-x-100",
								"aria-hidden": true
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ jsxs("table", {
				className: "w-full table-fixed border-separate border-spacing-y-0.5 text-center text-sm",
				role: "grid",
				children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: initials.map((d, i) => /* @__PURE__ */ jsx("th", {
					scope: "col",
					className: "pb-1 text-xs font-medium text-ink-2",
					children: d
				}, i)) }) }), /* @__PURE__ */ jsx("tbody", { children: Array.from({ length: cells.length / 7 }, (_, w) => /* @__PURE__ */ jsx("tr", { children: cells.slice(w * 7, w * 7 + 7).map((c) => {
					const key = format(c.date, "yyyy-MM-dd");
					const colors = dots[key] ?? [];
					return /* @__PURE__ */ jsx("td", {
						className: "p-0",
						children: /* @__PURE__ */ jsxs("a", {
							href: `/planning/jour?date=${key}`,
							"aria-current": c.isToday ? "date" : void 0,
							"aria-label": new Intl.DateTimeFormat(baseTag(locale), {
								dateStyle: "full",
								timeZone: "UTC"
							}).format(new Date(Date.UTC(c.date.getFullYear(), c.date.getMonth(), c.date.getDate(), 12))),
							className: cn("mx-auto flex size-9 flex-col items-center justify-center rounded-xl tabular-nums transition-colors", c.isToday ? "bg-coral font-semibold text-ink" : "hover:bg-bg/60", !c.inMonth && "text-ink-2/60"),
							children: [/* @__PURE__ */ jsx("span", {
								className: "leading-none",
								children: formatDayNumber(c.date, locale)
							}), /* @__PURE__ */ jsx("span", {
								className: "mt-0.5 flex h-1.5 gap-0.5",
								"aria-hidden": true,
								children: colors.slice(0, 3).map((col, i) => /* @__PURE__ */ jsx("span", {
									className: "size-1.5 rounded-full",
									style: { background: col }
								}, i))
							})]
						})
					}, key);
				}) }, w)) })]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "sr-only",
				children: timeZone
			})
		]
	});
}
// src/components/dashboard/Dashboard.tsx
var SPAN = {
	sm: "lg:col-span-4",
	md: "lg:col-span-6",
	lg: "lg:col-span-8",
	full: "lg:col-span-12"
};
function Dashboard({ locale, todayIso, timeZone, currency }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const taskActions = useTaskActions(locale, todayIso);
	const refs = usePlanningRefs();
	const today = todayIso;
	const monthFrom = startOfMonth$1(today);
	const monthTo = endOfMonth$1(today);
	const grid = monthGridDays(today);
	const widgetsQ = useList("dashboard_widgets", { sort: "order" });
	const tasks = useList("tasks", { filter: `status = "todo" || status = "in_progress" || (status = "done" && completed_at >= "${today} 00:00:00")` });
	const events = useList("events", {});
	const projects = useList("projects", { filter: "status = \"in_progress\" || status = \"todo\"" });
	const projectTasks = useList("tasks", { filter: "project != \"\"" });
	const habits = useList("habits", {
		filter: "archived = false",
		sort: "sort,created"
	});
	const logs = useList("habit_logs", { filter: pb().filter("date = {:d}", { d: today }) });
	const txs = useList("transactions", { filter: pb().filter("date >= {:f} || status = \"planned\" || recurring != \"\"", { f: addDays$1(monthFrom, -1) }) });
	const budgets = useList("monthly_budgets", { filter: pb().filter("month = {:m}", { m: today.slice(0, 7) }) });
	const contribs = useList("savings_contributions", {});
	const recurring = useList("recurring_transactions", { filter: "active = true" });
	const [customizing, setCustomizing] = useState(false);
	const layout = useMemo(() => {
		const saved = new Map(widgetsQ.items.map((w) => [w.widget, w]));
		return DEFAULT_LAYOUT.map((d) => {
			const s = saved.get(d.id);
			return s ? {
				id: d.id,
				visible: s.visible,
				order: s.order,
				size: ALLOWED_SIZES[d.id].includes(s.size) ? s.size : d.size
			} : d;
		}).sort((a, b) => a.order - b.order);
	}, [widgetsQ.items]);
	const priorities = useMemo(() => topPriorities(tasks.items.filter((x) => x.status !== "done"), today).map((x) => ({
		id: x.id,
		title: x.title,
		category: refs.catById.get(x.category) ? {
			name: refs.catById.get(x.category).name,
			color: refs.catById.get(x.category).color
		} : null,
		priority: x.priority,
		due: x.start_date === today && x.start_time ? fmtTime(x.start_time, locale) : x.deadline ? fmtDay(x.deadline, locale, "short") : null,
		done: false
	})), [
		tasks.items,
		refs.catById,
		today,
		locale
	]);
	const monthItems = useMemo(() => buildCalendarItems({
		from: grid[0],
		to: grid[grid.length - 1],
		events: events.items,
		tasks: tasks.items,
		recurring: recurring.items,
		planned: txs.items,
		categories: refs.catById,
		showDone: false
	}), [
		grid,
		events.items,
		tasks.items,
		recurring.items,
		txs.items,
		refs.catById
	]);
	const agenda = useMemo(() => itemsOnDay(monthItems, today).filter((i) => i.kind === "event" || i.kind === "task").map((i) => ({
		id: i.key,
		title: i.title,
		kind: i.kind === "task" ? "task" : "event",
		start: fmtTime(i.start, locale),
		end: i.end ? fmtTime(i.end, locale) : null,
		allDay: i.allDay,
		category: null
	})), [
		monthItems,
		today,
		locale
	]);
	const dots = useMemo(() => {
		const m = {};
		for (const d of grid) {
			const list = itemsOnDay(monthItems, d);
			if (list.length) m[d] = [...new Set(list.map((i) => i.color))].slice(0, 3);
		}
		return m;
	}, [monthItems, grid]);
	const projectSummaries = useMemo(() => projects.items.slice(0, 4).map((p) => {
		const list = projectTasks.items.filter((x) => x.project === p.id && x.status !== "cancelled");
		return {
			id: p.id,
			name: p.name,
			color: p.color || "var(--color-coral)",
			done: list.filter((x) => x.status === "done").length,
			total: list.length,
			deadline: p.deadline ? fmtDay(p.deadline, locale, "short") : null
		};
	}), [
		projects.items,
		projectTasks.items,
		locale
	]);
	const habitsToday = useMemo(() => {
		const byHabit = new Map(logs.items.map((l) => [l.habit, l]));
		return habits.items.filter((h) => scheduledOn(h, today)).map((h) => ({
			id: h.id,
			name: h.name,
			emoji: h.icon || "🌱",
			color: h.color || "#e6ece1",
			done: isDone(h, byHabit.get(h.id))
		}));
	}, [
		habits.items,
		logs.items,
		today
	]);
	const finance = useMemo(() => {
		if (!txs.items.length && !budgets.items.length && !contribs.items.length && !recurring.items.length) return null;
		const totals = periodTotals(txs.items, monthFrom, monthTo);
		const b = budgetStatus(budgets.items, txs.items, today.slice(0, 7));
		const next = upcomingDues(recurring.items, txs.items, today, addDays$1(today, 60))[0];
		return {
			currency,
			incomeCents: totals.incomeCents,
			expenseCents: totals.expenseCents,
			budgetLeftCents: budgets.items.length ? b.remaining : null,
			savingsCents: savingsTotal(contribs.items),
			nextDue: next ? {
				label: next.label,
				date: fmtDay(next.date, locale, "short"),
				amountCents: next.amountCents
			} : null
		};
	}, [
		txs.items,
		budgets.items,
		contribs.items,
		recurring.items,
		monthFrom,
		monthTo,
		today,
		currency,
		locale
	]);
	async function toggleTask(id, done) {
		const tk = tasks.items.find((x) => x.id === id);
		if (tk) await taskActions.toggle(tk, done);
	}
	async function toggleHabit(id, done) {
		const h = habits.items.find((x) => x.id === id);
		const log = logs.items.find((l) => l.habit === id);
		if (!h) return;
		if (done) await run(() => log ? updateRecord("habit_logs", log.id, { qty: Math.max(h.target_qty, 1) }) : createRecord("habit_logs", {
			habit: id,
			date: today,
			qty: Math.max(h.target_qty, 1)
		}));
		else if (log) await run(() => deleteRecord("habit_logs", log.id));
	}
	const loading = tasks.loading || widgetsQ.loading;
	const render = {
		priorities: () => /* @__PURE__ */ jsx(PrioritiesWidget, {
			items: priorities,
			t,
			onToggle: (id, d) => void toggleTask(id, d)
		}),
		planning: () => /* @__PURE__ */ jsx(AgendaWidget, {
			items: agenda,
			t
		}),
		calendar: () => /* @__PURE__ */ jsx(MiniCalendar, {
			locale,
			todayIso,
			timeZone,
			dots
		}),
		projects: () => /* @__PURE__ */ jsx(ProjectsWidget, {
			items: projectSummaries,
			t
		}),
		habits: () => /* @__PURE__ */ jsx(HabitsWidget, {
			items: habitsToday,
			t,
			onToggle: (id, d) => void toggleHabit(id, d)
		}),
		finances: () => /* @__PURE__ */ jsx(FinanceWidget, {
			data: finance,
			t,
			locale
		})
	};
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx("div", {
			className: "mb-3 flex justify-end",
			children: /* @__PURE__ */ jsxs("button", {
				type: "button",
				onClick: () => setCustomizing(true),
				className: "inline-flex h-9 items-center gap-1.5 rounded-pill px-3 text-sm font-medium hover:bg-surface/70",
				children: [/* @__PURE__ */ jsx(LayoutGrid, {
					className: "size-4",
					"aria-hidden": true
				}), t("widgets.customize")]
			})
		}),
		loading ? /* @__PURE__ */ jsxs("div", {
			className: "grid gap-4 lg:grid-cols-12",
			children: [
				/* @__PURE__ */ jsx(Skeleton, { className: "h-56 lg:col-span-8" }),
				/* @__PURE__ */ jsx(Skeleton, { className: "h-56 lg:col-span-4" }),
				/* @__PURE__ */ jsx(Skeleton, { className: "h-48 lg:col-span-6" }),
				/* @__PURE__ */ jsx(Skeleton, { className: "h-48 lg:col-span-6" })
			]
		}) : /* @__PURE__ */ jsx("div", {
			className: "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5",
			children: layout.filter((w) => w.visible).map((w, i) => /* @__PURE__ */ jsx("div", {
				className: cn(SPAN[w.size], w.size === "full" && "md:col-span-2"),
				style: { animationDelay: `${i * 40}ms` },
				children: render[w.id]()
			}, w.id))
		}),
		/* @__PURE__ */ jsx(Modal, {
			open: customizing,
			onClose: () => setCustomizing(false),
			title: t("dashboardCustom.title"),
			closeLabel: t("actions.close"),
			children: customizing && /* @__PURE__ */ jsx(Customizer, {
				locale,
				layout,
				saved: widgetsQ.items,
				onDone: () => setCustomizing(false)
			})
		}),
		taskActions.elements
	] });
}
function Customizer({ locale, layout, saved, onDone }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const [items, setItems] = useState(layout.map((w, i) => ({
		...w,
		order: i
	})));
	const [busy, setBusy] = useState(false);
	const move = (i, dir) => {
		const j = i + dir;
		if (j < 0 || j >= items.length) return;
		const next = [...items];
		[next[i], next[j]] = [next[j], next[i]];
		setItems(next.map((w, k) => ({
			...w,
			order: k
		})));
	};
	async function save() {
		setBusy(true);
		await run(async () => {
			for (const w of items) {
				const existing = saved.find((s) => s.widget === w.id);
				const data = {
					widget: w.id,
					visible: w.visible,
					order: w.order,
					size: w.size
				};
				if (existing) await updateRecord("dashboard_widgets", existing.id, data);
				else await createRecord("dashboard_widgets", data);
			}
		}, "feedback.saved");
		setBusy(false);
		onDone();
	}
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-sm text-ink-2",
				children: t("dashboardCustom.hint")
			}),
			/* @__PURE__ */ jsx("ul", {
				className: "flex flex-col gap-2",
				children: items.map((w, i) => /* @__PURE__ */ jsxs("li", {
					className: cn("flex flex-wrap items-center gap-2 rounded-2xl bg-white/60 px-3 py-2", !w.visible && "opacity-60"),
					children: [
						/* @__PURE__ */ jsx("button", {
							type: "button",
							"aria-pressed": w.visible,
							onClick: () => setItems(items.map((x) => x.id === w.id ? {
								...x,
								visible: !x.visible
							} : x)),
							className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
							"aria-label": w.visible ? t("dashboardCustom.hide") : t("dashboardCustom.show"),
							children: w.visible ? /* @__PURE__ */ jsx(Eye, {
								className: "size-4",
								"aria-hidden": true
							}) : /* @__PURE__ */ jsx(EyeOff, {
								className: "size-4",
								"aria-hidden": true
							})
						}),
						/* @__PURE__ */ jsx("span", {
							className: "min-w-28 flex-1 font-medium",
							children: t(`dashboardCustom.names.${w.id}`)
						}),
						/* @__PURE__ */ jsxs("label", {
							className: "text-xs text-ink-2",
							children: [/* @__PURE__ */ jsx("span", {
								className: "sr-only",
								children: t("dashboardCustom.size")
							}), /* @__PURE__ */ jsx("select", {
								value: w.size,
								onChange: (e) => setItems(items.map((x) => x.id === w.id ? {
									...x,
									size: e.target.value
								} : x)),
								className: "h-9 rounded-xl bg-bg/50 px-2 text-sm",
								children: ALLOWED_SIZES[w.id].map((s) => /* @__PURE__ */ jsx("option", {
									value: s,
									children: t(`dashboardCustom.sizes.${s}`)
								}, s))
							})]
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => move(i, -1),
							disabled: i === 0,
							className: "grid size-9 place-items-center rounded-full hover:bg-ink/5 disabled:opacity-30",
							"aria-label": t("dashboardCustom.up"),
							children: /* @__PURE__ */ jsx(ArrowUp, {
								className: "size-4",
								"aria-hidden": true
							})
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => move(i, 1),
							disabled: i === items.length - 1,
							className: "grid size-9 place-items-center rounded-full hover:bg-ink/5 disabled:opacity-30",
							"aria-label": t("dashboardCustom.down"),
							children: /* @__PURE__ */ jsx(ArrowDown, {
								className: "size-4",
								"aria-hidden": true
							})
						})
					]
				}, w.id))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex justify-between gap-2 pt-2",
				children: [/* @__PURE__ */ jsx(Button, {
					variant: "ghost",
					onClick: () => setItems(DEFAULT_LAYOUT.map((w) => ({ ...w }))),
					children: t("dashboardCustom.reset")
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ jsx(Button, {
						variant: "secondary",
						onClick: onDone,
						children: t("actions.cancel")
					}), /* @__PURE__ */ jsx(Button, {
						loading: busy,
						onClick: () => void save(),
						children: t("actions.save")
					})]
				})]
			})
		]
	});
}
// src/pages/dashboard/index.astro
var dashboard_exports = /* @__PURE__ */ __exportAll({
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
	const timeZone = Astro.locals.timezone;
	const now = nowIn(timeZone);
	const today = todayIn(timeZone);
	const currency = Astro.locals.settings?.currency ?? "EUR";
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("nav.dashboard") }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DashboardHeader", $$DashboardHeader, {
		"now": now,
		"timeZone": timeZone
	})}${renderComponent($$result, "InstallHint", InstallHint, {
		"client:idle": true,
		"locale": locale,
		"client:component-hydration": "idle",
		"client:component-path": "@/components/layout/InstallApp",
		"client:component-export": "default"
	})}${renderComponent($$result, "Dashboard", Dashboard, {
		"client:load": true,
		"locale": locale,
		"todayIso": today,
		"timeZone": timeZone,
		"currency": currency,
		"client:component-hydration": "load",
		"client:component-path": "@/components/dashboard/Dashboard",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/dashboard/index.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/dashboard/index.astro";
var $$url = "/dashboard";
// \0virtual:astro:page:src/pages/dashboard/index@_@astro
var page = () => dashboard_exports;
export { page };
