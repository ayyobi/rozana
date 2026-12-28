import { a as Progress, c as Button, n as Card, r as EmptyState, s as Skeleton, u as cn } from "./primitives_BSQXiSbs.mjs";
import { M as Toggle, N as Modal, O as PageHeader, a as ProjectForm, b as fmtDay, c as useAction, f as useList, k as Segmented, v as updateRecord } from "./AppLayout_r26O4WEH.mjs";
import { r as Folder } from "./illustrations_DvKgN9rL.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/projects/ProjectsApp.tsx
function projectProgress(tasks) {
	const relevant = tasks.filter((t) => t.status !== "cancelled");
	const done = relevant.filter((t) => t.status === "done").length;
	return {
		done,
		total: relevant.length,
		pct: relevant.length ? Math.round(done / relevant.length * 100) : 0
	};
}
function ProjectsApp({ locale, today }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const projects = useList("projects", { sort: "deadline,name" });
	const tasks = useList("tasks", { filter: "project != \"\"" });
	const [view, setView] = useState(() => typeof localStorage !== "undefined" ? localStorage.getItem("rozana:projectsView") || "cards" : "cards");
	const [showArchived, setShowArchived] = useState(false);
	const [creating, setCreating] = useState(false);
	const byProject = useMemo(() => {
		const m = /* @__PURE__ */ new Map();
		for (const tk of tasks.items) m.set(tk.project, [...m.get(tk.project) ?? [], tk]);
		return m;
	}, [tasks.items]);
	const list = projects.items.filter((p) => showArchived || p.status !== "archived");
	const changeView = (v) => {
		setView(v);
		try {
			localStorage.setItem("rozana:projectsView", v);
		} catch {}
	};
	const onDrop = (status) => (e) => {
		e.preventDefault();
		const id = e.dataTransfer.getData("text/plain");
		const p = projects.items.find((x) => x.id === id);
		if (p && p.status !== status) run(() => updateRecord("projects", id, { status }), "feedback.moved");
	};
	const card = (p, compact = false) => {
		const prog = projectProgress(byProject.get(p.id) ?? []);
		const late = p.deadline && p.deadline < today && p.status !== "done";
		return /* @__PURE__ */ jsxs("a", {
			href: `/projets/${p.id}`,
			draggable: view === "kanban",
			onDragStart: (e) => e.dataTransfer.setData("text/plain", p.id),
			className: cn("block rounded-card border border-line/70 bg-surface p-4 shadow-soft transition-transform duration-200 hover:-translate-y-0.5", compact && "p-3"),
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "mb-3 flex items-start gap-3",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "grid size-10 shrink-0 place-items-center rounded-xl text-lg",
							style: { background: p.color || "#EAD3BF" },
							"aria-hidden": true,
							children: p.icon || "📁"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ jsx("p", {
								className: "truncate font-semibold",
								children: p.name
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-ink-2",
								children: t(`projectStatus.${p.status}`)
							})]
						}),
						/* @__PURE__ */ jsxs("span", {
							className: "text-sm font-semibold tabular-nums",
							children: [prog.pct, "%"]
						})
					]
				}),
				/* @__PURE__ */ jsx(Progress, {
					value: prog.pct,
					label: p.name,
					color: p.color || void 0
				}),
				/* @__PURE__ */ jsxs("p", {
					className: cn("mt-2 text-xs text-ink-2", late && "font-semibold text-danger"),
					children: [prog.total ? t("projects.tasksCount", prog) : t("projects.noTasks"), p.deadline && ` · ${late ? t("projects.overdue") : t("projects.deadline", { date: fmtDay(p.deadline, locale, "short") })}`]
				})
			]
		}, p.id);
	};
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx(PageHeader, {
			title: t("projects.title"),
			actions: /* @__PURE__ */ jsx(Button, {
				icon: /* @__PURE__ */ jsx(Plus, {
					className: "size-4",
					"aria-hidden": true
				}),
				onClick: () => setCreating(true),
				children: t("projects.new")
			})
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ jsx(Segmented, {
				label: t("projects.title"),
				value: view,
				onChange: changeView,
				options: [
					"cards",
					"list",
					"kanban"
				].map((v) => ({
					value: v,
					label: t(`projects.views.${v}`)
				}))
			}), /* @__PURE__ */ jsx("div", {
				className: "w-60",
				children: /* @__PURE__ */ jsx(Toggle, {
					label: t("projects.showArchived"),
					checked: showArchived,
					onChange: setShowArchived
				})
			})]
		}),
		projects.loading ? /* @__PURE__ */ jsx("div", {
			className: "grid gap-4 md:grid-cols-3",
			children: [
				0,
				1,
				2
			].map((i) => /* @__PURE__ */ jsx(Skeleton, { className: "h-36" }, i))
		}) : list.length === 0 ? /* @__PURE__ */ jsx(Card, {
			className: "p-4",
			children: /* @__PURE__ */ jsx(EmptyState, {
				illustration: /* @__PURE__ */ jsx(Folder, {}),
				title: t("projects.empty"),
				hint: t("projects.emptyHint"),
				action: /* @__PURE__ */ jsx(Button, {
					onClick: () => setCreating(true),
					children: t("projects.new")
				})
			})
		}) : view === "cards" ? /* @__PURE__ */ jsx("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
			children: list.map((p) => card(p))
		}) : view === "list" ? /* @__PURE__ */ jsx(Card, {
			className: "divide-y divide-line/60 p-0",
			children: list.map((p) => {
				const prog = projectProgress(byProject.get(p.id) ?? []);
				return /* @__PURE__ */ jsxs("a", {
					href: `/projets/${p.id}`,
					className: "flex items-center gap-4 px-4 py-3 hover:bg-white/50",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "grid size-9 place-items-center rounded-xl",
							style: { background: p.color || "#EAD3BF" },
							"aria-hidden": true,
							children: p.icon || "📁"
						}),
						/* @__PURE__ */ jsx("span", {
							className: "min-w-0 flex-1 truncate font-medium",
							children: p.name
						}),
						/* @__PURE__ */ jsx("span", {
							className: "hidden w-32 sm:block",
							children: /* @__PURE__ */ jsx(Progress, {
								value: prog.pct,
								label: p.name,
								color: p.color || void 0
							})
						}),
						/* @__PURE__ */ jsxs("span", {
							className: "w-12 text-end text-sm tabular-nums",
							children: [prog.pct, "%"]
						}),
						/* @__PURE__ */ jsx("span", {
							className: "hidden w-24 text-end text-sm text-ink-2 md:block",
							children: p.deadline ? fmtDay(p.deadline, locale, "short") : "—"
						})
					]
				}, p.id);
			})
		}) : /* @__PURE__ */ jsx("div", {
			className: "grid gap-4 md:grid-cols-3",
			children: [
				"todo",
				"in_progress",
				"done"
			].map((s) => /* @__PURE__ */ jsxs("section", {
				onDragOver: (e) => e.preventDefault(),
				onDrop: onDrop(s),
				className: "flex min-h-40 flex-col gap-3 rounded-card bg-surface/50 p-3",
				"aria-label": t(`projectStatus.${s}`),
				children: [/* @__PURE__ */ jsxs("h2", {
					className: "px-1 font-display text-lg font-semibold",
					children: [
						t(`projectStatus.${s}`),
						" ",
						/* @__PURE__ */ jsxs("span", {
							className: "text-sm text-ink-2",
							children: [
								"(",
								list.filter((p) => p.status === s).length,
								")"
							]
						})
					]
				}), list.filter((p) => p.status === s).map((p) => card(p, true))]
			}, s))
		}),
		/* @__PURE__ */ jsx(Modal, {
			open: creating,
			onClose: () => setCreating(false),
			title: t("projects.new"),
			closeLabel: t("actions.close"),
			children: creating && /* @__PURE__ */ jsx(ProjectForm, {
				locale,
				onDone: (p) => {
					setCreating(false);
					if (p?.id) window.location.assign(`/projets/${p.id}`);
				}
			})
		})
	] });
}
export { projectProgress as n, ProjectsApp as t };
