import { o as RoundCheckbox, t as Badge, u as cn } from "./primitives_BSQXiSbs.mjs";
import { C as fmtTime, b as fmtDay } from "./AppLayout_r26O4WEH.mjs";
import { w as isOverdue } from "./compute_7WKSwjKx.mjs";
import { useEffect, useRef, useState } from "react";
import { CalendarClock, CalendarDays, Clock, Copy, Ellipsis, FolderHeart, ListChecks, Pencil, Repeat, Trash2, TriangleAlert } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/tasks/TaskItem.tsx
var PRIO_TONE = {
	low: "sage",
	normal: "neutral",
	high: "apricot",
	urgent: "danger"
};
function TaskItem({ task, today, locale, t, category, project, subCount, onToggle, onEdit, onDuplicate, onPostpone, onDelete }) {
	const done = task.status === "done";
	const cancelled = task.status === "cancelled";
	const overdue = isOverdue(task, today);
	const [menu, setMenu] = useState(false);
	const menuRef = useRef(null);
	useEffect(() => {
		if (!menu) return;
		const close = (e) => {
			if (!menuRef.current?.contains(e.target)) setMenu(false);
		};
		const esc = (e) => e.key === "Escape" && setMenu(false);
		document.addEventListener("mousedown", close);
		document.addEventListener("keydown", esc);
		return () => {
			document.removeEventListener("mousedown", close);
			document.removeEventListener("keydown", esc);
		};
	}, [menu]);
	return /* @__PURE__ */ jsxs("li", {
		className: cn("group flex items-start gap-3 rounded-2xl bg-white/60 px-3.5 py-3 transition-colors hover:bg-white/85", overdue && "ring-1 ring-danger/30"),
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "pt-0.5",
				children: /* @__PURE__ */ jsx(RoundCheckbox, {
					checked: done,
					label: task.title,
					onChange: onToggle,
					disabled: cancelled
				})
			}),
			/* @__PURE__ */ jsxs("button", {
				type: "button",
				onClick: onEdit,
				className: "min-w-0 flex-1 text-start",
				children: [/* @__PURE__ */ jsx("p", {
					className: cn("font-medium break-words", (done || cancelled) && "text-ink-2 line-through decoration-coral-strong/60"),
					children: task.title
				}), /* @__PURE__ */ jsxs("div", {
					className: "mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-ink-2",
					children: [
						category && /* @__PURE__ */ jsx(Badge, {
							style: { background: category.color || void 0 },
							children: category.name
						}),
						/* @__PURE__ */ jsx(Badge, {
							tone: PRIO_TONE[task.priority],
							children: t(`priority.${task.priority}`)
						}),
						task.status === "in_progress" && /* @__PURE__ */ jsx(Badge, {
							tone: "peach",
							children: t("status.in_progress")
						}),
						cancelled && /* @__PURE__ */ jsx(Badge, { children: t("status.cancelled") }),
						project && /* @__PURE__ */ jsxs("span", {
							className: "inline-flex items-center gap-1",
							children: [/* @__PURE__ */ jsx(FolderHeart, {
								className: "size-3.5",
								"aria-hidden": true
							}), project.name]
						}),
						task.start_date && /* @__PURE__ */ jsxs("span", {
							className: "inline-flex items-center gap-1",
							children: [
								/* @__PURE__ */ jsx(CalendarDays, {
									className: "size-3.5",
									"aria-hidden": true
								}),
								fmtDay(task.start_date, locale, "short"),
								task.start_time && ` · ${fmtTime(task.start_time, locale)}`
							]
						}),
						task.deadline && /* @__PURE__ */ jsxs("span", {
							className: cn("inline-flex items-center gap-1", overdue && "font-semibold text-danger"),
							children: [overdue ? /* @__PURE__ */ jsx(TriangleAlert, {
								className: "size-3.5",
								"aria-hidden": true
							}) : /* @__PURE__ */ jsx(Clock, {
								className: "size-3.5",
								"aria-hidden": true
							}), t("tasks.due", { date: fmtDay(task.deadline, locale, "short") })]
						}),
						subCount && subCount.total > 0 && /* @__PURE__ */ jsxs("span", {
							className: "inline-flex items-center gap-1",
							children: [/* @__PURE__ */ jsx(ListChecks, {
								className: "size-3.5",
								"aria-hidden": true
							}), t("tasks.subtaskCount", subCount)]
						}),
						task.recurrence && /* @__PURE__ */ jsx(Repeat, {
							className: "size-3.5",
							"aria-label": t("fields.recurrence")
						}),
						done && task.completed_at && /* @__PURE__ */ jsx("span", { children: t("tasks.completedOn", { date: fmtDay(task.completed_at.slice(0, 10), locale, "short") }) })
					]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "relative",
				ref: menuRef,
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => setMenu(!menu),
					"aria-haspopup": "menu",
					"aria-expanded": menu,
					"aria-label": t("actions.more"),
					className: "grid size-9 place-items-center rounded-full text-ink-2 hover:bg-ink/5",
					children: /* @__PURE__ */ jsx(Ellipsis, {
						className: "size-5",
						"aria-hidden": true
					})
				}), menu && /* @__PURE__ */ jsxs("div", {
					role: "menu",
					className: "absolute end-0 top-10 z-30 w-56 animate-pop rounded-2xl border border-line bg-surface p-1.5 shadow-lift",
					children: [
						/* @__PURE__ */ jsx(MenuItem, {
							icon: Pencil,
							label: t("actions.edit"),
							onClick: () => {
								setMenu(false);
								onEdit();
							}
						}),
						/* @__PURE__ */ jsx(MenuItem, {
							icon: Copy,
							label: t("actions.duplicate"),
							onClick: () => {
								setMenu(false);
								onDuplicate();
							}
						}),
						!done && /* @__PURE__ */ jsxs(Fragment$1, { children: [
							/* @__PURE__ */ jsx("p", {
								className: "px-3 pt-2 pb-1 text-xs font-medium text-ink-2",
								children: t("actions.postpone")
							}),
							/* @__PURE__ */ jsx(MenuItem, {
								icon: CalendarClock,
								label: t("actions.tomorrow"),
								onClick: () => {
									setMenu(false);
									onPostpone("tomorrow");
								}
							}),
							/* @__PURE__ */ jsx(MenuItem, {
								icon: CalendarClock,
								label: t("actions.nextWeek"),
								onClick: () => {
									setMenu(false);
									onPostpone("nextWeek");
								}
							}),
							/* @__PURE__ */ jsx(MenuItem, {
								icon: CalendarDays,
								label: t("actions.pickDate"),
								onClick: () => {
									setMenu(false);
									onPostpone("pick");
								}
							})
						] }),
						/* @__PURE__ */ jsx("div", { className: "my-1 h-px bg-line" }),
						/* @__PURE__ */ jsx(MenuItem, {
							icon: Trash2,
							label: t("actions.delete"),
							danger: true,
							onClick: () => {
								setMenu(false);
								onDelete();
							}
						})
					]
				})]
			})
		]
	});
}
function MenuItem({ icon: Icon, label, onClick, danger }) {
	return /* @__PURE__ */ jsxs("button", {
		type: "button",
		role: "menuitem",
		onClick,
		className: cn("flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-sm hover:bg-bg/60", danger && "text-danger"),
		children: [/* @__PURE__ */ jsx(Icon, {
			className: "size-4",
			"aria-hidden": true
		}), label]
	});
}
export { TaskItem as t };
