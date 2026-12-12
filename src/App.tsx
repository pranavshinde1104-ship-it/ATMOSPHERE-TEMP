import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CarbonCalculatorSection } from './components/CarbonCalculatorSection';
import { DashboardSection } from './components/DashboardSection';
import { EmergencyBanner, EmergencyModal } from './components/EmergencyAlert';
import { Footer } from './components/Footer';
import { ForecastSection } from './components/ForecastSection';
import { HeroSection } from './components/HeroSection';
import { HistorySection } from './components/HistorySection';
import { Navbar } from './components/Navbar';
import { OfflineIndicator } from './components/PWAControls';
import { SavedLocationsDrawer } from './components/SavedLocationsDrawer';
import { SchoolModeSection } from './components/SchoolModeSection';
import { SourcesMapSection } from './components/SourcesMapSection';
import { VoiceAssistantModal } from './components/VoiceAssistantModal';
import { TRANSLATIONS } from './i18n/translations';
import { UPGRADE_TRANSLATIONS } from './i18n/upgradeTranslations';
import {
  DEFAULT_LOCATION,
  fetchAirQualityForLocation,
  reverseGeocode,
} from './services/openMeteo';
import {
  AirQualityPayload,
  GeoLocationInfo,
  Language,
  PollutionReport,
  SavedLocation,
} from './types/airaware';

const LANG_KEY = 'airaware_lang';
const THEME_KEY = 'airaware_theme';
const SAVED_LOCATIONS_KEY = 'airaware_locations';

function readInitialLanguage(): Language {
  try {
    const val = localStorage.getItem(LANG_KEY);
    if (val === 'en' || val === 'hi' || val === 'mr') return val;
  } catch {
    // ignore storage failures
  }
  return 'en';
}

function readInitialDark(): boolean {
  try {
    const val = localStorage.getItem(THEME_KEY);
    if (val === 'dark') return true;
    if (val === 'light') return false;
  } catch {
    // ignore
  }
  return false;
}

function readSavedLocations(): SavedLocation[] {
  try {
    const raw = localStorage.getItem(SAVED_LOCATIONS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [
    {
      id: 'default-pune',
      name: DEFAULT_LOCATION.name,
      country: DEFAULT_LOCATION.country,
      latitude: DEFAULT_LOCATION.latitude,
      longitude: DEFAULT_LOCATION.longitude,
      threshold: 300,
    },
  ];
}

function seedCityReports(loc: GeoLocationInfo): PollutionReport[] {
  const now = Date.now();
  return [
    {
      id: 'seed-1',
      category: 'dust',
      description: `Road dust along arterial corridor (${loc.name})`,
      latitude: Number((loc.latitude + 0.012).toFixed(4)),
      longitude: Number((loc.longitude - 0.014).toFixed(4)),
      locationLabel: loc.name,
      timestamp: new Date(now - 25 * 60_000).toISOString(),
    },
    {
      id: 'seed-2',
      category: 'construction',
      description: `Active excavation & concrete batching (${loc.name})`,
      latitude: Number((loc.latitude - 0.015).toFixed(4)),
      longitude: Number((loc.longitude + 0.018).toFixed(4)),
      locationLabel: loc.name,
      timestamp: new Date(now - 52 * 60_000).toISOString(),
    },
    {
      id: 'seed-3',
      category: 'smoke',
      description: `Morning traffic plume near junction (${loc.name})`,
      latitude: Number((loc.latitude + 0.006).toFixed(4)),
      longitude: Number((loc.longitude + 0.011).toFixed(4)),
      locationLabel: loc.name,
      timestamp: new Date(now - 90 * 60_000).toISOString(),
    },
  ];
}

export default function App() {
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [isDark, setIsDark] = useState<boolean>(readInitialDark);
  const [data, setData] = useState<AirQualityPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [locating, setLocating] = useState<boolean>(false);
  const [locationNotice, setLocationNotice] = useState<string | null>(null);

  const [schoolModeActive, setSchoolModeActive] = useState<boolean>(false);
  const [voiceOpen, setVoiceOpen] = useState<boolean>(false);
  const [alertsDrawerOpen, setAlertsDrawerOpen] = useState<boolean>(false);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState<boolean>(false);

  const [savedLocations, setSavedLocations] = useState<SavedLocation[]>(readSavedLocations);
  const [reports, setReports] = useState<PollutionReport[]>(() =>
    seedCityReports(DEFAULT_LOCATION)
  );
  const [notifPermission, setNotifPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() =>
    typeof window !== 'undefined' && 'Notification' in window
      ? Notification.permission
      : 'unsupported'
  );

  const hasInteractedRef = useRef(false);
  const t = TRANSLATIONS[language];

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  // Persist language
  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANG_KEY, language);
    } catch {
      // ignore
    }
  }, [language]);

  // Persist saved locations
  useEffect(() => {
    try {
      localStorage.setItem(SAVED_LOCATIONS_KEY, JSON.stringify(savedLocations));
    } catch {
      // ignore
    }
  }, [savedLocations]);

  const activeThreshold = useMemo(() => {
    if (!data) return 300;
    const match = savedLocations.find(
      (s) =>
        Math.abs(s.latitude - data.location.latitude) < 0.08 &&
        Math.abs(s.longitude - data.location.longitude) < 0.08
    );
    return match ? match.threshold : 300;
  }, [data, savedLocations]);

  const sendBrowserNotification = useCallback((city: string, aqi: number, threshold: number) => {
    if (
      typeof window !== 'undefined' &&
      'Notification' in window &&
      Notification.permission === 'granted'
    ) {
      try {
        new Notification(`AirAware Alert: ${city}`, {
          body: `Live US AQI is ${aqi} (above your threshold of ${threshold}). Move indoors and wear N95 protection if stepping out.`,
        });
      } catch {
        // ignore if blocked by iframe sandbox
      }
    }
  }, []);

  const loadLocation = useCallback(
    async (loc: GeoLocationInfo, userInitiated = false) => {
      setLoading(true);
      setLocationNotice(null);
      const payload = await fetchAirQualityForLocation(loc);
      setData(payload);
      setLoading(false);

      // Update seed reports for newly selected city while retaining user-submitted pins
      setReports((prev) => {
        const userOnly = prev.filter((r) => !r.id.startsWith('seed-'));
        return [...userOnly, ...seedCityReports(payload.location)];
      });

      const match = savedLocations.find(
        (s) =>
          Math.abs(s.latitude - loc.latitude) < 0.08 &&
          Math.abs(s.longitude - loc.longitude) < 0.08
      );
      const threshold = match ? match.threshold : 300;

      if (payload.currentAqi > threshold) {
        sendBrowserNotification(payload.location.name, payload.currentAqi, threshold);
        if (userInitiated || hasInteractedRef.current) {
          setEmergencyModalOpen(true);
        }
      }
    },
    [savedLocations, sendBrowserNotification]
  );

  const handleUseCurrentLocation = useCallback(
    (isInitial = false) => {
      if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
        if (isInitial) {
          loadLocation(DEFAULT_LOCATION, false);
        } else {
          setLocationNotice(t.hero.locationDenied);
        }
        return;
      }

      setLocating(true);
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const geo = await reverseGeocode(pos.coords.latitude, pos.coords.longitude);
          setLocating(false);
          await loadLocation(geo, !isInitial);
        },
        () => {
          setLocating(false);
          if (!isInitial) {
            setLocationNotice(t.hero.locationDenied);
          }
          loadLocation(DEFAULT_LOCATION, false);
        },
        { timeout: 6000, maximumAge: 300_000 }
      );
    },
    [loadLocation, t.hero.locationDenied]
  );

  // Initial load: detect geolocation with Pune fallback
  useEffect(() => {
    handleUseCurrentLocation(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSelectLocation(loc: GeoLocationInfo) {
    hasInteractedRef.current = true;
    loadLocation(loc, true);
  }

  function handleSaveCurrentCity() {
    if (!data) return;
    const exists = savedLocations.some(
      (s) =>
        Math.abs(s.latitude - data.location.latitude) < 0.05 &&
        Math.abs(s.longitude - data.location.longitude) < 0.05
    );
    if (exists) return;

    const entry: SavedLocation = {
      id: `${Date.now()}`,
      name: data.location.name,
      country: data.location.country,
      latitude: data.location.latitude,
      longitude: data.location.longitude,
      threshold: 200,
      lastCheckedAqi: data.currentAqi,
    };
    setSavedLocations((prev) => [entry, ...prev]);
  }

  function handleUpdateThreshold(id: string, threshold: number) {
    hasInteractedRef.current = true;
    setSavedLocations((prev) =>
      prev.map((item) => (item.id === id ? { ...item, threshold } : item))
    );
  }

  function handleRemoveSaved(id: string) {
    setSavedLocations((prev) => prev.filter((item) => item.id !== id));
  }

  async function handleRequestNotification() {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    const perm = await Notification.requestPermission();
    setNotifPermission(perm);
  }

  async function handleCheckAlertsNow() {
    if (!data) return;
    if (data.currentAqi > activeThreshold) {
      sendBrowserNotification(data.location.name, data.currentAqi, activeThreshold);
      setEmergencyModalOpen(true);
    } else if (notifPermission === 'granted') {
      try {
        new Notification(`AirAware Status: ${data.location.name}`, {
          body: `Current AQI is ${data.currentAqi}, safely below your threshold of ${activeThreshold}.`,
        });
      } catch {
        // ignore
      }
    }
  }

  function handleAddReport(report: Omit<PollutionReport, 'id' | 'timestamp'>) {
    const created: PollutionReport = {
      ...report,
      id: `user-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    setReports((prev) => [created, ...prev]);
  }

  const isEmergency = Boolean(data && data.currentAqi > activeThreshold);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        schoolModeActive={schoolModeActive}
        onJumpToAlerts={() => setAlertsDrawerOpen(true)}
      />

      {isEmergency && data && (
        <EmergencyBanner
          t={t}
          aqi={data.currentAqi}
          threshold={activeThreshold}
          cityName={data.location.name}
          onOpenModal={() => setEmergencyModalOpen(true)}
        />
      )}

      <main>
        <HeroSection
          t={t}
          language={language}
          data={data}
          loading={loading}
          locating={locating}
          locationNotice={locationNotice}
          onSelectLocation={handleSelectLocation}
          onUseCurrentLocation={() => {
            hasInteractedRef.current = true;
            handleUseCurrentLocation(false);
          }}
          onOpenVoice={() => setVoiceOpen(true)}
          onOpenSavedAlerts={() => setAlertsDrawerOpen(true)}
          savedCount={savedLocations.length}
        />

        <DashboardSection
          t={t}
          data={data}
          loading={loading}
          language={language}
          onSelectCity={handleSelectLocation}
        />
        <ForecastSection t={t} data={data} isDark={isDark} />
        <HistorySection t={t} data={data} isDark={isDark} />
        <SourcesMapSection
          t={t}
          data={data}
          reports={reports}
          onAddReport={handleAddReport}
        />
        <SchoolModeSection
          t={t}
          data={data}
          enabled={schoolModeActive}
          onToggle={setSchoolModeActive}
        />
        <CarbonCalculatorSection t={t} isDark={isDark} />
      </main>

      <Footer t={t} />

      <VoiceAssistantModal
        open={voiceOpen}
        onClose={() => setVoiceOpen(false)}
        t={t}
        language={language}
        data={data}
      />

      <SavedLocationsDrawer
        open={alertsDrawerOpen}
        onClose={() => setAlertsDrawerOpen(false)}
        t={t}
        currentLocation={data?.location ?? null}
        currentAqi={data?.currentAqi ?? 0}
        savedLocations={savedLocations}
        onSaveCurrent={handleSaveCurrentCity}
        onSelectSaved={(loc) => {
          hasInteractedRef.current = true;
          loadLocation(
            {
              name: loc.name,
              country: loc.country,
              latitude: loc.latitude,
              longitude: loc.longitude,
            },
            true
          );
        }}
        onUpdateThreshold={handleUpdateThreshold}
        onRemoveSaved={handleRemoveSaved}
        notifPermission={notifPermission}
        onRequestNotif={handleRequestNotification}
        onCheckAlertsNow={handleCheckAlertsNow}
        onSimulateEmergency={() => {
          if (data) {
            sendBrowserNotification(data.location.name, Math.max(325, data.currentAqi), activeThreshold);
          }
          setEmergencyModalOpen(true);
        }}
      />

      <EmergencyModal
        open={emergencyModalOpen}
        onClose={() => setEmergencyModalOpen(false)}
        t={t}
        aqi={data ? Math.max(data.currentAqi, isEmergency ? data.currentAqi : 325) : 325}
        cityName={data?.location.name ?? DEFAULT_LOCATION.name}
      />

      <OfflineIndicator label={UPGRADE_TRANSLATIONS[language].offlineNotice} />
    </div>
  );
}
