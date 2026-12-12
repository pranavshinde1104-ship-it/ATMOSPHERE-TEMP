import { AlertTriangle, GraduationCap } from 'lucide-react';
import { useMemo } from 'react';
import { TranslationDictionary } from '../i18n/translations';
import { AirQualityPayload } from '../types/airaware';
import { SmartImage } from './SmartImage';

interface SchoolModeSectionProps {
  t: TranslationDictionary;
  data: AirQualityPayload | null;
  enabled: boolean;
  onToggle: (next: boolean) => void;
}

export function SchoolModeSection({
  t,
  data,
  enabled,
  onToggle,
}: SchoolModeSectionProps) {
  const schoolSlots = useMemo(() => {
    if (!data) return [];
    // Build 06:00 - 17:00 timeline from today/tomorrow forecast
    const hours = data.hourlyForecast.filter((pt) => {
      const h = new Date(pt.time).getHours();
      return h >= 6 && h <= 17;
    });

    // Ensure 12 clean slots (06:00 through 17:00)
    const uniqueByHour = new Map<number, { time: string; aqi: number }>();
    for (const pt of hours) {
      const h = new Date(pt.time).getHours();
      if (!uniqueByHour.has(h)) {
        uniqueByHour.set(h, { time: pt.time, aqi: pt.aqi });
      }
    }

    const result: {
      hour: number;
      label: string;
      aqi: number;
      tier: 'safe' | 'caution' | 'indoor';
    }[] = [];

    for (let h = 6; h <= 17; h++) {
      const entry = uniqueByHour.get(h);
      const aqi = entry ? entry.aqi : data.currentAqi;
      const tier: 'safe' | 'caution' | 'indoor' =
        aqi <= 100 ? 'safe' : aqi <= 150 ? 'caution' : 'indoor';
      result.push({
        hour: h,
        label: `${String(h).padStart(2, '0')}:00`,
        aqi,
        tier,
      });
    }
    return result;
  }, [data]);

  const anyIndoorOnly = schoolSlots.some((s) => s.tier === 'indoor');

  const recommendedAssembly = useMemo(() => {
    const morning = schoolSlots.filter((s) => s.hour >= 7 && s.hour <= 10);
    if (!morning.length) return null;
    const best = [...morning].sort((a, b) => a.aqi - b.aqi)[0];
    return best.tier === 'indoor' ? null : best;
  }, [schoolSlots]);

  const recommendedSports = useMemo(() => {
    const daySlots = schoolSlots.filter((s) => s.hour >= 9 && s.hour <= 16);
    if (!daySlots.length) return null;
    const best = [...daySlots].sort((a, b) => a.aqi - b.aqi)[0];
    return best.tier === 'indoor' ? null : best;
  }, [schoolSlots]);

  if (!data) return null;

  return (
    <section
      id="school-mode"
      className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
              <GraduationCap className="h-6 w-6 text-sky-600 dark:text-sky-400" />
              {t.school.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.school.subtitle}
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            onClick={() => onToggle(!enabled)}
            className={`inline-flex items-center gap-3 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start ${
              enabled
                ? 'border-sky-600 bg-sky-600 text-white'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>{t.school.toggleLabel}:</span>
            <span>{enabled ? t.school.toggleActive : t.school.toggleInactive}</span>
          </button>
        </div>

        {/* Indoor Activity Only Warning */}
        {anyIndoorOnly && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-red-900 dark:border-red-800 dark:bg-red-950/60 dark:text-red-100"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <p className="text-sm font-bold">{t.school.indoorBannerTitle}</p>
              <p className="mt-0.5 text-sm text-red-800 dark:text-red-200">
                {t.school.indoorBannerDesc}
              </p>
            </div>
          </div>
        )}

        {/* Recommended Assembly & Sports Slots + Campus Photo */}
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.school.assemblyLabel}
              </p>
              <p className="mt-1.5 font-mono text-xl font-bold tabular-nums text-slate-950 dark:text-white">
                {recommendedAssembly
                  ? `${recommendedAssembly.label} · AQI ${recommendedAssembly.aqi}`
                  : t.school.statusIndoor}
              </p>
            </div>

            <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.school.sportsLabel}
              </p>
              <p className="mt-1.5 font-mono text-xl font-bold tabular-nums text-slate-950 dark:text-white">
                {recommendedSports
                  ? `${recommendedSports.label} · AQI ${recommendedSports.aqi}`
                  : t.school.statusIndoor}
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 lg:col-span-4 dark:border-slate-800">
            <SmartImage
              src="/src/assets/images/school_outdoor_safety_1797069065807.jpg"
              alt="Students stretching and playing soccer outdoors on a sunlit green athletic field"
              className="aspect-[4/3] w-full lg:h-full max-h-44 object-cover"
              fallbackTitle={t.school.title}
            />
          </div>
        </div>

        {/* Hour-by-hour School Day Timeline */}
        <div
          className={`rounded-xl border bg-white p-5 dark:bg-slate-900 ${
            enabled
              ? 'border-sky-400 dark:border-sky-700'
              : 'border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t.school.hourlyTitle}
            </h3>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
                {t.school.statusSafe} (≤100)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" />
                {t.school.statusCaution} (101–150)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-red-600" />
                {t.school.statusIndoor} (&gt;150)
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12">
            {schoolSlots.map((slot) => {
              const style =
                slot.tier === 'safe'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : slot.tier === 'caution'
                  ? 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200'
                  : 'border-red-200 bg-red-50 text-red-900 dark:border-red-800/60 dark:bg-red-950/40 dark:text-red-200';

              const statusText =
                slot.tier === 'safe'
                  ? t.school.statusSafe
                  : slot.tier === 'caution'
                  ? t.school.statusCaution
                  : t.school.statusIndoor;

              return (
                <div
                  key={slot.hour}
                  className={`flex flex-col justify-between rounded-lg border p-2.5 text-center ${style}`}
                >
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    {slot.label}
                  </span>
                  <span className="my-1.5 font-mono text-lg font-bold tabular-nums">
                    {slot.aqi}
                  </span>
                  <span className="text-[11px] font-medium leading-tight">
                    {statusText}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
