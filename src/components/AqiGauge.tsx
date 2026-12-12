import { TranslationDictionary } from '../i18n/translations';
import { PollutantKey } from '../types/airaware';
import { getAqiCategory } from '../utils/aqi';

interface AqiGaugeProps {
  aqi: number;
  europeanAqi: number;
  dominantPollutant: PollutantKey;
  t: TranslationDictionary;
}

export function AqiGauge({ aqi, europeanAqi, dominantPollutant, t }: AqiGaugeProps) {
  const clamped = Math.max(0, Math.min(500, aqi));
  const ratio = clamped / 500;
  const meta = getAqiCategory(aqi);
  const categoryCopy = t.aqi.categories[meta.key];

  // Semicircle arc length: radius 90 => pi * 90 ≈ 282.74
  const radius = 90;
  const circumference = Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);

  // Needle angle from -180deg (left) to 0deg (right)
  const angleRad = Math.PI * (1 - ratio);
  const needleX = 120 + 74 * Math.cos(angleRad);
  const needleY = 116 - 74 * Math.sin(angleRad);

  return (
    <div className="flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="w-full flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="font-semibold text-slate-700 dark:text-slate-200">
          {t.aqi.title}
        </span>
        <span>{t.aqi.scaleLabel}</span>
      </div>

      <div className="relative my-4 flex flex-col items-center">
        <svg
          viewBox="0 0 240 138"
          className="w-64 max-w-full overflow-visible"
          role="img"
          aria-label={`${t.aqi.usAqiLabel}: ${aqi}, ${categoryCopy.label}`}
        >
          {/* Background Track */}
          <path
            d="M 30 116 A 90 90 0 0 1 210 116"
            fill="none"
            stroke="currentColor"
            className="text-slate-200 dark:text-slate-800"
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* Active AQI Arc */}
          <path
            d="M 30 116 A 90 90 0 0 1 210 116"
            fill="none"
            stroke={meta.hex}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 400ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          />

          {/* Needle Indicator */}
          <line
            x1="120"
            y1="116"
            x2={needleX}
            y2={needleY}
            stroke="currentColor"
            className="text-slate-800 dark:text-slate-200"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle
            cx="120"
            cy="116"
            r="5"
            fill="currentColor"
            className="text-slate-900 dark:text-slate-100"
          />

          {/* Scale Bounds */}
          <text
            x="24"
            y="134"
            className="fill-slate-400 font-mono text-[10px]"
            textAnchor="middle"
          >
            0
          </text>
          <text
            x="120"
            y="16"
            className="fill-slate-400 font-mono text-[10px]"
            textAnchor="middle"
          >
            250
          </text>
          <text
            x="216"
            y="134"
            className="fill-slate-400 font-mono text-[10px]"
            textAnchor="middle"
          >
            500
          </text>
        </svg>

        <div className="-mt-3 text-center">
          <p className="font-mono text-5xl font-bold tracking-tight tabular-nums text-slate-950 dark:text-white">
            {aqi}
          </p>
          <p className={`mt-1 text-base font-semibold ${meta.textClass}`}>
            {meta.glyph} {categoryCopy.label}
          </p>
        </div>
      </div>

      <p className="text-center text-sm text-slate-600 dark:text-slate-300 max-w-sm">
        {categoryCopy.summary}
      </p>

      <div className="mt-5 grid w-full grid-cols-2 divide-x divide-slate-200 border-t border-slate-200 pt-4 dark:divide-slate-800 dark:border-slate-800">
        <div className="pr-3 text-center">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.aqi.dominantPollutant}
          </p>
          <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.pollutants.names[dominantPollutant].name}
          </p>
        </div>
        <div className="pl-3 text-center">
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.aqi.euAqiLabel}</p>
          <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {europeanAqi}
          </p>
        </div>
      </div>
    </div>
  );
}
