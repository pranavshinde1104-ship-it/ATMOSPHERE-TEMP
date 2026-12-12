import { Bell, MapPin, Mic, Navigation, Search } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { TranslationDictionary } from '../i18n/translations';
import { UPGRADE_TRANSLATIONS } from '../i18n/upgradeTranslations';
import { searchCities } from '../services/openMeteo';
import { AirQualityPayload, GeoLocationInfo, Language } from '../types/airaware';
import { getAqiCategory } from '../utils/aqi';
import { PWAInstallButton } from './PWAControls';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  t: TranslationDictionary;
  language: Language;
  data: AirQualityPayload | null;
  loading: boolean;
  locating: boolean;
  locationNotice: string | null;
  onSelectLocation: (loc: GeoLocationInfo) => void;
  onUseCurrentLocation: () => void;
  onOpenVoice: () => void;
  onOpenSavedAlerts: () => void;
  savedCount: number;
}

export function HeroSection({
  t,
  language,
  data,
  loading,
  locating,
  locationNotice,
  onSelectLocation,
  onUseCurrentLocation,
  onOpenVoice,
  onOpenSavedAlerts,
  savedCount,
}: HeroSectionProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GeoLocationInfo[]>([]);
  const [searching, setSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = window.setTimeout(async () => {
      setSearching(true);
      const results = await searchCities(trimmed);
      setSuggestions(results);
      setSearching(false);
      setShowDropdown(true);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [query]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setSearching(true);
    const results = await searchCities(query.trim());
    setSearching(false);
    if (results.length > 0) {
      onSelectLocation(results[0]);
      setQuery('');
      setShowDropdown(false);
      setSuggestions([]);
    } else {
      setSuggestions([]);
      setShowDropdown(true);
    }
  }

  const aqiMeta = data ? getAqiCategory(data.currentAqi) : null;
  const catInfo = data && aqiMeta ? t.aqi.categories[aqiMeta.key] : null;

  return (
    <section
      id="top"
      className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Headline, Search & Actions */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-wider text-sky-700 dark:text-sky-400 uppercase">
              {t.hero.kicker}
            </p>

            <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 sm:text-4xl lg:text-[42px] lg:leading-[1.15] [text-wrap:balance]">
              {t.hero.headline}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.hero.subtitle}
            </p>

            {/* City Search Bar */}
            <div className="relative max-w-xl">
              <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => {
                      if (suggestions.length > 0) setShowDropdown(true);
                    }}
                    placeholder={t.hero.searchPlaceholder}
                    aria-label={t.hero.searchPlaceholder}
                    className="h-11 w-full rounded-lg border border-slate-300 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-500"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-slate-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap shrink-0"
                >
                  {searching ? '...' : t.hero.searchButton}
                </button>
              </form>

              {showDropdown && query.trim().length >= 2 && (
                <div
                  role="listbox"
                  aria-label="City search results"
                  className="absolute left-0 right-0 z-30 mt-1.5 max-h-64 overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900"
                >
                  {suggestions.length === 0 ? (
                    <div className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                      {searching ? '...' : t.hero.noResults}
                    </div>
                  ) : (
                    suggestions.map((loc, idx) => (
                      <button
                        key={`${loc.name}-${loc.latitude}-${idx}`}
                        type="button"
                        onClick={() => {
                          onSelectLocation(loc);
                          setQuery('');
                          setShowDropdown(false);
                        }}
                        className="flex w-full items-center justify-between border-b border-slate-100 px-4 py-2.5 text-left text-sm transition-colors last:border-b-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
                      >
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {loc.name}
                          {loc.admin1 ? `, ${loc.admin1}` : ''}
                          {loc.country ? ` · ${loc.country}` : ''}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                          {loc.latitude.toFixed(2)}, {loc.longitude.toFixed(2)}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onUseCurrentLocation}
                disabled={locating}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <Navigation className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                {locating ? t.hero.locating : t.hero.useLocation}
              </button>

              <button
                type="button"
                onClick={onOpenVoice}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <Mic className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                {t.hero.voiceAssistant}
              </button>

              <button
                type="button"
                onClick={onOpenSavedAlerts}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <Bell className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                {t.hero.savedAlerts} ({savedCount})
              </button>

              <PWAInstallButton label={UPGRADE_TRANSLATIONS[language].installApp} />
            </div>

            {locationNotice && (
              <p role="status" className="text-xs font-medium text-amber-700 dark:text-amber-400">
                {locationNotice}
              </p>
            )}
          </div>

          {/* Right Column: Current Station Summary Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              {loading || !data || !aqiMeta || !catInfo ? (
                <div className="animate-pulse space-y-4">
                  <div className="h-4 w-40 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-14 w-28 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
                      <MapPin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                      <span>
                        {data.location.name}
                        {data.location.admin1 ? `, ${data.location.admin1}` : ''}
                        {data.location.country ? `, ${data.location.country}` : ''}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {data.isDemoData ? (
                        <span className="rounded bg-amber-100 px-2 py-0.5 font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                          {t.hero.demoBadge}
                        </span>
                      ) : (
                        <span>{t.hero.liveSource}</span>
                      )}
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {new Date(data.updatedAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 border-y border-slate-200 py-4 dark:border-slate-800">
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {t.aqi.usAqiLabel}
                      </p>
                      <div className="mt-1 flex items-baseline gap-3">
                        <span className="font-mono text-5xl font-bold tracking-tight tabular-nums text-slate-950 dark:text-white">
                          {data.currentAqi}
                        </span>
                        <span className={`text-sm font-semibold ${aqiMeta.textClass}`}>
                          {aqiMeta.glyph} {catInfo.label}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {t.aqi.dominantPollutant}
                      </p>
                      <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-slate-100">
                        {t.pollutants.names[data.dominantPollutant].name}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {catInfo.summary}
                  </p>

                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
                    <span className="font-mono tabular-nums">
                      {data.location.latitude.toFixed(3)}°N, {data.location.longitude.toFixed(3)}°E
                    </span>
                    <span className="font-mono tabular-nums">
                      {t.aqi.euAqiLabel}: {data.europeanAqi}
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
                    <SmartImage
                      src="/src/assets/images/hero_clean_skyline_1797069062823.jpg"
                      alt="Sunlit urban skyline with tree-lined avenues and clear blue sky"
                      className="aspect-[16/9] w-full object-cover"
                      fallbackTitle={data.location.name}
                    />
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
