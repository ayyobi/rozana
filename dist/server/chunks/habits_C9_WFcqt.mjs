import { K as weekday, N as addDays } from "./compute_7WKSwjKx.mjs";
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
function habitStats(h, logs, from, to, today) {
	const byDay = new Map(logs.filter((l) => l.habit === h.id).map((l) => [l.date, l]));
	let scheduled = 0;
	let done = 0;
	let run = 0;
	let best = 0;
	for (let d = from; d <= to && d <= today; d = addDays(d, 1)) {
		if (!scheduledOn(h, d)) continue;
		const ok = isDone(h, byDay.get(d));
		if (d === today && !ok) continue;
		scheduled++;
		if (ok) {
			done++;
			run++;
			best = Math.max(best, run);
		} else run = 0;
	}
	return {
		scheduled,
		done,
		rate: scheduled ? Math.round(done / scheduled * 100) : null,
		streak: run,
		best
	};
}
export { isDone as n, scheduledOn as r, habitStats as t };
