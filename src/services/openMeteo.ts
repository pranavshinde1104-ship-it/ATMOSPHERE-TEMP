import {
  AirQualityPayload,
  DailyHistoryPoint,
  GeoLocationInfo,
  HourlyPoint,
  MonthlyHistoryPoint,
  PollutantValues,
  WeatherTelemetry,
} from '../types/airaware';
import {
  buildDemoPayload,
  buildDemoWeather,
  buildMonthlyFallback,
  computeDispersionTier,
  computeDominantPollutant,
} from '../utils/aqi';

export const DEFAULT_LOCATION: GeoLocationInfo = {
  name: 'Pune',
  admin1: 'Maharashtra',
  country: 'India',
  latitude: 18.5204,
  longitude: 73.8567,
};

export async function searchCities(query: string): Promise<GeoLocationInfo[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      trimmed
    )}&count=6&language=en&format=json`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Geocoding request failed');
    const data = await res.json();
    if (!Array.isArray(data?.results)) return [];

    return data.results.map((item: Record<string, unknown>) => ({
      name: String(item.name ?? trimmed),
      admin1: item.admin1 ? String(item.admin1) : undefined,
      country: item.country ? String(item.country) : undefined,
      latitude: Number(item.latitude),
      longitude: Number(item.longitude),
    }));
  } catch {
    return [];
  }
}

export async function reverseGeocode(
  latitude: number,
  longitude: number
): Promise<GeoLocationInfo> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10`;
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error('Reverse geocode failed');
    const data = await res.json();
    const addr = data?.address || {};
    const name =
      addr.city ||
      addr.town ||
      addr.village ||
      addr.county ||
      addr.state_district ||
      'Current Location';
    return {
      name: String(name),
      admin1: addr.state ? String(addr.state) : undefined,
      country: addr.country ? String(addr.country) : undefined,
      latitude,
      longitude,
    };
  } catch {
    return {
      name: `Location (${latitude.toFixed(2)}, ${longitude.toFixed(2)})`,
      latitude,
      longitude,
    };
  }
}

function formatDateYmd(dt: Date): string {
  return dt.toISOString().slice(0, 10);
}

async function fetchSixMonthHistory(
  latitude: number,
  longitude: number,
  fallbackBaseAqi: number
): Promise<MonthlyHistoryPoint[]> {
  try {
    const end = new Date();
    const start = new Date(end.getFullYear(), end.getMonth() - 5, 1);
    const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&hourly=us_aqi,pm2_5&start_date=${formatDateYmd(
      start
    )}&end_date=${formatDateYmd(end)}&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Monthly archive failed');
    const data = await res.json();
    const times: string[] = data?.hourly?.time ?? [];
    const aqis: Array<number | null> = data?.hourly?.us_aqi ?? [];
    const pms: Array<number | null> = data?.hourly?.pm2_5 ?? [];

    if (!times.length) throw new Error('Empty archive');

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const buckets = new Map<
      string,
      { sumAqi: number; countAqi: number; peakAqi: number; sumPm: number; countPm: number }
    >();

    for (let i = 0; i < times.length; i++) {
      const mKey = times[i].slice(0, 7);
      const aqi = aqis[i];
      const pm = pms[i];
      if (!buckets.has(mKey)) {
        buckets.set(mKey, { sumAqi: 0, countAqi: 0, peakAqi: 0, sumPm: 0, countPm: 0 });
      }
      const b = buckets.get(mKey)!;
      if (typeof aqi === 'number' && !Number.isNaN(aqi)) {
        b.sumAqi += aqi;
        b.countAqi += 1;
        if (aqi > b.peakAqi) b.peakAqi = aqi;
      }
      if (typeof pm === 'number' && !Number.isNaN(pm)) {
        b.sumPm += pm;
        b.countPm += 1;
      }
    }

    const result: MonthlyHistoryPoint[] = [];
    Array.from(buckets.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .forEach(([monthKey, b]) => {
        if (b.countAqi === 0) return;
        const [yr, mo] = monthKey.split('-');
        const mIdx = Math.max(0, Math.min(11, Number(mo) - 1));
        result.push({
          monthKey,
          label: `${monthNames[mIdx]} ${yr.slice(-2)}`,
          avgAqi: Math.round(b.sumAqi / b.countAqi),
          peakAqi: Math.round(b.peakAqi),
          pm2_5: Number((b.countPm ? b.sumPm / b.countPm : 18).toFixed(1)),
        });
      });

    if (result.length >= 3) return result;
    throw new Error('Insufficient monthly buckets');
  } catch {
    return buildMonthlyFallback(
      fallbackBaseAqi,
      Math.abs(Math.round(latitude * 100 + longitude * 100))
    );
  }
}

async function fetchWeatherTelemetry(
  latitude: number,
  longitude: number
): Promise<WeatherTelemetry> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m,surface_pressure&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Weather API failed');
    const data = await res.json();
    const cur = data?.current;
    if (!cur) throw new Error('Missing current weather');
    const windSpeedKmh = Number((cur.wind_speed_10m ?? 10).toFixed(1));
    return {
      temperatureC: Number((cur.temperature_2m ?? 25).toFixed(1)),
      humidityPct: Math.round(cur.relative_humidity_2m ?? 55),
      windSpeedKmh,
      windDirectionDeg: Math.round(cur.wind_direction_10m ?? 180),
      surfacePressureHpa: Math.round(cur.surface_pressure ?? 1013),
      dispersionTier: computeDispersionTier(windSpeedKmh),
    };
  } catch {
    return buildDemoWeather(Math.abs(Math.round(latitude * 100 + longitude * 100)));
  }
}

export async function fetchQuickCitySnapshot(location: GeoLocationInfo): Promise<{
  location: GeoLocationInfo;
  aqi: number;
  pm2_5: number;
  pm10: number;
  windSpeedKmh: number;
  dispersionTier: WeatherTelemetry['dispersionTier'];
  isDemoData: boolean;
}> {
  try {
    const [aqRes, weather] = await Promise.all([
      fetch(
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${location.latitude}&longitude=${location.longitude}&current=us_aqi,pm2_5,pm10&timezone=auto`
      ),
      fetchWeatherTelemetry(location.latitude, location.longitude),
    ]);
    if (!aqRes.ok) throw new Error('Snapshot failed');
    const aqJson = await aqRes.json();
    const cur = aqJson?.current;
    if (!cur) throw new Error('Missing snapshot');
    return {
      location,
      aqi: Math.max(1, Math.round(cur.us_aqi ?? 65)),
      pm2_5: Number((cur.pm2_5 ?? 18).toFixed(1)),
      pm10: Number((cur.pm10 ?? 34).toFixed(1)),
      windSpeedKmh: weather.windSpeedKmh,
      dispersionTier: weather.dispersionTier,
      isDemoData: false,
    };
  } catch {
    const demo = buildDemoPayload(location);
    return {
      location,
      aqi: demo.currentAqi,
      pm2_5: demo.pollutants.pm2_5,
      pm10: demo.pollutants.pm10,
      windSpeedKmh: demo.weather.windSpeedKmh,
      dispersionTier: demo.weather.dispersionTier,
      isDemoData: true,
    };
  }
}

export async function fetchAirQualityForLocation(
  location: GeoLocationInfo
): Promise<AirQualityPayload> {
  try {
    const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${location.latitude}&longitude=${location.longitude}&current=us_aqi,european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone,dust,uv_index&hourly=us_aqi,pm10,pm2_5,nitrogen_dioxide,ozone&past_days=7&forecast_days=4&timezone=auto`;
    const [res, weather] = await Promise.all([
      fetch(url),
      fetchWeatherTelemetry(location.latitude, location.longitude),
    ]);
    if (!res.ok) throw new Error('Open-Meteo Air Quality request failed');
    const data = await res.json();

    const cur = data?.current;
    const hourly = data?.hourly;
    if (!cur || !hourly || !Array.isArray(hourly.time)) {
      throw new Error('Malformed Open-Meteo payload');
    }

    const pollutants: PollutantValues = {
      pm2_5: Number((cur.pm2_5 ?? 18).toFixed(1)),
      pm10: Number((cur.pm10 ?? 36).toFixed(1)),
      no2: Number((cur.nitrogen_dioxide ?? 16).toFixed(1)),
      so2: Number((cur.sulphur_dioxide ?? 6).toFixed(1)),
      co: Math.round(cur.carbon_monoxide ?? 340),
      o3: Number((cur.ozone ?? 52).toFixed(1)),
      dust: cur.dust !== undefined && cur.dust !== null ? Number(cur.dust) : undefined,
      uv_index:
        cur.uv_index !== undefined && cur.uv_index !== null ? Number(cur.uv_index) : undefined,
    };

    const currentAqi = Math.max(1, Math.round(cur.us_aqi ?? 55));
    const europeanAqi = Math.max(1, Math.round(cur.european_aqi ?? Math.round(currentAqi * 0.65)));

    const nowMs = Date.now();
    const todayYmd = formatDateYmd(new Date());

    const hourlyForecast: HourlyPoint[] = [];
    const dailyMap = new Map<
      string,
      { sumAqi: number; count: number; maxAqi: number; sumPm: number; pmCount: number }
    >();

    const times: string[] = hourly.time;
    for (let i = 0; i < times.length; i++) {
      const tStr = times[i];
      const tMs = new Date(tStr).getTime();
      const aqi = Number(hourly.us_aqi?.[i] ?? currentAqi);
      const pm25 = Number(hourly.pm2_5?.[i] ?? pollutants.pm2_5);
      const pm10 = Number(hourly.pm10?.[i] ?? pollutants.pm10);
      const no2 = Number(hourly.nitrogen_dioxide?.[i] ?? pollutants.no2);
      const o3 = Number(hourly.ozone?.[i] ?? pollutants.o3);

      const ymd = tStr.slice(0, 10);
      if (ymd < todayYmd) {
        if (!dailyMap.has(ymd)) {
          dailyMap.set(ymd, { sumAqi: 0, count: 0, maxAqi: 0, sumPm: 0, pmCount: 0 });
        }
        const d = dailyMap.get(ymd)!;
        if (!Number.isNaN(aqi)) {
          d.sumAqi += aqi;
          d.count += 1;
          if (aqi > d.maxAqi) d.maxAqi = aqi;
        }
        if (!Number.isNaN(pm25)) {
          d.sumPm += pm25;
          d.pmCount += 1;
        }
      }

      if (tMs >= nowMs - 3600_000 && hourlyForecast.length < 72) {
        hourlyForecast.push({
          time: tStr,
          aqi: Math.max(1, Math.round(aqi)),
          pm2_5: Number(pm25.toFixed(1)),
          pm10: Number(pm10.toFixed(1)),
          no2: Number(no2.toFixed(1)),
          o3: Number(o3.toFixed(1)),
        });
      }
    }

    const past7Days: DailyHistoryPoint[] = Array.from(dailyMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-7)
      .map(([date, d]) => ({
        date,
        avgAqi: Math.round(d.count ? d.sumAqi / d.count : currentAqi),
        maxAqi: Math.round(d.maxAqi || currentAqi),
        pm2_5: Number((d.pmCount ? d.sumPm / d.pmCount : pollutants.pm2_5).toFixed(1)),
      }));

    const past6Months = await fetchSixMonthHistory(
      location.latitude,
      location.longitude,
      currentAqi
    );

    return {
      location,
      currentAqi,
      europeanAqi,
      dominantPollutant: computeDominantPollutant(pollutants),
      pollutants,
      weather,
      hourlyForecast:
        hourlyForecast.length >= 24
          ? hourlyForecast
          : buildDemoPayload(location).hourlyForecast,
      past7Days:
        past7Days.length >= 5 ? past7Days : buildDemoPayload(location).past7Days,
      past6Months,
      updatedAt: new Date().toISOString(),
      isDemoData: false,
    };
  } catch {
    return buildDemoPayload(location);
  }
}
