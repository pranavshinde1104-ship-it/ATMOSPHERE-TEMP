import { ChartConfiguration } from 'chart.js';
import { Clock, Sun } from 'lucide-react';
import { useMemo, useState } from 'react';
import { TranslationDictionary } from '../i18n/translations';
import { AirQualityPayload } from '../types/airaware';
import { findBestOutdoorWindow, getAqiCategory } from '../utils/aqi';
import { ChartCanvas } from './ChartCanvas';

interface ForecastSectionProps {
  t: TranslationDictionary;
  data: AirQualityPayload | null;
  isDark: boolean;
}

export function ForecastSection({ t, data, isDark }: ForecastSectionProps) {
  const [horizon, setHorizon] = useState<'24h' | '72h'>('24h');

  const points = useMemo(() => {
    if (!data) return [];
    return horizon === '24h' ? data.hourlyForecast.slice(0, 24) : data.hourlyForecast.slice(0, 72);
  }, [data, horizon]);

  const bestWindow = useMemo(() => findBestOutdoorWindow(points), [points]);
  const bestMeta = bestWindow ? getAqiCategory(bestWindow.avgAqi) : null;

  const chartConfig: ChartConfiguration = useMemo(() => {
    const textColor = isDark ? '#94a3b8' : '#475569';
    const gridColor = isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.08)';

    return {
      type: 'line',
      data: {
        labels: points.map((pt) => {
          const dt = new Date(pt.time);
          return horizon === '24h'
            ? dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : `${dt.toLocaleDateString([], { weekday: 'short' })} ${dt.getHours()}:00`;
        }),
        datasets: [
          {
            label: t.forecast.chartLabel,
            data: points.map((pt) => pt.aqi),
            borderColor: '#0284c7',
            backgroundColor: isDark ? 'rgba(14, 165, 233, 0.14)' : 'rgba(2, 132, 199, 0.12)',
            borderWidth: 2.5,
            pointRadius: horizon === '24h' ? 3 : 1.5,
            pointHoverRadius: 5,
            fill: true,
            tension: 0.35,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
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
            ticks: { color: textColor, maxTicksLimit: 8, font: { size: 11 } },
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
  }, [points, horizon, isDark, t.forecast.chartLabel]);

  if (!data) return null;

  return (
    <section
      id="forecast"
      className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
              {t.forecast.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.forecast.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="Forecast range"
            className="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-900 self-start"
          >
            <button
              type="button"
              onClick={() => setHorizon('24h')}
              aria-pressed={horizon === '24h'}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                horizon === '24h'
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {t.forecast.tab24h}
            </button>
            <button
              type="button"
              onClick={() => setHorizon('72h')}
              aria-pressed={horizon === '72h'}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                horizon === '72h'
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {t.forecast.tab72h}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <ChartCanvas config={chartConfig} ariaLabel={t.forecast.title} heightClass="h-72 sm:h-80" />
          </div>

          {/* Best Time to Go Outside Highlight */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400">
                <Sun className="h-5 w-5" />
                <h3 className="text-base font-bold text-slate-950 dark:text-slate-50">
                  {t.forecast.bestWindowTitle}
                </h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {t.forecast.bestWindowDesc}
              </p>
            </div>

            {bestWindow && bestMeta ? (
              <div className="my-5 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  <span>
                    {new Date(bestWindow.startIso).toLocaleDateString([], {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-xl font-bold tabular-nums text-slate-950 dark:text-white">
                  {new Date(bestWindow.startIso).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}{' '}
                  –{' '}
                  {new Date(
                    new Date(bestWindow.endIso).getTime() + 3600_000
                  ).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
                <div className="mt-3 flex items-baseline justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {t.forecast.avgPredictedAqi}
                  </span>
                  <span className={`font-mono text-lg font-bold tabular-nums ${bestMeta.textClass}`}>
                    {bestWindow.avgAqi} · {t.aqi.categories[bestMeta.key].label}
                  </span>
                </div>
              </div>
            ) : (
              <p className="my-6 text-sm text-slate-600 dark:text-slate-400">
                {t.forecast.noGoodWindow}
              </p>
            )}

            <div className="text-xs text-slate-500 dark:text-slate-400">
              {data.location.name} · {horizon === '24h' ? t.forecast.tab24h : t.forecast.tab72h}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
