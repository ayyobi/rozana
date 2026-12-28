import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { C as renderComponent, O as renderTemplate } from "./sequence__f-J77p-.mjs";
import { t as createComponent } from "./astro-component_Bf647iZ6.mjs";
import { t as createAstro } from "./compiler_Cx7kedZ-.mjs";
import { O as PageHeader, _ as pb, b as fmtDay, c as useAction, f as useList, h as emitChanged, p as createRecord, t as $$AppLayout, v as updateRecord } from "./AppLayout_r26O4WEH.mjs";
import { c as Button, l as buttonClasses, n as Card, s as Skeleton, u as cn } from "./primitives_BSQXiSbs.mjs";
import { a as getDictionary, c as useTranslations } from "./i18n_Dyh3qwZr.mjs";
import { useEffect, useRef, useState } from "react";
import { CalendarPlus, Check, CheckSquare, MessageSquarePlus, Send, Settings, Sparkles, X } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/assistant/AssistantApp.tsx
function AssistantApp({ locale }) {
	const t = useTranslations(locale);
	const run = useAction(t);
	const [status, setStatus] = useState(null);
	const conversations = useList("ai_conversations", {
		sort: "-created",
		filter: "archived = false"
	});
	const [conv, setConv] = useState("");
	const messages = useList("ai_messages", {
		filter: conv ? pb().filter("conversation = {:c}", { c: conv }) : "id = \"\"",
		sort: "created"
	});
	const [input, setInput] = useState("");
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState("");
	const endRef = useRef(null);
	useEffect(() => {
		fetch("/api/ai/chat").then((r) => r.json()).then(setStatus).catch(() => setStatus({
			configured: false,
			enabled: false,
			consent: false,
			financeConsent: false,
			limit: 0
		}));
	}, []);
	useEffect(() => {
		endRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "end"
		});
	}, [messages.items.length, busy]);
	async function send(text) {
		const message = text.trim();
		if (!message || busy) return;
		setBusy(true);
		setError("");
		setInput("");
		try {
			const res = await fetch("/api/ai/chat", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					message,
					...conv ? { conversation: conv } : {}
				})
			});
			const j = await res.json();
			if (j.conversation && j.conversation !== conv) setConv(j.conversation);
			if (!res.ok) {
				const map = {
					not_configured: j.missing?.length ? `${t("assistant.notConfigured")} ${t("assistant.missing", { vars: j.missing.join(", ") })}` : t("assistant.notConfigured"),
					disabled: t("assistant.disabled"),
					no_consent: t("assistant.noConsent"),
					quota: t("assistant.quota", { n: status?.limit ?? 0 }),
					bad_key: t("assistant.badKey"),
					bad_model: t("assistant.badModel"),
					no_credit: t("assistant.noCredit"),
					provider_quota: t("assistant.providerQuota"),
					provider_timeout: t("assistant.providerTimeout"),
					too_many: t("auth.tooMany")
				};
				setError(map[j.error ?? ""] ?? t("assistant.providerError"));
				setInput(message);
			}
			emitChanged("ai_messages");
			emitChanged("ai_conversations");
		} catch {
			setError(t("errors.offline"));
			setInput(message);
		} finally {
			setBusy(false);
		}
	}
	/** Exécute une action proposée — uniquement après confirmation explicite. */
	async function apply(msg, index, accept) {
		const actions = [...msg.actions ?? []];
		const a = actions[index];
		if (!a || a.status === "done" || a.status === "rejected") return;
		await run(async () => {
			if (accept) {
				if (a.type === "create_task") await createRecord("tasks", {
					title: a.title,
					priority: a.priority ?? "normal",
					status: "todo",
					start_date: a.start_date ?? "",
					start_time: a.start_date ? a.start_time ?? "" : "",
					deadline: a.deadline ?? ""
				});
				else await createRecord("events", {
					title: a.title,
					start_date: a.start_date,
					end_date: a.end_date ?? a.start_date,
					start_time: a.start_time ?? "",
					end_time: a.end_time ?? (a.start_time ? a.start_time : ""),
					all_day: !a.start_time
				});
			}
			actions[index] = {
				...a,
				status: accept ? "done" : "rejected"
			};
			await updateRecord("ai_messages", msg.id, { actions });
		}, accept ? "feedback.created" : void 0);
	}
	if (!status) return /* @__PURE__ */ jsx(Skeleton, { className: "h-64" });
	const blocked = !status.configured ? t("assistant.notConfigured") : !status.enabled ? t("assistant.disabled") : !status.consent ? t("assistant.noConsent") : null;
	const suggestions = getDictionary(locale).assistant.suggestions;
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(PageHeader, {
		title: t("assistant.title"),
		subtitle: t("assistant.subtitle"),
		actions: /* @__PURE__ */ jsx(Button, {
			variant: "secondary",
			size: "sm",
			icon: /* @__PURE__ */ jsx(MessageSquarePlus, {
				className: "size-4",
				"aria-hidden": true
			}),
			onClick: () => setConv(""),
			children: t("assistant.new")
		})
	}), blocked ? /* @__PURE__ */ jsxs(Card, {
		className: "flex flex-col items-start gap-3 p-6",
		children: [
			/* @__PURE__ */ jsx(Sparkles, {
				className: "size-6 text-coral-strong",
				"aria-hidden": true
			}),
			/* @__PURE__ */ jsx("p", {
				className: "max-w-xl",
				children: blocked
			}),
			status.configured && /* @__PURE__ */ jsxs("a", {
				href: "/parametres",
				className: buttonClasses("primary", "md"),
				children: [/* @__PURE__ */ jsx(Settings, {
					className: "size-4",
					"aria-hidden": true
				}), t("assistant.goSettings")]
			})
		]
	}) : /* @__PURE__ */ jsxs("div", {
		className: "grid gap-4 lg:grid-cols-[16rem_1fr]",
		children: [/* @__PURE__ */ jsxs(Card, {
			className: "hidden max-h-[70vh] overflow-y-auto p-3 lg:block",
			children: [/* @__PURE__ */ jsx("p", {
				className: "px-2 pb-2 text-sm font-medium text-ink-2",
				children: t("assistant.conversations")
			}), /* @__PURE__ */ jsx("ul", {
				className: "flex flex-col gap-1",
				children: conversations.items.map((c) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => setConv(c.id),
					"aria-current": conv === c.id ? "true" : void 0,
					className: cn("w-full truncate rounded-xl px-3 py-2 text-start text-sm", conv === c.id ? "bg-coral" : "hover:bg-bg/50"),
					children: c.title || "…"
				}) }, c.id))
			})]
		}), /* @__PURE__ */ jsxs(Card, {
			className: "flex min-h-[60vh] flex-col p-0",
			children: [
				/* @__PURE__ */ jsx("p", {
					className: "border-b border-line/60 px-4 py-2 text-xs text-ink-2",
					children: status.financeConsent ? t("assistant.financeOn") : t("assistant.financeOff")
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex-1 space-y-4 overflow-y-auto p-4",
					"aria-live": "polite",
					children: [
						!conv && messages.items.length === 0 && /* @__PURE__ */ jsxs("div", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ jsx("p", {
								className: "text-sm text-ink-2",
								children: t("assistant.empty")
							}), suggestions.map((s) => /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => void send(s),
								className: "rounded-2xl bg-white/60 px-4 py-2.5 text-start text-sm hover:bg-white",
								children: s
							}, s))]
						}),
						messages.items.map((m) => /* @__PURE__ */ jsx("div", {
							className: cn("flex", m.role === "user" ? "justify-end" : "justify-start"),
							children: /* @__PURE__ */ jsxs("div", {
								className: cn("max-w-[85%] rounded-2xl px-4 py-3 text-sm", m.role === "user" ? "bg-coral" : "bg-white/70"),
								children: [
									/* @__PURE__ */ jsx("p", {
										className: "mb-1 text-xs font-semibold text-ink-2",
										children: m.role === "user" ? t("assistant.you") : t("assistant.assistantName")
									}),
									/* @__PURE__ */ jsx("div", {
										className: "whitespace-pre-wrap",
										children: m.content
									}),
									m.actions && m.actions.length > 0 && /* @__PURE__ */ jsxs("div", {
										className: "mt-3 border-t border-line pt-3",
										children: [/* @__PURE__ */ jsx("p", {
											className: "mb-2 text-xs font-semibold",
											children: t("assistant.proposed")
										}), /* @__PURE__ */ jsx("ul", {
											className: "flex flex-col gap-2",
											children: m.actions.map((a, i) => /* @__PURE__ */ jsxs("li", {
												className: "flex flex-wrap items-center gap-2 rounded-xl bg-bg/40 px-3 py-2",
												children: [
													a.type === "create_task" ? /* @__PURE__ */ jsx(CheckSquare, {
														className: "size-4",
														"aria-hidden": true
													}) : /* @__PURE__ */ jsx(CalendarPlus, {
														className: "size-4",
														"aria-hidden": true
													}),
													/* @__PURE__ */ jsxs("span", {
														className: "min-w-0 flex-1",
														children: [a.title, /* @__PURE__ */ jsxs("span", {
															className: "block text-xs text-ink-2",
															children: [
																a.start_date && fmtDay(a.start_date, locale, "weekday"),
																a.start_time && ` · ${a.start_time}`,
																a.type === "create_task" && a.deadline && ` · ${t("tasks.due", { date: fmtDay(a.deadline, locale, "short") })}`
															]
														})]
													}),
													a.status === "done" ? /* @__PURE__ */ jsxs("span", {
														className: "inline-flex items-center gap-1 text-xs text-sage-strong",
														children: [/* @__PURE__ */ jsx(Check, {
															className: "size-3.5",
															"aria-hidden": true
														}), t("assistant.created")]
													}) : a.status === "rejected" ? /* @__PURE__ */ jsx("span", {
														className: "text-xs text-ink-2",
														children: t("assistant.rejected")
													}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Button, {
														size: "sm",
														onClick: () => void apply(m, i, true),
														children: t("assistant.create")
													}), /* @__PURE__ */ jsx(Button, {
														size: "sm",
														variant: "ghost",
														"aria-label": t("assistant.reject"),
														onClick: () => void apply(m, i, false),
														children: /* @__PURE__ */ jsx(X, {
															className: "size-4",
															"aria-hidden": true
														})
													})] })
												]
											}, i))
										})]
									})
								]
							})
						}, m.id)),
						busy && /* @__PURE__ */ jsx("p", {
							className: "text-sm text-ink-2",
							children: t("assistant.thinking")
						}),
						error && /* @__PURE__ */ jsx("p", {
							role: "alert",
							className: "rounded-2xl bg-danger/10 px-4 py-3 text-sm text-danger",
							children: error
						}),
						/* @__PURE__ */ jsx("div", { ref: endRef })
					]
				}),
				/* @__PURE__ */ jsxs("form", {
					onSubmit: (e) => {
						e.preventDefault();
						send(input);
					},
					className: "flex gap-2 border-t border-line/60 p-3",
					children: [/* @__PURE__ */ jsx("textarea", {
						value: input,
						onChange: (e) => setInput(e.target.value),
						onKeyDown: (e) => {
							if (e.key === "Enter" && !e.shiftKey) {
								e.preventDefault();
								send(input);
							}
						},
						rows: 1,
						maxLength: 4e3,
						placeholder: t("assistant.placeholder"),
						"aria-label": t("assistant.placeholder"),
						className: "max-h-40 min-h-11 flex-1 resize-none rounded-field bg-white/70 px-4 py-2.5 outline-none focus:shadow-[0_0_0_3px_rgb(217_164_127/0.35)]"
					}), /* @__PURE__ */ jsx(Button, {
						type: "submit",
						size: "icon",
						loading: busy,
						"aria-label": t("assistant.send"),
						children: /* @__PURE__ */ jsx(Send, {
							className: "size-5 rtl:-scale-x-100",
							"aria-hidden": true
						})
					})]
				})
			]
		})]
	})] });
}
// src/pages/assistant/index.astro
var assistant_exports = /* @__PURE__ */ __exportAll({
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
	return renderTemplate`${renderComponent($$result, "AppLayout", $$AppLayout, { "title": t("nav.assistant") }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AssistantApp", AssistantApp, {
		"client:load": true,
		"locale": locale,
		"client:component-hydration": "load",
		"client:component-path": "@/components/assistant/AssistantApp",
		"client:component-export": "default"
	})}` })}`;
}, "/home/runner/work/rozana/rozana/src/pages/assistant/index.astro", void 0);
var $$file = "/home/runner/work/rozana/rozana/src/pages/assistant/index.astro";
var $$url = "/assistant";
// \0virtual:astro:page:src/pages/assistant/index@_@astro
var page = () => assistant_exports;
export { page };
