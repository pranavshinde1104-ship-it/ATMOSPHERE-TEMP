import { Bell, MapPin, Plus, ShieldAlert, Trash2, X } from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { GeoLocationInfo, SavedLocation } from '../types/airaware';

interface SavedLocationsDrawerProps {
  open: boolean;
  onClose: () => void;
  t: TranslationDictionary;
  currentLocation: GeoLocationInfo | null;
  currentAqi: number;
  savedLocations: SavedLocation[];
  onSaveCurrent: () => void;
  onSelectSaved: (loc: SavedLocation) => void;
  onUpdateThreshold: (id: string, threshold: number) => void;
  onRemoveSaved: (id: string) => void;
  notifPermission: NotificationPermission | 'unsupported';
  onRequestNotif: () => void;
  onCheckAlertsNow: () => void;
  onSimulateEmergency: () => void;
}

export function SavedLocationsDrawer({
  open,
  onClose,
  t,
  currentLocation,
  currentAqi,
  savedLocations,
  onSaveCurrent,
  onSelectSaved,
  onUpdateThreshold,
  onRemoveSaved,
  notifPermission,
  onRequestNotif,
  onCheckAlertsNow,
  onSimulateEmergency,
}: SavedLocationsDrawerProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2
              id="saved-drawer-title"
              className="text-lg font-bold text-slate-950 dark:text-white"
            >
              {t.alerts.savedDrawerTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {t.alerts.savedDrawerSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close alerts drawer"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex-1 space-y-4 overflow-y-auto pr-1">
          {/* Browser Notifications Permission */}
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <Bell className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                {notifPermission === 'granted'
                  ? t.alerts.notifGranted
                  : notifPermission === 'denied'
                  ? t.alerts.notifDenied
                  : t.alerts.enableBrowserNotif}
              </span>
              {notifPermission !== 'granted' && notifPermission !== 'unsupported' && (
                <button
                  type="button"
                  onClick={onRequestNotif}
                  className="rounded-md bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-500"
                >
                  Enable
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {currentLocation && (
                <button
                  type="button"
                  onClick={onSaveCurrent}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {t.alerts.addCurrentCity} ({currentLocation.name})
                </button>
              )}

              <button
                type="button"
                onClick={onCheckAlertsNow}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {t.alerts.checkNow}
              </button>
            </div>
          </div>

          {/* Saved Locations List */}
          {savedLocations.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
              {t.alerts.noSaved}
            </p>
          ) : (
            <div className="space-y-3">
              {savedLocations.map((loc) => (
                <div
                  key={loc.id}
                  className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectSaved(loc);
                        onClose();
                      }}
                      className="flex items-center gap-1.5 text-left text-sm font-bold text-slate-900 hover:text-sky-600 dark:text-slate-100 dark:hover:text-sky-400"
                    >
                      <MapPin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
                      <span>
                        {loc.name}
                        {loc.country ? `, ${loc.country}` : ''}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemoveSaved(loc.id)}
                      aria-label={`${t.alerts.remove} ${loc.name}`}
                      className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-600 dark:hover:bg-slate-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-xs">
                    <label
                      htmlFor={`thresh-${loc.id}`}
                      className="text-slate-600 dark:text-slate-400"
                    >
                      {t.alerts.thresholdLabel}:
                    </label>
                    <input
                      id={`thresh-${loc.id}`}
                      type="number"
                      min={25}
                      max={450}
                      step={10}
                      value={loc.threshold}
                      onChange={(e) =>
                        onUpdateThreshold(loc.id, Math.max(25, Number(e.target.value)))
                      }
                      className="h-8 w-24 rounded border border-slate-200 bg-slate-50 px-2 font-mono text-xs font-semibold tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer action to test emergency alert protocol */}
        <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800 flex items-center justify-between gap-2">
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            Live AQI: {currentAqi}
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onSimulateEmergency();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-100 dark:border-red-800 dark:bg-red-950/60 dark:text-red-200"
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            {t.alerts.simulateAlert}
          </button>
        </div>
      </div>
    </div>
  );
}
