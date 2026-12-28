import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { E as ConfirmDialog, N as Modal, _ as pb, a as ProjectForm, b as fmtDay, c as useAction, d as usePlanningRefs, f as useList, k as Segmented, m as deleteRecord, p as createRecord, t as $$AppLayout, v as updateRecord } from "./AppLayout_r26O4WEH.mjs";
import { a as Progress, c as Button, n as Card, r as EmptyState, s as Skeleton, u as cn } from "./primitives_BSQXiSbs.mjs";
import { r as Folder } from "./illustrations_DvKgN9rL.mjs";
import { t as TaskItem } from "./TaskItem_DM5cOaS7.mjs";
import { t as useTaskActions } from "./useTaskActions_CsTDyi9E.mjs";
import { n as projectProgress } from "./ProjectsApp_CzDxtUUL.mjs";
import { A as smartCompare, C as isOpen, G as todayIn } from "./compute_7WKSwjKx.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { useMemo, useState } from "react";
import { ArrowLeft, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/projects/ProjectDetail.tsx
function ProjectDetail({ locale, today, projectId }) {
	const actions = useTaskActions(locale, today);
	const { t } = actions;
	const run = useAction(t);
	const refs = usePlanningRefs();
	const projectList = useList("projects", { filter: pb().filter("id = {:id}", { id: projectId }) });
	const project = projectList.items[0];
	const tasks = useList("tasks", { filter: pb().filter("project = {:id}", { id: projectId }) });
	const sections = useList("project_sections", {
		filter: pb().filter("project = {:id}", { id: projectId }),
		sort: "sort,created"
	});
	const [view, setView] = useState("sections");
	const [editing, setEditing] = useState(false);
	const [deleting, setDeleting] = useState(false);
	const [newSection, setNewSection] = useState("");
	const prog = projectProgress(tasks.items);
	const nextSteps = useMemo(() => tasks.items.filter(isOpen).sort(smartCompare(today)).slice(0, 3), [tasks.items, today]);
	if (projectList.loading) return /* @__PURE__ */ jsx(Skeleton, { className: "h-64" });
	if (!project) return /* @__PURE__ */ jsx(Card, {
		className: "p-6",
		children: /* @__PURE__ */ jsx(EmptyState, {
			illustration: /* @__PURE__ */ jsx(Folder, {}),
			title: t("projects.notFound"),
			action: /* @__PURE__ */ jsx("a", {
				href: "/projets",
				className: "font-medium text-coral-strong",
				children: t("projects.back")
			})
		})
	});
	const item = (task) => /* @__PURE__ */ jsx(TaskItem, {
		task,
		today,
		locale,
		t,
		category: refs.catById.get(task.category),
		onToggle: (d) => void actions.toggle(task, d),
		onEdit: () => actions.edit(task),
		onDuplicate: () => void actions.duplicate(task),
		onPostpone: (m) => actions.postpone(task, m),
		onDelete: () => actions.remove(task)
	}, task.id);
	const dropStatus = (status) => (e) => {
		e.preventDefault();
		const id = e.dataTransfer.getData("text/plain");
		const tk = tasks.items.find((x) => x.id === id);
		if (tk && tk.status !== status) run(() => updateRecord("tasks", id, {
			status,
			completed_at: status === "done" ? (/* @__PURE__ */ new Date()).toISOString() : ""
		}), "feedback.moved");
	};
	const groups = [...sections.items.map((s) => ({
		id: s.id,
		name: s.name
	})), {
		id: "",
		name: t("projects.noSection")
	}];
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsxs("a", {
			href: "/projets",
			className: "mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink-2 hover:text-ink",
			children: [/* @__PURE__ */ jsx(ArrowLeft, {
				className: "size-4 rtl:-scale-x-100",
				"aria-hidden": true
			}), t("projects.back")]
		}),
		/* @__PURE__ */ jsxs(Card, {
			className: "mb-5 p-5 sm:p-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-start gap-4",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "grid size-14 place-items-center rounded-2xl text-2xl",
						style: { background: project.color || "#EAD3BF" },
						"aria-hidden": true,
						children: project.icon || "📁"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ jsx("h1", {
							className: "text-3xl font-semibold",
							children: project.name
						}), /* @__PURE__ */ jsxs("p", {
							className: "text-sm text-ink-2",
							children: [t(`projectStatus.${project.status}`), project.deadline && ` · ${t("projects.deadline", { date: fmtDay(project.deadline, locale, "medium") })}`]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ jsx(Button, {
							variant: "secondary",
							size: "sm",
							icon: /* @__PURE__ */ jsx(Pencil, {
								className: "size-4",
								"aria-hidden": true
							}),
							onClick: () => setEditing(true),
							children: t("actions.edit")
						}), /* @__PURE__ */ jsx(Button, {
							variant: "ghost",
							size: "sm",
							icon: /* @__PURE__ */ jsx(Trash2, {
								className: "size-4",
								"aria-hidden": true
							}),
							onClick: () => setDeleting(true),
							"aria-label": t("actions.delete")
						})]
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "mt-5 grid gap-5 md:grid-cols-3",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "md:col-span-2",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "mb-1.5 flex justify-between text-sm",
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-medium",
								children: t("projects.progress")
							}), /* @__PURE__ */ jsxs("span", {
								className: "tabular-nums",
								children: [
									prog.pct,
									"% · ",
									t("projects.tasksCount", prog)
								]
							})]
						}),
						/* @__PURE__ */ jsx(Progress, {
							value: prog.pct,
							label: t("projects.progress"),
							color: project.color || void 0
						}),
						project.description && /* @__PURE__ */ jsx("p", {
							className: "mt-4 whitespace-pre-wrap text-ink",
							children: project.description
						}),
						project.links && project.links.length > 0 && /* @__PURE__ */ jsx("ul", {
							className: "mt-3 flex flex-wrap gap-2",
							children: project.links.map((l, i) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
								href: l.url,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex items-center gap-1 rounded-pill bg-white/60 px-3 py-1 text-sm hover:bg-white",
								children: [l.label, /* @__PURE__ */ jsx(ExternalLink, {
									className: "size-3",
									"aria-hidden": true
								})]
							}) }, i))
						}),
						project.notes && /* @__PURE__ */ jsx("p", {
							className: "mt-3 rounded-2xl bg-white/50 p-3 text-sm whitespace-pre-wrap",
							children: project.notes
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "rounded-2xl bg-white/50 p-4",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "mb-2 font-display text-base font-semibold",
						children: t("projects.nextSteps")
					}), nextSteps.length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "text-sm text-ink-2",
						children: t("projects.noNextSteps")
					}) : /* @__PURE__ */ jsx("ol", {
						className: "flex flex-col gap-1.5 text-sm",
						children: nextSteps.map((s, i) => /* @__PURE__ */ jsxs("li", {
							className: "flex gap-2",
							children: [
								/* @__PURE__ */ jsxs("span", {
									className: "text-ink-2 tabular-nums",
									children: [i + 1, "."]
								}),
								/* @__PURE__ */ jsx("span", {
									className: "flex-1",
									children: s.title
								}),
								s.deadline && /* @__PURE__ */ jsx("span", {
									className: "text-ink-2",
									children: fmtDay(s.deadline, locale, "short")
								})
							]
						}, s.id))
					})]
				})]
			})]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ jsx(Segmented, {
				label: t("projects.sections"),
				value: view,
				onChange: setView,
				options: [{
					value: "sections",
					label: t("projects.taskViews.sections")
				}, {
					value: "kanban",
					label: t("projects.taskViews.kanban")
				}]
			}), /* @__PURE__ */ jsx(Button, {
				size: "sm",
				icon: /* @__PURE__ */ jsx(Plus, {
					className: "size-4",
					"aria-hidden": true
				}),
				onClick: () => actions.create({ project: projectId }),
				children: t("projects.addTask")
			})]
		}),
		tasks.loading ? /* @__PURE__ */ jsx(Skeleton, { className: "h-40" }) : view === "sections" ? /* @__PURE__ */ jsxs("div", {
			className: "flex flex-col gap-5",
			children: [groups.map((g) => {
				const list = tasks.items.filter((x) => g.id ? x.section === g.id : !sections.items.some((s) => s.id === x.section)).sort(smartCompare(today));
				if (!g.id && list.length === 0 && sections.items.length > 0) return null;
				return /* @__PURE__ */ jsxs("section", {
					"aria-label": g.name,
					children: [/* @__PURE__ */ jsxs("div", {
						className: "mb-2 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsxs("h2", {
							className: "font-display text-lg font-semibold",
							children: [
								g.name,
								" ",
								/* @__PURE__ */ jsxs("span", {
									className: "text-sm text-ink-2",
									children: [
										"(",
										list.length,
										")"
									]
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex gap-1",
							children: [/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => actions.create({
									project: projectId,
									section: g.id
								}),
								className: "grid size-8 place-items-center rounded-full hover:bg-surface",
								"aria-label": `${t("projects.addTask")} · ${g.name}`,
								children: /* @__PURE__ */ jsx(Plus, {
									className: "size-4",
									"aria-hidden": true
								})
							}), g.id && /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => void run(() => deleteRecord("project_sections", g.id), "feedback.deleted"),
								className: "grid size-8 place-items-center rounded-full hover:bg-surface",
								"aria-label": `${t("projects.deleteSection")} · ${g.name}`,
								children: /* @__PURE__ */ jsx(Trash2, {
									className: "size-4",
									"aria-hidden": true
								})
							})]
						})]
					}), list.length ? /* @__PURE__ */ jsx("ul", {
						className: "flex flex-col gap-2",
						children: list.map(item)
					}) : /* @__PURE__ */ jsx("p", {
						className: "rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-ink-2",
						children: t("projects.noTasks")
					})]
				}, g.id || "none");
			}), /* @__PURE__ */ jsxs("form", {
				onSubmit: async (e) => {
					e.preventDefault();
					const name = newSection.trim();
					if (!name) return;
					setNewSection("");
					await run(() => createRecord("project_sections", {
						project: projectId,
						name,
						sort: sections.items.length
					}), "feedback.created");
				},
				className: "flex gap-2",
				children: [/* @__PURE__ */ jsx("input", {
					value: newSection,
					onChange: (e) => setNewSection(e.target.value),
					placeholder: t("projects.sectionPlaceholder"),
					"aria-label": t("projects.newSection"),
					maxLength: 80,
					className: "h-11 flex-1 rounded-field border border-dashed border-line bg-transparent px-4 outline-none focus:border-coral-strong"
				}), /* @__PURE__ */ jsx(Button, {
					type: "submit",
					variant: "secondary",
					children: t("projects.newSection")
				})]
			})]
		}) : /* @__PURE__ */ jsx("div", {
			className: "grid gap-4 md:grid-cols-3",
			children: [
				"todo",
				"in_progress",
				"done"
			].map((s) => /* @__PURE__ */ jsxs("section", {
				onDragOver: (e) => e.preventDefault(),
				onDrop: dropStatus(s),
				className: "flex min-h-40 flex-col gap-2 rounded-card bg-surface/50 p-3",
				"aria-label": t(`status.${s}`),
				children: [/* @__PURE__ */ jsx("h2", {
					className: "px-1 font-display text-lg font-semibold",
					children: t(`status.${s}`)
				}), tasks.items.filter((x) => x.status === s).map((x) => /* @__PURE__ */ jsxs("div", {
					draggable: true,
					onDragStart: (e) => e.dataTransfer.setData("text/plain", x.id),
					className: cn("cursor-grab rounded-2xl bg-white/80 p-3 text-sm shadow-soft", s === "done" && "text-ink-2 line-through"),
					children: [
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => actions.edit(x),
							className: "w-full text-start font-medium",
							children: x.title
						}),
						x.deadline && /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-xs text-ink-2",
							children: fmtDay(x.deadline, locale, "short")
						}),
						/* @__PURE__ */ jsxs("label", {
							className: "mt-2 block text-xs text-ink-2 md:hidden",
							children: [/* @__PURE__ */ jsx("span", {
								className: "sr-only",
								children: t("fields.status")
							}), /* @__PURE__ */ jsx("select", {
								value: x.status,
								onChange: (e) => void run(() => updateRecord("tasks", x.id, { status: e.target.value }), "feedback.moved"),
								className: "rounded-lg bg-bg/50 px-2 py-1",
								children: [
									"todo",
									"in_progress",
									"done"
								].map((o) => /* @__PURE__ */ jsx("option", {
									value: o,
									children: t(`status.${o}`)
								}, o))
							})]
						})
					]
				}, x.id))]
			}, s))
		}),
		/* @__PURE__ */ jsx(Modal, {
			open: editing,
			onClose: () => setEditing(false),
			title: t("projects.edit"),
			closeLabel: t("actions.close"),
			children: editing && /* @__PURE__ */ jsx(ProjectForm, {
				locale,
				project,
				onDone: () => setEditing(false)
			})
		}),
		/* @__PURE__ */ jsx(ConfirmDialog, {
			open: deleting,
			title: t("confirmDelete.title"),
			message: `${t("confirmDelete.message", { name: project.name })} ${t("confirmDelete.projectTasks")}`,
			confirmLabel: t("actions.delete"),
			cancelLabel: t("actions.cancel"),
			closeLabel: t("actions.close"),
			onClose: () => setDeleting(false),
			onConfirm: async () => {
				if (await run(async () => {
					await deleteRecord("projects", project.id);
					return true;
				}, "feedback.deleted")) window.location.assign("/projets");
			}
		}),
		actions.elements
	] });
}
// src/pages/projets/[id].astro
var _id__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Id,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Id = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Id;
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	const id = Astro.params.id ?? "";
	if (!/^[a-z0-9]{15}$/.test(id)) return Astro.redirect("/projets");
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("nav.projects") }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ProjectDetail", ProjectDetail, {
		"client:load": true,
		"locale": locale,
		"today": todayIn(Astro.locals.timezone),
		"projectId": id,
		"client:component-hydration": "load",
		"client:component-path": "@/components/projects/ProjectDetail",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/projets/[id].astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/projets/[id].astro";
var $$url = "/projets/[id]";
// \0virtual:astro:page:src/pages/projets/[id]@_@astro
var page = () => _id__exports;
export { page };
