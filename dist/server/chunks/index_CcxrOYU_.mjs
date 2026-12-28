import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { A as Select, O as PageHeader, c as useAction, d as usePlanningRefs, f as useList, k as Segmented, p as createRecord, t as $$AppLayout } from "./AppLayout_r26O4WEH.mjs";
import { c as Button, n as Card, r as EmptyState, s as Skeleton } from "./primitives_BSQXiSbs.mjs";
import { a as Sunrise } from "./illustrations_DvKgN9rL.mjs";
import { t as TaskItem } from "./TaskItem_DM5cOaS7.mjs";
import { t as useTaskActions } from "./useTaskActions_CsTDyi9E.mjs";
import { A as smartCompare, E as isUpcoming, G as todayIn, T as isToday, w as isOverdue, x as PRIORITY_RANK } from "./compute_7WKSwjKx.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { useMemo, useState } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/tasks/TasksApp.tsx
function TasksApp({ locale, today, initialTab = "today" }) {
	const actions = useTaskActions(locale, today);
	const { t } = actions;
	const run = useAction(t);
	const refs = usePlanningRefs();
	const tasks = useList("tasks", { sort: "-created" });
	const subtasks = useList("subtasks", {});
	const [tab, setTab] = useState(initialTab);
	const [query, setQuery] = useState("");
	const [category, setCategory] = useState("");
	const [priority, setPriority] = useState("");
	const [project, setProject] = useState("");
	const [sort, setSort] = useState("smart");
	const [showFilters, setShowFilters] = useState(false);
	const [quick, setQuick] = useState("");
	const subCounts = useMemo(() => {
		const m = /* @__PURE__ */ new Map();
		for (const s of subtasks.items) {
			const c = m.get(s.task) ?? {
				done: 0,
				total: 0
			};
			c.total++;
			if (s.done) c.done++;
			m.set(s.task, c);
		}
		return m;
	}, [subtasks.items]);
	const counts = useMemo(() => {
		const all = tasks.items;
		return {
			today: all.filter((x) => isToday(x, today)).length,
			upcoming: all.filter((x) => isUpcoming(x, today)).length,
			overdue: all.filter((x) => isOverdue(x, today)).length,
			all: all.filter((x) => x.status === "todo" || x.status === "in_progress").length,
			done: all.filter((x) => x.status === "done" || x.status === "cancelled").length
		};
	}, [tasks.items, today]);
	const visible = useMemo(() => {
		const q = query.trim().toLocaleLowerCase();
		const byTab = {
			today: (x) => isToday(x, today) || isOverdue(x, today),
			upcoming: (x) => isUpcoming(x, today),
			overdue: (x) => isOverdue(x, today),
			all: (x) => x.status === "todo" || x.status === "in_progress",
			done: (x) => x.status === "done" || x.status === "cancelled"
		};
		const list = tasks.items.filter((x) => byTab[tab](x) && (!q || x.title.toLocaleLowerCase().includes(q) || x.description.toLocaleLowerCase().includes(q) || x.notes.toLocaleLowerCase().includes(q)) && (!category || x.category === category) && (!priority || x.priority === priority) && (!project || (project === "-" ? !x.project : x.project === project)));
		const cmp = {
			smart: smartCompare(today),
			deadline: (a, b) => (a.deadline || "9999").localeCompare(b.deadline || "9999"),
			priority: (a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority],
			created: (a, b) => b.created.localeCompare(a.created),
			title: (a, b) => a.title.localeCompare(b.title, locale)
		};
		const sorter = tab === "done" && sort === "smart" ? (a, b) => (b.completed_at || b.updated).localeCompare(a.completed_at || a.updated) : cmp[sort];
		return list.sort(sorter);
	}, [
		tasks.items,
		tab,
		query,
		category,
		priority,
		project,
		sort,
		today,
		locale
	]);
	async function quickAdd() {
		const title = quick.trim();
		if (!title) return;
		setQuick("");
		await run(() => createRecord("tasks", {
			title,
			priority: "normal",
			status: "todo",
			start_date: tab === "today" ? today : ""
		}), "feedback.created");
	}
	const filtered = !!(query || category || priority || project);
	const tabs = [
		"today",
		"upcoming",
		"overdue",
		"all",
		"done"
	].map((v) => ({
		value: v,
		label: `${t(`tasks.tabs.${v}`)}${counts[v] ? ` · ${counts[v]}` : ""}`
	}));
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx(PageHeader, {
			title: t("tasks.title"),
			actions: /* @__PURE__ */ jsx(Button, {
				icon: /* @__PURE__ */ jsx(Plus, {
					className: "size-4",
					"aria-hidden": true
				}),
				onClick: () => actions.create({ start_date: tab === "today" ? today : "" }),
				children: t("tasks.new")
			})
		}),
		/* @__PURE__ */ jsx("div", {
			className: "no-scrollbar -mx-4 mb-4 overflow-x-auto px-4 pb-1 md:mx-0 md:overflow-visible md:px-0",
			children: /* @__PURE__ */ jsx(Segmented, {
				label: t("tasks.title"),
				value: tab,
				onChange: setTab,
				options: tabs
			})
		}),
		/* @__PURE__ */ jsxs(Card, {
			className: "mb-4 p-3",
			children: [
				/* @__PURE__ */ jsxs("form", {
					onSubmit: (e) => {
						e.preventDefault();
						quickAdd();
					},
					className: "flex gap-2",
					children: [/* @__PURE__ */ jsx("input", {
						value: quick,
						onChange: (e) => setQuick(e.target.value),
						placeholder: t("tasks.quickPlaceholder"),
						"aria-label": t("tasks.new"),
						maxLength: 200,
						className: "h-11 min-w-0 flex-1 rounded-field bg-white/70 px-4 outline-none focus:shadow-[0_0_0_3px_rgb(217_164_127/0.35)]"
					}), /* @__PURE__ */ jsx(Button, {
						type: "submit",
						size: "icon",
						"aria-label": t("actions.add"),
						children: /* @__PURE__ */ jsx(Plus, {
							className: "size-5",
							"aria-hidden": true
						})
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-3 flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "relative min-w-48 flex-1",
						children: [/* @__PURE__ */ jsx(Search, {
							className: "pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-ink-2",
							"aria-hidden": true
						}), /* @__PURE__ */ jsx("input", {
							type: "search",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: t("actions.search"),
							"aria-label": t("actions.search"),
							className: "h-10 w-full rounded-pill bg-white/60 ps-9 pe-4 text-sm outline-none focus:shadow-[0_0_0_3px_rgb(217_164_127/0.35)]"
						})]
					}), /* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => setShowFilters(!showFilters),
						"aria-expanded": showFilters,
						className: "inline-flex h-10 items-center gap-1.5 rounded-pill bg-white/60 px-4 text-sm font-medium hover:bg-white",
						children: [
							/* @__PURE__ */ jsx(SlidersHorizontal, {
								className: "size-4",
								"aria-hidden": true
							}),
							t("actions.filter"),
							filtered && /* @__PURE__ */ jsx("span", {
								className: "size-2 rounded-full bg-coral-strong",
								"aria-hidden": true
							})
						]
					})]
				}),
				showFilters && /* @__PURE__ */ jsxs("div", {
					className: "mt-3 grid grid-cols-2 gap-3 md:grid-cols-4",
					children: [
						/* @__PURE__ */ jsx(Select, {
							label: t("fields.category"),
							value: category,
							onChange: (e) => setCategory(e.target.value),
							options: [{
								value: "",
								label: t("actions.all")
							}, ...refs.categories.map((c) => ({
								value: c.id,
								label: c.name
							}))]
						}),
						/* @__PURE__ */ jsx(Select, {
							label: t("fields.priority"),
							value: priority,
							onChange: (e) => setPriority(e.target.value),
							options: [{
								value: "",
								label: t("actions.all")
							}, ...[
								"urgent",
								"high",
								"normal",
								"low"
							].map((p) => ({
								value: p,
								label: t(`priority.${p}`)
							}))]
						}),
						/* @__PURE__ */ jsx(Select, {
							label: t("fields.project"),
							value: project,
							onChange: (e) => setProject(e.target.value),
							options: [
								{
									value: "",
									label: t("actions.all")
								},
								{
									value: "-",
									label: t("fields.noProject")
								},
								...refs.projects.map((p) => ({
									value: p.id,
									label: p.name
								}))
							]
						}),
						/* @__PURE__ */ jsx(Select, {
							label: t("actions.sort"),
							value: sort,
							onChange: (e) => setSort(e.target.value),
							options: [
								"smart",
								"deadline",
								"priority",
								"created",
								"title"
							].map((s) => ({
								value: s,
								label: t(`tasks.sort.${s}`)
							}))
						})
					]
				})
			]
		}),
		tasks.loading ? /* @__PURE__ */ jsx("div", {
			className: "flex flex-col gap-2",
			children: [
				0,
				1,
				2
			].map((i) => /* @__PURE__ */ jsx(Skeleton, { className: "h-16" }, i))
		}) : visible.length === 0 ? /* @__PURE__ */ jsx(Card, {
			className: "p-4",
			children: /* @__PURE__ */ jsx(EmptyState, {
				illustration: /* @__PURE__ */ jsx(Sunrise, {}),
				title: filtered ? t("tasks.empty.filtered") : t(`tasks.empty.${tab}`),
				hint: filtered ? void 0 : t("tasks.empty.hint")
			})
		}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("p", {
			className: "mb-2 text-sm text-ink-2",
			"aria-live": "polite",
			children: t("tasks.count", { n: visible.length })
		}), /* @__PURE__ */ jsx("ul", {
			className: "flex flex-col gap-2",
			children: visible.map((task) => /* @__PURE__ */ jsx(TaskItem, {
				task,
				today,
				locale,
				t,
				category: refs.catById.get(task.category),
				project: refs.projectById.get(task.project),
				subCount: subCounts.get(task.id),
				onToggle: (d) => void actions.toggle(task, d),
				onEdit: () => actions.edit(task),
				onDuplicate: () => void actions.duplicate(task),
				onPostpone: (m) => actions.postpone(task, m),
				onDelete: () => actions.remove(task)
			}, task.id))
		})] }),
		actions.elements
	] });
}
// src/pages/taches/index.astro
var taches_exports = /* @__PURE__ */ __exportAll({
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
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("nav.tasks") }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "TasksApp", TasksApp, {
		"client:load": true,
		"locale": locale,
		"today": today,
		"client:component-hydration": "load",
		"client:component-path": "@/components/tasks/TasksApp",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/taches/index.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/taches/index.astro";
var $$url = "/taches";
// \0virtual:astro:page:src/pages/taches/index@_@astro
var page = () => taches_exports;
export { page };
