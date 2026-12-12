import { ChartConfiguration } from 'chart.js';
import { ArrowDownRight, ArrowRight, ArrowUpRight, CalendarRange } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { TranslationDictionary } from '../i18n/translations';
import { AirQualityPayload } from '../types/airaware';
import { ChartCanvas } from './ChartCanvas';

interface HistorySectionProps {
  t: TranslationDictionary;
  data: AirQualityPayload | null;
  isDark: boolean;
}

export function HistorySection({ t, data, isDark }: HistorySectionProps) {
  const [range, setRange] = useState<'7d' | '3m' | '6m'>('7d');
  const [compareIdxA, setCompareIdxA] = useState<number>(0);
  const [compareIdxB, setCompareIdxB] = useState<number>(0);

  const activeItems = useMemo(() => {
    if (!data) return [];
    if (range === '7d') {
      return data.past7Days.map((d) => ({
        id: d.date,
        label: new Date(d.date + 'T00:00:00').toLocaleDateString([], {
          month: 'short',
          day: 'numeric',
        }),
        avgAqi: d.avgAqi,
        peakAqi: d.maxAqi,
      }));
    }
    const sliceCount = range === '3m' ? 3 : 6;
    return data.past6Months.slice(-sliceCount).map((m) => ({
      id: m.monthKey,
      label: m.label,
      avgAqi: m.avgAqi,
      peakAqi: m.peakAqi,
    }));
  }, [data, range]);

  useEffect(() => {
    if (activeItems.length > 0) {
      setCompareIdxA(0);
      setCompareIdxB(activeItems.length - 1);
    }
  }, [activeItems.length, range]);

  const itemA = activeItems[compareIdxA] ?? activeItems[0];
  const itemB = activeItems[compareIdxB] ?? activeItems[activeItems.length - 1];

  const trendInfo = useMemo(() => {
    if (activeItems.length < 2) {
      return { status: 'stable' as const, diff: 0 };
    }
    const first = activeItems[0].avgAqi;
    const last = activeItems[activeItems.length - 1].avgAqi;
    const diff = last - first;
    if (diff <= -6) return { status: 'improving' as const, diff };
    if (diff >= 6) return { status: 'worsening' as const, diff };
    return { status: 'stable' as const, diff };
  }, [activeItems]);

  const chartConfig: ChartConfiguration = useMemo(() => {
    const textColor = isDark ? '#94a3b8' : '#475569';
    const gridColor = isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.08)';
    const isBar = range === '7d';

    return {
      type: isBar ? 'bar' : 'line',
      data: {
        labels: activeItems.map((i) => i.label),
        datasets: [
          {
            label: t.history.avgAqi,
            data: activeItems.map((i) => i.avgAqi),
            backgroundColor: isBar
              ? activeItems.map((i) =>
                  i.avgAqi > 150
                    ? 'rgba(220, 38, 38, 0.78)'
                    : i.avgAqi > 100
                    ? 'rgba(234, 88, 12, 0.78)'
                    : 'rgba(2, 132, 199, 0.78)'
                )
              : isDark
              ? 'rgba(14, 165, 233, 0.15)'
              : 'rgba(2, 132, 199, 0.12)',
            borderColor: '#0284c7',
            borderWidth: isBar ? 0 : 2.5,
            borderRadius: isBar ? 6 : 0,
            fill: !isBar,
            tension: 0.3,
          },
          {
            label: t.history.peakAqi,
            data: activeItems.map((i) => i.peakAqi),
            backgroundColor: isBar ? 'rgba(148, 163, 184, 0.35)' : 'transparent',
            borderColor: '#f59e0b',
            borderWidth: isBar ? 0 : 2,
            borderDash: isBar ? undefined : [5, 4],
            borderRadius: isBar ? 6 : 0,
            fill: false,
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            labels: { color: textColor, boxWidth: 12, font: { size: 12 } },
          },
          tooltip: {
            backgroundColor: isDark ? '#0f172a' : '#ffffff',
            titleColor: isDark ? '#f8fafc' : '#0f172a',
            bodyColor: isDark ? '#cbd5e1' : '#334155',
            borderColor: isDark ? '#1e293b' : '#e2e8f0',
            borderWidth: 1,
          },
        },
        scales: {
          x: {
            ticks: { color: textColor, font: { size: 11 } },
            grid: { display: false },
          },
          y: {
            beginAtZero: true,
            ticks: { color: textColor, font: { size: 11 } },
            grid: { color: gridColor },
          },
        },
      },
    };
  }, [activeItems, range, isDark, t.history.avgAqi, t.history.peakAqi]);

  if (!data || activeItems.length === 0) return null;

  const delta = itemA && itemB ? itemB.avgAqi - itemA.avgAqi : 0;

  return (
    <section
      id="history"
      className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
              {t.history.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.history.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="History timeframe"
            className="inline-flex rounded-lg bg-slate-200/80 p-1 dark:bg-slate-900 self-start"
          >
            {(
              [
                { id: '7d', label: t.history.tab7d },
                { id: '3m', label: t.history.tab3m },
                { id: '6m', label: t.history.tab6m },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRange(tab.id)}
                aria-pressed={range === tab.id}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  range === tab.id
                    ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <ChartCanvas config={chartConfig} ariaLabel={t.history.title} heightClass="h-72 sm:h-80" />
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900 space-y-5">
            {/* Trend Summary */}
            <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/70">
              <div className="flex items-center gap-2">
                {trendInfo.status === 'improving' ? (
                  <ArrowDownRight className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                ) : trendInfo.status === 'worsening' ? (
                  <ArrowUpRight className="h-5 w-5 text-red-600 dark:text-red-400" />
                ) : (
                  <ArrowRight className="h-5 w-5 text-sky-600 dark:text-sky-400" />
                )}
                <p
                  className={`text-sm font-semibold ${
                    trendInfo.status === 'improving'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : trendInfo.status === 'worsening'
                      ? 'text-red-700 dark:text-red-400'
                      : 'text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {trendInfo.status === 'improving'
                    ? t.history.trendImproving
                    : trendInfo.status === 'worsening'
                    ? t.history.trendWorsening
                    : t.history.trendStable}
                </p>
              </div>
              <p className="mt-1 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                {activeItems[0].label} ({activeItems[0].avgAqi}) →{' '}
                {activeItems[activeItems.length - 1].label} (
                {activeItems[activeItems.length - 1].avgAqi})
              </p>
            </div>

            {/* Compare Two Dates / Months */}
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                <CalendarRange className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                {t.history.compareTitle}
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="compare-a"
                    className="block text-xs font-medium text-slate-500 dark:text-slate-400"
                  >
                    {t.history.compareA}
                  </label>
                  <select
                    id="compare-a"
                    value={compareIdxA}
                    onChange={(e) => setCompareIdxA(Number(e.target.value))}
                    className="mt-1 h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    {activeItems.map((item, idx) => (
                      <option key={item.id} value={idx}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="compare-b"
                    className="block text-xs font-medium text-slate-500 dark:text-slate-400"
                  >
                    {t.history.compareB}
                  </label>
                  <select
                    id="compare-b"
                    value={compareIdxB}
                    onChange={(e) => setCompareIdxB(Number(e.target.value))}
                    className="mt-1 h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    {activeItems.map((item, idx) => (
                      <option key={item.id} value={idx}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {itemA && itemB && (
                <div className="grid grid-cols-3 gap-2 rounded-lg border border-slate-200 p-3 text-center dark:border-slate-800">
                  <div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{itemA.label}</p>
                    <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      {itemA.avgAqi}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{itemB.label}</p>
                    <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      {itemB.avgAqi}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t.history.deltaLabel}
                    </p>
                    <p
                      className={`mt-0.5 font-mono text-lg font-bold tabular-nums ${
                        delta < 0
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : delta > 0
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {delta > 0 ? `+${delta}` : delta}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
