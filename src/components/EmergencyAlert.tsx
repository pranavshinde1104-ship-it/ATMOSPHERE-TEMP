import { AlertOctagon, X } from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';

interface EmergencyBannerProps {
  t: TranslationDictionary;
  aqi: number;
  threshold: number;
  cityName: string;
  onOpenModal: () => void;
}

export function EmergencyBanner({
  t,
  aqi,
  threshold,
  cityName,
  onOpenModal,
}: EmergencyBannerProps) {
  return (
    <div
      role="alert"
      className="w-full bg-red-700 text-white border-b border-red-800"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
          <AlertOctagon className="h-4 w-4 shrink-0" />
          <span>
            {t.alerts.bannerTitle} · {cityName}:{' '}
            <span className="font-mono tabular-nums">
              AQI {aqi} (&gt;{threshold})
            </span>
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenModal}
          className="rounded-md bg-white px-3 py-1 text-xs font-bold text-red-800 hover:bg-red-50 whitespace-nowrap shrink-0"
        >
          {t.alerts.bannerAction}
        </button>
      </div>
    </div>
  );
}

interface EmergencyModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationDictionary;
  aqi: number;
  cityName: string;
}

export function EmergencyModal({
  open,
  onClose,
  t,
  aqi,
  cityName,
}: EmergencyModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-xl border border-red-300 bg-white p-6 shadow-2xl dark:border-red-800 dark:bg-slate-900 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400">
              <AlertOctagon className="h-6 w-6" />
            </div>
            <div>
              <h2
                id="emergency-modal-title"
                className="text-lg font-bold text-slate-950 dark:text-white"
              >
                {t.alerts.modalTitle}
              </h2>
              <p className="text-xs font-medium text-red-700 dark:text-red-400">
                {cityName} · AQI <span className="font-mono tabular-nums">{aqi}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close emergency modal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300">
          {t.alerts.modalSubtitle}
        </p>

        <ol className="space-y-2.5 rounded-lg bg-red-50 p-4 text-sm text-red-950 dark:bg-red-950/40 dark:text-red-100">
          {t.alerts.safetySteps.map((step, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-bold mt-0.5">0{idx + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800"
        >
          {t.alerts.closeModal}
        </button>
      </div>
    </div>
  );
}
