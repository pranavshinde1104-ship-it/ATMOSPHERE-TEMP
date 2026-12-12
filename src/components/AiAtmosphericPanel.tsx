import { Cpu, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { UPGRADE_TRANSLATIONS } from '../i18n/upgradeTranslations';
import { AiBriefing, AirQualityPayload, Language } from '../types/airaware';

interface AiAtmosphericPanelProps {
  data: AirQualityPayload;
  language: Language;
}

export function AiAtmosphericPanel({ data, language }: AiAtmosphericPanelProps) {
  const u = UPGRADE_TRANSLATIONS[language];
  const [briefing, setBriefing] = useState<AiBriefing | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setBriefing(null);
    setErrorMsg(null);
  }, [data.location.latitude, data.location.longitude, language]);

  async function requestBriefing() {
    setLoading(true);
    setErrorMsg(null);

    const peak24h = data.hourlyForecast
      .slice(0, 24)
      .reduce((max, pt) => Math.max(max, pt.aqi), data.currentAqi);

    try {
      const res = await fetch('/api/ai-briefing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          locationName: data.location.name,
          currentAqi: data.currentAqi,
          dominantPollutant: data.dominantPollutant,
          pollutants: data.pollutants,
          weather: {
            ...data.weather,
            dispersionLabel: u.dispersion.tiers[data.weather.dispersionTier],
          },
          forecastPeakAqi: peak24h,
          language,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || `Request failed (${res.status})`);
      }
      setBriefing(json.briefing);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to reach AI analyst endpoint.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
            <Cpu className="h-5 w-5 text-sky-600 dark:text-sky-400" />
            {u.ai.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{u.ai.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={requestBriefing}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-60 dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          {loading ? u.ai.generating : briefing ? u.ai.refreshButton : u.ai.generateButton}
        </button>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
        >
          {errorMsg}
        </div>
      )}

      {!briefing && !loading && !errorMsg && (
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">{u.ai.emptyPrompt}</p>
      )}

      {loading && (
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-24 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800"
            />
          ))}
        </div>
      )}

      {briefing && !loading && (
        <div className="mt-4 space-y-4">
          <p className="text-base font-semibold text-slate-950 dark:text-white">
            {briefing.headline}
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/70">
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                {u.ai.dispersionHeading}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {briefing.dispersionOutlook}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/70">
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                {u.ai.actionHeading}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {briefing.recommendedAction}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/70">
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                {u.ai.healthHeading}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {briefing.healthAdvisory}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
