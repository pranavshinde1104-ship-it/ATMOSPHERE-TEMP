import { Cpu, Mic, MicOff, Send, Volume2, VolumeX, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { TranslationDictionary } from '../i18n/translations';
import { UPGRADE_TRANSLATIONS } from '../i18n/upgradeTranslations';
import { AirQualityPayload, Language } from '../types/airaware';
import { findBestOutdoorWindow, getAqiCategory } from '../utils/aqi';

interface VoiceAssistantModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationDictionary;
  language: Language;
  data: AirQualityPayload | null;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

function buildVoiceReply(
  query: string,
  lang: Language,
  t: TranslationDictionary,
  data: AirQualityPayload | null
): string {
  if (!data) {
    return lang === 'hi'
      ? 'डेटा अभी लोड हो रहा है, कृपया कुछ सेकंड बाद पूछें।'
      : lang === 'mr'
      ? 'डेटा लोड होत आहे, कृपया थोड्या वेळाने विचारा.'
      : 'Air quality data is still loading. Please try again in a moment.';
  }

  const q = query.toLowerCase();
  const catMeta = getAqiCategory(data.currentAqi);
  const catLabel = t.aqi.categories[catMeta.key].label;
  const domName = t.pollutants.names[data.dominantPollutant].name;
  const bestWin = findBestOutdoorWindow(data.hourlyForecast.slice(0, 24));
  const bestTimeText = bestWin
    ? `${new Date(bestWin.startIso).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      })} (${bestWin.avgAqi} AQI)`
    : '';

  const asksRun =
    q.includes('safe') ||
    q.includes('run') ||
    q.includes('exercise') ||
    q.includes('outside') ||
    q.includes('सुरक्षित') ||
    q.includes('दौड़') ||
    q.includes('धाव') ||
    q.includes('व्यायाम');

  const asksBestTime =
    q.includes('best time') ||
    q.includes('when') ||
    q.includes('सबसे अच्छा समय') ||
    q.includes('सर्वोत्तम वेळ') ||
    q.includes('वेळ');

  const asksPollutant =
    q.includes('pollutant') ||
    q.includes('dominant') ||
    q.includes('प्रमुख') ||
    q.includes('प्रदूषक') ||
    q.includes('pm2.5');

  if (asksBestTime && bestTimeText) {
    if (lang === 'hi') {
      return `${data.location.name} में बाहर जाने का सबसे अच्छा समय ${bestTimeText} के आसपास है।`;
    }
    if (lang === 'mr') {
      return `${data.location.name} मध्ये बाहेर जाण्याची सर्वोत्तम वेळ ${bestTimeText} ही आहे.`;
    }
    return `The cleanest daylight window in ${data.location.name} is around ${bestTimeText}.`;
  }

  if (asksPollutant) {
    if (lang === 'hi') {
      return `${data.location.name} में वर्तमान प्रमुख प्रदूषक ${domName} है और कुल AQI ${data.currentAqi} (${catLabel}) है।`;
    }
    if (lang === 'mr') {
      return `${data.location.name} मध्ये सध्याचा प्रमुख प्रदूषक ${domName} आहे आणि AQI ${data.currentAqi} (${catLabel}) आहे.`;
    }
    return `The dominant pollutant in ${data.location.name} right now is ${domName}, with an overall US AQI of ${data.currentAqi} (${catLabel}).`;
  }

  if (asksRun) {
    const safe = data.currentAqi <= 100;
    const moderate = data.currentAqi > 100 && data.currentAqi <= 150;
    if (lang === 'hi') {
      if (safe) {
        return `${data.location.name} में आज AQI ${data.currentAqi} है। बाहर दौड़ना और व्यायाम करना सुरक्षित है।`;
      }
      if (moderate) {
        return `${data.location.name} में AQI ${data.currentAqi} है। संवेदनशील लोग भारी दौड़ से बचें और मुख्य सड़क से दूर रहें।`;
      }
      return `${data.location.name} में AQI ${data.currentAqi} (${catLabel}) है। आज बाहर दौड़ना सुरक्षित नहीं है, घर के अंदर व्यायाम करें।`;
    }
    if (lang === 'mr') {
      if (safe) {
        return `${data.location.name} मध्ये आज AQI ${data.currentAqi} आहे. बाहेर धावणे आणि व्यायाम करणे सुरक्षित आहे.`;
      }
      if (moderate) {
        return `${data.location.name} मध्ये AQI ${data.currentAqi} आहे. संवेदनशील व्यक्तींनी जड व्यायाम कमी करावा.`;
      }
      return `${data.location.name} मध्ये AQI ${data.currentAqi} (${catLabel}) आहे. आज बाहेर धावणे सुरक्षित नाही, घरात व्यायाम करा.`;
    }
    if (safe) {
      return `Yes, with an AQI of ${data.currentAqi} (${catLabel}) in ${data.location.name}, outdoor running and exercise are safe.`;
    }
    if (moderate) {
      return `Caution: AQI in ${data.location.name} is ${data.currentAqi} (${catLabel}). Sensitive groups should reduce intense outdoor running.`;
    }
    return `No, AQI in ${data.location.name} is ${data.currentAqi} (${catLabel}). Move your run indoors today.`;
  }

  // Default AQI summary
  if (lang === 'hi') {
    return `${data.location.name} में आज का AQI ${data.currentAqi} है, जो "${catLabel}" श्रेणी में आता है। प्रमुख प्रदूषक ${domName} है।`;
  }
  if (lang === 'mr') {
    return `${data.location.name} मध्ये आजचा AQI ${data.currentAqi} आहे आणि हवेची श्रेणी "${catLabel}" आहे. प्रमुख प्रदूषक ${domName} आहे.`;
  }
  return `Today's US AQI in ${data.location.name} is ${data.currentAqi}, which is ${catLabel}. The dominant pollutant is ${domName}.`;
}

export function VoiceAssistantModal({
  open,
  onClose,
  t,
  language,
  data,
}: VoiceAssistantModalProps) {
  const [listening, setListening] = useState(false);
  const [speakAloud, setSpeakAloud] = useState(true);
  const [useAiMode, setUseAiMode] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [inputText, setInputText] = useState('');
  const [transcript, setTranscript] = useState('');
  const [responseText, setResponseText] = useState('');
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const speechCtor =
    typeof window !== 'undefined'
      ? (window as unknown as Record<string, unknown>).SpeechRecognition ||
        (window as unknown as Record<string, unknown>).webkitSpeechRecognition
      : null;
  const speechSupported = Boolean(speechCtor);

  useEffect(() => {
    if (!open) {
      recognitionRef.current?.stop();
      setListening(false);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  }, [open]);

  function speak(text: string) {
    if (!speakAloud || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-IN';
    window.speechSynthesis.speak(utter);
  }

  async function processQuestion(q: string) {
    const clean = q.trim();
    if (!clean) return;
    setTranscript(clean);

    if (!useAiMode) {
      const reply = buildVoiceReply(clean, language, t, data);
      setResponseText(reply);
      speak(reply);
      return;
    }

    setAiLoading(true);
    try {
      const bestWin = data ? findBestOutdoorWindow(data.hourlyForecast.slice(0, 24)) : null;
      const bestWindowStr = bestWin
        ? `${new Date(bestWin.startIso).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })} (${bestWin.avgAqi} AQI)`
        : '';

      const res = await fetch('/api/ai-ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: clean,
          locationName: data?.location.name,
          currentAqi: data?.currentAqi,
          dominantPollutant: data?.dominantPollutant,
          pollutants: data?.pollutants,
          weather: data
            ? {
                ...data.weather,
                dispersionLabel:
                  UPGRADE_TRANSLATIONS[language].dispersion.tiers[data.weather.dispersionTier],
              }
            : undefined,
          bestWindow: bestWindowStr,
          language,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || `AI request failed (${res.status})`);
      }
      const reply = json.answer || 'No response generated.';
      setResponseText(reply);
      speak(reply);
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Unable to reach AI endpoint.';
      setResponseText(errMsg);
    } finally {
      setAiLoading(false);
    }
  }

  function toggleListening() {
    if (!speechCtor) return;
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const Ctor = speechCtor as new () => SpeechRecognitionInstance;
    const rec = new Ctor();
    rec.lang = language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onresult = (event) => {
      const text = event.results?.[0]?.[0]?.transcript ?? '';
      if (text) {
        setInputText(text);
        processQuestion(text);
      }
    };
    rec.onerror = () => {
      setListening(false);
    };
    rec.onend = () => {
      setListening(false);
    };

    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    processQuestion(inputText);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="voice-modal-title"
              className="text-lg font-bold text-slate-950 dark:text-slate-50"
            >
              {t.voice.title}
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {t.voice.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close voice assistant"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mic & TTS Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {speechSupported ? (
            <button
              type="button"
              onClick={toggleListening}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-colors ${
                listening
                  ? 'bg-red-600 hover:bg-red-700'
                  : 'bg-sky-600 hover:bg-sky-500'
              }`}
            >
              {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              {listening ? t.voice.stopListening : t.voice.startListening}
            </button>
          ) : (
            <p className="text-xs text-amber-700 dark:text-amber-400">
              {t.voice.unsupported}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setUseAiMode((prev) => !prev)}
              aria-pressed={useAiMode}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                useAiMode
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <Cpu className="h-3.5 w-3.5" />
              AI Q&amp;A
            </button>

            <button
              type="button"
              onClick={() => setSpeakAloud((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {speakAloud ? <Volume2 className="h-4 w-4 text-sky-600" /> : <VolumeX className="h-4 w-4" />}
              {t.voice.speakToggle}
            </button>
          </div>
        </div>

        {(listening || aiLoading) && (
          <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
            ● {aiLoading ? UPGRADE_TRANSLATIONS[language].ai.generating : t.voice.listening}
          </p>
        )}

        {/* Text Input Fallback */}
        <form onSubmit={handleFormSubmit} className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t.voice.inputPlaceholder}
            aria-label={t.voice.inputPlaceholder}
            className="h-10 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
          <button
            type="submit"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500"
          >
            <Send className="h-3.5 w-3.5" />
            {t.voice.askButton}
          </button>
        </form>

        {/* Sample Prompts */}
        <div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t.voice.samplePromptsTitle}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {t.voice.samples.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setInputText(sample);
                  processQuestion(sample);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>

        {/* Transcript & Reply */}
        {(transcript || responseText) && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950 space-y-2">
            {transcript && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                “{transcript}”
              </p>
            )}
            {responseText && (
              <p className="text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                {responseText}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
