import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { E as ConfirmDialog, N as Modal, O as PageHeader, S as fmtNumber, _ as pb, c as useAction, f as useList, m as deleteRecord, n as HabitForm, p as createRecord, t as $$AppLayout, v as updateRecord, w as weekdayShort, x as fmtMonth } from "./AppLayout_r26O4WEH.mjs";
import { c as Button, n as Card, r as EmptyState, s as Skeleton, u as cn } from "./primitives_BSQXiSbs.mjs";
import { i as Sprout$1 } from "./illustrations_DvKgN9rL.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { n as isDone, r as scheduledOn, t as habitStats } from "./habits_C9_WFcqt.mjs";
import { G as todayIn, H as startOfMonth, I as endOfMonth, N as addDays, P as addMonths, U as startOfWeek, z as monthGridDays } from "./compute_7WKSwjKx.mjs";
import { useMemo, useState } from "react";
import { Archive, ArchiveRestore, ChevronLeft, ChevronRight, Minus, Pencil, Plus, Trash2 } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/habits/HabitsApp.tsx
function HabitsApp({ locale, today }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const habits = useList("habits", { sort: "sort,created" });
	const logs = useList("habit_logs", { filter: pb().filter("date >= {:d}", { d: addDays(today, -400) }) });
	const [form, setForm] = useState(null);
	const [deleting, setDeleting] = useState(null);
	const [selected, setSelected] = useState("");
	const [month, setMonth] = useState(startOfMonth(today));
	const active = habits.items.filter((h) => !h.archived);
	const archived = habits.items.filter((h) => h.archived);
	const logOf = (h, d) => logs.items.find((l) => l.habit === h && l.date === d);
	const todayList = active.filter((h) => scheduledOn(h, today));
	const current = habits.items.find((h) => h.id === selected) ?? active[0];
	async function setQty(h, qty, date = today) {
		const log = logOf(h.id, date);
		if (qty <= 0) {
			if (log) await run(() => deleteRecord("habit_logs", log.id));
			return;
		}
		await run(() => log ? updateRecord("habit_logs", log.id, { qty }) : createRecord("habit_logs", {
			habit: h.id,
			date,
			qty
		}));
	}
	const toggle = (h, date = today) => setQty(h, isDone(h, logOf(h.id, date)) ? 0 : Math.max(1, h.target_qty), date);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx(PageHeader, {
			title: t("habits.title"),
			subtitle: t("habits.encouragement"),
			actions: /* @__PURE__ */ jsx(Button, {
				icon: /* @__PURE__ */ jsx(Plus, {
					className: "size-4",
					"aria-hidden": true
				}),
				onClick: () => setForm({ habit: null }),
				children: t("habits.new")
			})
		}),
		habits.loading ? /* @__PURE__ */ jsx(Skeleton, { className: "h-48" }) : active.length === 0 && archived.length === 0 ? /* @__PURE__ */ jsx(Card, {
			className: "p-4",
			children: /* @__PURE__ */ jsx(EmptyState, {
				illustration: /* @__PURE__ */ jsx(Sprout$1, {}),
				title: t("habits.empty"),
				hint: t("habits.emptyHint"),
				action: /* @__PURE__ */ jsx(Button, {
					onClick: () => setForm({ habit: null }),
					children: t("habits.new")
				})
			})
		}) : /* @__PURE__ */ jsxs("div", {
			className: "grid gap-5 lg:grid-cols-12",
			children: [
				/* @__PURE__ */ jsxs(Card, {
					tone: "sage",
					className: "p-5 lg:col-span-5",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "mb-3 font-display text-lg font-semibold",
						children: t("habits.today")
					}), todayList.length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "text-ink-2",
						children: t("habits.noneToday")
					}) : /* @__PURE__ */ jsx("ul", {
						className: "flex flex-col gap-2",
						children: todayList.map((h) => {
							const log = logOf(h.id, today);
							const done = isDone(h, log);
							return /* @__PURE__ */ jsxs("li", {
								className: cn("flex items-center gap-3 rounded-2xl border-2 bg-white/60 px-3 py-2.5", done ? "border-sage-strong/40" : "border-transparent"),
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "grid size-10 place-items-center rounded-xl text-lg",
										style: { background: h.color || "#e6ece1" },
										"aria-hidden": true,
										children: h.icon || "🌿"
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ jsx("p", {
											className: "font-medium",
											children: h.name
										}), h.target_qty > 0 && /* @__PURE__ */ jsxs("p", {
											className: "text-xs text-ink-2",
											children: [
												fmtNumber(log?.qty ?? 0, locale),
												" / ",
												fmtNumber(h.target_qty, locale),
												" ",
												h.target_unit
											]
										})]
									}),
									h.target_qty > 1 ? /* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => void setQty(h, (log?.qty ?? 0) - 1),
											className: "grid size-9 place-items-center rounded-full bg-white/80 hover:bg-white",
											"aria-label": `${t("habits.qty")} −1 · ${h.name}`,
											children: /* @__PURE__ */ jsx(Minus, {
												className: "size-4",
												"aria-hidden": true
											})
										}), /* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => void setQty(h, (log?.qty ?? 0) + 1),
											className: "grid size-9 place-items-center rounded-full bg-coral hover:brightness-95",
											"aria-label": `${t("habits.qty")} +1 · ${h.name}`,
											children: /* @__PURE__ */ jsx(Plus, {
												className: "size-4",
												"aria-hidden": true
											})
										})]
									}) : /* @__PURE__ */ jsx("button", {
										type: "button",
										role: "checkbox",
										"aria-checked": done,
										"aria-label": h.name,
										onClick: () => void toggle(h),
										className: cn("size-8 rounded-full border-2 transition-colors", done ? "border-sage-strong bg-sage-strong" : "border-ink-2/40 bg-white/70 hover:border-sage-strong")
									})
								]
							}, h.id);
						})
					})]
				}),
				/* @__PURE__ */ jsxs(Card, {
					className: "p-5 lg:col-span-7",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "mb-3 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-display text-lg font-semibold",
							children: t("habits.history")
						}), /* @__PURE__ */ jsx("select", {
							value: current?.id ?? "",
							onChange: (e) => setSelected(e.target.value),
							className: "h-9 rounded-xl bg-bg/50 px-2 text-sm",
							"aria-label": t("habits.all"),
							children: habits.items.map((h) => /* @__PURE__ */ jsxs("option", {
								value: h.id,
								children: [
									h.icon,
									" ",
									h.name
								]
							}, h.id))
						})]
					}), current && /* @__PURE__ */ jsx(HabitCalendar, {
						habit: current,
						logs: logs.items,
						month,
						setMonth,
						today,
						locale,
						t,
						onToggle: (d) => void toggle(current, d)
					})]
				}),
				/* @__PURE__ */ jsxs("section", {
					className: "lg:col-span-12",
					"aria-label": t("habits.all"),
					children: [/* @__PURE__ */ jsx("h2", {
						className: "mb-3 font-display text-lg font-semibold",
						children: t("habits.all")
					}), /* @__PURE__ */ jsx("div", {
						className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
						children: [...active, ...archived].map((h) => /* @__PURE__ */ jsx(HabitCard, {
							habit: h,
							logs: logs.items,
							today,
							locale,
							t,
							onEdit: () => setForm({ habit: h }),
							onDelete: () => setDeleting(h),
							onArchive: () => void run(() => updateRecord("habits", h.id, { archived: !h.archived }), "feedback.saved")
						}, h.id))
					})]
				})
			]
		}),
		/* @__PURE__ */ jsx(Modal, {
			open: !!form,
			onClose: () => setForm(null),
			title: form?.habit ? t("habits.edit") : t("habits.new"),
			closeLabel: t("actions.close"),
			children: form && /* @__PURE__ */ jsx(HabitForm, {
				locale,
				habit: form.habit,
				onDone: () => setForm(null)
			}, form.habit?.id ?? "new")
		}),
		/* @__PURE__ */ jsx(ConfirmDialog, {
			open: !!deleting,
			title: t("confirmDelete.title"),
			message: deleting ? `${t("confirmDelete.message", { name: deleting.name })} ${t("confirmDelete.habitLogs")}` : "",
			confirmLabel: t("actions.delete"),
			cancelLabel: t("actions.cancel"),
			closeLabel: t("actions.close"),
			onClose: () => setDeleting(null),
			onConfirm: async () => {
				if (deleting) await run(() => deleteRecord("habits", deleting.id), "feedback.deleted");
				setDeleting(null);
			}
		})
	] });
}
function HabitCard({ habit: h, logs, today, locale, t, onEdit, onDelete, onArchive }) {
	const s7 = habitStats(h, logs, addDays(today, -6), today, today);
	const s30 = habitStats(h, logs, addDays(today, -29), today, today);
	const all = habitStats(h, logs, addDays(today, -400), today, today);
	const week = habitStats(h, logs, startOfWeek(today), today, today);
	const month = habitStats(h, logs, startOfMonth(today), endOfMonth(today), today);
	const pct = (r) => r === null ? "—" : `${fmtNumber(r, locale)} %`;
	return /* @__PURE__ */ jsxs(Card, {
		className: cn("p-4", h.archived && "opacity-70"),
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-3 flex items-center gap-3",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "grid size-10 place-items-center rounded-xl text-lg",
					style: { background: h.color || "#e6ece1" },
					"aria-hidden": true,
					children: h.icon || "🌿"
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ jsx("p", {
						className: "truncate font-semibold",
						children: h.name
					}), /* @__PURE__ */ jsxs("p", {
						className: "text-xs text-ink-2",
						children: [h.frequency === "daily" ? t("habits.daily") : (h.days ?? []).map((d) => weekdayShort(d, locale)).join(" · "), h.reminder_time && ` · ⏰ ${h.reminder_time}`]
					})]
				}),
				/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: onEdit,
					className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
					"aria-label": `${t("actions.edit")} · ${h.name}`,
					children: /* @__PURE__ */ jsx(Pencil, {
						className: "size-4",
						"aria-hidden": true
					})
				}),
				/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: onArchive,
					className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
					"aria-label": `${h.archived ? t("habits.unarchive") : t("habits.archive")} · ${h.name}`,
					children: h.archived ? /* @__PURE__ */ jsx(ArchiveRestore, {
						className: "size-4",
						"aria-hidden": true
					}) : /* @__PURE__ */ jsx(Archive, {
						className: "size-4",
						"aria-hidden": true
					})
				}),
				/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: onDelete,
					className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
					"aria-label": `${t("actions.delete")} · ${h.name}`,
					children: /* @__PURE__ */ jsx(Trash2, {
						className: "size-4",
						"aria-hidden": true
					})
				})
			]
		}), s30.scheduled === 0 ? /* @__PURE__ */ jsx("p", {
			className: "text-sm text-ink-2",
			children: t("habits.notEnough")
		}) : /* @__PURE__ */ jsxs("dl", {
			className: "grid grid-cols-2 gap-2 text-sm",
			children: [
				/* @__PURE__ */ jsx(Stat, {
					label: t("habits.rate7"),
					value: pct(s7.rate)
				}),
				/* @__PURE__ */ jsx(Stat, {
					label: t("habits.rate30"),
					value: pct(s30.rate)
				}),
				/* @__PURE__ */ jsx(Stat, {
					label: t("habits.week"),
					value: t("habits.doneOf", {
						done: week.done,
						total: week.scheduled
					})
				}),
				/* @__PURE__ */ jsx(Stat, {
					label: t("habits.month"),
					value: t("habits.doneOf", {
						done: month.done,
						total: month.scheduled
					})
				}),
				all.best > 1 && /* @__PURE__ */ jsx(Stat, {
					label: t("habits.best"),
					value: t("habits.daysN", { n: all.best })
				}),
				all.streak > 1 && /* @__PURE__ */ jsx(Stat, {
					label: t("habits.streak"),
					value: t("habits.daysN", { n: all.streak })
				})
			]
		})]
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "rounded-xl bg-white/55 px-3 py-2",
		children: [/* @__PURE__ */ jsx("dt", {
			className: "text-xs text-ink-2",
			children: label
		}), /* @__PURE__ */ jsx("dd", {
			className: "font-semibold",
			children: value
		})]
	});
}
function HabitCalendar({ habit, logs, month, setMonth, today, locale, t, onToggle }) {
	const days = monthGridDays(month);
	const byDay = useMemo(() => new Map(logs.filter((l) => l.habit === habit.id).map((l) => [l.date, l])), [logs, habit.id]);
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
		className: "mb-2 flex items-center justify-between",
		children: [/* @__PURE__ */ jsx("p", {
			className: "font-medium",
			children: fmtMonth(month, locale)
		}), /* @__PURE__ */ jsxs("div", {
			className: "flex gap-1",
			children: [/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => setMonth(addMonths(month, -1)),
				className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
				"aria-label": t("widgets.calendar.prev"),
				children: /* @__PURE__ */ jsx(ChevronLeft, {
					className: "size-4 rtl:-scale-x-100",
					"aria-hidden": true
				})
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => setMonth(addMonths(month, 1)),
				className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
				"aria-label": t("widgets.calendar.next"),
				children: /* @__PURE__ */ jsx(ChevronRight, {
					className: "size-4 rtl:-scale-x-100",
					"aria-hidden": true
				})
			})]
		})]
	}), /* @__PURE__ */ jsxs("div", {
		className: "grid grid-cols-7 gap-1 text-center text-xs",
		children: [[
			0,
			1,
			2,
			3,
			4,
			5,
			6
		].map((d) => /* @__PURE__ */ jsx("span", {
			className: "pb-1 text-ink-2",
			children: weekdayShort(d, locale)
		}, d)), days.map((d) => {
			const inMonth = d.slice(0, 7) === month.slice(0, 7);
			const sched = scheduledOn(habit, d);
			const done = isDone(habit, byDay.get(d));
			const future = d > today;
			return /* @__PURE__ */ jsx("button", {
				type: "button",
				disabled: future || !inMonth,
				onClick: () => onToggle(d),
				"aria-pressed": done,
				"aria-label": `${d}${done ? " ✓" : ""}`,
				className: cn("grid aspect-square place-items-center rounded-xl text-sm tabular-nums transition-colors", !inMonth && "invisible", done ? "bg-sage-strong font-semibold text-white" : sched ? "bg-sage/50 hover:bg-sage" : "bg-ink/[0.03] text-ink-2", d === today && "ring-2 ring-coral-strong", future && "opacity-50"),
				children: fmtNumber(Number(d.slice(8)), locale)
			}, d);
		})]
	})] });
}
// src/pages/habitudes/index.astro
var habitudes_exports = /* @__PURE__ */ __exportAll({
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
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("nav.habits") }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "HabitsApp", HabitsApp, {
		"client:load": true,
		"locale": locale,
		"today": todayIn(Astro.locals.timezone),
		"client:component-hydration": "load",
		"client:component-path": "@/components/habits/HabitsApp",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/habitudes/index.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/habitudes/index.astro";
var $$url = "/habitudes";
// \0virtual:astro:page:src/pages/habitudes/index@_@astro
var page = () => habitudes_exports;
export { page };
