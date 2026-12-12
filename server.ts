import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getLanguageLabel(code: unknown): string {
  if (code === 'hi') return 'Hindi (Devanagari script)';
  if (code === 'mr') return 'Marathi (Devanagari script)';
  return 'English';
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/ai-briefing', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured. Configure it in Settings > Secrets to enable AI Atmospheric Intelligence.',
      });
      return;
    }

    const {
      locationName,
      currentAqi,
      dominantPollutant,
      pollutants,
      weather,
      forecastPeakAqi,
      language,
    } = req.body ?? {};

    if (!locationName || typeof currentAqi !== 'number') {
      res.status(400).json({ error: 'Missing required atmospheric telemetry fields.' });
      return;
    }

    const targetLang = getLanguageLabel(language);

    const prompt = [
      `City: ${locationName}`,
      `Live US AQI: ${currentAqi}, Dominant Pollutant: ${dominantPollutant}`,
      `Pollutants (µg/m³): PM2.5=${pollutants?.pm2_5}, PM10=${pollutants?.pm10}, NO2=${pollutants?.no2}, SO2=${pollutants?.so2}, CO=${pollutants?.co}, O3=${pollutants?.o3}`,
      weather
        ? `Meteorology: Temp=${weather.temperatureC}°C, Humidity=${weather.humidityPct}%, Wind=${weather.windSpeedKmh} km/h (${weather.windDirectionDeg}°), Pressure=${weather.surfacePressureHpa} hPa, Dispersion=${weather.dispersionLabel}`
        : 'Meteorology: unavailable',
      `24h Peak Forecast AQI: ${forecastPeakAqi ?? currentAqi}`,
      `Write a concise, practical environmental intelligence briefing entirely in ${targetLang}.`,
    ].join('\n');

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            'You are an atmospheric scientist and public health advisor. Ground every statement strictly in the provided telemetry. Keep each field concise (1-2 clear sentences), non-alarmist, and practical.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              headline: {
                type: Type.STRING,
                description: 'One short summary sentence of air quality and dispersion.',
              },
              dispersionOutlook: {
                type: Type.STRING,
                description: 'How wind, humidity, and pressure affect pollutant trapping or clearing.',
              },
              recommendedAction: {
                type: Type.STRING,
                description: 'Concrete timing and outdoor/ventilation action for today.',
              },
              healthAdvisory: {
                type: Type.STRING,
                description: 'Targeted guidance for sensitive individuals and commuters.',
              },
            },
            required: [
              'headline',
              'dispersionOutlook',
              'recommendedAction',
              'healthAdvisory',
            ],
          },
        },
      });

      const raw = (response.text ?? '{}').trim();
      const parsed = JSON.parse(raw);
      res.json({ briefing: parsed });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'AI briefing request failed.';
      res.status(502).json({ error: message });
    }
  });

  app.post('/api/ai-ask', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured. Configure it in Settings > Secrets to use AI Q&A.',
      });
      return;
    }

    const {
      question,
      locationName,
      currentAqi,
      dominantPollutant,
      pollutants,
      weather,
      bestWindow,
      language,
    } = req.body ?? {};

    if (!question || typeof question !== 'string') {
      res.status(400).json({ error: 'Question text is required.' });
      return;
    }

    const targetLang = getLanguageLabel(language);

    const prompt = [
      `User Question: "${question.slice(0, 400)}"`,
      `Location: ${locationName ?? 'Unknown'} | Live US AQI: ${currentAqi ?? 'N/A'} | Dominant: ${dominantPollutant ?? 'N/A'}`,
      `Pollutants (µg/m³): PM2.5=${pollutants?.pm2_5}, PM10=${pollutants?.pm10}, NO2=${pollutants?.no2}, SO2=${pollutants?.so2}, CO=${pollutants?.co}, O3=${pollutants?.o3}`,
      weather
        ? `Weather: Temp=${weather.temperatureC}°C, Wind=${weather.windSpeedKmh} km/h, Humidity=${weather.humidityPct}%, Dispersion=${weather.dispersionLabel}`
        : '',
      bestWindow ? `Best Daylight Window: ${bestWindow}` : '',
      `Respond clearly in ${targetLang} in 2-3 concise spoken-friendly sentences.`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            'You are AirAware, a concise voice-ready air quality assistant. Answer directly using the telemetry provided, with no markdown formatting or bullet symbols.',
        },
      });

      res.json({ answer: (response.text ?? '').trim() });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'AI question failed.';
      res.status(502).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        watch: process.env.DISABLE_HMR === 'true' ? null : undefined,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found. Run npm run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AirAware server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
