import PocketBase from "pocketbase";
import * as webpush from "web-push";
// src/lib/utils/day.ts
var pad = (n) => String(n).padStart(2, "0");
function toDayStr(d) {
	return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}
function parseDay(s) {
	const [y, m, d] = s.split("-").map(Number);
	return new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1));
}
/** Aujourd'hui dans un fuseau IANA donné. */
function todayIn(timeZone, now = /* @__PURE__ */ new Date()) {
	return new Intl.DateTimeFormat("en-CA", {
		timeZone,
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).format(now);
}
/** Heure locale « HH:mm » dans un fuseau donné. */
function nowTimeIn(timeZone, now = /* @__PURE__ */ new Date()) {
	return new Intl.DateTimeFormat("en-GB", {
		timeZone,
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}).format(now);
}
function addDays(s, n) {
	const d = parseDay(s);
	d.setUTCDate(d.getUTCDate() + n);
	return toDayStr(d);
}
function addMonths(s, n) {
	const d = parseDay(s);
	const day = d.getUTCDate();
	d.setUTCDate(1);
	d.setUTCMonth(d.getUTCMonth() + n);
	const last = daysInMonth(d.getUTCFullYear(), d.getUTCMonth());
	d.setUTCDate(Math.min(day, last));
	return toDayStr(d);
}
function daysInMonth(year, month0) {
	return new Date(Date.UTC(year, month0 + 1, 0)).getUTCDate();
}
function diffDays(a, b) {
	return Math.round((parseDay(a).getTime() - parseDay(b).getTime()) / 864e5);
}
/** 0 = lundi … 6 = dimanche */
function weekday(s) {
	return (parseDay(s).getUTCDay() + 6) % 7;
}
function endOfMonth(s) {
	const d = parseDay(s);
	return `${s.slice(0, 8)}${pad(daysInMonth(d.getUTCFullYear(), d.getUTCMonth()))}`;
}
/**
* Convertit un jour + heure locaux d'un fuseau en instant UTC.
* Méthode itérative robuste aux changements d'heure.
*/
function zonedToUtc(day, time, timeZone) {
	const [y, mo, d] = day.split("-").map(Number);
	const [h, mi] = (time || "00:00").split(":").map(Number);
	const target = Date.UTC(y ?? 1970, (mo ?? 1) - 1, d ?? 1, h ?? 0, mi ?? 0);
	let guess = target;
	for (let i = 0; i < 3; i++) {
		const local = localParts(new Date(guess), timeZone);
		guess += target - local;
	}
	return new Date(guess);
}
function localParts(date, timeZone) {
	const p = new Intl.DateTimeFormat("en-US", {
		timeZone,
		hourCycle: "h23",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit"
	}).formatToParts(date);
	const get = (t) => Number(p.find((x) => x.type === t)?.value);
	return Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
}
// src/lib/planning/recurrence.ts
var MAX_OCCURRENCES = 1e3;
/**
* Renvoie les jours d'occurrence d'un élément commençant `start` et répété selon `rec`,
* limités à l'intervalle [from, to]. Les dates de `exdates` sont exclues.
*/
function occurrencesBetween(start, rec, from, to, exdates = null) {
	const excluded = new Set(exdates ?? []);
	if (!rec) return start >= from && start <= to && !excluded.has(start) ? [start] : [];
	const interval = Math.max(1, Math.floor(rec.interval || 1));
	const until = rec.until && rec.until < to ? rec.until : to;
	const out = [];
	let count = 0;
	const push = (d) => {
		count++;
		if (d >= from && d <= until && !excluded.has(d)) out.push(d);
	};
	const limitReached = () => (rec.count ? count >= rec.count : false) || count > MAX_OCCURRENCES * 10;
	switch (rec.freq) {
		case "daily": {
			let d = start;
			if (!rec.count && from > start) {
				const skip = Math.floor(diffDays(from, start) / interval) * interval;
				d = addDays(start, skip);
				count = skip / interval;
			}
			for (; d <= until && !limitReached(); d = addDays(d, interval)) push(d);
			break;
		}
		case "weekly": {
			const days = rec.byweekday?.length ? [...rec.byweekday].sort() : [weekday(start)];
			let weekStart = addDays(start, -weekday(start));
			for (let w = 0; weekStart <= until && !limitReached(); w++) {
				if (w % interval === 0) for (const wd of days) {
					const d = addDays(weekStart, wd);
					if (d < start) continue;
					if (d > until || limitReached()) break;
					push(d);
				}
				weekStart = addDays(weekStart, 7);
			}
			break;
		}
		case "monthly": {
			const day = parseDay(start).getUTCDate();
			for (let i = 0; !limitReached(); i += interval) {
				const d = addMonths(start, i);
				if (d > until) break;
				if (parseDay(d).getUTCDate() !== day) continue;
				push(d);
			}
			break;
		}
		case "yearly": for (let i = 0; !limitReached(); i += interval) {
			const d = addMonths(start, i * 12);
			if (d > until) break;
			if (d.slice(5) !== start.slice(5)) continue;
			push(d);
		}
	}
	return out;
}
// src/lib/planning/tasks.ts
var isOpen = (t) => t.status === "todo" || t.status === "in_progress";
function isOverdue(t, today) {
	if (!isOpen(t)) return false;
	if (t.deadline) return t.deadline < today;
	if (t.end_date) return t.end_date < today;
	return false;
}
/** Tâches du jour : planifiées / échues aujourd'hui, en cours sur la période, ou démarrées. */
function isToday(t, today) {
	if (!isOpen(t)) return false;
	if (t.start_date === today || t.deadline === today) return true;
	if (t.start_date && t.start_date < today && (!t.end_date || t.end_date >= today) && t.end_date) return true;
	return t.status === "in_progress" && !isOverdue(t, today);
}
// src/lib/planning/calendar.ts
function recurringTxRule(r) {
	return {
		freq: r.frequency === "days" ? "daily" : r.frequency,
		interval: r.interval || 1,
		...r.end_date ? { until: r.end_date } : {}
	};
}
/** Prochaines échéances d'une récurrence financière dans [from, to]. */
function recurringDueDates(r, from, to) {
	if (!r.active) return [];
	return occurrencesBetween(r.start_date, recurringTxRule(r), from, to);
}
// src/lib/habits.ts
/** L'habitude est-elle prévue ce jour-là ? */
function scheduledOn(h, day) {
	if (h.archived) return false;
	if (h.created && day < h.created.slice(0, 10)) return false;
	if (h.frequency === "daily") return true;
	return (h.days ?? []).includes(weekday(day));
}
/** Un jour est « réussi » s'il a un enregistrement atteignant l'objectif (ou ≥ 1). */
function isDone(h, log) {
	if (!log) return false;
	return h.target_qty > 0 ? log.qty >= h.target_qty : true;
}
// src/lib/finance/compute.ts
function sumCents(values) {
	let total = 0;
	for (const v of values) {
		if (!Number.isSafeInteger(v)) throw new TypeError("Montant non entier");
		total += v;
	}
	if (!Number.isSafeInteger(total)) throw new RangeError("Dépassement");
	return total;
}
var confirmed = (t) => t.status === "confirmed";
function inPeriod(t, from, to) {
	return t.date >= from && t.date <= to;
}
/** Dépenses confirmées par catégorie sur une période. */
function spendByCategory(txs, from, to) {
	const m = /* @__PURE__ */ new Map();
	for (const t of txs) {
		if (!confirmed(t) || t.type !== "expense" || !inPeriod(t, from, to)) continue;
		m.set(t.category || "", (m.get(t.category || "") ?? 0) + t.amount_cents);
	}
	return m;
}
/** 2. Reste du budget mensuel, ligne par ligne. */
function budgetStatus(budgets, txs, month, alertPct = 80) {
	const from = `${month}-01`;
	const spent = spendByCategory(txs, from, endOfMonth(from));
	const lines = budgets.filter((b) => b.month === month).map((b) => {
		const s = spent.get(b.category) ?? 0;
		const pct = b.amount_cents > 0 ? s / b.amount_cents * 100 : s > 0 ? 100 : 0;
		return {
			category: b.category,
			budgetCents: b.amount_cents,
			spentCents: s,
			remainingCents: b.amount_cents - s,
			pct,
			state: s > b.amount_cents ? "over" : pct >= alertPct ? "warning" : "ok"
		};
	});
	const totalBudget = sumCents(lines.map((l) => l.budgetCents));
	const totalSpent = sumCents(lines.map((l) => l.spentCents));
	return {
		lines,
		totalBudget,
		totalSpent,
		remaining: totalBudget - totalSpent
	};
}
// scripts/reminder-worker.ts
/**
* Rozana — processus serveur des rappels (notifications push).
*
* Tourne en continu à côté de l'application (pm2, systemd, Docker…) et vérifie
* chaque minute les rappels à envoyer. Il ne dépend PAS du navigateur.
*
*   npm run build:worker && npm run worker
*
* Variables requises : PUBLIC_PB_URL (ou PB_INTERNAL_URL), PB_SUPERUSER_EMAIL,
* PB_SUPERUSER_PASSWORD, PUBLIC_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT.
* Le compte superuser reste sur le serveur : il n'est jamais envoyé au navigateur.
*/
var env = process.env;
var PB_URL = env.PB_INTERNAL_URL || env.PUBLIC_PB_URL || env.PUBLIC_POCKETBASE_URL || "http://127.0.0.1:8090";
var TOLERANCE_MS = 6e5;
var once = process.argv.includes("--once");
var T = {
	fr: {
		task: "Tâche",
		event: "Événement",
		habit: "Habitude",
		due: "Échéance",
		budget: "Budget",
		transfer: "Transfert prévu",
		habitBody: "C’est le moment, à ton rythme 🌿",
		budgetWarn: "consommé à {pct} %",
		budgetOver: "dépassé",
		daily: "Ta journée",
		dailyBody: "{tasks} tâche(s) et {events} événement(s) aujourd’hui.",
		weekly: "Ta semaine",
		weeklyBody: "{done} tâche(s) terminée(s) la semaine dernière. Belle semaine à toi !",
		monthly: "Bilan du mois disponible",
		monthlyBody: "Ton bilan financier mensuel t’attend.",
		overdue: "{n} tâche(s) en retard",
		weeklyFin: "Bilan hebdomadaire disponible",
		weeklyFinBody: "Ton bilan financier de la semaine t’attend."
	},
	en: {
		task: "Task",
		event: "Event",
		habit: "Habit",
		due: "Payment due",
		budget: "Budget",
		transfer: "Planned transfer",
		habitBody: "It’s time, at your own pace 🌿",
		budgetWarn: "{pct}% used",
		budgetOver: "exceeded",
		daily: "Your day",
		dailyBody: "{tasks} task(s) and {events} event(s) today.",
		weekly: "Your week",
		weeklyBody: "{done} task(s) completed last week. Have a good week!",
		monthly: "Monthly report ready",
		monthlyBody: "Your monthly finance report is waiting for you.",
		overdue: "{n} overdue task(s)",
		weeklyFin: "Weekly report ready",
		weeklyFinBody: "Your weekly finance report is waiting for you."
	},
	fa: {
		task: "کار",
		event: "رویداد",
		habit: "عادت",
		due: "سررسید",
		budget: "بودجه",
		transfer: "حوالهٔ برنامه‌ریزی‌شده",
		habitBody: "وقتش است، با ریتم خودت 🌿",
		budgetWarn: "{pct}٪ مصرف شده",
		budgetOver: "فراتر رفته",
		daily: "روز تو",
		dailyBody: "{tasks} کار و {events} رویداد امروز.",
		weekly: "هفتهٔ تو",
		weeklyBody: "هفتهٔ گذشته {done} کار انجام دادی. هفتهٔ خوبی داشته باشی!",
		monthly: "گزارش ماه آماده است",
		monthlyBody: "گزارش مالی ماهانه‌ات منتظر توست.",
		overdue: "{n} کار عقب‌افتاده",
		weeklyFin: "گزارش هفتگی آماده است",
		weeklyFinBody: "گزارش مالی این هفته‌ات منتظر توست."
	}
};
var fill = (s, p) => s.replace(/\{(\w+)\}/g, (_, k) => String(p[k] ?? ""));
async function computeDues(pb, s, now) {
	const tz = s.timezone || "Europe/Paris";
	const L = T[s.locale === "fa" || s.locale === "en" ? s.locale : "fr"];
	const today = todayIn(tz, now);
	const tomorrow = addDays(today, 1);
	const owner = pb.filter("owner = {:o}", { o: s.owner });
	const at = (day, time, minusMin = 0) => /* @__PURE__ */ new Date(zonedToUtc(day, time, tz).getTime() - minusMin * 6e4);
	const dues = [];
	if (s.notify_tasks) {
		const tasks = await pb.collection("tasks").getFullList({ filter: `${owner} && (status = "todo" || status = "in_progress") && reminder_min > 0` });
		for (const tk of tasks) if (tk.start_date && tk.start_time) dues.push({
			key: `task:${tk.id}:${tk.start_date}T${tk.start_time}:${tk.reminder_min}`,
			at: at(tk.start_date, tk.start_time, tk.reminder_min),
			title: `${L.task} · ${tk.title}`,
			body: tk.start_time,
			url: "/taches",
			type: "task",
			id: tk.id
		});
		else if (tk.deadline) dues.push({
			key: `deadline:${tk.id}:${tk.deadline}:${tk.reminder_min}`,
			at: at(tk.deadline, "09:00", tk.reminder_min),
			title: `${L.due} · ${tk.title}`,
			body: tk.deadline,
			url: "/taches",
			type: "task",
			id: tk.id
		});
	}
	if (s.notify_events) {
		const events = await pb.collection("events").getFullList({ filter: `${owner} && reminder_min > 0` });
		for (const ev of events) for (const d of occurrencesBetween(ev.start_date, ev.recurrence, today, tomorrow, ev.exdates)) {
			const time = ev.all_day || !ev.start_time ? "09:00" : ev.start_time;
			dues.push({
				key: `event:${ev.id}:${d}:${ev.reminder_min}`,
				at: at(d, time, ev.reminder_min),
				title: `${L.event} · ${ev.title}`,
				body: ev.all_day ? d : `${d} ${time}`,
				url: `/planning/jour?date=${d}`,
				type: "event",
				id: ev.id
			});
		}
	}
	if (s.notify_habits) {
		const habits = await pb.collection("habits").getFullList({ filter: `${owner} && archived = false && reminder_time != ""` });
		const logs = await pb.collection("habit_logs").getFullList({ filter: `${owner} && date = "${today}"` });
		for (const h of habits) {
			if (!scheduledOn(h, today) || isDone(h, logs.find((l) => l.habit === h.id))) continue;
			dues.push({
				key: `habit:${h.id}:${today}`,
				at: at(today, h.reminder_time),
				title: `${L.habit} · ${h.icon} ${h.name}`,
				body: L.habitBody,
				url: "/habitudes",
				type: "habit",
				id: h.id
			});
		}
	}
	if (s.notify_finance) {
		const recurring = await pb.collection("recurring_transactions").getFullList({ filter: `${owner} && active = true` });
		for (const r of recurring) for (const d of recurringDueDates(r, today, addDays(today, Math.max(0, r.reminder_days) + 1))) {
			const notifyDay = addDays(d, -Math.max(0, r.reminder_days));
			dues.push({
				key: `recurring:${r.id}:${d}`,
				at: at(notifyDay, "09:00"),
				title: `${L.due} · ${r.label}`,
				body: `${d} · ${(r.amount_cents / 100).toFixed(2)} ${r.currency}`,
				url: "/finances/recurrences",
				type: "finance",
				id: r.id
			});
		}
		const month = today.slice(0, 7);
		const budgets = await pb.collection("monthly_budgets").getFullList({ filter: `${owner} && month = "${month}"` });
		if (budgets.length) {
			const txs = await pb.collection("transactions").getFullList({ filter: `${owner} && date >= "${month}-01"` });
			const cats = new Map((await pb.collection("finance_categories").getFullList({ filter: owner })).map((c) => [c.id, c.name]));
			for (const l of budgetStatus(budgets, txs, month, s.budget_alert_pct || 80).lines) {
				if (l.state === "ok") continue;
				const name = cats.get(l.category) ?? "";
				dues.push({
					key: `budget:${l.category}:${month}:${l.state}`,
					at: at(today, "00:00"),
					title: `${L.budget} · ${name}`,
					body: l.state === "over" ? L.budgetOver : fill(L.budgetWarn, { pct: Math.round(l.pct) }),
					url: "/finances/budgets",
					type: "finance",
					id: l.category
				});
			}
		}
		const transfers = await pb.collection("money_transfers").getFullList({ filter: `${owner} && status = "planned" && date = "${today}"` });
		for (const tr of transfers) dues.push({
			key: `transfer:${tr.id}:${tr.date}`,
			at: at(today, "09:00"),
			title: `${L.transfer} · ${tr.recipient}`,
			body: `${(tr.amount_cents / 100).toFixed(2)} ${tr.currency}`,
			url: "/finances/transferts",
			type: "finance",
			id: tr.id
		});
		if (((/* @__PURE__ */ new Date(`${today}T12:00:00Z`)).getUTCDay() + 6) % 7 === 0) dues.push({
			key: `report:week:${today}`,
			at: at(today, "09:00"),
			title: L.weeklyFin,
			body: L.weeklyFinBody,
			url: "/finances/bilans",
			type: "report",
			id: ""
		});
		if (today.endsWith("-01")) dues.push({
			key: `report:month:${month}`,
			at: at(today, "09:00"),
			title: L.monthly,
			body: L.monthlyBody,
			url: "/finances/bilans",
			type: "report",
			id: ""
		});
	}
	if (s.daily_summary) {
		const time = s.daily_summary_time || "08:00";
		if (nowTimeIn(tz, now) >= time) {
			const tasks = await pb.collection("tasks").getFullList({ filter: `${owner} && (status = "todo" || status = "in_progress")` });
			const nEvents = (await pb.collection("events").getFullList({ filter: owner })).filter((e) => occurrencesBetween(e.start_date, e.recurrence, today, today, e.exdates).length > 0).length;
			const nTasks = tasks.filter((x) => isToday(x, today)).length;
			const overdue = tasks.filter((x) => isOpen(x) && isOverdue(x, today)).length;
			dues.push({
				key: `summary:day:${today}`,
				at: at(today, time),
				title: L.daily,
				body: fill(L.dailyBody, {
					tasks: nTasks,
					events: nEvents
				}) + (overdue ? ` ${fill(L.overdue, { n: overdue })}.` : ""),
				url: "/dashboard",
				type: "summary",
				id: ""
			});
		}
	}
	if (s.weekly_summary) {
		if (((/* @__PURE__ */ new Date(`${today}T12:00:00Z`)).getUTCDay() + 6) % 7 === 0) {
			const done = await pb.collection("tasks").getList(1, 1, { filter: `${owner} && status = "done" && completed_at >= "${addDays(today, -7)} 00:00:00"` });
			dues.push({
				key: `summary:week:${today}`,
				at: at(today, "09:00"),
				title: L.weekly,
				body: fill(L.weeklyBody, { done: done.totalItems }),
				url: "/statistiques",
				type: "summary",
				id: ""
			});
		}
	}
	return dues;
}
async function tick(pb) {
	const now = /* @__PURE__ */ new Date();
	const settings = await pb.collection("user_settings").getFullList();
	for (const s of settings) {
		const subs = await pb.collection("push_subscriptions").getFullList({ filter: pb.filter("owner = {:o}", { o: s.owner }) });
		if (!subs.length) continue;
		let dues;
		try {
			dues = await computeDues(pb, s, now);
		} catch (e) {
			console.error("[worker] calcul impossible pour", s.owner, e);
			continue;
		}
		for (const d of dues) {
			const delta = now.getTime() - d.at.getTime();
			if (delta < 0 || delta > TOLERANCE_MS) continue;
			try {
				await pb.collection("reminders").create({
					owner: s.owner,
					dedupe_key: d.key.slice(0, 200),
					target_type: d.type,
					target_id: d.id,
					title: d.title.slice(0, 200),
					status: "sent",
					sent_at: now.toISOString()
				});
			} catch {
				continue;
			}
			for (const sub of subs) try {
				await webpush.sendNotification({
					endpoint: sub.endpoint,
					keys: {
						p256dh: sub.p256dh,
						auth: sub.auth
					}
				}, JSON.stringify({
					title: d.title,
					body: d.body,
					url: d.url,
					tag: d.key
				}), { TTL: 3600 });
				await pb.collection("push_subscriptions").update(sub.id, {
					last_success_at: now.toISOString(),
					failures: 0
				});
			} catch (err) {
				const code = err.statusCode;
				if (code === 404 || code === 410) await pb.collection("push_subscriptions").delete(sub.id).catch(() => void 0);
				else await pb.collection("push_subscriptions").update(sub.id, { failures: (sub.failures || 0) + 1 }).catch(() => void 0);
			}
			console.log(`[worker] ${now.toISOString()} → ${d.key}`);
		}
	}
}
async function main() {
	const missing = [
		"PB_SUPERUSER_EMAIL",
		"PB_SUPERUSER_PASSWORD",
		"PUBLIC_VAPID_PUBLIC_KEY",
		"VAPID_PRIVATE_KEY"
	].filter((k) => !env[k]);
	if (missing.length) {
		console.error(`[worker] Variables manquantes : ${missing.join(", ")}. Voir docs/NOTIFICATIONS.md.`);
		process.exit(1);
	}
	webpush.setVapidDetails(env.VAPID_SUBJECT || "mailto:admin@example.com", env.PUBLIC_VAPID_PUBLIC_KEY, env.VAPID_PRIVATE_KEY);
	const pb = new PocketBase(PB_URL);
	pb.autoCancellation(false);
	const auth = () => pb.collection("_superusers").authWithPassword(env.PB_SUPERUSER_EMAIL, env.PB_SUPERUSER_PASSWORD);
	await auth();
	console.log(`[worker] démarré · ${PB_URL}`);
	const loop = async () => {
		try {
			if (!pb.authStore.isValid) await auth();
			await tick(pb);
		} catch (e) {
			console.error("[worker] erreur", e);
		}
	};
	await loop();
	if (once) return;
	setInterval(loop, 6e4);
}
main();
export {};
