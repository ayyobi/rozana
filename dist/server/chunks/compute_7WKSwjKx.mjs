// src/lib/utils/day.ts
var pad = (n) => String(n).padStart(2, "0");
function toDayStr(d) {
	return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}
function parseDay(s) {
	const [y, m, d] = s.split("-").map(Number);
	return new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1));
}
function isDayStr(s) {
	return typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(parseDay(s).getTime());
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
function startOfWeek(s) {
	return addDays(s, -weekday(s));
}
function startOfMonth(s) {
	return s.slice(0, 8) + "01";
}
function endOfMonth(s) {
	const d = parseDay(s);
	return `${s.slice(0, 8)}${pad(daysInMonth(d.getUTCFullYear(), d.getUTCMonth()))}`;
}
function monthKey(s) {
	return s.slice(0, 7);
}
function rangeDays(from, to) {
	const out = [];
	for (let d = from; d <= to; d = addDays(d, 1)) out.push(d);
	return out;
}
/** Grille du mois (semaines du lundi au dimanche). */
function monthGridDays(anyDayInMonth) {
	return rangeDays(startOfWeek(startOfMonth(anyDayInMonth)), addDays(startOfWeek(endOfMonth(anyDayInMonth)), 6));
}
function timeToMin(t) {
	const [h, m] = t.split(":").map(Number);
	return (h ?? 0) * 60 + (m ?? 0);
}
function minToTime(min) {
	const m = Math.max(0, Math.min(1439, Math.round(min)));
	return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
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
var PRIORITY_RANK = {
	urgent: 0,
	high: 1,
	normal: 2,
	low: 3
};
var isOpen = (t) => t.status === "todo" || t.status === "in_progress";
/** Jour de référence d'une tâche : planifiée, sinon échéance. */
function refDay(t) {
	return t.start_date || t.deadline || "";
}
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
function isUpcoming(t, today) {
	if (!isOpen(t) || isToday(t, today) || isOverdue(t, today)) return false;
	const d = refDay(t);
	return !!d && d > today;
}
/** Tri « intelligent » : en retard, puis échéance proche, puis priorité. */
function smartCompare(today) {
	return (a, b) => {
		const oa = isOverdue(a, today) ? 0 : 1;
		const ob = isOverdue(b, today) ? 0 : 1;
		if (oa !== ob) return oa - ob;
		const da = refDay(a) || "9999-12-31";
		const db = refDay(b) || "9999-12-31";
		if (da !== db) return da < db ? -1 : 1;
		const pa = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
		if (pa) return pa;
		return (a.start_time || "99:99").localeCompare(b.start_time || "99:99");
	};
}
/** Les trois priorités du jour pour le dashboard. */
function topPriorities(tasks, today, n = 3) {
	return tasks.filter((t) => isOpen(t) && (isToday(t, today) || isOverdue(t, today) || t.deadline && diffDays(t.deadline, today) <= 2)).sort((a, b) => {
		const pa = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
		if (pa) return pa;
		return smartCompare(today)(a, b);
	}).slice(0, n);
}
/** Décale toutes les dates d'une tâche de `days` jours. */
function shiftTaskDates(t, days) {
	return {
		start_date: t.start_date ? addDays(t.start_date, days) : "",
		end_date: t.end_date ? addDays(t.end_date, days) : "",
		deadline: t.deadline ? addDays(t.deadline, days) : ""
	};
}
/** Données de la prochaine occurrence d'une tâche récurrente, ou null. */
function nextOccurrence(t) {
	const base = refDay(t);
	if (!t.recurrence || !base) return null;
	const next = occurrencesBetween(base, t.recurrence, addDays(base, 1), addDays(base, 1830))[0];
	if (!next) return null;
	const delta = diffDays(next, base);
	return {
		title: t.title,
		description: t.description,
		category: t.category,
		project: t.project,
		section: t.section,
		start_time: t.start_time,
		end_time: t.end_time,
		priority: t.priority,
		status: "todo",
		estimate_min: t.estimate_min,
		reminder_min: t.reminder_min,
		recurrence: t.recurrence,
		links: t.links,
		notes: t.notes,
		...shiftTaskDates(t, delta)
	};
}
/** Copie d'une tâche (pour « Dupliquer »). */
function duplicateData(t, suffix) {
	const { id: _i, owner: _o, created: _c, updated: _u, completed_at: _d, ...rest } = t;
	return {
		...rest,
		title: `${t.title} ${suffix}`.slice(0, 200),
		status: "todo",
		completed_at: ""
	};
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
function buildCalendarItems(input) {
	const { from, to } = input;
	const items = [];
	const colorOf = (cat, fallback) => input.categories.get(cat)?.color || fallback;
	for (const ev of input.events) {
		const span = Math.max(0, diffDays(ev.end_date || ev.start_date, ev.start_date));
		for (const d of occurrencesBetween(ev.start_date, ev.recurrence, addDays(from, -span), to, ev.exdates)) items.push({
			key: `e-${ev.id}-${d}`,
			kind: "event",
			id: ev.id,
			title: ev.title,
			date: d,
			endDate: addDays(d, span),
			start: ev.all_day ? "" : ev.start_time,
			end: ev.all_day ? "" : ev.end_time,
			allDay: ev.all_day || !ev.start_time,
			color: ev.color || colorOf(ev.category, "#E7D29E"),
			category: ev.category,
			done: false,
			recurring: !!ev.recurrence,
			occurrence: d
		});
	}
	for (const tk of input.tasks) {
		if (!input.showDone && !isOpen(tk)) continue;
		const done = tk.status === "done";
		if (tk.start_date) {
			const endDate = tk.end_date && tk.end_date >= tk.start_date ? tk.end_date : tk.start_date;
			if (tk.start_date > to || endDate < from) continue;
			let end = "";
			if (tk.start_time) {
				if (tk.end_time && endDate === tk.start_date && tk.end_time > tk.start_time) end = tk.end_time;
				else end = minToTime(timeToMin(tk.start_time) + (tk.estimate_min || 30));
			}
			items.push({
				key: `t-${tk.id}`,
				kind: "task",
				id: tk.id,
				title: tk.title,
				date: tk.start_date,
				endDate,
				start: tk.start_time,
				end,
				allDay: !tk.start_time,
				color: colorOf(tk.category, "#EAD3BF"),
				category: tk.category,
				done,
				recurring: !!tk.recurrence,
				occurrence: tk.start_date
			});
		}
		if (tk.deadline && tk.deadline !== tk.start_date && tk.deadline >= from && tk.deadline <= to) items.push({
			key: `d-${tk.id}`,
			kind: "deadline",
			id: tk.id,
			title: tk.title,
			date: tk.deadline,
			endDate: tk.deadline,
			start: "",
			end: "",
			allDay: true,
			color: colorOf(tk.category, "#E3B9A3"),
			category: tk.category,
			done,
			recurring: false,
			occurrence: tk.deadline
		});
	}
	const paidKeys = new Set(input.planned.filter((p) => p.recurring && p.due_key).map((p) => `${p.recurring}|${p.due_key}`));
	for (const r of input.recurring) for (const d of recurringDueDates(r, from, to)) {
		if (paidKeys.has(`${r.id}|${d}`)) continue;
		items.push({
			key: `f-${r.id}-${d}`,
			kind: "finance",
			id: r.id,
			title: r.label,
			date: d,
			endDate: d,
			start: "",
			end: "",
			allDay: true,
			color: "#B9D3D6",
			category: "",
			done: false,
			recurring: true,
			occurrence: d,
			amountCents: r.amount_cents,
			txType: r.type
		});
	}
	for (const p of input.planned) {
		if (p.status !== "planned" || p.date < from || p.date > to || p.recurring) continue;
		items.push({
			key: `p-${p.id}`,
			kind: "finance",
			id: p.id,
			title: p.description || "—",
			date: p.date,
			endDate: p.date,
			start: "",
			end: "",
			allDay: true,
			color: "#B9D3D6",
			category: "",
			done: false,
			recurring: false,
			occurrence: p.date,
			amountCents: p.amount_cents,
			txType: p.type
		});
	}
	return items;
}
/** Éléments d'un jour donné (y compris les éléments sur plusieurs jours). */
function itemsOnDay(items, day) {
	return items.filter((i) => i.date <= day && i.endDate >= day).sort((a, b) => Number(b.allDay) - Number(a.allDay) || (a.start || "").localeCompare(b.start || "") || a.title.localeCompare(b.title));
}
/** Clés des éléments horaires qui se chevauchent le même jour. */
function findConflicts(items) {
	const out = /* @__PURE__ */ new Set();
	const timed = items.filter((i) => !i.allDay && i.start && i.date === i.endDate && !i.done && (i.kind === "event" || i.kind === "task"));
	const byDay = /* @__PURE__ */ new Map();
	for (const i of timed) byDay.set(i.date, [...byDay.get(i.date) ?? [], i]);
	for (const list of byDay.values()) {
		const sorted = [...list].sort((a, b) => a.start.localeCompare(b.start));
		for (let i = 0; i < sorted.length; i++) {
			const a = sorted[i];
			const aEnd = a.end || minToTime(timeToMin(a.start) + 30);
			for (let j = i + 1; j < sorted.length; j++) {
				const b = sorted[j];
				if (b.start >= aEnd) break;
				out.add(a.key);
				out.add(b.key);
			}
		}
	}
	return out;
}
/** Placement en colonnes des éléments horaires qui se chevauchent (vue jour/semaine). */
function layoutColumns(items) {
	const res = /* @__PURE__ */ new Map();
	const sorted = [...items].sort((a, b) => a.start.localeCompare(b.start));
	let group = [];
	let groupEnd = "";
	const flush = () => {
		const cols = [];
		const assign = /* @__PURE__ */ new Map();
		for (const it of group) {
			let c = cols.findIndex((end) => end <= it.start);
			if (c === -1) {
				c = cols.length;
				cols.push("");
			}
			cols[c] = it.end || minToTime(timeToMin(it.start) + 30);
			assign.set(it.key, c);
		}
		for (const it of group) res.set(it.key, {
			col: assign.get(it.key) ?? 0,
			cols: cols.length
		});
		group = [];
		groupEnd = "";
	};
	for (const it of sorted) {
		const end = it.end || minToTime(timeToMin(it.start) + 30);
		if (group.length && it.start >= groupEnd) flush();
		group.push(it);
		if (end > groupEnd) groupEnd = end;
	}
	if (group.length) flush();
	return res;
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
var signed = (t) => t.type === "income" ? t.amount_cents : -t.amount_cents;
function inPeriod(t, from, to) {
	return t.date >= from && t.date <= to;
}
/** Totaux des transactions CONFIRMÉES sur une période. */
function periodTotals(txs, from, to) {
	const list = txs.filter((t) => confirmed(t) && inPeriod(t, from, to));
	const incomeCents = sumCents(list.filter((t) => t.type === "income").map((t) => t.amount_cents));
	const expenseCents = sumCents(list.filter((t) => t.type === "expense").map((t) => t.amount_cents));
	return {
		incomeCents,
		expenseCents,
		netCents: incomeCents - expenseCents
	};
}
/** 1. Solde enregistré : soldes d'ouverture + transactions confirmées jusqu'à aujourd'hui. */
function recordedBalance(accounts, txs, today, accountId) {
	const accs = accounts.filter((a) => !accountId || a.id === accountId);
	const ids = new Set(accs.map((a) => a.id));
	return sumCents(accs.map((a) => a.opening_balance_cents || 0)) + sumCents(txs.filter((t) => confirmed(t) && t.date <= today && (!accountId ? true : ids.has(t.account))).map(signed));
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
/** Échéances à venir (récurrences non confirmées + transactions prévues) jusqu'à `until`. */
function upcomingDues(recurring, txs, from, until) {
	const settled = new Set(txs.filter((t) => t.recurring && t.due_key && t.status === "confirmed").map((t) => `${t.recurring}|${t.due_key}`));
	const plannedRec = new Map(txs.filter((t) => t.recurring && t.due_key && t.status === "planned").map((t) => [`${t.recurring}|${t.due_key}`, t]));
	const out = [];
	for (const r of recurring) for (const d of recurringDueDates(r, from, until)) {
		const k = `${r.id}|${d}`;
		if (settled.has(k)) continue;
		const planned = plannedRec.get(k);
		out.push({
			key: k,
			label: r.label,
			date: d,
			amountCents: planned?.amount_cents ?? r.amount_cents,
			type: r.type,
			recurringId: r.id,
			...planned ? { transactionId: planned.id } : {}
		});
	}
	for (const t of txs) {
		if (t.status !== "planned" || t.recurring || t.date < from || t.date > until) continue;
		out.push({
			key: `tx|${t.id}`,
			label: t.description,
			date: t.date,
			amountCents: t.amount_cents,
			type: t.type,
			transactionId: t.id
		});
	}
	return out.sort((a, b) => a.date.localeCompare(b.date));
}
/** Échéances passées non confirmées (en attente de confirmation par l'utilisatrice). */
function overdueDues(recurring, txs, today, lookbackDays = 60) {
	return upcomingDues(recurring, txs, addDays(today, -lookbackDays), addDays(today, -1));
}
/** 3. Solde prévisionnel en fin de mois : enregistré + échéances à venir du mois. */
function forecastBalance(recorded, upcoming) {
	return recorded + sumCents(upcoming.map((u) => u.type === "income" ? u.amountCents : -u.amountCents));
}
function savingsTotal(contribs, goalId) {
	return sumCents(contribs.filter((c) => !goalId || c.goal === goalId).map((c) => c.amount_cents));
}
function goalProjection(targetCents, targetDate, contribs, today) {
	const savedCents = savingsTotal(contribs);
	const remainingCents = Math.max(0, targetCents - savedCents);
	const pct = targetCents > 0 ? Math.min(100, savedCents / targetCents * 100) : 0;
	let monthlyNeededCents = null;
	if (targetDate && remainingCents > 0) {
		const months = Math.max(1, Math.ceil(diffDays(targetDate, today) / 30.4375));
		monthlyNeededCents = Math.ceil(remainingCents / months);
	}
	let estimatedDate = null;
	const since = addDays(today, -90);
	const recent = sumCents(contribs.filter((c) => c.date >= since && c.date <= today).map((c) => c.amount_cents));
	if (remainingCents === 0) estimatedDate = today;
	else if (recent > 0) {
		const perDay = recent / 90;
		estimatedDate = addDays(today, Math.ceil(remainingCents / perDay));
	}
	return {
		savedCents,
		remainingCents,
		pct,
		monthlyNeededCents,
		estimatedDate
	};
}
/**
* Suggestion de budget mensuel (mode mixte).
* Répartit le revenu attendu : d'abord les dépenses obligatoires (essentielles),
* basées sur la moyenne des 3 derniers mois ; ensuite l'épargne visée ;
* le reste est réparti sur les autres catégories au prorata de leur historique.
*/
function suggestBudgets(input) {
	const { expectedIncomeCents, categories, txs, month } = input;
	const savingsRate = input.savingsRatePct ?? 10;
	const start = `${month}-01`;
	const hist = spendByCategory(txs, addDays(start, -92), addDays(start, -1));
	const avg = (id) => Math.round((hist.get(id) ?? 0) / 3);
	const result = /* @__PURE__ */ new Map();
	let available = expectedIncomeCents;
	const essentials = categories.filter((c) => c.essential);
	const others = categories.filter((c) => !c.essential);
	const essentialNeed = sumCents(essentials.map((c) => avg(c.id)));
	const essentialScale = essentialNeed > available && essentialNeed > 0 ? available / essentialNeed : 1;
	for (const c of essentials) {
		const v = Math.floor(avg(c.id) * essentialScale);
		result.set(c.id, v);
		available -= v;
	}
	const savings = Math.max(0, Math.floor(expectedIncomeCents * savingsRate / 100));
	available = Math.max(0, available - savings);
	const otherHist = sumCents(others.map((c) => avg(c.id)));
	let distributed = 0;
	others.forEach((c, i) => {
		const share = otherHist > 0 ? Math.floor(available * avg(c.id) / otherHist) : Math.floor(available / Math.max(1, others.length));
		const v = i === others.length - 1 ? Math.max(0, available - distributed) : share;
		distributed += v;
		result.set(c.id, v);
	});
	return result;
}
/** Totaux par mois (AAAA-MM) pour les graphiques. */
function monthlySeries(txs, months) {
	return months.map((m) => {
		const from = `${m}-01`;
		const tot = periodTotals(txs, from, endOfMonth(from));
		return {
			month: m,
			incomeCents: tot.incomeCents,
			expenseCents: tot.expenseCents
		};
	});
}
function lastMonths(today, n) {
	const out = [];
	let d = startOfMonth(today);
	for (let i = 0; i < n; i++) {
		out.unshift(monthKey(d));
		d = startOfMonth(addDays(d, -1));
	}
	return out;
}
/** Montant saisi (« 12,50 » ou « 12.5 ») → centimes, sans flottant. */
function parseAmountToCents(input) {
	const s = input.replace(/\s| /g, "").replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(",", ".");
	const m = /^(\d{1,12})(?:\.(\d{1,2}))?$/.exec(s);
	if (!m) return null;
	const units = Number(m[1]);
	const cents = Number((m[2] ?? "").padEnd(2, "0"));
	return units * 100 + cents;
}
/** Centimes → chaîne éditable « 12.50 ». */
function centsToInput(cents) {
	if (!cents) return "";
	return `${Math.trunc(cents / 100)}.${String(Math.abs(cents) % 100).padStart(2, "0")}`;
}
export { smartCompare as A, parseDay as B, isOpen as C, nextOccurrence as D, isUpcoming as E, diffDays as F, todayIn as G, startOfMonth as H, endOfMonth as I, weekday as K, isDayStr as L, occurrencesBetween as M, addDays as N, refDay as O, addMonths as P, minToTime as R, duplicateData as S, isToday as T, startOfWeek as U, rangeDays as V, timeToMin as W, findConflicts as _, lastMonths as a, recurringDueDates as b, parseAmountToCents as c, savingsTotal as d, spendByCategory as f, buildCalendarItems as g, upcomingDues as h, goalProjection as i, topPriorities as j, shiftTaskDates as k, periodTotals as l, sumCents as m, centsToInput as n, monthlySeries as o, suggestBudgets as p, forecastBalance as r, overdueDues as s, budgetStatus as t, recordedBalance as u, itemsOnDay as v, isOverdue as w, PRIORITY_RANK as x, layoutColumns as y, monthGridDays as z };
