import { r as baseTag } from "./i18n_Dyh3qwZr.mjs";
import { t as formatCents } from "./money_Ct786AN0.mjs";
import { x as fmtMonth } from "./AppLayout_r26O4WEH.mjs";
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/finance/charts.tsx
/**
* Graphiques légers en SVG (sans bibliothèque externe).
* Palette validée (daltonisme + contraste) sur la surface crème.
*/
var CHART = {
	income: "#2475B8",
	expense: "#C9744A",
	single: "#C9744A",
	grid: "#E2D8CB",
	axis: "#6B6058"
};
function niceMax(v) {
	if (v <= 0) return 1;
	const p = 10 ** Math.floor(Math.log10(v));
	const n = v / p;
	return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}
/** Barres verticales (une ou plusieurs séries), axe unique, infobulle au survol / toucher. */
function Bars({ rows, series, format, axisFormat, rtl, caption }) {
	const [hover, setHover] = useState(null);
	const W = 600;
	const H = 240;
	const pad = {
		top: 12,
		bottom: 28,
		side: 48
	};
	const max = niceMax(Math.max(0, ...rows.flatMap((r) => series.map((s) => r.values[s.key] ?? 0))));
	const plotW = W - pad.side - 8;
	const plotH = H - pad.top - pad.bottom;
	const band = plotW / Math.max(1, rows.length);
	const gap = 2;
	const barW = Math.max(4, Math.min(28, (band * .7 - gap * (series.length - 1)) / series.length));
	const x0 = rtl ? 8 : pad.side;
	const ticks = [
		0,
		.25,
		.5,
		.75,
		1
	].map((f) => f * max);
	const order = rtl ? [...rows.keys()].reverse() : [...rows.keys()];
	return /* @__PURE__ */ jsxs("figure", {
		className: "relative",
		children: [
			/* @__PURE__ */ jsxs("svg", {
				viewBox: `0 0 ${W} ${H}`,
				className: "h-auto w-full",
				role: "img",
				"aria-label": caption,
				children: [ticks.map((tk) => {
					const y = pad.top + plotH - tk / max * plotH;
					return /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("line", {
						x1: x0,
						x2: x0 + plotW,
						y1: y,
						y2: y,
						stroke: CHART.grid,
						strokeDasharray: tk ? "3 3" : void 0
					}), /* @__PURE__ */ jsx("text", {
						x: rtl ? x0 + plotW + 4 : pad.side - 6,
						y: y + 4,
						fontSize: "11",
						fill: CHART.axis,
						textAnchor: rtl ? "start" : "end",
						children: axisFormat(tk)
					})] }, tk);
				}), order.map((ri, pos) => {
					const r = rows[ri];
					const groupW = barW * series.length + gap * (series.length - 1);
					const gx = x0 + pos * band + (band - groupW) / 2;
					return /* @__PURE__ */ jsxs("g", {
						onMouseEnter: () => setHover(ri),
						onMouseLeave: () => setHover(null),
						onClick: () => setHover(hover === ri ? null : ri),
						children: [
							/* @__PURE__ */ jsx("rect", {
								x: x0 + pos * band,
								y: pad.top,
								width: band,
								height: plotH,
								fill: hover === ri ? "rgb(47 41 37 / 0.05)" : "transparent"
							}),
							series.map((s, si) => {
								const v = r.values[s.key] ?? 0;
								const h = v / max * plotH;
								const x = gx + si * (barW + gap);
								const y = pad.top + plotH - h;
								const rad = Math.min(4, h);
								return v > 0 ? /* @__PURE__ */ jsx("path", {
									d: `M${x},${pad.top + plotH} V${y + rad} Q${x},${y} ${x + rad},${y} H${x + barW - rad} Q${x + barW},${y} ${x + barW},${y + rad} V${pad.top + plotH} Z`,
									fill: s.color
								}, s.key) : null;
							}),
							/* @__PURE__ */ jsx("text", {
								x: x0 + pos * band + band / 2,
								y: 232,
								fontSize: "12",
								fill: CHART.axis,
								textAnchor: "middle",
								children: r.label
							})
						]
					}, r.full);
				})]
			}),
			hover !== null && rows[hover] && /* @__PURE__ */ jsxs("div", {
				className: "pointer-events-none absolute top-2 start-1/2 -translate-x-1/2 rounded-xl border border-line bg-surface px-3 py-2 text-xs shadow-lift rtl:translate-x-1/2",
				children: [/* @__PURE__ */ jsx("p", {
					className: "mb-1 font-semibold text-ink",
					children: rows[hover].full
				}), series.map((s) => /* @__PURE__ */ jsxs("p", {
					className: "flex items-center gap-2 text-ink",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "size-2.5 rounded-sm",
							style: { background: s.color },
							"aria-hidden": true
						}),
						s.name,
						" : ",
						/* @__PURE__ */ jsx("span", {
							className: "font-semibold tabular-nums",
							children: format(rows[hover].values[s.key] ?? 0)
						})
					]
				}, s.key))]
			}),
			series.length > 1 && /* @__PURE__ */ jsx("figcaption", {
				className: "mt-1 flex justify-center gap-4 text-xs text-ink-2",
				children: series.map((s) => /* @__PURE__ */ jsxs("span", {
					className: "inline-flex items-center gap-1.5",
					children: [/* @__PURE__ */ jsx("span", {
						className: "size-2.5 rounded-sm",
						style: { background: s.color },
						"aria-hidden": true
					}), s.name]
				}, s.key))
			}),
			/* @__PURE__ */ jsx("div", {
				className: "sr-only",
				children: /* @__PURE__ */ jsxs("table", { children: [/* @__PURE__ */ jsx("caption", { children: caption }), /* @__PURE__ */ jsx("tbody", { children: rows.map((r) => /* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsx("th", {
					scope: "row",
					children: r.full
				}), series.map((s) => /* @__PURE__ */ jsxs("td", { children: [
					s.name,
					" : ",
					format(r.values[s.key] ?? 0)
				] }, s.key))] }, r.full)) })] })
			})
		]
	});
}
/** Revenus vs dépenses par mois (barres groupées). */
function IncomeExpenseChart({ data, locale, currency, t }) {
	const short = new Intl.DateTimeFormat(locale === "fa" ? "fa-IR-u-ca-gregory" : baseTag(locale), {
		month: "short",
		timeZone: "UTC"
	});
	const compact = new Intl.NumberFormat(baseTag(locale), {
		notation: "compact",
		maximumFractionDigits: 1
	});
	return /* @__PURE__ */ jsx(Bars, {
		rows: data.map((d) => ({
			label: short.format(/* @__PURE__ */ new Date(`${d.month}-01T12:00:00Z`)),
			full: fmtMonth(`${d.month}-01`, locale),
			values: {
				income: d.incomeCents,
				expense: d.expenseCents
			}
		})),
		series: [{
			key: "income",
			name: t("finance.income"),
			color: CHART.income
		}, {
			key: "expense",
			name: t("finance.expense"),
			color: CHART.expense
		}],
		format: (v) => formatCents(v, currency, locale),
		axisFormat: (v) => compact.format(v / 100),
		rtl: locale === "fa",
		caption: t("finance.overview.evolution")
	});
}
/** Dépenses par catégorie : barres horizontales, une seule teinte, valeurs étiquetées. */
function CategoryBars({ data, locale, currency, caption }) {
	const money = (v) => formatCents(v, currency, locale);
	const rows = [...data].sort((a, b) => b.cents - a.cents).slice(0, 8);
	const top = rows[0]?.cents ?? 0;
	return /* @__PURE__ */ jsxs("figure", { children: [/* @__PURE__ */ jsx("ul", {
		className: "flex flex-col gap-2",
		"aria-hidden": true,
		children: rows.map((r) => /* @__PURE__ */ jsxs("li", {
			className: "grid grid-cols-[minmax(0,7rem)_1fr_auto] items-center gap-2 text-sm",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "truncate",
					children: r.name
				}),
				/* @__PURE__ */ jsx("span", {
					className: "h-3 rounded-e-[4px] bg-ink/5",
					children: /* @__PURE__ */ jsx("span", {
						className: "block h-3 rounded-e-[4px]",
						style: {
							width: `${top ? Math.max(2, r.cents / top * 100) : 0}%`,
							background: CHART.single
						}
					})
				}),
				/* @__PURE__ */ jsx("span", {
					className: "text-end tabular-nums text-ink-2",
					children: money(r.cents)
				})
			]
		}, r.name))
	}), /* @__PURE__ */ jsx("div", {
		className: "sr-only",
		children: /* @__PURE__ */ jsxs("table", { children: [/* @__PURE__ */ jsx("caption", { children: caption }), /* @__PURE__ */ jsx("tbody", { children: rows.map((r) => /* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsx("td", { children: r.name }), /* @__PURE__ */ jsx("td", { children: money(r.cents) })] }, r.name)) })] })
	})] });
}
/** Série simple (ex. tâches terminées par semaine). */
function SimpleBars({ data, label, valueFormat }) {
	const fmt = valueFormat ?? ((v) => String(Math.round(v)));
	return /* @__PURE__ */ jsx(Bars, {
		rows: data.map((d) => ({
			label: d.label,
			full: d.label,
			values: { v: d.value }
		})),
		series: [{
			key: "v",
			name: label,
			color: CHART.single
		}],
		format: fmt,
		axisFormat: fmt,
		rtl: typeof document !== "undefined" && document.documentElement.dir === "rtl",
		caption: label
	});
}
export { IncomeExpenseChart as n, SimpleBars as r, CategoryBars as t };
