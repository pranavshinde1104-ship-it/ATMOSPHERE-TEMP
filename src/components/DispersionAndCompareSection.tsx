import { Compass, Download, Droplets, Gauge, Plus, Thermometer, Trash2, Wind } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { UPGRADE_TRANSLATIONS } from '../i18n/upgradeTranslations';
import { fetchQuickCitySnapshot, searchCities } from '../services/openMeteo';
import { AirQualityPayload, GeoLocationInfo, Language, WeatherTelemetry } from '../types/airaware';
import { getAqiCategory } from '../utils/aqi';

interface DispersionAndCompareSectionProps {
  data: AirQualityPayload;
  language: Language;
  onSelectCity: (loc: GeoLocationInfo) => void;
}

interface CompareRow {
  id: string;
  location: GeoLocationInfo;
  aqi: number;
  pm2_5: number;
  pm10: number;
  windSpeedKmh: number;
  dispersionTier: WeatherTelemetry['dispersionTier'];
}

const DEFAULT_BENCHMARKS: GeoLocationInfo[] = [
  { name: 'Mumbai', admin1: 'Maharashtra', country: 'India', latitude: 19.076, longitude: 72.8777 },
  { name: 'New Delhi', admin1: 'Delhi', country: 'India', latitude: 28.6139, longitude: 77.209 },
];

export function DispersionAndCompareSection({
  data,
  language,
  onSelectCity,
}: DispersionAndCompareSectionProps) {
  const u = UPGRADE_TRANSLATIONS[language];
  const [benchmarkCities, setBenchmarkCities] = useState<GeoLocationInfo[]>(DEFAULT_BENCHMARKS);
  const [rows, setRows] = useState<CompareRow[]>([]);
  const [loadingRows, setLoadingRows] = useState(false);
  const [cityQuery, setCityQuery] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadSnapshots() {
      setLoadingRows(true);
      const targets = [
        data.location,
        ...benchmarkCities.filter(
          (c) =>
            Math.abs(c.latitude - data.location.latitude) > 0.05 ||
            Math.abs(c.longitude - data.location.longitude) > 0.05
        ),
      ].slice(0, 4);

      const snapshots = await Promise.all(
        targets.map(async (loc, idx) => {
          if (idx === 0) {
            return {
              id: `${loc.name}-${loc.latitude}`,
              location: loc,
              aqi: data.currentAqi,
              pm2_5: data.pollutants.pm2_5,
              pm10: data.pollutants.pm10,
              windSpeedKmh: data.weather.windSpeedKmh,
              dispersionTier: data.weather.dispersionTier,
            };
          }
          const snap = await fetchQuickCitySnapshot(loc);
          return {
            id: `${loc.name}-${loc.latitude}`,
            location: snap.location,
            aqi: snap.aqi,
            pm2_5: snap.pm2_5,
            pm10: snap.pm10,
            windSpeedKmh: snap.windSpeedKmh,
            dispersionTier: snap.dispersionTier,
          };
        })
      );

      if (!cancelled) {
        setRows(snapshots);
        setLoadingRows(false);
      }
    }

    loadSnapshots();
    return () => {
      cancelled = true;
    };
  }, [data, benchmarkCities]);

  async function handleAddCity(e: FormEvent) {
    e.preventDefault();
    if (!cityQuery.trim()) return;
    const found = await searchCities(cityQuery.trim());
    if (found.length > 0) {
      const candidate = found[0];
      setBenchmarkCities((prev) => {
        const exists = prev.some(
          (c) =>
            Math.abs(c.latitude - candidate.latitude) < 0.05 &&
            Math.abs(c.longitude - candidate.longitude) < 0.05
        );
        if (exists) return prev;
        return [...prev, candidate].slice(-3);
      });
      setCityQuery('');
    }
  }

  function handleRemoveCity(row: CompareRow) {
    setBenchmarkCities((prev) =>
      prev.filter(
        (c) =>
          Math.abs(c.latitude - row.location.latitude) > 0.05 ||
          Math.abs(c.longitude - row.location.longitude) > 0.05
      )
    );
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `airaware-${data.location.name.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportCsv() {
    const header = 'time,us_aqi,pm2_5,pm10,no2,o3\n';
    const body = data.hourlyForecast
      .map((pt) => `${pt.time},${pt.aqi},${pt.pm2_5},${pt.pm10},${pt.no2},${pt.o3}`)
      .join('\n');
    const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `airaware-${data.location.name.toLowerCase().replace(/\s+/g, '-')}-forecast.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const w = data.weather;
  const dispColor =
    w.dispersionTier === 'high'
      ? 'text-emerald-700 dark:text-emerald-400'
      : w.dispersionTier === 'moderate'
      ? 'text-sky-700 dark:text-sky-400'
      : 'text-amber-700 dark:text-amber-400';

  return (
    <div className="space-y-6">
      {/* Meteorological Dispersion Telemetry Strip */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
              <Wind className="h-5 w-5 text-sky-600 dark:text-sky-400" />
              {u.dispersion.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {u.dispersion.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              {u.exportCsv}
            </button>
            <button
              type="button"
              onClick={exportJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              {u.exportJson}
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          <div className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-950/70">
            <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Thermometer className="h-3.5 w-3.5" />
              {u.dispersion.temperature}
            </p>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-950 dark:text-white">
              {w.temperatureC}°C
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-950/70">
            <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Droplets className="h-3.5 w-3.5" />
              {u.dispersion.humidity}
            </p>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-950 dark:text-white">
              {w.humidityPct}%
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-950/70">
            <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Compass className="h-3.5 w-3.5" />
              {u.dispersion.wind}
            </p>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-950 dark:text-white">
              {w.windSpeedKmh} <span className="text-xs font-normal text-slate-500">km/h · {w.windDirectionDeg}°</span>
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-950/70">
            <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Gauge className="h-3.5 w-3.5" />
              {u.dispersion.pressure}
            </p>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-950 dark:text-white">
              {w.surfacePressureHpa} <span className="text-xs font-normal text-slate-500">hPa</span>
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1 rounded-lg bg-slate-50 p-3.5 dark:bg-slate-950/70">
            <p className="text-xs text-slate-500 dark:text-slate-400">{u.dispersion.ratingLabel}</p>
            <p className={`mt-1 text-sm font-bold ${dispColor}`}>
              {u.dispersion.tiers[w.dispersionTier]}
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
          {u.dispersion.tierDesc[w.dispersionTier]}
        </p>
      </div>

      {/* Multi-City Side-by-Side Comparison Matrix */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
              {u.compare.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {u.compare.subtitle}
            </p>
          </div>

          <form onSubmit={handleAddCity} className="flex gap-2">
            <input
              type="text"
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              placeholder={u.compare.addPlaceholder}
              aria-label={u.compare.addPlaceholder}
              className="h-9 w-56 sm:w-64 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <button
              type="submit"
              className="inline-flex h-9 items-center gap-1 rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
              {u.compare.addButton}
            </button>
          </form>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-2.5 pr-4 font-semibold">{u.compare.cityCol}</th>
                <th className="py-2.5 px-3 text-right font-semibold">{u.compare.aqiCol}</th>
                <th className="py-2.5 px-3 text-right font-semibold">{u.compare.pm25Col}</th>
                <th className="py-2.5 px-3 text-right font-semibold">{u.compare.pm10Col}</th>
                <th className="py-2.5 px-3 text-right font-semibold">{u.compare.windCol}</th>
                <th className="py-2.5 pl-3 font-semibold">{u.compare.dispersionCol}</th>
                <th className="py-2.5 w-10" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {rows.map((row, idx) => {
                const meta = getAqiCategory(row.aqi);
                return (
                  <tr
                    key={row.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-950/60 transition-colors"
                  >
                    <td className="py-3 pr-4">
                      <button
                        type="button"
                        onClick={() => onSelectCity(row.location)}
                        className="font-semibold text-slate-900 hover:text-sky-600 dark:text-slate-100 dark:hover:text-sky-400 text-left"
                      >
                        {row.location.name}
                        {idx === 0 && (
                          <span className="ml-2 text-[11px] font-normal text-sky-700 dark:text-sky-400">
                            (Active)
                          </span>
                        )}
                      </button>
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-bold tabular-nums">
                      <span className={meta.textClass}>
                        {meta.glyph} {row.aqi}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {row.pm2_5} µg/m³
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {row.pm10} µg/m³
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {row.windSpeedKmh} km/h
                    </td>
                    <td className="py-3 pl-3 text-xs font-medium text-slate-700 dark:text-slate-300">
                      {u.dispersion.tiers[row.dispersionTier]}
                    </td>
                    <td className="py-3 text-right">
                      {idx > 0 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveCity(row)}
                          aria-label={`${u.compare.remove} ${row.location.name}`}
                          className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-600 dark:hover:bg-slate-800"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {loadingRows && rows.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-4 text-center text-xs text-slate-500">
                    Loading comparison...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
