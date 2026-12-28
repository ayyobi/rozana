import { c as Button, n as Card, u as cn } from "./primitives_BSQXiSbs.mjs";
import { C as fmtTime, M as Toggle, N as Modal, S as fmtNumber, b as fmtDay, c as useAction, d as usePlanningRefs, f as useList, k as Segmented, m as deleteRecord, o as EventForm, p as createRecord, v as updateRecord, w as weekdayShort, x as fmtMonth } from "./AppLayout_r26O4WEH.mjs";
import { t as useTaskActions } from "./useTaskActions_CsTDyi9E.mjs";
import { F as diffDays, N as addDays, P as addMonths, R as minToTime, U as startOfWeek, V as rangeDays, W as timeToMin, _ as findConflicts, g as buildCalendarItems, v as itemsOnDay, y as layoutColumns, z as monthGridDays } from "./compute_7WKSwjKx.mjs";
import { t as formatCents } from "./money_Ct786AN0.mjs";
import { useMemo, useState } from "react";
import { CalendarPlus, CheckSquare, ChevronLeft, ChevronRight, Coins, Flag, Pencil, Repeat, Trash2, TriangleAlert } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/calendar/PlanningApp.tsx
var HOUR_PX = 48;
var FIRST_HOUR = 6;
function PlanningApp({ locale, today, view: initialView, date: initialDate, currency }) {
	const taskActions = useTaskActions(locale, today);
	const { t } = taskActions;
	const run = useAction(t);
	const refs = usePlanningRefs();
	const [view, setView] = useState(initialView);
	const [date, setDate] = useState(initialDate);
	const [hidden, setHidden] = useState(/* @__PURE__ */ new Set());
	const [showDone, setShowDone] = useState(false);
	const [eventModal, setEventModal] = useState(null);
	const [detail, setDetail] = useState(null);
	const [armed, setArmed] = useState(false);
	const events = useList("events", {});
	const tasks = useList("tasks", { filter: "start_date != \"\" || deadline != \"\"" });
	const recurring = useList("recurring_transactions", { filter: "active = true" });
	const planned = useList("transactions", { filter: "recurring != \"\" || status = \"planned\"" });
	const range = useMemo(() => {
		if (view === "day") return {
			from: date,
			to: date,
			days: [date]
		};
		if (view === "week") {
			const from = startOfWeek(date);
			return {
				from,
				to: addDays(from, 6),
				days: rangeDays(from, addDays(from, 6))
			};
		}
		const days = monthGridDays(date);
		return {
			from: days[0],
			to: days[days.length - 1],
			days
		};
	}, [view, date]);
	const allItems = useMemo(() => buildCalendarItems({
		from: range.from,
		to: range.to,
		events: events.items,
		tasks: tasks.items,
		recurring: recurring.items,
		planned: planned.items,
		categories: refs.catById,
		showDone
	}), [
		range,
		events.items,
		tasks.items,
		recurring.items,
		planned.items,
		refs.catById,
		showDone
	]);
	const items = useMemo(() => allItems.filter((i) => !hidden.has(i.category || "-")), [allItems, hidden]);
	const conflicts = useMemo(() => findConflicts(items), [items]);
	function navigate(dir) {
		setDate((d) => view === "day" ? addDays(d, dir) : view === "week" ? addDays(d, 7 * dir) : addMonths(d, dir));
	}
	function changeView(v) {
		setView(v);
		history.replaceState(null, "", `/planning/${v === "day" ? "jour" : v === "week" ? "semaine" : "mois"}?date=${date}`);
	}
	const title = view === "day" ? fmtDay(date, locale, "long") : view === "week" ? `${fmtDay(range.from, locale, "short")} – ${fmtDay(range.to, locale, "medium")}` : fmtMonth(date, locale);
	async function moveItem(item, toDay, toTime) {
		const delta = diffDays(toDay, item.date);
		const duration = item.start && item.end ? timeToMin(item.end) - timeToMin(item.start) : 60;
		const newStart = toTime ?? item.start;
		const newEnd = toTime && item.start ? minToTime(timeToMin(toTime) + duration) : item.end;
		if (item.kind === "event") {
			const ev = events.items.find((e) => e.id === item.id);
			if (!ev) return;
			if (ev.recurrence) await run(async () => {
				await updateRecord("events", ev.id, { exdates: [...ev.exdates ?? [], item.occurrence] });
				const { id: _i, owner: _o, created: _c, updated: _u, ...rest } = ev;
				await createRecord("events", {
					...rest,
					recurrence: null,
					exdates: null,
					start_date: toDay,
					end_date: addDays(item.endDate, delta),
					start_time: ev.all_day ? "" : newStart,
					end_time: ev.all_day ? "" : newEnd
				});
			}, "feedback.moved");
			else await run(() => updateRecord("events", ev.id, {
				start_date: addDays(ev.start_date, delta),
				end_date: addDays(ev.end_date, delta),
				...ev.all_day ? {} : {
					start_time: newStart,
					end_time: newEnd
				}
			}), "feedback.moved");
		} else if (item.kind === "task") {
			const tk = tasks.items.find((x) => x.id === item.id);
			if (!tk) return;
			await run(() => updateRecord("tasks", tk.id, {
				start_date: addDays(tk.start_date, delta),
				end_date: tk.end_date ? addDays(tk.end_date, delta) : "",
				...toTime ? {
					start_time: newStart,
					end_time: tk.end_time ? newEnd : ""
				} : {}
			}), "feedback.moved");
		} else if (item.kind === "deadline") await run(() => updateRecord("tasks", item.id, { deadline: toDay }), "feedback.moved");
	}
	const onDragStart = (e, item) => {
		e.dataTransfer.setData("text/plain", item.key);
		e.dataTransfer.effectAllowed = "move";
	};
	const dropOn = (day, time) => (e) => {
		e.preventDefault();
		const key = e.dataTransfer.getData("text/plain");
		const item = items.find((i) => i.key === key);
		if (item && item.kind !== "finance") moveItem(item, day, time);
	};
	function openItem(item) {
		if (item.kind === "task" || item.kind === "deadline") {
			const tk = tasks.items.find((x) => x.id === item.id);
			if (tk) taskActions.edit(tk);
		} else if (item.kind === "finance") window.location.assign("/finances/recurrences");
		else setDetail(item);
	}
	const visibleCats = [...refs.categories.map((c) => ({
		id: c.id,
		name: c.name,
		color: c.color
	})), {
		id: "-",
		name: t("fields.noCategory"),
		color: "#D5CFC6"
	}];
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ jsx("h1", {
				className: "text-3xl font-semibold sm:text-4xl",
				children: t("planning.title")
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ jsx(Button, {
					variant: "secondary",
					size: "sm",
					icon: /* @__PURE__ */ jsx(CheckSquare, {
						className: "size-4",
						"aria-hidden": true
					}),
					onClick: () => taskActions.create({ start_date: view === "day" ? date : today }),
					children: t("tasks.new")
				}), /* @__PURE__ */ jsx(Button, {
					size: "sm",
					icon: /* @__PURE__ */ jsx(CalendarPlus, {
						className: "size-4",
						"aria-hidden": true
					}),
					onClick: () => setEventModal({
						event: null,
						defaults: {
							start_date: view === "day" ? date : today,
							end_date: view === "day" ? date : today
						}
					}),
					children: t("events.new")
				})]
			})]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-1",
				children: [
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => navigate(-1),
						"aria-label": t("planning.prev"),
						className: "grid size-10 place-items-center rounded-full bg-surface/70 hover:bg-surface",
						children: /* @__PURE__ */ jsx(ChevronLeft, {
							className: "size-5 rtl:-scale-x-100",
							"aria-hidden": true
						})
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => navigate(1),
						"aria-label": t("planning.next"),
						className: "grid size-10 place-items-center rounded-full bg-surface/70 hover:bg-surface",
						children: /* @__PURE__ */ jsx(ChevronRight, {
							className: "size-5 rtl:-scale-x-100",
							"aria-hidden": true
						})
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setDate(today),
						className: "h-10 rounded-pill bg-surface/70 px-4 text-sm font-medium hover:bg-surface",
						children: t("planning.today")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "ms-2 font-display text-lg font-semibold",
						"aria-live": "polite",
						children: title
					})
				]
			}), /* @__PURE__ */ jsx(Segmented, {
				label: t("planning.title"),
				value: view,
				onChange: changeView,
				options: [
					"day",
					"week",
					"month"
				].map((v) => ({
					value: v,
					label: t(`planning.views.${v}`)
				}))
			})]
		}),
		/* @__PURE__ */ jsxs("details", {
			className: "mb-4 rounded-2xl bg-surface/60 px-4 py-2",
			children: [
				/* @__PURE__ */ jsx("summary", {
					className: "cursor-pointer py-1 text-sm font-medium",
					children: t("planning.filters")
				}),
				/* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap gap-2 py-2",
					children: visibleCats.map((c) => {
						const on = !hidden.has(c.id);
						return /* @__PURE__ */ jsxs("button", {
							type: "button",
							"aria-pressed": on,
							onClick: () => setHidden((h) => {
								const n = new Set(h);
								if (on) n.add(c.id);
								else n.delete(c.id);
								return n;
							}),
							className: cn("inline-flex h-8 items-center gap-2 rounded-pill px-3 text-sm", on ? "bg-white/80" : "bg-transparent text-ink-2 line-through"),
							children: [/* @__PURE__ */ jsx("span", {
								className: "size-3 rounded-full",
								style: { background: c.color },
								"aria-hidden": true
							}), c.name]
						}, c.id);
					})
				}),
				/* @__PURE__ */ jsx(Toggle, {
					label: t("planning.showDone"),
					checked: showDone,
					onChange: setShowDone
				}),
				/* @__PURE__ */ jsx(Legend, { t })
			]
		}),
		conflicts.size > 0 && /* @__PURE__ */ jsxs("p", {
			role: "status",
			className: "mb-3 flex items-center gap-2 rounded-2xl bg-danger/10 px-4 py-2 text-sm font-medium text-danger",
			children: [/* @__PURE__ */ jsx(TriangleAlert, {
				className: "size-4",
				"aria-hidden": true
			}), t("events.conflicts", { n: Math.ceil(conflicts.size / 2) })]
		}),
		view === "month" ? /* @__PURE__ */ jsx(MonthView, {
			days: range.days,
			month: date,
			today,
			items,
			conflicts,
			locale,
			t,
			currency,
			onOpen: openItem,
			onDragStart,
			dropOn,
			onDay: (d) => {
				setDate(d);
				changeView("day");
			}
		}) : /* @__PURE__ */ jsx(TimeGrid, {
			days: range.days,
			today,
			items,
			conflicts,
			locale,
			t,
			currency,
			onOpen: openItem,
			onDragStart,
			dropOn,
			onSlot: (d, time) => setEventModal({
				event: null,
				defaults: {
					start_date: d,
					end_date: d,
					start_time: time,
					end_time: minToTime(timeToMin(time) + 60)
				}
			})
		}),
		/* @__PURE__ */ jsx("p", {
			className: "mt-3 hidden text-xs text-ink-2 md:block",
			children: t("planning.dragHint")
		}),
		/* @__PURE__ */ jsx(Modal, {
			open: !!eventModal,
			onClose: () => setEventModal(null),
			title: eventModal?.event ? t("events.edit") : t("events.new"),
			closeLabel: t("actions.close"),
			children: eventModal && /* @__PURE__ */ jsx(EventForm, {
				locale,
				event: eventModal.event,
				defaults: eventModal.defaults,
				onDone: () => setEventModal(null)
			}, eventModal.event?.id ?? "new")
		}),
		/* @__PURE__ */ jsx(Modal, {
			open: !!detail,
			onClose: () => {
				setArmed(false);
				setDetail(null);
			},
			title: detail?.title ?? "",
			closeLabel: t("actions.close"),
			children: detail && (() => {
				const ev = events.items.find((e) => e.id === detail.id);
				if (!ev) return null;
				return /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-4",
					children: [
						/* @__PURE__ */ jsxs("p", {
							className: "text-ink-2",
							children: [
								fmtDay(detail.date, locale, "long"),
								!detail.allDay && ` · ${fmtTime(detail.start, locale)} – ${fmtTime(detail.end, locale)}`,
								detail.endDate !== detail.date && ` → ${fmtDay(detail.endDate, locale, "medium")}`
							]
						}),
						ev.description && /* @__PURE__ */ jsx("p", {
							className: "whitespace-pre-wrap",
							children: ev.description
						}),
						conflicts.has(detail.key) && /* @__PURE__ */ jsxs("p", {
							className: "flex items-center gap-2 text-sm font-medium text-danger",
							children: [/* @__PURE__ */ jsx(TriangleAlert, {
								className: "size-4",
								"aria-hidden": true
							}), t("events.conflict")]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap justify-end gap-2",
							children: [ev.recurrence ? /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Button, {
								variant: "secondary",
								icon: /* @__PURE__ */ jsx(Trash2, {
									className: "size-4",
									"aria-hidden": true
								}),
								onClick: async () => {
									await run(() => updateRecord("events", ev.id, { exdates: [...ev.exdates ?? [], detail.occurrence] }), "feedback.deleted");
									setDetail(null);
								},
								children: t("events.occurrenceOnly")
							}), /* @__PURE__ */ jsx(Button, {
								variant: "danger",
								icon: /* @__PURE__ */ jsx(Trash2, {
									className: "size-4",
									"aria-hidden": true
								}),
								onClick: async () => {
									await run(() => deleteRecord("events", ev.id), "feedback.deleted");
									setDetail(null);
								},
								children: t("events.wholeSeries")
							})] }) : /* @__PURE__ */ jsx(Button, {
								variant: "danger",
								icon: /* @__PURE__ */ jsx(Trash2, {
									className: "size-4",
									"aria-hidden": true
								}),
								onClick: async () => {
									if (!armed) return setArmed(true);
									await run(() => deleteRecord("events", ev.id), "feedback.deleted");
									setArmed(false);
									setDetail(null);
								},
								children: armed ? t("actions.confirm") : t("actions.delete")
							}), /* @__PURE__ */ jsx(Button, {
								icon: /* @__PURE__ */ jsx(Pencil, {
									className: "size-4",
									"aria-hidden": true
								}),
								onClick: () => {
									setDetail(null);
									setEventModal({ event: ev });
								},
								children: t("actions.edit")
							})]
						})
					]
				});
			})()
		}),
		taskActions.elements
	] });
}
function Legend({ t }) {
	return /* @__PURE__ */ jsxs("ul", {
		className: "flex flex-wrap gap-4 py-2 text-xs text-ink-2",
		children: [
			/* @__PURE__ */ jsxs("li", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ jsx("span", {
					className: "h-3 w-5 rounded bg-apricot",
					"aria-hidden": true
				}), t("planning.legend.event")]
			}),
			/* @__PURE__ */ jsxs("li", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ jsx("span", {
					className: "h-3 w-5 rounded border-2 border-dashed border-ink/40 bg-white",
					"aria-hidden": true
				}), t("planning.legend.task")]
			}),
			/* @__PURE__ */ jsxs("li", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ jsx(Flag, {
					className: "size-3.5",
					"aria-hidden": true
				}), t("planning.legend.deadline")]
			}),
			/* @__PURE__ */ jsxs("li", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ jsx(Coins, {
					className: "size-3.5",
					"aria-hidden": true
				}), t("planning.legend.finance")]
			})
		]
	});
}
/** Pastille d'un élément (événement plein / tâche en pointillés). */
function Chip({ item, conflict, onOpen, onDragStart, locale, t, currency, compact }) {
	const isTask = item.kind === "task";
	const label = `${item.start ? fmtTime(item.start, locale) + " " : ""}${item.title}`;
	return /* @__PURE__ */ jsxs("button", {
		type: "button",
		draggable: item.kind !== "finance",
		onDragStart: (e) => onDragStart(e, item),
		onClick: (e) => {
			e.stopPropagation();
			onOpen(item);
		},
		title: item.kind === "finance" && item.amountCents ? `${item.title} · ${formatCents(item.amountCents, currency, locale)}` : label,
		className: cn("flex w-full min-w-0 items-center gap-1 truncate rounded-md px-1.5 text-start text-[0.72rem] leading-5 font-medium text-ink", isTask ? "border border-dashed border-ink/35 bg-white/85" : "", item.done && "line-through opacity-60", conflict && "ring-2 ring-danger/60", compact ? "py-0" : "py-0.5"),
		style: isTask ? {
			borderInlineStartColor: item.color,
			borderInlineStartWidth: 3,
			borderInlineStartStyle: "solid"
		} : { background: item.color },
		children: [
			item.kind === "deadline" && /* @__PURE__ */ jsx(Flag, {
				className: "size-3 shrink-0",
				"aria-label": t("planning.legend.deadline")
			}),
			item.kind === "finance" && /* @__PURE__ */ jsx(Coins, {
				className: "size-3 shrink-0",
				"aria-label": t("planning.legend.finance")
			}),
			item.recurring && item.kind === "event" && /* @__PURE__ */ jsx(Repeat, {
				className: "size-3 shrink-0",
				"aria-hidden": true
			}),
			conflict && /* @__PURE__ */ jsx(TriangleAlert, {
				className: "size-3 shrink-0 text-danger",
				"aria-label": t("events.conflict")
			}),
			/* @__PURE__ */ jsx("span", {
				className: "truncate",
				children: label
			})
		]
	});
}
function MonthView({ days, month, onDay, ...p }) {
	const mk = month.slice(0, 7);
	return /* @__PURE__ */ jsxs(Card, {
		className: "overflow-hidden p-0",
		children: [/* @__PURE__ */ jsx("div", {
			className: "grid grid-cols-7 border-b border-line/70 bg-surface-2/60 text-center text-xs font-medium text-ink-2",
			children: [
				0,
				1,
				2,
				3,
				4,
				5,
				6
			].map((i) => /* @__PURE__ */ jsx("div", {
				className: "py-2",
				children: weekdayShort(i, p.locale)
			}, i))
		}), /* @__PURE__ */ jsx("div", {
			className: "grid grid-cols-7",
			children: days.map((d) => {
				const list = itemsOnDay(p.items, d);
				const max = 3;
				return /* @__PURE__ */ jsxs("div", {
					onDragOver: (e) => e.preventDefault(),
					onDrop: p.dropOn(d),
					className: cn("flex min-h-24 flex-col gap-0.5 border-e border-b border-line/50 p-1 sm:min-h-28", d.slice(0, 7) !== mk && "bg-ink/[0.03]"),
					children: [
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => onDay(d),
							"aria-label": fmtDay(d, p.locale, "long"),
							className: cn("mb-0.5 grid size-7 place-items-center self-start rounded-full text-xs tabular-nums hover:bg-bg", d === p.today && "bg-coral font-semibold", d.slice(0, 7) !== mk && "text-ink-2/70"),
							children: fmtNumber(Number(d.slice(8)), p.locale)
						}),
						list.slice(0, max).map((i) => /* @__PURE__ */ jsx(Chip, {
							item: i,
							conflict: p.conflicts.has(i.key),
							compact: true,
							...p
						}, i.key + d)),
						list.length > max && /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => onDay(d),
							className: "px-1 text-start text-[0.7rem] font-medium text-coral-strong",
							children: p.t("planning.more", { n: list.length - max })
						})
					]
				}, d);
			})
		})]
	});
}
function TimeGrid({ days, onSlot, ...p }) {
	const hours = Array.from({ length: 18 }, (_, i) => FIRST_HOUR + i);
	const single = days.length === 1;
	return /* @__PURE__ */ jsx(Card, {
		className: "overflow-hidden p-0",
		children: /* @__PURE__ */ jsx("div", {
			className: "no-scrollbar overflow-x-auto",
			children: /* @__PURE__ */ jsxs("div", {
				className: cn(single ? "min-w-0" : "min-w-[720px]"),
				children: [/* @__PURE__ */ jsxs("div", {
					className: "grid border-b border-line/70",
					style: { gridTemplateColumns: `3.5rem repeat(${days.length}, minmax(0,1fr))` },
					children: [/* @__PURE__ */ jsx("div", {
						className: "p-1 text-[0.65rem] text-ink-2",
						children: p.t("planning.allDay")
					}), days.map((d) => {
						const allDay = itemsOnDay(p.items, d).filter((i) => i.allDay);
						return /* @__PURE__ */ jsxs("div", {
							onDragOver: (e) => e.preventDefault(),
							onDrop: p.dropOn(d),
							className: "flex min-h-12 flex-col gap-0.5 border-s border-line/50 p-1",
							children: [
								/* @__PURE__ */ jsx("p", {
									className: cn("mb-1 text-center text-xs font-medium", d === p.today && "text-coral-strong"),
									children: fmtDay(d, p.locale, "weekday")
								}),
								allDay.map((i) => /* @__PURE__ */ jsx(Chip, {
									item: i,
									conflict: false,
									...p
								}, i.key)),
								single && allDay.length === 0 && itemsOnDay(p.items, d).length === 0 && /* @__PURE__ */ jsx("p", {
									className: "py-2 text-center text-sm text-ink-2",
									children: p.t("planning.empty")
								})
							]
						}, d);
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "relative grid max-h-[65vh] overflow-y-auto",
					style: { gridTemplateColumns: `3.5rem repeat(${days.length}, minmax(0,1fr))` },
					children: [/* @__PURE__ */ jsx("div", { children: hours.map((h) => /* @__PURE__ */ jsx("div", {
						className: "relative border-b border-line/40 text-end text-[0.65rem] text-ink-2",
						style: { height: HOUR_PX },
						children: h > FIRST_HOUR && /* @__PURE__ */ jsx("span", {
							className: "absolute -top-2 end-1.5 bg-surface px-0.5",
							children: fmtTime(`${String(h).padStart(2, "0")}:00`, p.locale)
						})
					}, h)) }), days.map((d) => {
						const timed = itemsOnDay(p.items, d).filter((i) => !i.allDay && i.date === d);
						const cols = layoutColumns(timed);
						return /* @__PURE__ */ jsxs("div", {
							className: "relative border-s border-line/50",
							children: [hours.map((h) => [0, 30].map((m) => {
								const time = `${String(h).padStart(2, "0")}:${m ? "30" : "00"}`;
								return /* @__PURE__ */ jsx("button", {
									type: "button",
									"aria-label": `${p.t("planning.newHere")} ${fmtDay(d, p.locale, "short")} ${time}`,
									onClick: () => onSlot(d, time),
									onDragOver: (e) => e.preventDefault(),
									onDrop: p.dropOn(d, time),
									className: cn("block w-full hover:bg-coral-soft/40", m ? "border-b border-line/40" : "border-b border-dashed border-line/25"),
									style: { height: HOUR_PX / 2 }
								}, time);
							})), timed.map((i) => {
								const top = (Math.max(timeToMin(i.start), 360) - 360) / 60 * HOUR_PX;
								const endMin = i.end ? timeToMin(i.end) : timeToMin(i.start) + 30;
								const height = Math.max(22, (endMin - Math.max(timeToMin(i.start), 360)) / 60 * HOUR_PX - 2);
								const c = cols.get(i.key) ?? {
									col: 0,
									cols: 1
								};
								const isTask = i.kind === "task";
								return /* @__PURE__ */ jsxs("button", {
									type: "button",
									draggable: true,
									onDragStart: (e) => p.onDragStart(e, i),
									onClick: () => p.onOpen(i),
									className: cn("absolute overflow-hidden rounded-lg px-1.5 py-1 text-start text-xs leading-tight text-ink shadow-soft", isTask && "border border-dashed border-ink/40 bg-white/90", i.done && "opacity-60 line-through", p.conflicts.has(i.key) && "ring-2 ring-danger/60"),
									style: {
										top,
										height,
										insetInlineStart: `calc(${c.col / c.cols * 100}% + 2px)`,
										width: `calc(${100 / c.cols}% - 4px)`,
										...isTask ? { borderInlineStart: `3px solid ${i.color}` } : { background: i.color }
									},
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "block font-semibold",
											children: i.title
										}),
										/* @__PURE__ */ jsxs("span", {
											className: "block text-[0.68rem] text-ink-2",
											children: [fmtTime(i.start, p.locale), i.end && `–${fmtTime(i.end, p.locale)}`]
										}),
										p.conflicts.has(i.key) && /* @__PURE__ */ jsx(TriangleAlert, {
											className: "absolute end-1 top-1 size-3 text-danger",
											"aria-label": p.t("events.conflict")
										})
									]
								}, i.key);
							})]
						}, d);
					})]
				})]
			})
		})
	});
}
export { PlanningApp as t };
