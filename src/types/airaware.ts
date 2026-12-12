export type Language = 'en' | 'hi' | 'mr';

export type AqiCategoryKey =
  | 'good'
  | 'moderate'
  | 'sensitive'
  | 'unhealthy'
  | 'very_unhealthy'
  | 'hazardous';

export type PollutantKey = 'pm2_5' | 'pm10' | 'no2' | 'so2' | 'co' | 'o3';

export interface GeoLocationInfo {
  name: string;
  admin1?: string;
  country?: string;
  latitude: number;
  longitude: number;
}

export interface PollutantValues {
  pm2_5: number;
  pm10: number;
  no2: number;
  so2: number;
  co: number;
  o3: number;
  dust?: number;
  uv_index?: number;
}

export interface HourlyPoint {
  time: string;
  aqi: number;
  pm2_5: number;
  pm10: number;
  no2: number;
  o3: number;
}

export interface DailyHistoryPoint {
  date: string;
  avgAqi: number;
  maxAqi: number;
  pm2_5: number;
}

export interface MonthlyHistoryPoint {
  monthKey: string; // YYYY-MM
  label: string;
  avgAqi: number;
  peakAqi: number;
  pm2_5: number;
}

export interface WeatherTelemetry {
  temperatureC: number;
  humidityPct: number;
  windSpeedKmh: number;
  windDirectionDeg: number;
  surfacePressureHpa: number;
  dispersionTier: 'stagnant' | 'moderate' | 'high';
}

export interface AiBriefing {
  headline: string;
  dispersionOutlook: string;
  recommendedAction: string;
  healthAdvisory: string;
}

export interface AirQualityPayload {
  location: GeoLocationInfo;
  currentAqi: number;
  europeanAqi: number;
  dominantPollutant: PollutantKey;
  pollutants: PollutantValues;
  weather: WeatherTelemetry;
  hourlyForecast: HourlyPoint[]; // Next 72 hours
  past7Days: DailyHistoryPoint[];
  past6Months: MonthlyHistoryPoint[];
  updatedAt: string;
  isDemoData: boolean;
}

export type PollutionReportCategory =
  | 'smoke'
  | 'dust'
  | 'garbage_burning'
  | 'construction';

export interface PollutionReport {
  id: string;
  category: PollutionReportCategory;
  description: string;
  latitude: number;
  longitude: number;
  locationLabel: string;
  timestamp: string;
}

export interface DetectedSource {
  id: 'traffic' | 'industry' | 'construction' | 'burning' | 'photochemical';
  confidence: number;
  primaryMarkers: string;
}

export interface SavedLocation {
  id: string;
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
  threshold: number;
  lastCheckedAqi?: number;
}

export type CommuteMode = 'car_fuel' | 'car_ev' | 'two_wheeler' | 'public_transit' | 'walk_cycle';
export type DietType = 'vegan' | 'vegetarian' | 'mixed' | 'high_meat';

export interface CarbonInputs {
  commuteMode: CommuteMode;
  dailyKm: number;
  electricityKwh: number;
  dietType: DietType;
  shortFlightsPerYear: number;
  longFlightsPerYear: number;
  lpgCylindersPerYear: number;
}

export interface CarbonBreakdown {
  commuteKgYear: number;
  electricityKgYear: number;
  dietKgYear: number;
  flightsKgYear: number;
  lpgKgYear: number;
  totalKgYear: number;
  totalKgMonth: number;
  totalTonnesYear: number;
}
