import { o as intlTag } from "./i18n_Dyh3qwZr.mjs";
import { TZDate } from "@date-fns/tz";
import { addDays, endOfMonth, endOfWeek, isSameDay, isSameMonth, startOfMonth, startOfWeek } from "date-fns";
// src/components/dashboard/registry.ts
var ALLOWED_SIZES = {
	priorities: [
		"md",
		"lg",
		"full"
	],
	planning: ["sm", "md"],
	calendar: ["sm", "md"],
	projects: [
		"sm",
		"md",
		"lg"
	],
	habits: [
		"sm",
		"md",
		"lg",
		"full"
	],
	finances: [
		"sm",
		"md",
		"lg"
	]
};
var DEFAULT_LAYOUT = [
	{
		id: "priorities",
		visible: true,
		order: 0,
		size: "lg"
	},
	{
		id: "calendar",
		visible: true,
		order: 1,
		size: "sm"
	},
	{
		id: "planning",
		visible: true,
		order: 2,
		size: "sm"
	},
	{
		id: "habits",
		visible: true,
		order: 3,
		size: "lg"
	},
	{
		id: "projects",
		visible: true,
		order: 4,
		size: "md"
	},
	{
		id: "finances",
		visible: true,
		order: 5,
		size: "md"
	}
];
// src/lib/utils/dates.ts
var DEFAULT_TIMEZONE = "Europe/Paris";
/** « Maintenant » dans le fuseau de l'utilisateur. */
function nowIn(timeZone = DEFAULT_TIMEZONE) {
	return TZDate.tz(timeZone);
}
function formatLongDate(date, locale, timeZone = DEFAULT_TIMEZONE) {
	return new Intl.DateTimeFormat(intlTag(locale), {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone
	}).format(date);
}
/** `timeZone` omis = date « murale » locale (grilles de calendrier construites côté client). */
function formatMonthYear(date, locale, timeZone) {
	return new Intl.DateTimeFormat(intlTag(locale), {
		month: "long",
		year: "numeric",
		...timeZone ? { timeZone } : {}
	}).format(date);
}
function formatDayNumber(date, locale) {
	return new Intl.NumberFormat(intlTag(locale)).format(date.getDate());
}
/** Initiales des jours, en commençant par lundi. */
function weekdayInitials(locale) {
	const fmt = new Intl.DateTimeFormat(intlTag(locale), {
		weekday: "narrow",
		timeZone: "UTC"
	});
	return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(Date.UTC(2024, 0, 1 + i, 12))));
}
function greetingKey(date) {
	const h = date.getHours();
	if (h < 12) return "morning";
	if (h < 18) return "afternoon";
	return "evening";
}
/** Grille mensuelle (semaines commençant le lundi). */
function monthGrid(month, today) {
	const start = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
	const end = endOfWeek(endOfMonth(month), { weekStartsOn: 1 });
	const cells = [];
	for (let d = start; d <= end; d = addDays(d, 1)) cells.push({
		date: d,
		inMonth: isSameMonth(d, month),
		isToday: isSameDay(d, today)
	});
	return cells;
}
/** Index stable (0‥n-1) basé sur le jour, pour la phrase du jour. */
function dayIndex(date, modulo) {
	const key = date.getFullYear() * 1e3 + Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 864e5);
	return modulo > 0 ? key % modulo : 0;
}
export { formatMonthYear as a, nowIn as c, DEFAULT_LAYOUT as d, formatLongDate as i, weekdayInitials as l, dayIndex as n, greetingKey as o, formatDayNumber as r, monthGrid as s, DEFAULT_TIMEZONE as t, ALLOWED_SIZES as u };
