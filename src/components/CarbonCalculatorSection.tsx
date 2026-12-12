import { ChartConfiguration } from 'chart.js';
import { Leaf } from 'lucide-react';
import { useMemo, useState } from 'react';
import { TranslationDictionary } from '../i18n/translations';
import { CarbonInputs, CommuteMode, DietType } from '../types/airaware';
import { calculateCarbonFootprint, getPersonalizedCarbonTips } from '../utils/aqi';
import { ChartCanvas } from './ChartCanvas';
import { SmartImage } from './SmartImage';

interface CarbonCalculatorSectionProps {
  t: TranslationDictionary;
  isDark: boolean;
}

export function CarbonCalculatorSection({ t, isDark }: CarbonCalculatorSectionProps) {
  const [inputs, setInputs] = useState<CarbonInputs>({
    commuteMode: 'two_wheeler',
    dailyKm: 18,
    electricityKwh: 220,
    dietType: 'vegetarian',
    shortFlightsPerYear: 1,
    longFlightsPerYear: 0,
    lpgCylindersPerYear: 8,
  });

  const breakdown = useMemo(() => calculateCarbonFootprint(inputs), [inputs]);
  const tips = useMemo(
    () => getPersonalizedCarbonTips(inputs, breakdown, t),
    [inputs, breakdown, t]
  );

  const pieConfig: ChartConfiguration = useMemo(() => {
    const textColor = isDark ? '#cbd5e1' : '#334155';
    return {
      type: 'pie',
      data: {
        labels: [
          t.carbon.categories.commute,
          t.carbon.categories.electricity,
          t.carbon.categories.diet,
          t.carbon.categories.flights,
          t.carbon.categories.lpg,
        ],
        datasets: [
          {
            data: [
              breakdown.commuteKgYear,
              breakdown.electricityKgYear,
              breakdown.dietKgYear,
              breakdown.flightsKgYear,
              breakdown.lpgKgYear,
            ],
            backgroundColor: [
              '#0284c7',
              '#f59e0b',
              '#16a34a',
              '#8b5cf6',
              '#ec4899',
            ],
            borderColor: isDark ? '#0f172a' : '#ffffff',
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: textColor,
              padding: 14,
              boxWidth: 12,
              font: { size: 12 },
            },
          },
          tooltip: {
            backgroundColor: isDark ? '#0f172a' : '#ffffff',
            titleColor: isDark ? '#f8fafc' : '#0f172a',
            bodyColor: isDark ? '#cbd5e1' : '#334155',
            borderColor: isDark ? '#1e293b' : '#e2e8f0',
            borderWidth: 1,
          },
        },
      },
    };
  }, [breakdown, isDark, t.carbon.categories]);

  const indiaAvgPct = Math.min(100, Math.round((breakdown.totalTonnesYear / 6) * 100));

  return (
    <section
      id="carbon"
      className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
            <Leaf className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            {t.carbon.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t.carbon.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Input Form */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
              <SmartImage
                src="/src/assets/images/clean_mobility_solar_1797069065447.jpg"
                alt="Cyclists and electric tram passing solar-equipped urban buildings"
                className="aspect-[4/3] max-h-48 w-full object-cover"
                fallbackTitle={t.carbon.title}
              />
            </div>

            <div>
              <label
                htmlFor="carbon-commute-mode"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t.carbon.commuteMode}
              </label>
              <select
                id="carbon-commute-mode"
                value={inputs.commuteMode}
                onChange={(e) =>
                  setInputs((prev) => ({
                    ...prev,
                    commuteMode: e.target.value as CommuteMode,
                  }))
                }
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {(Object.keys(t.carbon.commuteModes) as CommuteMode[]).map((mode) => (
                  <option key={mode} value={mode}>
                    {t.carbon.commuteModes[mode]}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="carbon-km"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.carbon.dailyKm}
                </label>
                <input
                  id="carbon-km"
                  type="number"
                  min={0}
                  max={300}
                  value={inputs.dailyKm}
                  onChange={(e) =>
                    setInputs((prev) => ({
                      ...prev,
                      dailyKm: Math.max(0, Number(e.target.value)),
                    }))
                  }
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 font-mono text-sm tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label
                  htmlFor="carbon-kwh"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.carbon.electricityKwh}
                </label>
                <input
                  id="carbon-kwh"
                  type="number"
                  min={0}
                  max={5000}
                  value={inputs.electricityKwh}
                  onChange={(e) =>
                    setInputs((prev) => ({
                      ...prev,
                      electricityKwh: Math.max(0, Number(e.target.value)),
                    }))
                  }
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 font-mono text-sm tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="carbon-diet"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t.carbon.dietType}
              </label>
              <select
                id="carbon-diet"
                value={inputs.dietType}
                onChange={(e) =>
                  setInputs((prev) => ({
                    ...prev,
                    dietType: e.target.value as DietType,
                  }))
                }
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {(Object.keys(t.carbon.diets) as DietType[]).map((diet) => (
                  <option key={diet} value={diet}>
                    {t.carbon.diets[diet]}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="carbon-short-flights"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.carbon.shortFlights}
                </label>
                <input
                  id="carbon-short-flights"
                  type="number"
                  min={0}
                  max={100}
                  value={inputs.shortFlightsPerYear}
                  onChange={(e) =>
                    setInputs((prev) => ({
                      ...prev,
                      shortFlightsPerYear: Math.max(0, Number(e.target.value)),
                    }))
                  }
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 font-mono text-sm tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label
                  htmlFor="carbon-long-flights"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.carbon.longFlights}
                </label>
                <input
                  id="carbon-long-flights"
                  type="number"
                  min={0}
                  max={50}
                  value={inputs.longFlightsPerYear}
                  onChange={(e) =>
                    setInputs((prev) => ({
                      ...prev,
                      longFlightsPerYear: Math.max(0, Number(e.target.value)),
                    }))
                  }
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 font-mono text-sm tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label
                  htmlFor="carbon-lpg"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.carbon.lpgCylinders}
                </label>
                <input
                  id="carbon-lpg"
                  type="number"
                  min={0}
                  max={50}
                  value={inputs.lpgCylindersPerYear}
                  onChange={(e) =>
                    setInputs((prev) => ({
                      ...prev,
                      lpgCylindersPerYear: Math.max(0, Number(e.target.value)),
                    }))
                  }
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 font-mono text-sm tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          {/* Results, Pie Chart & 5 Personalized Tips */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.carbon.monthlyOutput}
                </p>
                <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-slate-950 dark:text-white">
                  {breakdown.totalKgMonth.toLocaleString()}{' '}
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    kg CO₂e
                  </span>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.carbon.yearlyOutput}
                </p>
                <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-slate-950 dark:text-white">
                  {breakdown.totalTonnesYear.toFixed(2)}{' '}
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    t CO₂e / yr
                  </span>
                </p>
              </div>
            </div>

            {/* National & Global Benchmark Bar */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
                <span>{t.carbon.indiaAvg}</span>
                <span>{t.carbon.globalAvg}</span>
              </div>
              <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full ${
                    breakdown.totalTonnesYear <= 2.2
                      ? 'bg-emerald-600'
                      : breakdown.totalTonnesYear <= 4.7
                      ? 'bg-amber-500'
                      : 'bg-red-600'
                  }`}
                  style={{ width: `${Math.max(4, indiaAvgPct)}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 md:col-span-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t.carbon.breakdownTitle}
                </h3>
                <ChartCanvas
                  config={pieConfig}
                  ariaLabel={t.carbon.breakdownTitle}
                  heightClass="h-60"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 md:col-span-7 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t.carbon.tipsTitle}
                </h3>
                <ol className="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  {tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span className="leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
