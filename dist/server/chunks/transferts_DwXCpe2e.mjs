import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate, k as maybeRenderHead } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { A as Select, D as Input, E as ConfirmDialog, N as Modal, b as fmtDay, c as useAction, f as useList, j as TextArea, k as Segmented, m as deleteRecord, p as createRecord, r as MoneyInput, t as $$AppLayout, u as useFinanceRefs, v as updateRecord, x as fmtMonth } from "./AppLayout_r26O4WEH.mjs";
import { t as $$FinanceTabs } from "./FinanceTabs_BOz8p1oh.mjs";
import { c as Button, n as Card, r as EmptyState, s as Skeleton, t as Badge } from "./primitives_BSQXiSbs.mjs";
import { t as Coins$1 } from "./illustrations_DvKgN9rL.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { G as todayIn, c as parseAmountToCents, m as sumCents, n as centsToInput } from "./compute_7WKSwjKx.mjs";
import { t as formatCents } from "./money_Ct786AN0.mjs";
import { useMemo, useState } from "react";
import { Link2, Pencil, Plus, Trash2 } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/finance/TransfersApp.tsx
var TONE = {
	planned: "apricot",
	sent: "peach",
	received: "sage",
	cancelled: "neutral"
};
function TransfersApp({ locale, today, currency }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const refs = useFinanceRefs();
	const transfers = useList("money_transfers", { sort: "-date" });
	const [group, setGroup] = useState("month");
	const [form, setForm] = useState(null);
	const [deleting, setDeleting] = useState(null);
	const groups = useMemo(() => {
		const m = /* @__PURE__ */ new Map();
		for (const x of transfers.items) {
			const k = group === "month" ? x.date.slice(0, 7) : x.date.slice(0, 4);
			m.set(k, [...m.get(k) ?? [], x]);
		}
		return [...m.entries()];
	}, [transfers.items, group]);
	/** Crée UNE fois la dépense liée (pas de double comptage). */
	async function linkExpense(x) {
		if (x.transaction) return;
		await run(async () => {
			const tx = await createRecord("transactions", {
				type: "expense",
				amount_cents: x.amount_cents + (x.fee_cents || 0),
				currency: x.currency,
				date: x.date,
				description: `→ ${x.recipient}`,
				status: "confirmed",
				account: refs.accounts[0]?.id ?? "",
				transfer: x.id,
				category: refs.categories.find((c) => c.kind === "expense" && /famil|خانواده/i.test(c.name))?.id ?? ""
			});
			await updateRecord("money_transfers", x.id, { transaction: tx.id });
		}, "finance.transfers.linked");
	}
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "max-w-2xl text-sm text-ink-2",
				children: [/* @__PURE__ */ jsx("p", { children: t("finance.transfers.onlyTracking") }), /* @__PURE__ */ jsx("p", { children: t("finance.transfers.noDouble") })]
			}), /* @__PURE__ */ jsx(Button, {
				icon: /* @__PURE__ */ jsx(Plus, {
					className: "size-4",
					"aria-hidden": true
				}),
				onClick: () => setForm("new"),
				children: t("finance.transfers.new")
			})]
		}),
		transfers.loading ? /* @__PURE__ */ jsx(Skeleton, { className: "h-48" }) : transfers.items.length === 0 ? /* @__PURE__ */ jsx(Card, {
			className: "p-4",
			children: /* @__PURE__ */ jsx(EmptyState, {
				illustration: /* @__PURE__ */ jsx(Coins$1, {}),
				title: t("finance.transfers.empty"),
				hint: t("finance.transfers.emptyHint"),
				action: /* @__PURE__ */ jsx(Button, {
					onClick: () => setForm("new"),
					children: t("finance.transfers.new")
				})
			})
		}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
			className: "mb-4",
			children: /* @__PURE__ */ jsx(Segmented, {
				label: t("finance.transfers.title"),
				value: group,
				onChange: setGroup,
				options: [{
					value: "month",
					label: t("finance.transfers.byMonth")
				}, {
					value: "year",
					label: t("finance.transfers.byYear")
				}]
			})
		}), /* @__PURE__ */ jsx("div", {
			className: "flex flex-col gap-5",
			children: groups.map(([k, list]) => {
				const active = list.filter((x) => x.status !== "cancelled");
				const byCur = /* @__PURE__ */ new Map();
				for (const x of active) {
					const c = byCur.get(x.currency) ?? {
						sent: 0,
						fees: 0
					};
					byCur.set(x.currency, {
						sent: sumCents([c.sent, x.amount_cents]),
						fees: sumCents([c.fees, x.fee_cents || 0])
					});
				}
				return /* @__PURE__ */ jsxs("section", {
					"aria-label": k,
					children: [/* @__PURE__ */ jsxs("div", {
						className: "mb-2 flex flex-wrap items-baseline justify-between gap-2",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-display text-lg font-semibold",
							children: group === "month" ? fmtMonth(`${k}-01`, locale) : k
						}), /* @__PURE__ */ jsx("p", {
							className: "text-sm text-ink-2",
							children: [...byCur.entries()].map(([cur, v]) => `${t("finance.transfers.total")} ${formatCents(v.sent, cur, locale)} · ${t("finance.transfers.totalFees")} ${formatCents(v.fees, cur, locale)}`).join(" — ")
						})]
					}), /* @__PURE__ */ jsx(Card, {
						className: "divide-y divide-line/60 p-0",
						children: list.map((x) => /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center gap-3 px-4 py-3",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ jsxs("p", {
										className: "flex items-center gap-2 font-medium",
										children: [x.recipient, /* @__PURE__ */ jsx(Badge, {
											tone: TONE[x.status],
											children: t(`finance.transfers.status.${x.status}`)
										})]
									}), /* @__PURE__ */ jsxs("p", {
										className: "text-xs text-ink-2",
										children: [
											fmtDay(x.date, locale, "medium"),
											x.fee_cents > 0 && ` · ${t("finance.transfers.fee")} ${formatCents(x.fee_cents, x.currency, locale)}`,
											x.rate && ` · ${t("finance.transfers.rate")} ${x.rate}`,
											x.received_cents > 0 && x.received_currency && ` · ${t("finance.transfers.received")} ${formatCents(x.received_cents, x.received_currency, locale)}`
										]
									})]
								}),
								/* @__PURE__ */ jsx("span", {
									className: "font-semibold tabular-nums",
									children: formatCents(x.amount_cents, x.currency, locale)
								}),
								x.transaction ? /* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center gap-1 text-xs text-sage-strong",
									children: [/* @__PURE__ */ jsx(Link2, {
										className: "size-3.5",
										"aria-hidden": true
									}), t("finance.transfers.linked")]
								}) : x.status === "sent" || x.status === "received" ? /* @__PURE__ */ jsx(Button, {
									size: "sm",
									variant: "secondary",
									onClick: () => void linkExpense(x),
									children: t("finance.transfers.linkExpense")
								}) : null,
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setForm(x),
									className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
									"aria-label": `${t("actions.edit")} · ${x.recipient}`,
									children: /* @__PURE__ */ jsx(Pencil, {
										className: "size-4",
										"aria-hidden": true
									})
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setDeleting(x),
									className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
									"aria-label": `${t("actions.delete")} · ${x.recipient}`,
									children: /* @__PURE__ */ jsx(Trash2, {
										className: "size-4",
										"aria-hidden": true
									})
								})
							]
						}, x.id))
					})]
				}, k);
			})
		})] }),
		/* @__PURE__ */ jsx(Modal, {
			open: !!form,
			onClose: () => setForm(null),
			title: form && form !== "new" ? t("finance.transfers.edit") : t("finance.transfers.new"),
			closeLabel: t("actions.close"),
			children: form && /* @__PURE__ */ jsx(TransferForm, {
				locale,
				tr: form === "new" ? null : form,
				currency,
				today,
				onDone: () => setForm(null)
			}, form === "new" ? "new" : form.id)
		}),
		/* @__PURE__ */ jsx(ConfirmDialog, {
			open: !!deleting,
			title: t("confirmDelete.title"),
			message: deleting ? t("confirmDelete.message", { name: deleting.recipient }) : "",
			confirmLabel: t("actions.delete"),
			cancelLabel: t("actions.cancel"),
			closeLabel: t("actions.close"),
			onClose: () => setDeleting(null),
			onConfirm: async () => {
				if (deleting) await run(async () => {
					if (deleting.transaction) await deleteRecord("transactions", deleting.transaction).catch(() => void 0);
					await deleteRecord("money_transfers", deleting.id);
				}, "feedback.deleted");
				setDeleting(null);
			}
		})
	] });
}
function TransferForm({ locale, tr, currency, today, onDone }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const [recipient, setRecipient] = useState(tr?.recipient ?? "");
	const [amount, setAmount] = useState(tr ? centsToInput(tr.amount_cents) : "");
	const [cur, setCur] = useState(tr?.currency ?? currency);
	const [fee, setFee] = useState(tr?.fee_cents ? centsToInput(tr.fee_cents) : "");
	const [rate, setRate] = useState(tr?.rate ?? "");
	const [received, setReceived] = useState(tr?.received_cents ? centsToInput(tr.received_cents) : "");
	const [recCur, setRecCur] = useState(tr?.received_currency ?? "");
	const [date, setDate] = useState(tr?.date ?? today);
	const [status, setStatus] = useState(tr?.status ?? "planned");
	const [notes, setNotes] = useState(tr?.notes ?? "");
	const [err, setErr] = useState("");
	async function submit(e) {
		e.preventDefault();
		const cents = parseAmountToCents(amount);
		const feeC = fee.trim() ? parseAmountToCents(fee) : 0;
		const recC = received.trim() ? parseAmountToCents(received) : 0;
		const rateOk = !rate.trim() || /^\d+(\.\d+)?$/.test(rate.replace(",", ".").trim());
		if (!recipient.trim() || !cents || feeC === null || recC === null || !rateOk || !/^[A-Z]{3}$/.test(cur) || recCur && !/^[A-Z]{3}$/.test(recCur)) return setErr(t("errors.validation"));
		const data = {
			recipient: recipient.trim(),
			amount_cents: cents,
			currency: cur,
			fee_cents: feeC,
			rate: rate.replace(",", ".").trim(),
			received_cents: recC,
			received_currency: recCur,
			date,
			status,
			notes
		};
		if (await run(() => tr ? updateRecord("money_transfers", tr.id, data) : createRecord("money_transfers", data), "feedback.saved")) onDone();
	}
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: submit,
		className: "flex flex-col gap-4",
		noValidate: true,
		children: [
			/* @__PURE__ */ jsx(Input, {
				label: t("finance.transfers.recipient"),
				value: recipient,
				maxLength: 120,
				onChange: (e) => setRecipient(e.target.value),
				required: true,
				autoFocus: true,
				error: err || void 0
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-[1fr_6rem] gap-3",
				children: [/* @__PURE__ */ jsx(MoneyInput, {
					label: t("finance.transfers.sent"),
					value: amount,
					onChange: setAmount,
					currency: cur,
					required: true
				}), /* @__PURE__ */ jsx(Input, {
					label: t("finance.currency"),
					value: cur,
					maxLength: 3,
					dir: "ltr",
					onChange: (e) => setCur(e.target.value.toUpperCase())
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-3",
				children: [
					/* @__PURE__ */ jsx(MoneyInput, {
						label: t("finance.transfers.fee"),
						value: fee,
						onChange: setFee,
						currency: cur
					}),
					/* @__PURE__ */ jsx(Input, {
						label: t("finance.transfers.rate"),
						optional: t("fields.optional"),
						value: rate,
						dir: "ltr",
						inputMode: "decimal",
						onChange: (e) => setRate(e.target.value)
					}),
					/* @__PURE__ */ jsx(MoneyInput, {
						label: t("finance.transfers.received"),
						value: received,
						onChange: setReceived,
						currency: recCur || "—"
					}),
					/* @__PURE__ */ jsx(Input, {
						label: t("finance.transfers.receivedCurrency"),
						value: recCur,
						maxLength: 3,
						dir: "ltr",
						onChange: (e) => setRecCur(e.target.value.toUpperCase())
					}),
					/* @__PURE__ */ jsx(Input, {
						label: t("fields.date"),
						type: "date",
						value: date,
						onChange: (e) => setDate(e.target.value),
						required: true
					}),
					/* @__PURE__ */ jsx(Select, {
						label: t("fields.status"),
						value: status,
						onChange: (e) => setStatus(e.target.value),
						options: [
							"planned",
							"sent",
							"received",
							"cancelled"
						].map((s) => ({
							value: s,
							label: t(`finance.transfers.status.${s}`)
						}))
					})
				]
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
					children: tr ? t("actions.save") : t("actions.create")
				})]
			})
		]
	});
}
// src/pages/finances/transferts.astro
var transferts_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Transferts,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Transferts = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Transferts;
	const locale = Astro.locals.locale;
	const t = useTranslations(locale);
	const today = todayIn(Astro.locals.timezone);
	const currency = Astro.locals.settings?.currency ?? "EUR";
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("finance.transfers.title") }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h1 class="mb-4 text-3xl font-semibold sm:text-4xl">${t("finance.transfers.title")}</h1>${renderComponent($$result, "FinanceTabs", $$FinanceTabs, {})}${renderComponent($$result, "TransfersApp", TransfersApp, {
		"client:load": true,
		"locale": locale,
		"today": today,
		"currency": currency,
		"client:component-hydration": "load",
		"client:component-path": "@/components/finance/TransfersApp",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/finances/transferts.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/finances/transferts.astro";
var $$url = "/finances/transferts";
// \0virtual:astro:page:src/pages/finances/transferts@_@astro
var page = () => transferts_exports;
export { page };
