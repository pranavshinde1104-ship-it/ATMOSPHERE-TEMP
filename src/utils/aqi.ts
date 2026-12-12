import { TranslationDictionary } from '../i18n/translations';
import {
  AirQualityPayload,
  AqiCategoryKey,
  CarbonBreakdown,
  CarbonInputs,
  DailyHistoryPoint,
  DetectedSource,
  GeoLocationInfo,
  HourlyPoint,
  MonthlyHistoryPoint,
  PollutantKey,
  PollutantValues,
  WeatherTelemetry,
} from '../types/airaware';

export interface AqiVisualMeta {
  key: AqiCategoryKey;
  hex: string;
  glyph: string;
  textClass: string;
  surfaceClass: string;
  borderClass: string;
}

export const WHO_GUIDELINES: Record<PollutantKey, number> = {
  pm2_5: 15,
  pm10: 45,
  no2: 25,
  so2: 40,
  co: 4000,
  o3: 100,
};

export function getAqiCategory(aqi: number): AqiVisualMeta {
  if (aqi <= 50) {
    return {
      key: 'good',
      hex: '#16A34A',
      glyph: '●',
      textClass: 'text-emerald-700 dark:text-emerald-400',
      surfaceClass: 'bg-emerald-50 dark:bg-emerald-950/40',
      borderClass: 'border-emerald-200 dark:border-emerald-800/70',
    };
  }
  if (aqi <= 100) {
    return {
      key: 'moderate',
      hex: '#CA8A04',
      glyph: '◐',
      textClass: 'text-amber-700 dark:text-amber-400',
      surfaceClass: 'bg-amber-50 dark:bg-amber-950/40',
      borderClass: 'border-amber-200 dark:border-amber-800/70',
    };
  }
  if (aqi <= 150) {
    return {
      key: 'sensitive',
      hex: '#EA580C',
      glyph: '▲',
      textClass: 'text-orange-700 dark:text-orange-400',
      surfaceClass: 'bg-orange-50 dark:bg-orange-950/40',
      borderClass: 'border-orange-200 dark:border-orange-800/70',
    };
  }
  if (aqi <= 200) {
    return {
      key: 'unhealthy',
      hex: '#DC2626',
      glyph: '◆',
      textClass: 'text-red-700 dark:text-red-400',
      surfaceClass: 'bg-red-50 dark:bg-red-950/40',
      borderClass: 'border-red-200 dark:border-red-800/70',
    };
  }
  if (aqi <= 300) {
    return {
      key: 'very_unhealthy',
      hex: '#9333EA',
      glyph: '⬢',
      textClass: 'text-purple-700 dark:text-purple-400',
      surfaceClass: 'bg-purple-50 dark:bg-purple-950/40',
      borderClass: 'border-purple-200 dark:border-purple-800/70',
    };
  }
  return {
    key: 'hazardous',
    hex: '#9F1239',
    glyph: '✖',
    textClass: 'text-rose-800 dark:text-rose-300',
    surfaceClass: 'bg-rose-50 dark:bg-rose-950/50',
    borderClass: 'border-rose-300 dark:border-rose-800',
  };
}

export function getHealthTier(aqi: number): 'low' | 'moderate' | 'high' | 'severe' {
  if (aqi <= 50) return 'low';
  if (aqi <= 100) return 'moderate';
  if (aqi <= 200) return 'high';
  return 'severe';
}

export function computeDominantPollutant(p: PollutantValues): PollutantKey {
  const ratios: { key: PollutantKey; score: number }[] = [
    { key: 'pm2_5', score: p.pm2_5 / WHO_GUIDELINES.pm2_5 },
    { key: 'pm10', score: p.pm10 / WHO_GUIDELINES.pm10 },
    { key: 'no2', score: p.no2 / WHO_GUIDELINES.no2 },
    { key: 'so2', score: p.so2 / WHO_GUIDELINES.so2 },
    { key: 'co', score: p.co / WHO_GUIDELINES.co },
    { key: 'o3', score: p.o3 / WHO_GUIDELINES.o3 },
  ];
  ratios.sort((a, b) => b.score - a.score);
  return ratios[0].key;
}

export interface OutdoorWindow {
  startIso: string;
  endIso: string;
  avgAqi: number;
}

export function findBestOutdoorWindow(points: HourlyPoint[]): OutdoorWindow | null {
  if (points.length < 2) return null;

  let best: OutdoorWindow | null = null;

  for (let i = 0; i < points.length - 1; i++) {
    const startDt = new Date(points[i].time);
    const hour = startDt.getHours();
    // Daylight window between 6 AM and 8 PM start (so 2-hr window finishes by 9 PM)
    if (hour < 6 || hour > 19) continue;

    const avg = Math.round((points[i].aqi + points[i + 1].aqi) / 2);
    if (!best || avg < best.avgAqi) {
      best = {
        startIso: points[i].time,
        endIso: points[i + 1].time,
        avgAqi: avg,
      };
    }
  }

  return best;
}

export function detectPollutionSources(
  p: PollutantValues,
  monthZeroIndexed: number = new Date().getMonth()
): DetectedSource[] {
  const isWinterOrCool = monthZeroIndexed >= 10 || monthZeroIndexed <= 1; // Nov - Feb
  const pmRatio = p.pm10 > 0 ? p.pm2_5 / p.pm10 : 0.5;

  const candidates: DetectedSource[] = [];

  // Traffic: NO2 + CO
  const trafficScore = Math.min(
    94,
    Math.round(35 + (p.no2 / 40) * 32 + (p.co / 900) * 24)
  );
  candidates.push({
    id: 'traffic',
    confidence: Math.max(24, trafficScore),
    primaryMarkers: `NO₂ ${p.no2.toFixed(1)} µg/m³ · CO ${Math.round(p.co)} µg/m³`,
  });

  // Construction / Road Dust: coarse PM10 dominates
  const dustExcess = Math.max(0, p.pm10 - p.pm2_5);
  const dustScore = Math.min(
    92,
    Math.round(25 + (dustExcess / 55) * 44 + (pmRatio < 0.45 ? 18 : 4))
  );
  candidates.push({
    id: 'construction',
    confidence: Math.max(22, dustScore),
    primaryMarkers: `PM10 ${p.pm10.toFixed(1)} µg/m³ · PM2.5/PM10 ${(pmRatio * 100).toFixed(0)}%`,
  });

  // Biomass / Stubble / Garbage Burning: high PM2.5 ratio + winter boost
  const burningScore = Math.min(
    93,
    Math.round(22 + (p.pm2_5 / 45) * 38 + (pmRatio > 0.58 ? 16 : 5) + (isWinterOrCool ? 14 : 0))
  );
  candidates.push({
    id: 'burning',
    confidence: Math.max(20, burningScore),
    primaryMarkers: `PM2.5 ${p.pm2_5.toFixed(1)} µg/m³ · Ratio ${(pmRatio * 100).toFixed(0)}%`,
  });

  // Industry: SO2
  const industryScore = Math.min(90, Math.round(18 + (p.so2 / 25) * 58));
  candidates.push({
    id: 'industry',
    confidence: Math.max(15, industryScore),
    primaryMarkers: `SO₂ ${p.so2.toFixed(1)} µg/m³`,
  });

  // Photochemical smog: O3
  const o3Score = Math.min(89, Math.round(18 + (p.o3 / 110) * 62));
  candidates.push({
    id: 'photochemical',
    confidence: Math.max(15, o3Score),
    primaryMarkers: `O₃ ${p.o3.toFixed(1)} µg/m³`,
  });

  return candidates.sort((a, b) => b.confidence - a.confidence).slice(0, 4);
}

export function calculateCarbonFootprint(inputs: CarbonInputs): CarbonBreakdown {
  const commuteFactors: Record<CarbonInputs['commuteMode'], number> = {
    car_fuel: 0.171, // kg CO2e per km
    car_ev: 0.068,
    two_wheeler: 0.082,
    public_transit: 0.048,
    walk_cycle: 0,
  };

  const dietFactors: Record<CarbonInputs['dietType'], number> = {
    vegan: 1050,
    vegetarian: 1350,
    mixed: 2050,
    high_meat: 2950,
  };

  const workingDays = 260;
  const commuteKgYear = Math.round(inputs.dailyKm * workingDays * commuteFactors[inputs.commuteMode]);
  // India/Global blended grid factor ~0.71 kg CO2e / kWh
  const electricityKgYear = Math.round(inputs.electricityKwh * 12 * 0.71);
  const dietKgYear = dietFactors[inputs.dietType];
  const flightsKgYear = Math.round(
    inputs.shortFlightsPerYear * 280 + inputs.longFlightsPerYear * 1150
  );
  // 14.2 kg LPG cylinder ≈ 42.5 kg CO2e upon combustion
  const lpgKgYear = Math.round(inputs.lpgCylindersPerYear * 42.5);

  const totalKgYear =
    commuteKgYear + electricityKgYear + dietKgYear + flightsKgYear + lpgKgYear;

  return {
    commuteKgYear,
    electricityKgYear,
    dietKgYear,
    flightsKgYear,
    lpgKgYear,
    totalKgYear,
    totalKgMonth: Math.round(totalKgYear / 12),
    totalTonnesYear: Number((totalKgYear / 1000).toFixed(2)),
  };
}

export function getPersonalizedCarbonTips(
  inputs: CarbonInputs,
  breakdown: CarbonBreakdown,
  t: TranslationDictionary
): string[] {
  const ranked: { key: keyof TranslationDictionary['carbon']['tipsPool']; weight: number }[] = [
    {
      key: inputs.commuteMode === 'car_ev' ? 'commute_ev' : 'commute_transit',
      weight: breakdown.commuteKgYear + (inputs.commuteMode === 'car_fuel' ? 500 : 0),
    },
    {
      key: 'electricity_solar',
      weight: breakdown.electricityKgYear,
    },
    {
      key: 'electricity_efficiency',
      weight: breakdown.electricityKgYear * 0.92,
    },
    {
      key: 'diet_plant',
      weight:
        breakdown.dietKgYear +
        (inputs.dietType === 'high_meat' || inputs.dietType === 'mixed' ? 400 : -500),
    },
    {
      key: 'flights_reduce',
      weight: breakdown.flightsKgYear + (inputs.shortFlightsPerYear + inputs.longFlightsPerYear > 0 ? 300 : -400),
    },
    {
      key: 'lpg_induction',
      weight: breakdown.lpgKgYear + 250,
    },
  ];

  ranked.sort((a, b) => b.weight - a.weight);
  return ranked.slice(0, 5).map((item) => t.carbon.tipsPool[item.key]);
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function buildMonthlyFallback(
  baseAqi: number,
  seedOffset: number
): MonthlyHistoryPoint[] {
  const now = new Date();
  const points: MonthlyHistoryPoint[] = [];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  for (let i = 5; i >= 0; i--) {
    const dt = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const m = dt.getMonth();
    // Realistic seasonal factor: monsoon/summer lower, winter higher
    const seasonalMultiplier =
      m >= 10 || m <= 1 ? 1.24 : m >= 6 && m <= 8 ? 0.68 : 0.94;
    const jitter = 0.9 + seededRandom(seedOffset + i * 17) * 0.22;
    const avgAqi = Math.max(24, Math.min(340, Math.round(baseAqi * seasonalMultiplier * jitter)));
    const peakAqi = Math.min(420, Math.round(avgAqi * (1.28 + seededRandom(seedOffset + i * 31) * 0.25)));
    points.push({
      monthKey: `${dt.getFullYear()}-${String(m + 1).padStart(2, '0')}`,
      label: `${monthNames[m]} ${String(dt.getFullYear()).slice(-2)}`,
      avgAqi,
      peakAqi,
      pm2_5: Number((avgAqi * 0.42).toFixed(1)),
    });
  }
  return points;
}

export function computeDispersionTier(windSpeedKmh: number): WeatherTelemetry['dispersionTier'] {
  if (windSpeedKmh < 7) return 'stagnant';
  if (windSpeedKmh <= 17) return 'moderate';
  return 'high';
}

export function buildDemoWeather(seed: number): WeatherTelemetry {
  const windSpeedKmh = Number((5.2 + (seed % 18)).toFixed(1));
  return {
    temperatureC: Number((22 + (seed % 12)).toFixed(1)),
    humidityPct: Math.round(44 + (seed % 34)),
    windSpeedKmh,
    windDirectionDeg: (seed * 29) % 360,
    surfacePressureHpa: Math.round(1008 + (seed % 14)),
    dispersionTier: computeDispersionTier(windSpeedKmh),
  };
}

export function buildDemoPayload(location: GeoLocationInfo): AirQualityPayload {
  const seed = Math.abs(Math.round(location.latitude * 100 + location.longitude * 100));
  const baseAqi = 72 + (seed % 75);
  const pollutants: PollutantValues = {
    pm2_5: Number((baseAqi * 0.41).toFixed(1)),
    pm10: Number((baseAqi * 0.78).toFixed(1)),
    no2: Number((18 + (seed % 26)).toFixed(1)),
    so2: Number((6 + (seed % 14)).toFixed(1)),
    co: Math.round(380 + (seed % 420)),
    o3: Number((48 + (seed % 46)).toFixed(1)),
    dust: Number((12 + (seed % 24)).toFixed(1)),
    uv_index: 4,
  };

  const now = new Date();
  now.setMinutes(0, 0, 0);

  const hourlyForecast: HourlyPoint[] = [];
  for (let i = 0; i < 72; i++) {
    const dt = new Date(now.getTime() + i * 3600_000);
    const hr = dt.getHours();
    // Morning and evening rush-hour peaks, cleaner mid-afternoon
    const diurnal =
      hr >= 7 && hr <= 10
        ? 1.18
        : hr >= 18 && hr <= 22
        ? 1.24
        : hr >= 13 && hr <= 16
        ? 0.78
        : 0.94;
    const wave = 0.92 + seededRandom(seed + i * 7) * 0.16;
    const aqi = Math.max(22, Math.round(baseAqi * diurnal * wave));
    hourlyForecast.push({
      time: dt.toISOString(),
      aqi,
      pm2_5: Number((aqi * 0.4).toFixed(1)),
      pm10: Number((aqi * 0.76).toFixed(1)),
      no2: Number((pollutants.no2 * diurnal).toFixed(1)),
      o3: Number((pollutants.o3 * (hr >= 12 && hr <= 16 ? 1.3 : 0.8)).toFixed(1)),
    });
  }

  const past7Days: DailyHistoryPoint[] = [];
  for (let d = 7; d >= 1; d--) {
    const dt = new Date(now.getTime() - d * 86400_000);
    const wave = 0.84 + seededRandom(seed + d * 19) * 0.34;
    const avgAqi = Math.max(25, Math.round(baseAqi * wave));
    past7Days.push({
      date: dt.toISOString().slice(0, 10),
      avgAqi,
      maxAqi: Math.round(avgAqi * 1.28),
      pm2_5: Number((avgAqi * 0.41).toFixed(1)),
    });
  }

  return {
    location,
    currentAqi: baseAqi,
    europeanAqi: Math.round(baseAqi * 0.62),
    dominantPollutant: computeDominantPollutant(pollutants),
    pollutants,
    weather: buildDemoWeather(seed),
    hourlyForecast,
    past7Days,
    past6Months: buildMonthlyFallback(baseAqi, seed),
    updatedAt: new Date().toISOString(),
    isDemoData: true,
  };
}
