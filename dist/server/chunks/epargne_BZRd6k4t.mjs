import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { D as Input, E as ConfirmDialog, N as Modal, T as ColorPicker, b as fmtDay, c as useAction, f as useList, j as TextArea, m as deleteRecord, p as createRecord, r as MoneyInput, t as $$AppLayout, v as updateRecord } from "./AppLayout_r26O4WEH.mjs";
import { t as $$FinanceTabs } from "./FinanceTabs_BOz8p1oh.mjs";
import { a as Progress, c as Button, n as Card, r as EmptyState, s as Skeleton } from "./primitives_BSQXiSbs.mjs";
import { t as Coins$1 } from "./illustrations_DvKgN9rL.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { G as todayIn, c as parseAmountToCents, i as goalProjection, n as centsToInput } from "./compute_7WKSwjKx.mjs";
import { t as formatCents } from "./money_Ct786AN0.mjs";
import { useEffect, useState } from "react";
import { Minus, Pencil, Plus, Trash2 } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/finance/SavingsApp.tsx
function SavingsApp({ locale, today, currency }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const goals = useList("savings_goals", { sort: "target_date,name" });
	const contribs = useList("savings_contributions", { sort: "-date" });
	const [form, setForm] = useState(null);
	const [contrib, setContrib] = useState(null);
	const [deleting, setDeleting] = useState(null);
	useEffect(() => {
		if (new URLSearchParams(location.search).has("nouveau")) setForm("new");
	}, []);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center justify-between gap-2",
			children: [/* @__PURE__ */ jsx("p", {
				className: "max-w-2xl text-sm text-ink-2",
				children: t("finance.savings.notAuto")
			}), /* @__PURE__ */ jsx(Button, {
				icon: /* @__PURE__ */ jsx(Plus, {
					className: "size-4",
					"aria-hidden": true
				}),
				onClick: () => setForm("new"),
				children: t("finance.savings.new")
			})]
		}),
		goals.loading ? /* @__PURE__ */ jsx(Skeleton, { className: "h-48" }) : goals.items.length === 0 ? /* @__PURE__ */ jsx(Card, {
			className: "p-4",
			children: /* @__PURE__ */ jsx(EmptyState, {
				illustration: /* @__PURE__ */ jsx(Coins$1, {}),
				title: t("finance.savings.empty"),
				hint: t("finance.savings.emptyHint"),
				action: /* @__PURE__ */ jsx(Button, {
					onClick: () => setForm("new"),
					children: t("finance.savings.new")
				})
			})
		}) : /* @__PURE__ */ jsx("div", {
			className: "grid gap-4 md:grid-cols-2",
			children: goals.items.map((g) => {
				const list = contribs.items.filter((c) => c.goal === g.id);
				const p = goalProjection(g.target_cents, g.target_date, list, today);
				const money = (c) => formatCents(c, g.currency, locale);
				return /* @__PURE__ */ jsxs(Card, {
					className: "p-5",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "mb-3 flex items-start gap-3",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "mt-1 size-3 rounded-full",
									style: { background: g.color || "#D9A47F" },
									"aria-hidden": true
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ jsx("h2", {
										className: "font-display text-lg font-semibold",
										children: g.name
									}), g.target_date && /* @__PURE__ */ jsxs("p", {
										className: "text-xs text-ink-2",
										children: [
											t("finance.savings.targetDate"),
											" : ",
											fmtDay(g.target_date, locale, "medium")
										]
									})]
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setForm(g),
									className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
									"aria-label": `${t("actions.edit")} · ${g.name}`,
									children: /* @__PURE__ */ jsx(Pencil, {
										className: "size-4",
										"aria-hidden": true
									})
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setDeleting(g),
									className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
									"aria-label": `${t("actions.delete")} · ${g.name}`,
									children: /* @__PURE__ */ jsx(Trash2, {
										className: "size-4",
										"aria-hidden": true
									})
								})
							]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "mb-1 flex justify-between text-sm",
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-semibold tabular-nums",
								children: money(p.savedCents)
							}), /* @__PURE__ */ jsxs("span", {
								className: "text-ink-2 tabular-nums",
								children: ["/ ", money(g.target_cents)]
							})]
						}),
						/* @__PURE__ */ jsx(Progress, {
							value: p.pct,
							label: g.name,
							color: g.color || void 0
						}),
						/* @__PURE__ */ jsxs("dl", {
							className: "mt-4 grid grid-cols-2 gap-2 text-sm",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "rounded-xl bg-white/55 px-3 py-2",
									children: [/* @__PURE__ */ jsx("dt", {
										className: "text-xs text-ink-2",
										children: t("finance.savings.remaining")
									}), /* @__PURE__ */ jsx("dd", {
										className: "font-semibold tabular-nums",
										children: money(p.remainingCents)
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "rounded-xl bg-white/55 px-3 py-2",
									children: [/* @__PURE__ */ jsx("dt", {
										className: "text-xs text-ink-2",
										children: t("finance.savings.monthly")
									}), /* @__PURE__ */ jsx("dd", {
										className: "font-semibold tabular-nums",
										children: p.monthlyNeededCents !== null ? money(p.monthlyNeededCents) : "—"
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "col-span-2 rounded-xl bg-white/55 px-3 py-2",
									children: [/* @__PURE__ */ jsx("dt", {
										className: "text-xs text-ink-2",
										children: t("finance.savings.estimated")
									}), /* @__PURE__ */ jsx("dd", {
										className: "font-semibold",
										children: p.remainingCents === 0 ? t("finance.savings.reached") : p.estimatedDate ? fmtDay(p.estimatedDate, locale, "medium") : /* @__PURE__ */ jsx("span", {
											className: "font-normal text-ink-2",
											children: t("finance.savings.noEstimate")
										})
									})]
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-4 flex gap-2",
							children: [/* @__PURE__ */ jsx(Button, {
								size: "sm",
								icon: /* @__PURE__ */ jsx(Plus, {
									className: "size-4",
									"aria-hidden": true
								}),
								onClick: () => setContrib({
									goal: g,
									withdraw: false
								}),
								children: t("finance.savings.addContribution")
							}), /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "secondary",
								icon: /* @__PURE__ */ jsx(Minus, {
									className: "size-4",
									"aria-hidden": true
								}),
								onClick: () => setContrib({
									goal: g,
									withdraw: true
								}),
								children: t("finance.savings.withdraw")
							})]
						}),
						list.length > 0 && /* @__PURE__ */ jsxs("details", {
							className: "mt-3 text-sm",
							children: [/* @__PURE__ */ jsxs("summary", {
								className: "cursor-pointer text-ink-2",
								children: [
									t("finance.savings.contributions"),
									" (",
									list.length,
									")"
								]
							}), /* @__PURE__ */ jsx("ul", {
								className: "mt-2 flex flex-col gap-1",
								children: list.map((c) => /* @__PURE__ */ jsxs("li", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ jsxs("span", {
											className: "flex-1 text-ink-2",
											children: [fmtDay(c.date, locale, "short"), c.note && ` · ${c.note}`]
										}),
										/* @__PURE__ */ jsxs("span", {
											className: "tabular-nums",
											children: [c.amount_cents > 0 ? "+" : "−", money(Math.abs(c.amount_cents))]
										}),
										/* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => void run(() => deleteRecord("savings_contributions", c.id), "feedback.deleted"),
											className: "grid size-7 place-items-center rounded-full hover:bg-ink/5",
											"aria-label": t("actions.delete"),
											children: /* @__PURE__ */ jsx(Trash2, {
												className: "size-3.5",
												"aria-hidden": true
											})
										})
									]
								}, c.id))
							})]
						})
					]
				}, g.id);
			})
		}),
		/* @__PURE__ */ jsx(Modal, {
			open: !!form,
			onClose: () => setForm(null),
			title: form && form !== "new" ? t("finance.savings.edit") : t("finance.savings.new"),
			closeLabel: t("actions.close"),
			children: form && /* @__PURE__ */ jsx(GoalForm, {
				locale,
				goal: form === "new" ? null : form,
				currency,
				today,
				onDone: () => setForm(null)
			}, form === "new" ? "new" : form.id)
		}),
		/* @__PURE__ */ jsx(Modal, {
			open: !!contrib,
			onClose: () => setContrib(null),
			title: contrib?.withdraw ? t("finance.savings.withdraw") : t("finance.savings.addContribution"),
			closeLabel: t("actions.close"),
			children: contrib && /* @__PURE__ */ jsx(ContributionForm, {
				locale,
				goal: contrib.goal,
				withdraw: contrib.withdraw,
				today,
				onDone: () => setContrib(null)
			})
		}),
		/* @__PURE__ */ jsx(ConfirmDialog, {
			open: !!deleting,
			title: t("confirmDelete.title"),
			message: deleting ? t("confirmDelete.message", { name: deleting.name }) : "",
			confirmLabel: t("actions.delete"),
			cancelLabel: t("actions.cancel"),
			closeLabel: t("actions.close"),
			onClose: () => setDeleting(null),
			onConfirm: async () => {
				if (deleting) await run(() => deleteRecord("savings_goals", deleting.id), "feedback.deleted");
				setDeleting(null);
			}
		})
	] });
}
function GoalForm({ locale, goal, currency, today, onDone }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const [name, setName] = useState(goal?.name ?? "");
	const [target, setTarget] = useState(goal ? centsToInput(goal.target_cents) : "");
	const [date, setDate] = useState(goal?.target_date ?? "");
	const [initial, setInitial] = useState("");
	const [notes, setNotes] = useState(goal?.notes ?? "");
	const [color, setColor] = useState(goal?.color || "#D9A47F");
	const [err, setErr] = useState("");
	async function submit(e) {
		e.preventDefault();
		const cents = parseAmountToCents(target);
		const init = initial.trim() ? parseAmountToCents(initial) : 0;
		if (!name.trim() || !cents || init === null) return setErr(t("finance.invalidAmount"));
		const data = {
			name: name.trim(),
			target_cents: cents,
			target_date: date,
			notes,
			color,
			currency: goal?.currency ?? currency
		};
		if (await run(async () => {
			const g = goal ? await updateRecord("savings_goals", goal.id, data) : await createRecord("savings_goals", {
				...data,
				archived: false
			});
			if (!goal && init > 0) await createRecord("savings_contributions", {
				goal: g.id,
				amount_cents: init,
				date: today,
				note: ""
			});
			return g;
		}, "feedback.saved")) onDone();
	}
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: submit,
		className: "flex flex-col gap-4",
		noValidate: true,
		children: [
			/* @__PURE__ */ jsx(Input, {
				label: t("fields.name"),
				value: name,
				onChange: (e) => setName(e.target.value),
				maxLength: 80,
				required: true,
				autoFocus: true
			}),
			/* @__PURE__ */ jsx(MoneyInput, {
				label: t("finance.savings.target"),
				value: target,
				onChange: setTarget,
				currency: goal?.currency ?? currency,
				required: true,
				error: err || void 0
			}),
			/* @__PURE__ */ jsx(Input, {
				label: t("finance.savings.targetDate"),
				optional: t("fields.optional"),
				type: "date",
				value: date,
				min: today,
				onChange: (e) => setDate(e.target.value)
			}),
			!goal && /* @__PURE__ */ jsx(MoneyInput, {
				label: t("finance.savings.initial"),
				value: initial,
				onChange: setInitial,
				currency
			}),
			/* @__PURE__ */ jsx(ColorPicker, {
				label: t("fields.color"),
				value: color,
				onChange: setColor
			}),
			/* @__PURE__ */ jsx(TextArea, {
				label: t("fields.notes"),
				value: notes,
				onChange: (e) => setNotes(e.target.value)
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ jsx(Button, {
					variant: "secondary",
					onClick: onDone,
					children: t("actions.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					type: "submit",
					children: goal ? t("actions.save") : t("actions.create")
				})]
			})
		]
	});
}
function ContributionForm({ locale, goal, withdraw, today, onDone }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const [amount, setAmount] = useState("");
	const [date, setDate] = useState(today);
	const [note, setNote] = useState("");
	const [err, setErr] = useState("");
	async function submit(e) {
		e.preventDefault();
		const cents = parseAmountToCents(amount);
		if (!cents) return setErr(t("finance.invalidAmount"));
		if (await run(() => createRecord("savings_contributions", {
			goal: goal.id,
			amount_cents: withdraw ? -cents : cents,
			date,
			note: note.trim()
		}), "feedback.saved")) onDone();
	}
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: submit,
		className: "flex flex-col gap-4",
		noValidate: true,
		children: [
			/* @__PURE__ */ jsx(MoneyInput, {
				label: t("finance.amount"),
				value: amount,
				onChange: setAmount,
				currency: goal.currency,
				required: true,
				error: err || void 0
			}),
			/* @__PURE__ */ jsx(Input, {
				label: t("fields.date"),
				type: "date",
				value: date,
				onChange: (e) => setDate(e.target.value),
				required: true
			}),
			/* @__PURE__ */ jsx(Input, {
				label: t("fields.notes"),
				optional: t("fields.optional"),
				value: note,
				maxLength: 200,
				onChange: (e) => setNote(e.target.value)
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ jsx(Button, {
					variant: "secondary",
					onClick: onDone,
					children: t("actions.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					type: "submit",
					children: t("actions.save")
				})]
			})
		]
	});
}
// src/pages/finances/epargne.astro
var epargne_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Epargne,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Epargne = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Epargne;
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	const today = todayIn(Astro.locals.timezone);
	const currency = Astro.locals.settings?.currency ?? "EUR";
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("finance.savings.title") }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h1 class="mb-4 text-3xl font-semibold sm:text-4xl">${t("finance.savings.title")}</h1>${renderComponent($$result, "FinanceTabs", $$FinanceTabs, {})}${renderComponent($$result, "SavingsApp", SavingsApp, {
		"client:load": true,
		"locale": locale,
		"today": today,
		"currency": currency,
		"client:component-hydration": "load",
		"client:component-path": "@/components/finance/SavingsApp",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/finances/epargne.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/finances/epargne.astro";
var $$url = "/finances/epargne";
// \0virtual:astro:page:src/pages/finances/epargne@_@astro
var page = () => epargne_exports;
export { page };
