import L from 'leaflet';
import { Factory, MapPin, PlusCircle } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { TranslationDictionary } from '../i18n/translations';
import {
  AirQualityPayload,
  PollutionReport,
  PollutionReportCategory,
} from '../types/airaware';
import { detectPollutionSources } from '../utils/aqi';

interface SourcesMapSectionProps {
  t: TranslationDictionary;
  data: AirQualityPayload | null;
  reports: PollutionReport[];
  onAddReport: (report: Omit<PollutionReport, 'id' | 'timestamp'>) => void;
}

const REPORT_COLOR: Record<PollutionReportCategory, string> = {
  smoke: '#dc2626',
  dust: '#d97706',
  garbage_burning: '#9333ea',
  construction: '#0284c7',
};

export function SourcesMapSection({
  t,
  data,
  reports,
  onAddReport,
}: SourcesMapSectionProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const [category, setCategory] = useState<PollutionReportCategory>('smoke');
  const [description, setDescription] = useState('');
  const [pickedCoords, setPickedCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [submittedFlash, setSubmittedFlash] = useState(false);

  const detectedSources = useMemo(() => {
    if (!data) return [];
    return detectPollutionSources(data.pollutants, new Date().getMonth());
  }, [data]);

  const activeCoords = useMemo(() => {
    if (pickedCoords) return pickedCoords;
    if (data) {
      return { lat: data.location.latitude, lng: data.location.longitude };
    }
    return { lat: 18.5204, lng: 73.8567 };
  }, [pickedCoords, data]);

  // Reset pickedCoords when active city changes
  useEffect(() => {
    setPickedCoords(null);
  }, [data?.location.latitude, data?.location.longitude]);

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [activeCoords.lat, activeCoords.lng],
      zoom: 12,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const layer = L.layerGroup().addTo(map);
    markersLayerRef.current = layer;
    mapInstanceRef.current = map;

    map.on('click', (ev: L.LeafletMouseEvent) => {
      setPickedCoords({
        lat: Number(ev.latlng.lat.toFixed(4)),
        lng: Number(ev.latlng.lng.toFixed(4)),
      });
    });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-center map when location changes
  useEffect(() => {
    if (mapInstanceRef.current && data) {
      mapInstanceRef.current.setView([data.location.latitude, data.location.longitude], 12);
    }
  }, [data?.location.latitude, data?.location.longitude]);

  // Render station + community reports + selected pin
  useEffect(() => {
    const layer = markersLayerRef.current;
    if (!layer || !data) return;

    layer.clearLayers();

    // City center reference marker
    L.circleMarker([data.location.latitude, data.location.longitude], {
      radius: 9,
      color: '#0f172a',
      weight: 2,
      fillColor: '#0ea5e9',
      fillOpacity: 0.9,
    })
      .bindPopup(
        `<strong>${data.location.name}</strong><br/>US AQI: ${data.currentAqi}`
      )
      .addTo(layer);

    // Selected report target pin
    if (pickedCoords) {
      L.circleMarker([pickedCoords.lat, pickedCoords.lng], {
        radius: 8,
        color: '#0284c7',
        weight: 2,
        dashArray: '3 3',
        fillColor: '#38bdf8',
        fillOpacity: 0.45,
      }).addTo(layer);
    }

    // Community reports
    reports.forEach((rep) => {
      const color = REPORT_COLOR[rep.category];
      L.circleMarker([rep.latitude, rep.longitude], {
        radius: 8,
        color: '#ffffff',
        weight: 2,
        fillColor: color,
        fillOpacity: 0.9,
      })
        .bindPopup(
          `<strong>${t.sources.categories[rep.category]}</strong><br/>${
            rep.description || rep.locationLabel
          }<br/><small>${new Date(rep.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}</small>`
        )
        .addTo(layer);
    });
  }, [data, reports, pickedCoords, t.sources.categories]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!data) return;
    onAddReport({
      category,
      description:
        description.trim() || `${t.sources.categories[category]} (${data.location.name})`,
      latitude: activeCoords.lat,
      longitude: activeCoords.lng,
      locationLabel: data.location.name,
    });
    setDescription('');
    setPickedCoords(null);
    setSubmittedFlash(true);
    window.setTimeout(() => setSubmittedFlash(false), 3000);
  }

  if (!data) return null;

  return (
    <section
      id="sources"
      className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
            {t.sources.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t.sources.subtitle}
          </p>
        </div>

        {/* Rule-Based Source Detection Cards */}
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <Factory className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            {t.sources.detectedHeading}
          </h3>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {detectedSources.map((src) => {
              const copy = t.sources.sourceTypes[src.id];
              return (
                <div
                  key={src.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-950 dark:text-slate-50">
                        {copy.title}
                      </h4>
                      <span className="font-mono text-sm font-bold tabular-nums text-sky-700 dark:text-sky-400 shrink-0">
                        {src.confidence}%
                      </span>
                    </div>

                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-sky-600 dark:bg-sky-500"
                        style={{ width: `${src.confidence}%` }}
                      />
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {copy.detail}
                    </p>
                  </div>

                  <p className="mt-3 border-t border-slate-200 pt-2 font-mono text-[11px] tabular-nums text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    {src.primaryMarkers}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Citizen Reporting + Leaflet OpenStreetMap */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900 space-y-5">
            <div>
              <h3 className="flex items-center gap-2 text-base font-bold text-slate-950 dark:text-slate-50">
                <PlusCircle className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                {t.sources.reportHeading}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {t.sources.reportSubtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label
                  htmlFor="report-category"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.sources.categoryLabel}
                </label>
                <select
                  id="report-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PollutionReportCategory)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {(Object.keys(t.sources.categories) as PollutionReportCategory[]).map((cat) => (
                    <option key={cat} value={cat}>
                      {t.sources.categories[cat]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="report-desc"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.sources.descriptionLabel}
                </label>
                <textarea
                  id="report-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t.sources.descriptionPlaceholder}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>{t.sources.mapClickHint}:</span>
                <span className="font-mono tabular-nums">
                  {activeCoords.lat.toFixed(4)}, {activeCoords.lng.toFixed(4)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                {t.sources.submitReport}
              </button>

              {submittedFlash && (
                <p role="status" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  ● {t.sources.reportAdded}
                </p>
              )}
            </form>

            {/* In-Memory Reports List */}
            <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
              <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.sources.recentReports} ({reports.length})
              </h4>
              <div className="mt-2.5 max-h-44 space-y-2 overflow-y-auto pr-1">
                {reports.length === 0 ? (
                  <p className="text-xs text-slate-500">{t.sources.noReports}</p>
                ) : (
                  reports.map((rep) => (
                    <div
                      key={rep.id}
                      className="flex items-start justify-between gap-2 rounded-lg border border-slate-200 bg-white p-2.5 text-xs dark:border-slate-800 dark:bg-slate-950"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 dark:text-slate-100">
                          <span
                            className="mr-1.5 inline-block h-2 w-2 rounded-full"
                            style={{ backgroundColor: REPORT_COLOR[rep.category] }}
                          />
                          {t.sources.categories[rep.category]}
                        </p>
                        <p className="mt-0.5 truncate text-slate-600 dark:text-slate-300">
                          {rep.description}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-slate-400 shrink-0">
                        {new Date(rep.timestamp).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* OpenStreetMap + Leaflet Map */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900 flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              <span className="flex items-center gap-1.5 font-medium">
                <MapPin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                OpenStreetMap · {data.location.name}
              </span>
              <span className="font-mono tabular-nums">
                {reports.length} pins
              </span>
            </div>
            <div
              ref={mapContainerRef}
              aria-label="Community Pollution Source Map"
              className="h-80 w-full flex-1 min-h-[360px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
