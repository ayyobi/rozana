import { D as Input, E as ConfirmDialog, N as Modal, c as useAction, m as deleteRecord, p as createRecord, s as TaskForm, v as updateRecord } from "./AppLayout_r26O4WEH.mjs";
import { c as Button } from "./primitives_BSQXiSbs.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { D as nextOccurrence, F as diffDays, N as addDays, O as refDay, S as duplicateData, k as shiftTaskDates } from "./compute_7WKSwjKx.mjs";
import { useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/tasks/useTaskActions.tsx
/** Actions communes sur les tâches (liste, calendrier, projets, dashboard). */
function useTaskActions(locale, today) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const [editing, setEditing] = useState(null);
	const [creating, setCreating] = useState(null);
	const [deleting, setDeleting] = useState(null);
	const [postponing, setPostponing] = useState(null);
	const [pickDate, setPickDate] = useState("");
	async function toggle(task, done) {
		await run(async () => {
			await updateRecord("tasks", task.id, {
				status: done ? "done" : "todo",
				completed_at: done ? (/* @__PURE__ */ new Date()).toISOString() : ""
			});
			if (done) {
				const next = nextOccurrence(task);
				if (next) await createRecord("tasks", next);
			}
		}, done ? "feedback.completed" : "feedback.reopened");
	}
	async function postponeTo(task, target) {
		const base = refDay(task) || today;
		const delta = diffDays(target, base);
		const data = refDay(task) ? shiftTaskDates(task, delta) : { start_date: target };
		await run(() => updateRecord("tasks", task.id, data), "feedback.postponed");
	}
	function postpone(task, mode) {
		const base = refDay(task) && refDay(task) > today ? refDay(task) : today;
		if (mode === "tomorrow") return void postponeTo(task, addDays(base, 1));
		if (mode === "nextWeek") return void postponeTo(task, addDays(base, 7));
		setPickDate(addDays(today, 1));
		setPostponing(task);
	}
	const duplicate = (task) => run(() => createRecord("tasks", duplicateData(task, {
		fr: "(copie)",
		fa: "(کپی)",
		en: "(copy)"
	}[locale])), "feedback.duplicated");
	return {
		t,
		toggle,
		postpone,
		postponeTo,
		duplicate,
		edit: setEditing,
		create: (defaults = {}) => setCreating(defaults),
		remove: setDeleting,
		elements: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			/* @__PURE__ */ jsx(Modal, {
				open: !!editing || !!creating,
				onClose: () => {
					setEditing(null);
					setCreating(null);
				},
				title: editing ? t("tasks.edit") : t("tasks.new"),
				closeLabel: t("actions.close"),
				children: (editing || creating) && /* @__PURE__ */ jsx(TaskForm, {
					locale,
					task: editing,
					defaults: creating ?? void 0,
					onDone: () => {
						setEditing(null);
						setCreating(null);
					}
				}, editing?.id ?? "new")
			}),
			/* @__PURE__ */ jsx(ConfirmDialog, {
				open: !!deleting,
				title: t("confirmDelete.title"),
				message: deleting ? `${t("confirmDelete.message", { name: deleting.title })} ${t("confirmDelete.taskSubs")}` : "",
				confirmLabel: t("actions.delete"),
				cancelLabel: t("actions.cancel"),
				closeLabel: t("actions.close"),
				onClose: () => setDeleting(null),
				onConfirm: async () => {
					if (deleting) await run(() => deleteRecord("tasks", deleting.id), "feedback.deleted");
					setDeleting(null);
				}
			}),
			/* @__PURE__ */ jsx(Modal, {
				open: !!postponing,
				onClose: () => setPostponing(null),
				title: t("actions.postpone"),
				closeLabel: t("actions.close"),
				children: /* @__PURE__ */ jsxs("form", {
					className: "flex flex-col gap-4",
					onSubmit: async (e) => {
						e.preventDefault();
						if (postponing && pickDate) await postponeTo(postponing, pickDate);
						setPostponing(null);
					},
					children: [/* @__PURE__ */ jsx(Input, {
						label: t("fields.date"),
						type: "date",
						value: pickDate,
						onChange: (e) => setPickDate(e.target.value),
						required: true
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex justify-end gap-2",
						children: [/* @__PURE__ */ jsx(Button, {
							variant: "secondary",
							onClick: () => setPostponing(null),
							children: t("actions.cancel")
						}), /* @__PURE__ */ jsx(Button, {
							type: "submit",
							children: t("actions.confirm")
						})]
					})]
				})
			})
		] })
	};
}
export { useTaskActions as t };
