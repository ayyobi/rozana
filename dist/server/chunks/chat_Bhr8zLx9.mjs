import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { t as serverEnv } from "./env_CVH6PQUn.mjs";
import { G as todayIn, H as startOfMonth, I as endOfMonth, M as occurrencesBetween, N as addDays, h as upcomingDues, l as periodTotals, t as budgetStatus } from "./compute_7WKSwjKx.mjs";
import { t as rateLimit } from "./rate-limit_pe5i3ShR.mjs";
import { z } from "zod";
// src/lib/ai/provider.ts
var AiNotConfigured = class extends Error {
	constructor() {
		super("ai_not_configured");
	}
};
var AiProviderError = class extends Error {
	status;
	constructor(status, message) {
		super(message);
		this.status = status;
	}
};
function providerName() {
	if (serverEnv("AI_PROVIDER")) return serverEnv("AI_PROVIDER") === "openai" ? "openai" : "anthropic";
	return !serverEnv("AI_API_KEY") && !serverEnv("ANTHROPIC_API_KEY") && serverEnv("OPENAI_API_KEY") ? "openai" : "anthropic";
}
function apiKey() {
	return serverEnv("AI_API_KEY") || (providerName() === "openai" ? serverEnv("OPENAI_API_KEY") : serverEnv("ANTHROPIC_API_KEY"));
}
/** Modèle par défaut côté Anthropic : rapide et économique. OpenAI demande AI_MODEL explicitement. */
var DEFAULT_ANTHROPIC_MODEL = "claude-haiku-5-5";
function modelName() {
	return serverEnv("AI_MODEL") || (providerName() === "anthropic" ? DEFAULT_ANTHROPIC_MODEL : void 0);
}
function aiConfigured() {
	return !!apiKey() && !!modelName();
}
/** Ce qui manque dans .env (noms de variables uniquement, jamais de valeur). */
function aiMissing() {
	const missing = [];
	if (!apiKey()) missing.push(providerName() === "openai" ? "AI_API_KEY (ou OPENAI_API_KEY)" : "AI_API_KEY (ou ANTHROPIC_API_KEY)");
	if (!modelName()) missing.push("AI_MODEL");
	return missing;
}
/**
* Les API exigent une conversation qui commence par l'utilisatrice et alterne les rôles.
* Une question restée sans réponse (erreur précédente) ou un historique tronqué casserait cette règle.
*/
function normalizeMessages(messages) {
	const out = [];
	for (const m of messages) {
		const content = m.content.trim();
		if (!content) continue;
		const last = out[out.length - 1];
		if (last && last.role === m.role) last.content += `\n\n${content}`;
		else out.push({
			role: m.role,
			content
		});
	}
	while (out.length && out[0].role !== "user") out.shift();
	return out;
}
/** Classe une erreur du fournisseur en code compréhensible pour l'interface. */
function classifyProviderError(err) {
	const msg = err.message.toLowerCase();
	if (err.status === 401 || err.status === 403) return "bad_key";
	if (msg.includes("credit balance") || msg.includes("insufficient_quota") || msg.includes("billing")) return "no_credit";
	if (err.status === 404 || msg.includes("model")) return "bad_model";
	if (err.status === 429) return "provider_quota";
	return "provider_error";
}
var anthropic = (key, model) => ({
	name: "anthropic",
	async chat(system, messages, maxTokens) {
		const res = await fetch(serverEnv("AI_BASE_URL") || "https://api.anthropic.com/v1/messages", {
			method: "POST",
			headers: {
				"content-type": "application/json",
				"x-api-key": key,
				"anthropic-version": "2023-06-01"
			},
			body: JSON.stringify({
				model,
				max_tokens: maxTokens,
				system,
				messages
			}),
			signal: AbortSignal.timeout(6e4)
		});
		if (!res.ok) throw new AiProviderError(res.status, (await res.text()).slice(0, 300));
		const j = await res.json();
		return {
			text: j.content.filter((c) => c.type === "text").map((c) => c.text ?? "").join("\n"),
			tokensIn: j.usage?.input_tokens ?? 0,
			tokensOut: j.usage?.output_tokens ?? 0
		};
	}
});
var openai = (key, model) => ({
	name: "openai",
	async chat(system, messages, maxTokens) {
		const res = await fetch(`${serverEnv("AI_BASE_URL") || "https://api.openai.com/v1"}/chat/completions`, {
			method: "POST",
			headers: {
				"content-type": "application/json",
				authorization: `Bearer ${key}`
			},
			body: JSON.stringify({
				model,
				max_tokens: maxTokens,
				messages: [{
					role: "system",
					content: system
				}, ...messages]
			}),
			signal: AbortSignal.timeout(6e4)
		});
		if (!res.ok) throw new AiProviderError(res.status, (await res.text()).slice(0, 300));
		const j = await res.json();
		return {
			text: j.choices[0]?.message.content ?? "",
			tokensIn: j.usage?.prompt_tokens ?? 0,
			tokensOut: j.usage?.completion_tokens ?? 0
		};
	}
});
function getProvider() {
	const key = apiKey();
	const model = modelName();
	if (!key || !model) throw new AiNotConfigured();
	return providerName() === "openai" ? openai(key, model) : anthropic(key, model);
}
function maxRequestsPerDay() {
	return Math.max(1, Number(serverEnv("AI_MAX_REQUESTS_PER_DAY") || 50));
}
// src/lib/ai/context.ts
/** Résumé compact des données autorisées (limité pour maîtriser les coûts). */
async function buildContext(pb, today, includeFinance) {
	const horizon = addDays(today, 14);
	const [tasks, events, projects, habits] = await Promise.all([
		pb.collection("tasks").getFullList({
			filter: "status = \"todo\" || status = \"in_progress\"",
			sort: "deadline"
		}),
		pb.collection("events").getFullList(),
		pb.collection("projects").getFullList({ filter: "status = \"todo\" || status = \"in_progress\"" }),
		pb.collection("habits").getFullList({ filter: "archived = false" })
	]);
	const lines = [];
	lines.push(`TÂCHES OUVERTES (${tasks.length}) :`);
	for (const t of tasks.slice(0, 60)) {
		const proj = projects.find((p) => p.id === t.project)?.name;
		lines.push(`- [${t.priority}] ${t.title}${t.start_date ? ` | prévue ${t.start_date}${t.start_time ? " " + t.start_time : ""}` : ""}${t.deadline ? ` | échéance ${t.deadline}` : ""}${t.estimate_min ? ` | ~${t.estimate_min} min` : ""}${proj ? ` | projet ${proj}` : ""}${t.status === "in_progress" ? " | en cours" : ""}`);
	}
	lines.push(`\nÉVÉNEMENTS (du ${today} au ${horizon}) :`);
	for (const e of events) for (const d of occurrencesBetween(e.start_date, e.recurrence, today, horizon, e.exdates)) lines.push(`- ${d} ${e.all_day ? "journée" : `${e.start_time}-${e.end_time}`} ${e.title}`);
	lines.push(`\nPROJETS EN COURS : ${projects.map((p) => `${p.name}${p.deadline ? ` (échéance ${p.deadline})` : ""}`).join(" ; ") || "aucun"}`);
	lines.push(`HABITUDES : ${habits.map((h) => h.name).join(", ") || "aucune"}`);
	if (includeFinance) {
		const from = startOfMonth(today);
		const [txs, budgets, recurring] = await Promise.all([
			pb.collection("transactions").getFullList({ filter: pb.filter("date >= {:d}", { d: addDays(from, -90) }) }),
			pb.collection("monthly_budgets").getFullList({ filter: pb.filter("month = {:m}", { m: today.slice(0, 7) }) }),
			pb.collection("recurring_transactions").getFullList({ filter: "active = true" })
		]);
		const cats = new Map((await pb.collection("finance_categories").getFullList()).map((c) => [c.id, c.name]));
		const tot = periodTotals(txs, from, endOfMonth(from));
		const eur = (c) => (c / 100).toFixed(2);
		lines.push(`\nFINANCES DU MOIS (montants) : revenus ${eur(tot.incomeCents)}, dépenses ${eur(tot.expenseCents)}.`);
		for (const l of budgetStatus(budgets, txs, today.slice(0, 7)).lines) lines.push(`- budget ${cats.get(l.category) ?? "?"} : ${eur(l.spentCents)} / ${eur(l.budgetCents)}`);
		for (const u of upcomingDues(recurring, txs, today, endOfMonth(today))) lines.push(`- échéance ${u.date} ${u.label} ${eur(u.amountCents)}`);
	} else lines.push("\n(Données financières non partagées.)");
	return lines.join("\n").slice(0, 12e3);
}
function systemPrompt(locale, today, tz, context) {
	return `Tu es l'assistant de Rozana, une application personnelle de planning, d'habitudes et de finances.
Réponds en ${{
		fa: "persan (dari), avec un ton chaleureux",
		en: "anglais, avec un ton chaleureux et concis",
		fr: "français, en tutoyant, avec un ton chaleureux et concis"
	}[locale]}. Nous sommes le ${today} (fuseau ${tz}).
Tu aides à organiser la journée, préparer un planning, découper un projet, prioriser, repérer les conflits horaires, proposer des étapes et des économies raisonnables.
Règles :
- Appuie-toi UNIQUEMENT sur les données ci-dessous ; si une information manque, dis-le.
- Ne culpabilise jamais l'utilisatrice ; propose, ne juge pas.
- Pas de conseil financier risqué : seulement des économies raisonnables.
- Tu ne modifies rien toi-même. Si tu proposes de créer des tâches ou des événements, ajoute À LA FIN un bloc :
\`\`\`actions
[{"type":"create_task","title":"…","start_date":"AAAA-MM-JJ","start_time":"HH:MM","deadline":"AAAA-MM-JJ","priority":"normal"},
 {"type":"create_event","title":"…","start_date":"AAAA-MM-JJ","start_time":"HH:MM","end_time":"HH:MM"}]
\`\`\`
  (champs facultatifs omis si inconnus ; 10 actions maximum). L'utilisatrice confirmera chaque action.

DONNÉES AUTORISÉES :
${context}`;
}
var DATE = /^\d{4}-\d{2}-\d{2}$/;
var TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
/** Extrait et valide les actions proposées (jamais exécutées sans confirmation). */
function parseActions(raw) {
	const m = /```actions\s*([\s\S]*?)```/i.exec(raw);
	if (!m) return {
		text: raw.trim(),
		actions: null
	};
	const text = raw.replace(m[0], "").trim();
	try {
		const arr = JSON.parse(m[1] ?? "[]");
		const actions = [];
		for (const a of arr.slice(0, 10)) {
			const title = typeof a.title === "string" ? a.title.slice(0, 200).trim() : "";
			if (!title) continue;
			const d = (k) => typeof a[k] === "string" && DATE.test(a[k]) ? a[k] : void 0;
			const tm = (k) => typeof a[k] === "string" && TIME.test(a[k]) ? a[k] : void 0;
			if (a.type === "create_task") {
				const pr = [
					"low",
					"normal",
					"high",
					"urgent"
				].includes(a.priority) ? a.priority : "normal";
				actions.push({
					type: "create_task",
					title,
					priority: pr,
					status: "pending",
					...d("start_date") ? { start_date: d("start_date") } : {},
					...tm("start_time") ? { start_time: tm("start_time") } : {},
					...d("deadline") ? { deadline: d("deadline") } : {}
				});
			} else if (a.type === "create_event" && d("start_date")) actions.push({
				type: "create_event",
				title,
				start_date: d("start_date"),
				status: "pending",
				...tm("start_time") ? { start_time: tm("start_time") } : {},
				...d("end_date") ? { end_date: d("end_date") } : {},
				...tm("end_time") ? { end_time: tm("end_time") } : {}
			});
		}
		return {
			text,
			actions: actions.length ? actions : null
		};
	} catch {
		return {
			text,
			actions: null
		};
	}
}
// src/pages/api/ai/chat.ts
var chat_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST
});
var schema = z.object({
	conversation: z.string().max(15).optional(),
	message: z.string().trim().min(1).max(4e3)
});
var json = (b, status = 200) => new Response(JSON.stringify(b), {
	status,
	headers: { "content-type": "application/json" }
});
var GET = ({ locals }) => json({
	configured: aiConfigured(),
	missing: aiMissing(),
	enabled: !!locals.settings?.ai_enabled,
	consent: !!locals.settings?.ai_consent_at,
	financeConsent: !!locals.settings?.ai_finance_consent,
	limit: maxRequestsPerDay()
});
var POST = async ({ request, locals }) => {
	const user = locals.user;
	const s = locals.settings;
	if (!user || !s) return json({ error: "unauthorized" }, 401);
	if (!aiConfigured()) return json({
		error: "not_configured",
		missing: aiMissing()
	}, 503);
	if (!s.ai_enabled) return json({ error: "disabled" }, 403);
	if (!s.ai_consent_at) return json({ error: "no_consent" }, 403);
	if (!rateLimit(`ai:${user.id}`, 6, 6e4)) return json({ error: "too_many" }, 429);
	const parsed = schema.safeParse(await request.json().catch(() => null));
	if (!parsed.success) return json({ error: "invalid" }, 400);
	const pb = locals.pb;
	const today = todayIn(locals.timezone);
	if ((await pb.collection("ai_messages").getList(1, 1, { filter: pb.filter("role = \"user\" && created >= {:d}", { d: `${today} 00:00:00` }) })).totalItems >= maxRequestsPerDay()) return json({ error: "quota" }, 429);
	let conversationId = parsed.data.conversation;
	if (conversationId) {
		if (!await pb.collection("ai_conversations").getOne(conversationId).catch(() => null)) return json({ error: "invalid" }, 400);
	} else conversationId = (await pb.collection("ai_conversations").create({
		owner: user.id,
		title: parsed.data.message.slice(0, 80),
		archived: false
	})).id;
	const history = await pb.collection("ai_messages").getList(1, 10, {
		filter: pb.filter("conversation = {:c}", { c: conversationId }),
		sort: "-created"
	});
	await pb.collection("ai_messages").create({
		owner: user.id,
		conversation: conversationId,
		role: "user",
		content: parsed.data.message
	});
	try {
		const context = await buildContext(pb, today, s.ai_finance_consent);
		const provider = getProvider();
		const messages = normalizeMessages([...history.items.reverse().map((m) => ({
			role: m.role,
			content: m.content
		})), {
			role: "user",
			content: parsed.data.message
		}]);
		const res = await provider.chat(systemPrompt(locals.locale, today, locals.timezone, context), messages, 1500);
		const { text, actions } = parseActions(res.text);
		const saved = await pb.collection("ai_messages").create({
			owner: user.id,
			conversation: conversationId,
			role: "assistant",
			content: text,
			actions,
			tokens_in: res.tokensIn,
			tokens_out: res.tokensOut
		});
		return json({
			conversation: conversationId,
			message: saved
		});
	} catch (err) {
		if (err instanceof AiNotConfigured) return json({ error: "not_configured" }, 503);
		console.error("[ai]", err);
		if (err instanceof AiProviderError) return json({
			error: classifyProviderError(err),
			conversation: conversationId
		}, 502);
		return json({
			error: err.name === "TimeoutError" ? "provider_timeout" : "provider_error",
			conversation: conversationId
		}, 502);
	}
};
// \0virtual:astro:page:src/pages/api/ai/chat@_@ts
var page = () => chat_exports;
export { page };
