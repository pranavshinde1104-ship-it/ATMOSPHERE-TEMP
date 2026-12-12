import { BookOpen, HeartPulse, ShieldAlert, Wind } from 'lucide-react';
import { useState } from 'react';
import { TranslationDictionary } from '../i18n/translations';
import { AirQualityPayload, GeoLocationInfo, Language, PollutantKey } from '../types/airaware';
import { getHealthTier, WHO_GUIDELINES } from '../utils/aqi';
import { AiAtmosphericPanel } from './AiAtmosphericPanel';
import { AqiGauge } from './AqiGauge';
import { DispersionAndCompareSection } from './DispersionAndCompareSection';
import { SmartImage } from './SmartImage';

interface DashboardSectionProps {
  t: TranslationDictionary;
  data: AirQualityPayload | null;
  loading: boolean;
  language: Language;
  onSelectCity: (loc: GeoLocationInfo) => void;
}

const POLLUTANT_KEYS: PollutantKey[] = ['pm2_5', 'pm10', 'no2', 'so2', 'co', 'o3'];

export function DashboardSection({
  t,
  data,
  loading,
  language,
  onSelectCity,
}: DashboardSectionProps) {
  const [selectedEduPollutant, setSelectedEduPollutant] = useState<PollutantKey>('pm2_5');

  if (loading || !data) {
    return (
      <section id="dashboard" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="h-96 animate-pulse rounded-xl border border-slate-200 bg-white lg:col-span-5 dark:border-slate-800 dark:bg-slate-900" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
            {POLLUTANT_KEYS.map((k) => (
              <div
                key={k}
                className="h-44 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const tier = getHealthTier(data.currentAqi);
  const advice = t.health.adviceByTier[tier];

  return (
    <section id="dashboard" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      {/* Live AQI Gauge + Pollutant Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <AqiGauge
            aqi={data.currentAqi}
            europeanAqi={data.europeanAqi}
            dominantPollutant={data.dominantPollutant}
            t={t}
          />
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
              {t.pollutants.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.pollutants.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {POLLUTANT_KEYS.map((key) => {
              const value = data.pollutants[key];
              const guideline = WHO_GUIDELINES[key];
              const pct = Math.min(100, Math.round((value / (guideline * 2)) * 100));
              const isElevated = value > guideline;
              const info = t.pollutants.names[key];

              return (
                <div
                  key={key}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                        {info.name}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          isElevated
                            ? 'text-orange-700 dark:text-orange-400'
                            : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {isElevated ? `▲ ${t.pollutants.elevated}` : `● ${t.pollutants.withinLimit}`}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                      {info.fullName}
                    </p>
                  </div>

                  <div className="my-3 flex items-baseline gap-1.5">
                    <span className="font-mono text-2xl font-bold tabular-nums text-slate-950 dark:text-white">
                      {key === 'co' ? Math.round(value) : value.toFixed(1)}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {info.unit}
                    </span>
                  </div>

                  <div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full ${
                          isElevated ? 'bg-orange-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${Math.max(8, pct)}%` }}
                      />
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                      {t.pollutants.whoGuideline}: {guideline} {info.unit}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Targeted Health Advice */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
              <HeartPulse className="h-5 w-5 text-sky-600 dark:text-sky-400" />
              {t.health.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.health.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              { title: t.health.groups.general, body: advice.general },
              { title: t.health.groups.children, body: advice.children },
              { title: t.health.groups.elderly, body: advice.elderly },
              { title: t.health.groups.sensitive, body: advice.sensitive },
            ] as const
          ).map((group) => (
            <div
              key={group.title}
              className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/60"
            >
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {group.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-200 pt-4 sm:grid-cols-3 dark:border-slate-800">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
            <div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {t.health.actionLabels.mask}
              </p>
              <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">{advice.mask}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Wind className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
            <div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {t.health.actionLabels.windows}
              </p>
              <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">{advice.windows}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <HeartPulse className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
            <div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {t.health.actionLabels.exercise}
              </p>
              <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">{advice.exercise}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pollution Education */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
              <BookOpen className="h-5 w-5 text-sky-600 dark:text-sky-400" />
              {t.education.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.education.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.education.title}
            className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800"
          >
            {POLLUTANT_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selectedEduPollutant === key}
                onClick={() => setSelectedEduPollutant(key)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedEduPollutant === key
                    ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {t.pollutants.names[key].name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-lg border border-slate-200 lg:col-span-4 dark:border-slate-800">
            <SmartImage
              src="/src/assets/images/pollutant_air_science_1797069065429.jpg"
              alt="Laboratory air sampling cylinders and optical particulate monitoring instruments"
              className="aspect-[4/3] w-full lg:h-full object-cover"
              fallbackTitle={t.pollutants.names[selectedEduPollutant].name}
            />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-8 content-center">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                {t.education.whatIsIt} · {t.pollutants.names[selectedEduPollutant].fullName}
              </p>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {t.education.items[selectedEduPollutant].what}
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                {t.education.causes}
              </p>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {t.education.items[selectedEduPollutant].causes}
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                {t.education.effects}
              </p>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {t.education.items[selectedEduPollutant].effects}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Upgraded: AI Atmospheric Briefing & Meteorological Dispersion + Multi-City Matrix */}
      <AiAtmosphericPanel data={data} language={language} />
      <DispersionAndCompareSection
        data={data}
        language={language}
        onSelectCity={onSelectCity}
      />
    </section>
  );
}
