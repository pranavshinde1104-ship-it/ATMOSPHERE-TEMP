import { Language } from '../types/airaware';

export interface UpgradeTranslations {
  installApp: string;
  offlineNotice: string;
  exportCsv: string;
  exportJson: string;
  dispersion: {
    title: string;
    subtitle: string;
    temperature: string;
    humidity: string;
    wind: string;
    pressure: string;
    ratingLabel: string;
    tiers: {
      stagnant: string;
      moderate: string;
      high: string;
    };
    tierDesc: {
      stagnant: string;
      moderate: string;
      high: string;
    };
  };
  ai: {
    title: string;
    subtitle: string;
    generateButton: string;
    refreshButton: string;
    generating: string;
    emptyPrompt: string;
    dispersionHeading: string;
    actionHeading: string;
    healthHeading: string;
  };
  compare: {
    title: string;
    subtitle: string;
    addPlaceholder: string;
    addButton: string;
    cityCol: string;
    aqiCol: string;
    pm25Col: string;
    pm10Col: string;
    windCol: string;
    dispersionCol: string;
    remove: string;
  };
}

export const UPGRADE_TRANSLATIONS: Record<Language, UpgradeTranslations> = {
  en: {
    installApp: 'Install App',
    offlineNotice: 'Offline Mode — Cached telemetry & local models active',
    exportCsv: 'Export CSV',
    exportJson: 'Export JSON',
    dispersion: {
      title: 'Meteorological Dispersion & Wind Telemetry',
      subtitle: 'Live atmospheric mixing conditions affecting pollutant buildup or clearing.',
      temperature: 'Temperature',
      humidity: 'Humidity',
      wind: 'Surface Wind',
      pressure: 'Pressure',
      ratingLabel: 'Dispersion Index',
      tiers: {
        stagnant: 'Stagnant · Pollutant Trapping',
        moderate: 'Moderate Mixing',
        high: 'High Ventilation',
      },
      tierDesc: {
        stagnant: 'Low wind speeds may trap exhaust and smoke near ground level.',
        moderate: 'Steady airflow supports gradual dilution of surface emissions.',
        high: 'Strong surface winds rapidly disperse particulate concentrations.',
      },
    },
    ai: {
      title: 'AI Atmospheric Briefing',
      subtitle: 'Real-time synthesis combining pollutant ratios, dispersion meteorology, and 24-hour forecasts.',
      generateButton: 'Generate AI Briefing',
      refreshButton: 'Refresh Briefing',
      generating: 'Analyzing atmospheric telemetry...',
      emptyPrompt: 'Request an AI-generated scientific summary tailored to live station metrics and wind conditions.',
      dispersionHeading: 'Dispersion Outlook',
      actionHeading: 'Recommended Action',
      healthHeading: 'Health Advisory',
    },
    compare: {
      title: 'Multi-City Live Comparison',
      subtitle: 'Benchmark up to 4 cities side by side across AQI, particulates, and wind dispersion.',
      addPlaceholder: 'Add city to compare (e.g., Delhi, Bengaluru)...',
      addButton: 'Add City',
      cityCol: 'City',
      aqiCol: 'US AQI',
      pm25Col: 'PM2.5',
      pm10Col: 'PM10',
      windCol: 'Wind',
      dispersionCol: 'Dispersion',
      remove: 'Remove',
    },
  },
  hi: {
    installApp: 'ऐप इंस्टॉल करें',
    offlineNotice: 'ऑफ़लाइन मोड — कैश किया गया डेटा सक्रिय है',
    exportCsv: 'CSV डाउनलोड',
    exportJson: 'JSON डाउनलोड',
    dispersion: {
      title: 'मौसम विज्ञान और पवन फैलाव टेलीमेट्री',
      subtitle: 'प्रदूषकों के जमाव या फैलाव को प्रभावित करने वाली लाइव हवा और मौसम की स्थिति।',
      temperature: 'तापमान',
      humidity: 'नमी',
      wind: 'सतही हवा',
      pressure: 'वायुदाब',
      ratingLabel: 'फैलाव सूचकांक',
      tiers: {
        stagnant: 'स्थिर · प्रदूषण जमाव',
        moderate: 'मध्यम मिश्रण',
        high: 'उच्च वेंटिलेशन',
      },
      tierDesc: {
        stagnant: 'धीमी हवा के कारण धुआं और कण जमीन के पास जमा हो सकते हैं।',
        moderate: 'नियमित हवा से प्रदूषकों का धीरे-धीरे फैलाव हो रहा है।',
        high: 'तेज हवा से प्रदूषक कण तेजी से साफ हो रहे हैं।',
      },
    },
    ai: {
      title: 'AI वायुमंडलीय विश्लेषण',
      subtitle: 'प्रदूषक अनुपात, पवन फैलाव और 24-घंटे के पूर्वानुमान का त्वरित वैज्ञानिक सारांश।',
      generateButton: 'AI विश्लेषण प्राप्त करें',
      refreshButton: 'पुनः विश्लेषण करें',
      generating: 'वायुमंडलीय डेटा का विश्लेषण हो रहा है...',
      emptyPrompt: 'लाइव मौसम और प्रदूषक डेटा के आधार पर व्यक्तिगत AI सारांश प्राप्त करें।',
      dispersionHeading: 'फैलाव स्थिति',
      actionHeading: 'सुझावित कदम',
      healthHeading: 'स्वास्थ्य सलाह',
    },
    compare: {
      title: 'बहु-शहर लाइव तुलना',
      subtitle: 'एक साथ 4 शहरों के AQI, धूल कण और पवन फैलाव की तुलना करें।',
      addPlaceholder: 'तुलना के लिए शहर जोड़ें (जैसे दिल्ली, बेंगलुरु)...',
      addButton: 'शहर जोड़ें',
      cityCol: 'शहर',
      aqiCol: 'US AQI',
      pm25Col: 'PM2.5',
      pm10Col: 'PM10',
      windCol: 'हवा',
      dispersionCol: 'फैलाव',
      remove: 'हटाएं',
    },
  },
  mr: {
    installApp: 'अॅप इंस्टॉल करा',
    offlineNotice: 'ऑफलाइन मोड — जतन केलेला डेटा वापरला जात आहे',
    exportCsv: 'CSV डाउनलोड',
    exportJson: 'JSON डाउनलोड',
    dispersion: {
      title: 'हवामान आणि वारा विखुरण टेलीमेट्री',
      subtitle: 'प्रदूषके साचणे किंवा विखुरणे यावर परिणाम करणारी थेट हवामान स्थिती.',
      temperature: 'तापमान',
      humidity: 'आर्द्रता',
      wind: 'पृष्ठभागावरील वारा',
      pressure: 'हवेचा दाब',
      ratingLabel: 'विखुरण निर्देशांक',
      tiers: {
        stagnant: 'स्थिर · प्रदूषण साचणे',
        moderate: 'मध्यम मिश्रण',
        high: 'उच्च वायुवीजन',
      },
      tierDesc: {
        stagnant: 'मंद वाऱ्यामुळे धूर आणि धूलिकण जमिनीजवळ अडकू शकतात.',
        moderate: 'संतुलित वाऱ्यामुळे प्रदूषकांचे हळूहळू विखुरण होत आहे.',
        high: 'वेगवान वाऱ्यामुळे प्रदूषके वेगाने विरळ होत आहेत.',
      },
    },
    ai: {
      title: 'AI हवामान व प्रदूषण विश्लेषण',
      subtitle: 'प्रदूषक प्रमाण, वारा विखुरण आणि २४ तासांच्या अंदाजाचा एकत्रित वैज्ञानिक गोषवारा.',
      generateButton: 'AI विश्लेषण मिळवा',
      refreshButton: 'पुन्हा विश्लेषण करा',
      generating: 'डेटाचे विश्लेषण सुरू आहे...',
      emptyPrompt: 'सध्याच्या हवा व हवामान आकडेवारीनुसार AI सारांश मिळवा.',
      dispersionHeading: 'विखुरण अंदाज',
      actionHeading: 'सुचवलेली कृती',
      healthHeading: 'आरोग्य सल्ला',
    },
    compare: {
      title: 'बहु-शहर थेट तुलना',
      subtitle: 'एकाच वेळी ४ शहरांचे AQI, धूलिकण आणि वाऱ्याची तुलना करा.',
      addPlaceholder: 'तुलनेसाठी शहर जोडा (उदा. दिल्ली, बंगळुरू)...',
      addButton: 'शहर जोडा',
      cityCol: 'शहर',
      aqiCol: 'US AQI',
      pm25Col: 'PM2.5',
      pm10Col: 'PM10',
      windCol: 'वारा',
      dispersionCol: 'विखुरण',
      remove: 'काढा',
    },
  },
};
