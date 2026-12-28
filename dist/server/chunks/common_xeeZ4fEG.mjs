import { c as Button } from "./primitives_BSQXiSbs.mjs";
import { A as Select, D as Input, M as Toggle, T as ColorPicker, c as useAction, m as deleteRecord, p as createRecord, r as MoneyInput, v as updateRecord } from "./AppLayout_r26O4WEH.mjs";
import { c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { c as parseAmountToCents, n as centsToInput, u as recordedBalance } from "./compute_7WKSwjKx.mjs";
import { t as formatCents } from "./money_Ct786AN0.mjs";
import { useState } from "react";
import { Archive, Pencil, Plus, Trash2 } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/finance/common.tsx
/** Confirme une échéance : crée (ou confirme) la transaction réelle, sans doublon. */
async function confirmDue(u, recurring, defaultAccount, currency) {
	if (u.transactionId) {
		await updateRecord("transactions", u.transactionId, { status: "confirmed" });
		return;
	}
	const r = recurring.find((x) => x.id === u.recurringId);
	await createRecord("transactions", {
		type: u.type,
		amount_cents: u.amountCents,
		currency: r?.currency || currency,
		category: r?.category ?? "",
		account: r?.account || defaultAccount,
		date: u.date,
		description: u.label,
		status: "confirmed",
		recurring: u.recurringId ?? "",
		due_key: u.recurringId ? u.date : ""
	});
}
function AccountsManager({ locale, accounts, txs, today, currency }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const [editing, setEditing] = useState(null);
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-3",
		children: [/* @__PURE__ */ jsx("ul", {
			className: "flex flex-col gap-2",
			children: accounts.map((a) => /* @__PURE__ */ jsxs("li", {
				className: "flex items-center gap-3 rounded-2xl bg-white/60 px-3 py-2.5",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ jsxs("p", {
							className: "font-medium",
							children: [a.name, a.archived && " · 🗄"]
						}), /* @__PURE__ */ jsxs("p", {
							className: "text-xs text-ink-2",
							children: [
								t(`finance.accounts.types.${a.type}`),
								" · ",
								a.currency
							]
						})]
					}),
					/* @__PURE__ */ jsx("span", {
						className: "font-semibold tabular-nums",
						children: formatCents(recordedBalance([a], txs, today, a.id), a.currency, locale)
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setEditing(a),
						className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
						"aria-label": `${t("actions.edit")} · ${a.name}`,
						children: /* @__PURE__ */ jsx(Pencil, {
							className: "size-4",
							"aria-hidden": true
						})
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => void run(() => updateRecord("finance_accounts", a.id, { archived: !a.archived }), "feedback.saved"),
						className: "grid size-9 place-items-center rounded-full hover:bg-ink/5",
						"aria-label": `${t("finance.accounts.archive")} · ${a.name}`,
						children: /* @__PURE__ */ jsx(Archive, {
							className: "size-4",
							"aria-hidden": true
						})
					})
				]
			}, a.id))
		}), editing ? /* @__PURE__ */ jsx(AccountForm, {
			t,
			account: editing === "new" ? null : editing,
			currency,
			onDone: () => setEditing(null)
		}) : /* @__PURE__ */ jsx(Button, {
			variant: "secondary",
			icon: /* @__PURE__ */ jsx(Plus, {
				className: "size-4",
				"aria-hidden": true
			}),
			onClick: () => setEditing("new"),
			children: t("finance.accounts.new")
		})]
	});
}
function AccountForm({ t, account, currency, onDone }) {
	const run = useAction(t);
	const [name, setName] = useState(account?.name ?? "");
	const [type, setType] = useState(account?.type ?? "checking");
	const [cur, setCur] = useState(account?.currency ?? currency);
	const [opening, setOpening] = useState(account ? centsToInput(account.opening_balance_cents) : "");
	const [err, setErr] = useState("");
	async function submit(e) {
		e.preventDefault();
		const neg = opening.trim().startsWith("-");
		const cents = opening.trim() ? parseAmountToCents(opening.replace("-", "")) : 0;
		if (!name.trim() || cents === null || !/^[A-Z]{3}$/.test(cur)) return setErr(t("errors.validation"));
		const data = {
			name: name.trim(),
			type,
			currency: cur,
			opening_balance_cents: neg ? -cents : cents
		};
		if (await run(() => account ? updateRecord("finance_accounts", account.id, data) : createRecord("finance_accounts", {
			...data,
			archived: false
		}), "feedback.saved")) onDone();
	}
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: submit,
		className: "grid grid-cols-2 gap-3 rounded-2xl border border-line p-3",
		children: [
			/* @__PURE__ */ jsx(Input, {
				className: "col-span-2",
				label: t("finance.accounts.name"),
				value: name,
				onChange: (e) => setName(e.target.value),
				required: true,
				maxLength: 60,
				error: err || void 0
			}),
			/* @__PURE__ */ jsx(Select, {
				label: t("finance.type"),
				value: type,
				onChange: (e) => setType(e.target.value),
				options: [
					"checking",
					"savings",
					"cash",
					"other"
				].map((v) => ({
					value: v,
					label: t(`finance.accounts.types.${v}`)
				}))
			}),
			/* @__PURE__ */ jsx(Input, {
				label: t("finance.currency"),
				value: cur,
				maxLength: 3,
				dir: "ltr",
				onChange: (e) => setCur(e.target.value.toUpperCase())
			}),
			/* @__PURE__ */ jsx("div", {
				className: "col-span-2",
				children: /* @__PURE__ */ jsx(MoneyInput, {
					label: t("finance.accounts.opening"),
					value: opening,
					onChange: setOpening,
					currency: cur
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "col-span-2 flex justify-end gap-2",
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
function FinanceCategoriesManager({ locale, categories }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const [name, setName] = useState("");
	const [kind, setKind] = useState("expense");
	const [icon, setIcon] = useState("•");
	const [color, setColor] = useState("#D5CFC6");
	const [essential, setEssential] = useState(false);
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-3",
		children: [/* @__PURE__ */ jsx("ul", {
			className: "flex flex-col gap-1.5",
			children: categories.map((c) => /* @__PURE__ */ jsxs("li", {
				className: "flex items-center gap-2 rounded-xl bg-white/60 px-3 py-2 text-sm",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "grid size-7 place-items-center rounded-lg",
						style: { background: c.color || "#eee" },
						"aria-hidden": true,
						children: c.icon
					}),
					/* @__PURE__ */ jsx("span", {
						className: "flex-1",
						children: c.name
					}),
					/* @__PURE__ */ jsx("span", {
						className: "text-xs text-ink-2",
						children: t(`finance.${c.kind}`)
					}),
					c.kind === "expense" && /* @__PURE__ */ jsxs("label", {
						className: "flex items-center gap-1 text-xs",
						children: [/* @__PURE__ */ jsx("input", {
							type: "checkbox",
							checked: c.essential,
							onChange: (e) => void run(() => updateRecord("finance_categories", c.id, { essential: e.target.checked })),
							className: "accent-[var(--color-coral-strong)]"
						}), t("finance.categories.essential")]
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => void run(() => deleteRecord("finance_categories", c.id), "feedback.deleted"),
						className: "grid size-8 place-items-center rounded-full hover:bg-ink/5",
						"aria-label": `${t("actions.delete")} · ${c.name}`,
						children: /* @__PURE__ */ jsx(Trash2, {
							className: "size-3.5",
							"aria-hidden": true
						})
					})
				]
			}, c.id))
		}), /* @__PURE__ */ jsxs("form", {
			onSubmit: async (e) => {
				e.preventDefault();
				if (!name.trim()) return;
				if (await run(() => createRecord("finance_categories", {
					name: name.trim(),
					kind,
					icon,
					color,
					essential: kind === "expense" && essential,
					sort: categories.length
				}), "feedback.created")) setName("");
			},
			className: "flex flex-col gap-3 rounded-2xl border border-line p-3",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-[4rem_1fr] gap-2",
					children: [/* @__PURE__ */ jsx(Input, {
						label: t("fields.icon"),
						value: icon,
						maxLength: 4,
						onChange: (e) => setIcon(e.target.value)
					}), /* @__PURE__ */ jsx(Input, {
						label: t("fields.name"),
						value: name,
						maxLength: 60,
						onChange: (e) => setName(e.target.value)
					})]
				}),
				/* @__PURE__ */ jsx(Select, {
					label: t("finance.type"),
					value: kind,
					onChange: (e) => setKind(e.target.value),
					options: [{
						value: "expense",
						label: t("finance.expense")
					}, {
						value: "income",
						label: t("finance.income")
					}]
				}),
				kind === "expense" && /* @__PURE__ */ jsx(Toggle, {
					label: t("finance.categories.essential"),
					hint: t("finance.categories.essentialHint"),
					checked: essential,
					onChange: setEssential
				}),
				/* @__PURE__ */ jsx(ColorPicker, {
					label: t("fields.color"),
					value: color,
					onChange: setColor
				}),
				/* @__PURE__ */ jsx(Button, {
					type: "submit",
					variant: "secondary",
					icon: /* @__PURE__ */ jsx(Plus, {
						className: "size-4",
						"aria-hidden": true
					}),
					children: t("finance.categories.new")
				})
			]
		})]
	});
}
export { FinanceCategoriesManager as n, confirmDue as r, AccountsManager as t };
