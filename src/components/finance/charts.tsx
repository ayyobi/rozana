import { useState } from 'react';
import { useTranslations, type Locale } from '@/i18n';
import { formatCents } from '@/lib/finance/money';
import { fmtMonth } from '@/lib/utils/format';

/**
 * Graphiques légers en SVG (sans bibliothèque externe).
 * Palette validée (daltonisme + contraste) sur la surface crème.
 */
export const CHART = { income: '#2475B8', expense: '#C9744A', single: '#C9744A', grid: '#E2D8CB', axis: '#6B6058' };

type T = ReturnType<typeof useTranslations>;

function niceMax(v: number): number {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

interface Series {
  key: string;
  name: string;
  color: string;
}

/** Barres verticales (une ou plusieurs séries), axe unique, infobulle au survol / toucher. */
function Bars({
  rows,
  series,
  format,
  axisFormat,
  rtl,
  caption,
}: {
  rows: Array<{ label: string; full: string; values: Record<string, number> }>;
  series: Series[];
  format: (v: number) => string;
  axisFormat: (v: number) => string;
  rtl: boolean;
  caption: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 600;
  const H = 240;
  const pad = { top: 12, bottom: 28, side: 48 };
  const max = niceMax(Math.max(0, ...rows.flatMap((r) => series.map((s) => r.values[s.key] ?? 0))));
  const plotW = W - pad.side - 8;
  const plotH = H - pad.top - pad.bottom;
  const band = plotW / Math.max(1, rows.length);
  const gap = 2;
  const barW = Math.max(4, Math.min(28, (band * 0.7 - gap * (series.length - 1)) / series.length));
  const x0 = rtl ? 8 : pad.side;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * max);
  const order = rtl ? [...rows.keys()].reverse() : [...rows.keys()];

  return (
    <figure className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={caption}>
        {ticks.map((tk) => {
          const y = pad.top + plotH - (tk / max) * plotH;
          return (
            <g key={tk}>
              <line x1={x0} x2={x0 + plotW} y1={y} y2={y} stroke={CHART.grid} strokeDasharray={tk ? '3 3' : undefined} />
              <text x={rtl ? x0 + plotW + 4 : pad.side - 6} y={y + 4} fontSize="11" fill={CHART.axis} textAnchor={rtl ? 'start' : 'end'}>
                {axisFormat(tk)}
              </text>
            </g>
          );
        })}
        {order.map((ri, pos) => {
          const r = rows[ri]!;
          const groupW = barW * series.length + gap * (series.length - 1);
          const gx = x0 + pos * band + (band - groupW) / 2;
          return (
            <g key={r.full} onMouseEnter={() => setHover(ri)} onMouseLeave={() => setHover(null)} onClick={() => setHover(hover === ri ? null : ri)}>
              <rect x={x0 + pos * band} y={pad.top} width={band} height={plotH} fill={hover === ri ? 'rgb(47 41 37 / 0.05)' : 'transparent'} />
              {series.map((s, si) => {
                const v = r.values[s.key] ?? 0;
                const h = (v / max) * plotH;
                const x = gx + si * (barW + gap);
                const y = pad.top + plotH - h;
                const rad = Math.min(4, h);
                return v > 0 ? (
                  <path key={s.key} d={`M${x},${pad.top + plotH} V${y + rad} Q${x},${y} ${x + rad},${y} H${x + barW - rad} Q${x + barW},${y} ${x + barW},${y + rad} V${pad.top + plotH} Z`} fill={s.color} />
                ) : null;
              })}
              <text x={x0 + pos * band + band / 2} y={H - 8} fontSize="12" fill={CHART.axis} textAnchor="middle">
                {r.label}
              </text>
            </g>
          );
        })}
      </svg>
      {hover !== null && rows[hover] && (
        <div className="pointer-events-none absolute top-2 start-1/2 -translate-x-1/2 rounded-xl border border-line bg-surface px-3 py-2 text-xs shadow-lift rtl:translate-x-1/2">
          <p className="mb-1 font-semibold text-ink">{rows[hover]!.full}</p>
          {series.map((s) => (
            <p key={s.key} className="flex items-center gap-2 text-ink">
              <span className="size-2.5 rounded-sm" style={{ background: s.color }} aria-hidden />
              {s.name} : <span className="font-semibold tabular-nums">{format(rows[hover]!.values[s.key] ?? 0)}</span>
            </p>
          ))}
        </div>
      )}
      {series.length > 1 && (
        <figcaption className="mt-1 flex justify-center gap-4 text-xs text-ink-2">
          {series.map((s) => (
            <span key={s.key} className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm" style={{ background: s.color }} aria-hidden />
              {s.name}
            </span>
          ))}
        </figcaption>
      )}
      <div className="sr-only"><table>
        <caption>{caption}</caption>
        <tbody>
          {rows.map((r) => (
            <tr key={r.full}>
              <th scope="row">{r.full}</th>
              {series.map((s) => (
                <td key={s.key}>
                  {s.name} : {format(r.values[s.key] ?? 0)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table></div>
    </figure>
  );
}

/** Revenus vs dépenses par mois (barres groupées). */
export function IncomeExpenseChart({ data, locale, currency, t }: { data: Array<{ month: string; incomeCents: number; expenseCents: number }>; locale: Locale; currency: string; t: T }) {
  const short = new Intl.DateTimeFormat(locale === 'fa' ? 'fa-IR-u-ca-gregory' : 'fr-FR', { month: 'short', timeZone: 'UTC' });
  const compact = new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'fr-FR', { notation: 'compact', maximumFractionDigits: 1 });
  return (
    <Bars
      rows={data.map((d) => ({ label: short.format(new Date(`${d.month}-01T12:00:00Z`)), full: fmtMonth(`${d.month}-01`, locale), values: { income: d.incomeCents, expense: d.expenseCents } }))}
      series={[
        { key: 'income', name: t('finance.income'), color: CHART.income },
        { key: 'expense', name: t('finance.expense'), color: CHART.expense },
      ]}
      format={(v) => formatCents(v, currency, locale)}
      axisFormat={(v) => compact.format(v / 100)}
      rtl={locale === 'fa'}
      caption={t('finance.overview.evolution')}
    />
  );
}

/** Dépenses par catégorie : barres horizontales, une seule teinte, valeurs étiquetées. */
export function CategoryBars({ data, locale, currency, caption }: { data: Array<{ name: string; cents: number }>; locale: Locale; currency: string; t?: T; caption: string }) {
  const money = (v: number) => formatCents(v, currency, locale);
  const rows = [...data].sort((a, b) => b.cents - a.cents).slice(0, 8);
  const top = rows[0]?.cents ?? 0;
  return (
    <figure>
      <ul className="flex flex-col gap-2" aria-hidden>
        {rows.map((r) => (
          <li key={r.name} className="grid grid-cols-[minmax(0,7rem)_1fr_auto] items-center gap-2 text-sm">
            <span className="truncate">{r.name}</span>
            <span className="h-3 rounded-e-[4px] bg-ink/5">
              <span className="block h-3 rounded-e-[4px]" style={{ width: `${top ? Math.max(2, (r.cents / top) * 100) : 0}%`, background: CHART.single }} />
            </span>
            <span className="text-end tabular-nums text-ink-2">{money(r.cents)}</span>
          </li>
        ))}
      </ul>
      <div className="sr-only"><table>
        <caption>{caption}</caption>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td>{r.name}</td>
              <td>{money(r.cents)}</td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </figure>
  );
}

/** Série simple (ex. tâches terminées par semaine). */
export function SimpleBars({ data, label, valueFormat }: { data: Array<{ label: string; value: number }>; label: string; valueFormat?: (v: number) => string }) {
  const fmt = valueFormat ?? ((v: number) => String(Math.round(v)));
  return (
    <Bars
      rows={data.map((d) => ({ label: d.label, full: d.label, values: { v: d.value } }))}
      series={[{ key: 'v', name: label, color: CHART.single }]}
      format={fmt}
      axisFormat={fmt}
      rtl={typeof document !== 'undefined' && document.documentElement.dir === 'rtl'}
      caption={label}
    />
  );
}
