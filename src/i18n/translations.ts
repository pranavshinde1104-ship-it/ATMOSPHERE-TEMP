import { AqiCategoryKey, Language, PollutantKey, PollutionReportCategory } from '../types/airaware';

export interface TranslationDictionary {
  brand: string;
  nav: {
    dashboard: string;
    forecast: string;
    history: string;
    sources: string;
    schoolMode: string;
    carbon: string;
    alerts: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    searchPlaceholder: string;
    searchButton: string;
    useLocation: string;
    voiceAssistant: string;
    savedAlerts: string;
    demoBadge: string;
    liveSource: string;
    updatedAt: string;
    locating: string;
    locationDenied: string;
    noResults: string;
  };
  aqi: {
    title: string;
    usAqiLabel: string;
    euAqiLabel: string;
    dominantPollutant: string;
    scaleLabel: string;
    categories: Record<AqiCategoryKey, { label: string; summary: string }>;
  };
  pollutants: {
    title: string;
    subtitle: string;
    whoGuideline: string;
    elevated: string;
    withinLimit: string;
    names: Record<PollutantKey, { name: string; fullName: string; unit: string }>;
  };
  health: {
    title: string;
    subtitle: string;
    groups: {
      general: string;
      children: string;
      elderly: string;
      sensitive: string;
    };
    adviceByTier: Record<
      'low' | 'moderate' | 'high' | 'severe',
      {
        general: string;
        children: string;
        elderly: string;
        sensitive: string;
        mask: string;
        windows: string;
        exercise: string;
      }
    >;
    actionLabels: {
      mask: string;
      windows: string;
      exercise: string;
    };
  };
  education: {
    title: string;
    subtitle: string;
    whatIsIt: string;
    causes: string;
    effects: string;
    items: Record<
      PollutantKey,
      {
        what: string;
        causes: string;
        effects: string;
      }
    >;
  };
  forecast: {
    title: string;
    subtitle: string;
    tab24h: string;
    tab72h: string;
    bestWindowTitle: string;
    bestWindowDesc: string;
    avgPredictedAqi: string;
    noGoodWindow: string;
    chartLabel: string;
  };
  sources: {
    title: string;
    subtitle: string;
    detectedHeading: string;
    confidence: string;
    markersLabel: string;
    sourceTypes: Record<
      'traffic' | 'industry' | 'construction' | 'burning' | 'photochemical',
      { title: string; detail: string }
    >;
    reportHeading: string;
    reportSubtitle: string;
    categoryLabel: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    mapClickHint: string;
    submitReport: string;
    reportAdded: string;
    recentReports: string;
    noReports: string;
    categories: Record<PollutionReportCategory, string>;
  };
  school: {
    title: string;
    subtitle: string;
    toggleLabel: string;
    toggleActive: string;
    toggleInactive: string;
    assemblyLabel: string;
    sportsLabel: string;
    indoorBannerTitle: string;
    indoorBannerDesc: string;
    statusSafe: string;
    statusCaution: string;
    statusIndoor: string;
    hourlyTitle: string;
  };
  history: {
    title: string;
    subtitle: string;
    tab7d: string;
    tab3m: string;
    tab6m: string;
    compareTitle: string;
    compareA: string;
    compareB: string;
    trendImproving: string;
    trendWorsening: string;
    trendStable: string;
    deltaLabel: string;
    avgAqi: string;
    peakAqi: string;
  };
  carbon: {
    title: string;
    subtitle: string;
    commuteMode: string;
    commuteModes: {
      car_fuel: string;
      car_ev: string;
      two_wheeler: string;
      public_transit: string;
      walk_cycle: string;
    };
    dailyKm: string;
    electricityKwh: string;
    dietType: string;
    diets: {
      vegan: string;
      vegetarian: string;
      mixed: string;
      high_meat: string;
    };
    shortFlights: string;
    longFlights: string;
    lpgCylinders: string;
    monthlyOutput: string;
    yearlyOutput: string;
    indiaAvg: string;
    globalAvg: string;
    breakdownTitle: string;
    tipsTitle: string;
    categories: {
      commute: string;
      electricity: string;
      diet: string;
      flights: string;
      lpg: string;
    };
    tipsPool: {
      commute_transit: string;
      commute_ev: string;
      electricity_solar: string;
      electricity_efficiency: string;
      diet_plant: string;
      flights_reduce: string;
      lpg_induction: string;
    };
  };
  voice: {
    title: string;
    subtitle: string;
    startListening: string;
    stopListening: string;
    listening: string;
    unsupported: string;
    inputPlaceholder: string;
    askButton: string;
    speakToggle: string;
    samplePromptsTitle: string;
    samples: string[];
  };
  alerts: {
    bannerTitle: string;
    bannerAction: string;
    modalTitle: string;
    modalSubtitle: string;
    safetySteps: string[];
    closeModal: string;
    savedDrawerTitle: string;
    savedDrawerSubtitle: string;
    addCurrentCity: string;
    thresholdLabel: string;
    enableBrowserNotif: string;
    notifGranted: string;
    notifDenied: string;
    checkNow: string;
    remove: string;
    simulateAlert: string;
    noSaved: string;
  };
  footer: {
    dataSourceTitle: string;
    dataSourceBody: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brand: 'AirAware',
    nav: {
      dashboard: 'Dashboard',
      forecast: 'Forecast',
      history: 'History',
      sources: 'Sources',
      schoolMode: 'School Mode',
      carbon: 'Carbon',
      alerts: 'Alerts',
    },
    hero: {
      kicker: 'Atmospheric Monitoring & Prediction',
      headline: 'Clear air intelligence for your daily decisions.',
      subtitle:
        'Track live pollutants, forecast clean outdoor hours, identify local pollution sources, and calculate your carbon footprint in real time.',
      searchPlaceholder: 'Search city (e.g., Pune, Delhi, Mumbai, London)...',
      searchButton: 'Search',
      useLocation: 'Use My Location',
      voiceAssistant: 'Voice Assistant',
      savedAlerts: 'Locations & Alerts',
      demoBadge: 'Demo Data',
      liveSource: 'Open-Meteo Live',
      updatedAt: 'Updated',
      locating: 'Detecting location...',
      locationDenied: 'Location permission denied. Showing Pune.',
      noResults: 'No matching cities found.',
    },
    aqi: {
      title: 'Live Air Quality Index',
      usAqiLabel: 'US AQI',
      euAqiLabel: 'EU AQI',
      dominantPollutant: 'Dominant Pollutant',
      scaleLabel: '0–500 US EPA Scale',
      categories: {
        good: {
          label: 'Good',
          summary: 'Air quality is satisfactory with minimal health risk for all groups.',
        },
        moderate: {
          label: 'Moderate',
          summary: 'Acceptable air quality; unusually sensitive individuals may notice mild symptoms.',
        },
        sensitive: {
          label: 'Unhealthy for Sensitive Groups',
          summary: 'Children, elderly adults, and people with respiratory conditions should limit prolonged outdoor exertion.',
        },
        unhealthy: {
          label: 'Unhealthy',
          summary: 'Everyone may begin to experience health effects; reduce heavy outdoor activity.',
        },
        very_unhealthy: {
          label: 'Very Unhealthy',
          summary: 'Health alert: increased risk of respiratory and cardiac irritation for everyone.',
        },
        hazardous: {
          label: 'Hazardous',
          summary: 'Emergency conditions: avoid all outdoor physical activity and remain indoors with filtration.',
        },
      },
    },
    pollutants: {
      title: 'Pollutant Concentrations',
      subtitle: 'Live atmospheric readings measured in micrograms per cubic meter (µg/m³).',
      whoGuideline: 'WHO 24h / 8h ref',
      elevated: 'Elevated',
      withinLimit: 'Within ref',
      names: {
        pm2_5: { name: 'PM2.5', fullName: 'Fine Particulate Matter', unit: 'µg/m³' },
        pm10: { name: 'PM10', fullName: 'Coarse Particulate Matter', unit: 'µg/m³' },
        no2: { name: 'NO₂', fullName: 'Nitrogen Dioxide', unit: 'µg/m³' },
        so2: { name: 'SO₂', fullName: 'Sulphur Dioxide', unit: 'µg/m³' },
        co: { name: 'CO', fullName: 'Carbon Monoxide', unit: 'µg/m³' },
        o3: { name: 'O₃', fullName: 'Ground-Level Ozone', unit: 'µg/m³' },
      },
    },
    health: {
      title: 'Targeted Health Guidance',
      subtitle: 'Practical precautions calibrated to current pollutant concentrations.',
      groups: {
        general: 'General Public',
        children: 'Children & Teens',
        elderly: 'Elderly Adults',
        sensitive: 'Asthma & Heart Patients',
      },
      actionLabels: {
        mask: 'Mask Guidance',
        windows: 'Indoor Ventilation',
        exercise: 'Outdoor Exercise',
      },
      adviceByTier: {
        low: {
          general: 'Ideal conditions for walking, commuting, and outdoor recreation.',
          children: 'Full outdoor sports, recess, and playground activities are safe.',
          elderly: 'Normal outdoor walks and light gardening are safe.',
          sensitive: 'Low risk today; keep routine medication accessible as usual.',
          mask: 'No mask required outdoors.',
          windows: 'Keep windows open for natural cross-ventilation.',
          exercise: 'Safe for high-intensity running, cycling, and outdoor sports.',
        },
        moderate: {
          general: 'Safe for most daily outdoor activities; stay hydrated.',
          children: 'Outdoor play is safe; watch for coughing in sensitive students.',
          elderly: 'Prefer morning or shaded walks away from busy traffic corridors.',
          sensitive: 'Reduce prolonged vigorous exertion near main roads.',
          mask: 'Optional surgical/N95 mask near heavy traffic.',
          windows: 'Ventilate during low-traffic mid-afternoon hours.',
          exercise: 'Moderate outdoor workouts are fine; avoid roadside sprints.',
        },
        high: {
          general: 'Shorten prolonged outdoor exertion and shift workouts indoors.',
          children: 'Limit outdoor sports to under 30 minutes with frequent breaks.',
          elderly: 'Stay indoors during peak morning/evening haze; avoid strenuous chores.',
          sensitive: 'Avoid outdoor exertion; keep rescue inhalers within reach and monitor symptoms.',
          mask: 'Wear a well-fitted N95 or FFP2 mask outdoors.',
          windows: 'Keep street-facing windows closed; run HEPA purifier if available.',
          exercise: 'Move cardio and strength training indoors.',
        },
        severe: {
          general: 'Avoid outdoor exposure; wear N95 protection for essential travel only.',
          children: 'Cancel all outdoor school activities and keep students indoors.',
          elderly: 'Remain indoors in filtered rooms; monitor blood pressure and breathing.',
          sensitive: 'Strict indoor stay; contact a doctor promptly if wheezing or chest tightness occurs.',
          mask: 'Mandatory N95/N99 mask for any outdoor step.',
          windows: 'Seal windows and doors; use air purifiers or wet mopping to reduce indoor dust.',
          exercise: 'Do not exercise outdoors; light indoor stretching only.',
        },
      },
    },
    education: {
      title: 'Understanding Air Pollutants',
      subtitle: 'Learn what each pollutant is, where it originates, and how it affects human health.',
      whatIsIt: 'What it is',
      causes: 'Primary causes',
      effects: 'Health impact',
      items: {
        pm2_5: {
          what: 'Microscopic particles smaller than 2.5 micrometers—about 30x thinner than a human hair.',
          causes: 'Vehicle exhaust, biomass & crop residue burning, coal power plants, and secondary chemical aerosols.',
          effects: 'Penetrates deep into lung alveoli and enters the bloodstream, raising cardiovascular and asthma risks.',
        },
        pm10: {
          what: 'Inhalable coarse particles 10 micrometers or smaller.',
          causes: 'Construction dust, unpaved roads, stone crushing, agricultural tilling, and windblown soil.',
          effects: 'Irritates eyes, nose, and upper airways; triggers bronchitis and allergic flare-ups.',
        },
        no2: {
          what: 'A reddish-brown reactive gas formed during high-temperature fuel combustion.',
          causes: 'Diesel trucks, petrol cars, industrial boilers, and urban traffic congestion.',
          effects: 'Inflames airway linings, lowers immunity to respiratory infections, and worsens asthma.',
        },
        so2: {
          what: 'A sharp-smelling colorless gas produced when sulfur-containing fuels are burned.',
          causes: 'Thermal power stations, metal smelters, oil refineries, and heavy diesel fuel.',
          effects: 'Causes rapid bronchial constriction, coughing, and throat irritation, especially in asthmatics.',
        },
        co: {
          what: 'An odorless, colorless gas generated by incomplete combustion of carbon fuels.',
          causes: 'Idling vehicles in traffic, poorly ventilated stoves, generators, and waste burning.',
          effects: 'Reduces oxygen delivery in blood, causing fatigue, dizziness, and strain on the heart.',
        },
        o3: {
          what: 'Ground-level ozone formed when sunlight reacts with NOx and volatile organic compounds.',
          causes: 'Afternoon solar UV reactions over traffic exhaust, solvents, and industrial emissions.',
          effects: 'Triggers chest pain, throat irritation, and reduced lung capacity during afternoon activity.',
        },
      },
    },
    forecast: {
      title: 'AQI Prediction & Clean Air Windows',
      subtitle: 'Hourly forecast curves to plan commuting, outdoor workouts, and errands.',
      tab24h: '24-Hour Forecast',
      tab72h: '3-Day Forecast',
      bestWindowTitle: 'Best Time to Go Outside',
      bestWindowDesc: 'Lowest predicted pollution window during daylight hours (6 AM – 9 PM).',
      avgPredictedAqi: 'Avg Predicted AQI',
      noGoodWindow: 'Elevated AQI throughout daylight hours; keep outdoor trips brief.',
      chartLabel: 'Predicted US AQI',
    },
    sources: {
      title: 'Pollution Source Detection & Community Map',
      subtitle: 'Pattern-based atmospheric diagnosis paired with hyper-local citizen reports.',
      detectedHeading: 'Likely Active Sources',
      confidence: 'Confidence',
      markersLabel: 'Detected signal',
      sourceTypes: {
        traffic: {
          title: 'Vehicular & Traffic Emissions',
          detail: 'Elevated Nitrogen Dioxide (NO₂) and Carbon Monoxide (CO) indicate dense tailpipe exhaust.',
        },
        industry: {
          title: 'Industrial & Power Generation',
          detail: 'High Sulphur Dioxide (SO₂) points toward sulfur-rich fuel combustion or industrial plumes.',
        },
        construction: {
          title: 'Construction & Road Dust',
          detail: 'Coarse PM10 dominates over fine PM2.5, characteristic of excavation, dust resuspension, or unpaved roads.',
        },
        burning: {
          title: 'Biomass, Garbage or Stubble Burning',
          detail: 'High fine PM2.5/PM10 ratio alongside cool-season stagnation reflects smoke from open burning.',
        },
        photochemical: {
          title: 'Photochemical Smog (Ozone)',
          detail: 'Elevated O₃ driven by sunlight reacting with urban nitrogen oxides.',
        },
      },
      reportHeading: 'Submit a Local Pollution Report',
      reportSubtitle: 'Click anywhere on the map to pin coordinates, or use the active city center.',
      categoryLabel: 'Incident Type',
      descriptionLabel: 'Observation Details',
      descriptionPlaceholder: 'e.g., Heavy dust cloud near highway overpass or open waste smoke...',
      mapClickHint: 'Selected coordinates',
      submitReport: 'Pin Report to Map',
      reportAdded: 'Report pinned to map',
      recentReports: 'Community Reports in Memory',
      noReports: 'No reports submitted yet.',
      categories: {
        smoke: 'Smoke Plume',
        dust: 'Road / Soil Dust',
        garbage_burning: 'Garbage Burning',
        construction: 'Construction Site',
      },
    },
    school: {
      title: 'School Safety Mode',
      subtitle: 'Hour-by-hour outdoor safety plan for assemblies, recess, and student athletics.',
      toggleLabel: 'School Safety Mode',
      toggleActive: 'Active',
      toggleInactive: 'Standard View',
      assemblyLabel: 'Recommended Assembly Window',
      sportsLabel: 'Recommended Sports / P.E.',
      indoorBannerTitle: 'Indoor Activity Only Warning',
      indoorBannerDesc:
        'School-hour AQI exceeds safe thresholds (150+). Move physical education, recess, and morning assembly indoors.',
      statusSafe: 'Safe Outdoor',
      statusCaution: 'Caution · Light Activity',
      statusIndoor: 'Indoor Only',
      hourlyTitle: 'School Day Timeline (06:00 – 17:00)',
    },
    history: {
      title: 'Historical AQI Analysis',
      subtitle: 'Track weekly fluctuations, multi-month seasonal shifts, and compare specific periods.',
      tab7d: 'Past 7 Days',
      tab3m: 'Last 3 Months',
      tab6m: 'Last 6 Months',
      compareTitle: 'Compare Two Dates / Months',
      compareA: 'Period A',
      compareB: 'Period B',
      trendImproving: 'Air quality trend is improving',
      trendWorsening: 'Air quality trend is worsening',
      trendStable: 'Air quality trend is stable',
      deltaLabel: 'Change',
      avgAqi: 'Average AQI',
      peakAqi: 'Peak AQI',
    },
    carbon: {
      title: 'Carbon Footprint Calculator',
      subtitle: 'Estimate your personal monthly and annual CO₂e emissions and identify high-impact reductions.',
      commuteMode: 'Daily Commute Mode',
      commuteModes: {
        car_fuel: 'Petrol / Diesel Car',
        car_ev: 'Electric Car',
        two_wheeler: 'Motorcycle / Scooter',
        public_transit: 'Bus / Metro / Train',
        walk_cycle: 'Walking / Cycling',
      },
      dailyKm: 'Daily Round-Trip Distance (km)',
      electricityKwh: 'Monthly Electricity Usage (kWh)',
      dietType: 'Primary Diet',
      diets: {
        vegan: 'Vegan (Plant-only)',
        vegetarian: 'Vegetarian',
        mixed: 'Mixed (Moderate meat/dairy)',
        high_meat: 'High Meat Consumption',
      },
      shortFlights: 'Short Flights / Year (<3 hrs)',
      longFlights: 'Long Flights / Year (>3 hrs)',
      lpgCylinders: 'LPG Cylinders / Year (14.2 kg)',
      monthlyOutput: 'Monthly Footprint',
      yearlyOutput: 'Annual Footprint',
      indiaAvg: 'India avg (~2.0 t/yr)',
      globalAvg: 'Global avg (~4.7 t/yr)',
      breakdownTitle: 'Emissions Breakdown',
      tipsTitle: '5 Personalized Reduction Steps',
      categories: {
        commute: 'Commute',
        electricity: 'Electricity',
        diet: 'Diet',
        flights: 'Flights',
        lpg: 'Cooking Gas (LPG)',
      },
      tipsPool: {
        commute_transit: 'Switch 2–3 weekly commutes from private fuel vehicles to metro, bus, or carpooling to cut transport emissions up to 45%.',
        commute_ev: 'Charge your EV during off-peak solar hours and maintain optimal tire pressure for maximum range efficiency.',
        electricity_solar: 'Install rooftop solar or opt into a green electricity tariff to decarbonize your highest household power load.',
        electricity_efficiency: 'Set AC thermostats to 24–26°C, replace older bulbs with LEDs, and unplug standby electronics.',
        diet_plant: 'Swap 3 meat-based meals per week for legumes, lentils, or seasonal plant proteins to lower food emissions significantly.',
        flights_reduce: 'Consolidate work trips, choose direct flights, or replace short regional flights with rail travel.',
        lpg_induction: 'Pair cooking with an induction cooktop powered by clean electricity and use pressure cookers to trim LPG use by 30%.',
      },
    },
    voice: {
      title: 'AirAware Voice Assistant',
      subtitle: 'Ask about today’s AQI, outdoor exercise safety, or dominant pollutants in English, Hindi, or Marathi.',
      startListening: 'Tap Mic to Speak',
      stopListening: 'Stop Listening',
      listening: 'Listening...',
      unsupported: 'Speech recognition is unavailable in this browser. Type your question below.',
      inputPlaceholder: 'Ask: "What is the AQI today?" or "Is it safe to run outside?"',
      askButton: 'Ask',
      speakToggle: 'Read Answers Aloud',
      samplePromptsTitle: 'Try asking',
      samples: [
        'What is the AQI today?',
        'Is it safe to run outside?',
        'Best time to go outside?',
        'What is the dominant pollutant?',
      ],
    },
    alerts: {
      bannerTitle: 'Air Quality Emergency Alert',
      bannerAction: 'View Safety Steps',
      modalTitle: 'Severe Air Pollution Alert',
      modalSubtitle: 'Current AQI has exceeded your safety threshold. Take immediate precautions.',
      safetySteps: [
        'Move indoors immediately and close all exterior doors and windows.',
        'Run a HEPA air purifier or create a clean-air room away from street smoke.',
        'Wear a certified N95/FFP2 respirator if stepping outside is unavoidable.',
        'Avoid outdoor exercise, burning candles, or frying without exhaust ventilation.',
        'Monitor children, seniors, and asthma/heart patients closely for shortness of breath.',
      ],
      closeModal: 'Acknowledge & Close',
      savedDrawerTitle: 'Saved Locations & Smart Alerts',
      savedDrawerSubtitle: 'Set custom AQI thresholds per city and receive browser notifications.',
      addCurrentCity: 'Save Current City',
      thresholdLabel: 'Alert above AQI',
      enableBrowserNotif: 'Enable Browser Notifications',
      notifGranted: 'Notifications Enabled',
      notifDenied: 'Notifications Blocked in Browser',
      checkNow: 'Check Alert Now',
      remove: 'Remove',
      simulateAlert: 'Test Emergency Alert',
      noSaved: 'No saved locations yet. Save your home or school city above.',
    },
    footer: {
      dataSourceTitle: 'Data Sources',
      dataSourceBody:
        'Live air quality, pollutant telemetry, and multi-day forecasts powered by Open-Meteo Air Quality & Geocoding APIs. Community map tiles provided by OpenStreetMap contributors.',
      disclaimerTitle: 'Health Disclaimer',
      disclaimerBody:
        'AirAware provides informational environmental monitoring and general guidance. It is not a substitute for professional medical advice, diagnosis, or emergency care.',
      copyright: 'AirAware Environmental Intelligence',
    },
  },
  hi: {
    brand: 'AirAware',
    nav: {
      dashboard: 'डैशबोर्ड',
      forecast: 'पूर्वानुमान',
      history: 'इतिहास',
      sources: 'स्रोत',
      schoolMode: 'स्कूल मोड',
      carbon: 'कार्बन',
      alerts: 'अलर्ट',
    },
    hero: {
      kicker: 'वायु गुणवत्ता निगरानी और पूर्वानुमान',
      headline: 'आपके दैनिक निर्णयों के लिए स्वच्छ वायु की सटीक जानकारी।',
      subtitle:
        'लाइव प्रदूषकों की निगरानी करें, बाहर जाने का सबसे सुरक्षित समय जानें, प्रदूषण स्रोतों की पहचान करें और अपना कार्बन फुटप्रिंट मापें।',
      searchPlaceholder: 'शहर खोजें (जैसे पुणे, दिल्ली, मुंबई)...',
      searchButton: 'खोजें',
      useLocation: 'मेरा स्थान',
      voiceAssistant: 'वॉइस असिस्टेंट',
      savedAlerts: 'स्थान और अलर्ट',
      demoBadge: 'डेमो डेटा',
      liveSource: 'Open-Meteo लाइव',
      updatedAt: 'अपडेट',
      locating: 'स्थान खोजा जा रहा है...',
      locationDenied: 'स्थान अनुमति अस्वीकृत। पुणे दिखाया जा रहा है।',
      noResults: 'कोई शहर नहीं मिला।',
    },
    aqi: {
      title: 'लाइव वायु गुणवत्ता सूचकांक (AQI)',
      usAqiLabel: 'US AQI',
      euAqiLabel: 'EU AQI',
      dominantPollutant: 'प्रमुख प्रदूषक',
      scaleLabel: '0–500 US EPA पैमाना',
      categories: {
        good: {
          label: 'अच्छा (Good)',
          summary: 'हवा साफ है और सभी लोगों के लिए स्वास्थ्य जोखिम न्यूनतम है।',
        },
        moderate: {
          label: 'मध्यम (Moderate)',
          summary: 'हवा स्वीकार्य है; अत्यधिक संवेदनशील लोगों को हल्की असुविधा हो सकती है।',
        },
        sensitive: {
          label: 'संवेदनशील समूहों के लिए अस्वस्थ',
          summary: 'बच्चों, बुजुर्गों और सांस/दिल के रोगियों को लंबे समय तक बाहर मेहनत से बचना चाहिए।',
        },
        unhealthy: {
          label: 'अस्वस्थ (Unhealthy)',
          summary: 'सभी को स्वास्थ्य प्रभाव महसूस हो सकते हैं; भारी बाहरी व्यायाम कम करें।',
        },
        very_unhealthy: {
          label: 'बहुत अस्वस्थ (Very Unhealthy)',
          summary: 'स्वास्थ्य चेतावनी: सभी के लिए सांस और हृदय संबंधी जोखिम बढ़ गया है।',
        },
        hazardous: {
          label: 'खतरनाक (Hazardous)',
          summary: 'आपातकालीन स्थिति: बाहर की सभी गतिविधियां बंद करें और घर के अंदर रहें।',
        },
      },
    },
    pollutants: {
      title: 'प्रदूषक सांद्रता',
      subtitle: 'माइक्रोग्राम प्रति घन मीटर (µg/m³) में लाइव रीडिंग।',
      whoGuideline: 'WHO संदर्भ सीमा',
      elevated: 'अधिक',
      withinLimit: 'सीमा के भीतर',
      names: {
        pm2_5: { name: 'PM2.5', fullName: 'सूक्ष्म कण (Fine Particles)', unit: 'µg/m³' },
        pm10: { name: 'PM10', fullName: 'मोटे कण (Coarse Particles)', unit: 'µg/m³' },
        no2: { name: 'NO₂', fullName: 'नाइट्रोजन डाइऑक्साइड', unit: 'µg/m³' },
        so2: { name: 'SO₂', fullName: 'सल्फर डाइऑक्साइड', unit: 'µg/m³' },
        co: { name: 'CO', fullName: 'कार्बन मोनोऑक्साइड', unit: 'µg/m³' },
        o3: { name: 'O₃', fullName: 'जमीनी ओज़ोन', unit: 'µg/m³' },
      },
    },
    health: {
      title: 'स्वास्थ्य सलाह',
      subtitle: 'वर्तमान वायु गुणवत्ता के अनुसार व्यावहारिक सावधानियां।',
      groups: {
        general: 'आम जनता',
        children: 'बच्चे और छात्र',
        elderly: 'बुजुर्ग',
        sensitive: 'अस्थमा और हृदय रोगी',
      },
      actionLabels: {
        mask: 'मास्क सलाह',
        windows: 'खिड़कियां और हवा',
        exercise: 'बाहरी व्यायाम',
      },
      adviceByTier: {
        low: {
          general: 'टहलने, यात्रा करने और बाहर की गतिविधियों के लिए उत्तम समय है।',
          children: 'स्कूल के खेल और बाहरी गतिविधियां पूरी तरह सुरक्षित हैं।',
          elderly: 'सुबह या शाम की सामान्य सैर सुरक्षित है।',
          sensitive: 'आज जोखिम कम है; अपनी नियमित दवाएं साथ रखें।',
          mask: 'बाहर मास्क की आवश्यकता नहीं है।',
          windows: 'ताज़ी हवा के लिए खिड़कियां खुली रखें।',
          exercise: 'बाहर दौड़ना, साइकिल चलाना और खेल सुरक्षित हैं।',
        },
        moderate: {
          general: 'दैनिक गतिविधियों के लिए सुरक्षित; पर्याप्त पानी पिएं।',
          children: 'बाहरी खेल सुरक्षित हैं; संवेदनशील बच्चों पर ध्यान दें।',
          elderly: 'भीड़भाड़ वाली सड़कों से दूर पार्क में टहलें।',
          sensitive: 'मुख्य सड़कों के पास लंबे समय तक भारी व्यायाम न करें।',
          mask: 'अधिक ट्रैफिक वाले क्षेत्र में मास्क वैकल्पिक है।',
          windows: 'कम ट्रैफिक वाले दोपहर के समय खिड़कियां खोलें।',
          exercise: 'मध्यम व्यायाम ठीक है; मुख्य सड़क के पास दौड़ने से बचें।',
        },
        high: {
          general: 'लंबे समय तक बाहर मेहनत कम करें और घर के अंदर व्यायाम करें।',
          children: 'बाहरी खेल 30 मिनट से कम रखें और बीच में आराम दें।',
          elderly: 'सुबह और शाम के धुंधले समय घर के अंदर रहें।',
          sensitive: 'बाहर व्यायाम न करें; इनहेलर पास रखें और लक्षणों पर नजर रखें।',
          mask: 'बाहर जाते समय N95 या FFP2 मास्क पहनें।',
          windows: 'सड़क की तरफ की खिड़कियां बंद रखें और एयर प्यूरीफायर चलाएं।',
          exercise: 'कार्डियो और कसरत घर के अंदर करें।',
        },
        severe: {
          general: 'बाहर निकलने से बचें; जरूरी काम के लिए N95 मास्क अवश्य पहनें।',
          children: 'सभी बाहरी स्कूल गतिविधियां रद्द करें और बच्चों को अंदर रखें।',
          elderly: 'फिल्टर युक्त कमरे में रहें; सांस और रक्तचाप की जांच करें।',
          sensitive: 'पूरी तरह घर में रहें; सांस फूलने पर तुरंत डॉक्टर से संपर्क करें।',
          mask: 'बाहर कदम रखने पर N95/N99 मास्क अनिवार्य है।',
          windows: 'दरवाजे और खिड़कियां बंद रखें; धूल कम करने के लिए गीला पोंछा लगाएं।',
          exercise: 'बाहर व्यायाम बिल्कुल न करें; केवल हल्की इनडोर स्ट्रेचिंग करें।',
        },
      },
    },
    education: {
      title: 'वायु प्रदूषकों को समझें',
      subtitle: 'जानें कि प्रत्येक प्रदूषक क्या है, कहां से आता है और स्वास्थ्य पर क्या असर डालता है।',
      whatIsIt: 'यह क्या है',
      causes: 'मुख्य कारण',
      effects: 'स्वास्थ्य प्रभाव',
      items: {
        pm2_5: {
          what: '2.5 माइक्रोमीटर से छोटे सूक्ष्म कण—मानव बाल से लगभग 30 गुना पतले।',
          causes: 'वाहन धुआं, पराली व कचरा जलाना, कोयला बिजलीघर और रासायनिक एरोसोल।',
          effects: 'फेफड़ों की गहराई और रक्त में पहुंचकर हृदय रोग व अस्थमा का खतरा बढ़ाता है।',
        },
        pm10: {
          what: '10 माइक्रोमीटर या उससे छोटे मोटे धूल के कण।',
          causes: 'निर्माण कार्य की धूल, कच्ची सड़कें, खनन और तेज हवा से उड़ती मिट्टी।',
          effects: 'आंखों, नाक और गले में जलन तथा ब्रोंकाइटिस को बढ़ाता है।',
        },
        no2: {
          what: 'उच्च तापमान पर ईंधन जलने से बनने वाली तीखी गैस।',
          causes: 'डीजल ट्रक, पेट्रोल वाहन, कारखाने के बॉयलर और शहरी ट्रैफिक जाम।',
          effects: 'श्वसन नली में सूजन पैदा करता है और अस्थमा के दौरे बढ़ाता है।',
        },
        so2: {
          what: 'सल्फर युक्त ईंधन के जलने से निकलने वाली तीखी रंगहीन गैस।',
          causes: 'थर्मल पावर प्लांट, धातु गलाने के कारखाने और रिफाइनरी।',
          effects: 'सांस की नलियों में जकड़न, खांसी और गले में खराश पैदा करता है।',
        },
        co: {
          what: 'ईंधन के अधूरे जलने से निकलने वाली गंधहीन और रंगहीन गैस।',
          causes: 'ट्रैफिक में खड़े वाहन, जनरेटर, बंद जगह में चूल्हा और कचरा जलना।',
          effects: 'रक्त में ऑक्सीजन की मात्रा कम करता है जिससे थकान और चक्कर आते हैं।',
        },
        o3: {
          what: 'धूप और वाहनों की गैसों के बीच रासायनिक क्रिया से बनने वाली जमीनी ओज़ोन।',
          causes: 'दोपहर की तेज धूप में ट्रैफिक और औद्योगिक गैसों की प्रतिक्रिया।',
          effects: 'सीने में दर्द, खांसी और फेफड़ों की क्षमता में कमी लाता है।',
        },
      },
    },
    forecast: {
      title: 'AQI पूर्वानुमान और स्वच्छ हवा का समय',
      subtitle: 'सैर, व्यायाम और यात्रा की योजना के लिए घंटे-दर-घंटे अनुमान।',
      tab24h: '24 घंटे का पूर्वानुमान',
      tab72h: '3 दिन का पूर्वानुमान',
      bestWindowTitle: 'बाहर जाने का सबसे अच्छा समय',
      bestWindowDesc: 'दिन के उजाले (सुबह 6 – रात 9) में सबसे कम अनुमानित प्रदूषण वाली अवधि।',
      avgPredictedAqi: 'औसत अनुमानित AQI',
      noGoodWindow: 'पूरे दिन प्रदूषण अधिक रहने की संभावना है; बाहरी समय सीमित रखें।',
      chartLabel: 'अनुमानित US AQI',
    },
    sources: {
      title: 'प्रदूषण स्रोत पहचान और समुदाय मानचित्र',
      subtitle: 'प्रदूषक पैटर्न का स्वचालित विश्लेषण और स्थानीय नागरिकों की रिपोर्ट।',
      detectedHeading: 'संभावित सक्रिय स्रोत',
      confidence: 'विश्वास स्तर',
      markersLabel: 'प्रमुख संकेत',
      sourceTypes: {
        traffic: {
          title: 'वाहन और ट्रैफिक उत्सर्जन',
          detail: 'उच्च NO₂ और CO का स्तर भारी यातायात और वाहन धुएं का संकेत देता है।',
        },
        industry: {
          title: 'उद्योग और ऊर्जा संयंत्र',
          detail: 'बढ़ा हुआ SO₂ औद्योगिक ईंधन और बिजली संयंत्रों के उत्सर्जन को दर्शाता है।',
        },
        construction: {
          title: 'निर्माण और सड़क की धूल',
          detail: 'PM2.5 की तुलना में अधिक PM10 खुदाई और सड़क की धूल का स्पष्ट संकेत है।',
        },
        burning: {
          title: 'कचरा, बायोमास या पराली जलना',
          detail: 'उच्च PM2.5 अनुपात और ठंडी हवा में धुआं खुले में कचरा या फसल जलने से जुड़ा है।',
        },
        photochemical: {
          title: 'फोटोकेमिकल स्मॉग (ओज़ोन)',
          detail: 'धूप और शहरी गैसों की प्रतिक्रिया से जमीनी ओज़ोन बढ़ रही है।',
        },
      },
      reportHeading: 'स्थानीय प्रदूषण रिपोर्ट दर्ज करें',
      reportSubtitle: 'मानचित्र पर क्लिक करके स्थान चुनें या वर्तमान शहर का उपयोग करें।',
      categoryLabel: 'प्रदूषण का प्रकार',
      descriptionLabel: 'विवरण',
      descriptionPlaceholder: 'जैसे: मुख्य सड़क के पास भारी धूल या कचरा जलने का धुआं...',
      mapClickHint: 'चयनित निर्देशांक',
      submitReport: 'मानचित्र पर रिपोर्ट जोड़ें',
      reportAdded: 'रिपोर्ट मानचित्र पर जोड़ी गई',
      recentReports: 'दर्ज स्थानीय रिपोर्ट',
      noReports: 'अभी तक कोई रिपोर्ट दर्ज नहीं की गई है।',
      categories: {
        smoke: 'धुआं',
        dust: 'सड़क / मिट्टी की धूल',
        garbage_burning: 'कचरा जलना',
        construction: 'निर्माण कार्य',
      },
    },
    school: {
      title: 'स्कूल सुरक्षा मोड',
      subtitle: 'प्रार्थना सभा, खेल और बाहरी कक्षाओं के लिए घंटे-दर-घंटे सुरक्षा योजना।',
      toggleLabel: 'स्कूल सुरक्षा मोड',
      toggleActive: 'सक्रिय',
      toggleInactive: 'सामान्य दृश्य',
      assemblyLabel: 'सुझावित प्रार्थना सभा समय',
      sportsLabel: 'सुझावित खेल / पी.ई. समय',
      indoorBannerTitle: 'केवल इनडोर गतिविधि चेतावनी',
      indoorBannerDesc:
        'स्कूल समय का AQI सुरक्षित सीमा (150+) से अधिक है। सभी खेल और प्रार्थना सभा हॉल के अंदर आयोजित करें।',
      statusSafe: 'बाहर सुरक्षित',
      statusCaution: 'सावधानी · हल्की गतिविधि',
      statusIndoor: 'केवल अंदर',
      hourlyTitle: 'स्कूल समय सारणी (06:00 – 17:00)',
    },
    history: {
      title: 'ऐतिहासिक AQI विश्लेषण',
      subtitle: 'पिछले 7 दिनों और 3–6 महीनों के रुझान देखें तथा दो तिथियों की तुलना करें।',
      tab7d: 'पिछले 7 दिन',
      tab3m: 'पिछले 3 महीने',
      tab6m: 'पिछले 6 महीने',
      compareTitle: 'दो तिथियों / महीनों की तुलना करें',
      compareA: 'अवधि A',
      compareB: 'अवधि B',
      trendImproving: 'वायु गुणवत्ता में सुधार हो रहा है',
      trendWorsening: 'वायु गुणवत्ता बिगड़ रही है',
      trendStable: 'वायु गुणवत्ता स्थिर है',
      deltaLabel: 'बदलाव',
      avgAqi: 'औसत AQI',
      peakAqi: 'अधिकतम AQI',
    },
    carbon: {
      title: 'कार्बन फुटप्रिंट कैलकुलेटर',
      subtitle: 'अपना मासिक व वार्षिक CO₂e उत्सर्जन जानें और इसे कम करने के 5 प्रभावी उपाय पाएं।',
      commuteMode: 'दैनिक यात्रा का माध्यम',
      commuteModes: {
        car_fuel: 'पेट्रोल / डीजल कार',
        car_ev: 'इलेक्ट्रिक कार',
        two_wheeler: 'मोटरसाइकिल / स्कूटर',
        public_transit: 'बस / मेट्रो / ट्रेन',
        walk_cycle: 'पैदल / साइकिल',
      },
      dailyKm: 'दैनिक कुल दूरी (किमी)',
      electricityKwh: 'मासिक बिजली खपत (kWh)',
      dietType: 'मुख्य आहार',
      diets: {
        vegan: 'वीगन (पूर्णतः शाकाहारी)',
        vegetarian: 'शाकाहारी',
        mixed: 'मिश्रित आहार',
        high_meat: 'अधिक मांसाहारी',
      },
      shortFlights: 'छोटी हवाई यात्राएं / वर्ष (<3 घंटे)',
      longFlights: 'लंबी हवाई यात्राएं / वर्ष (>3 घंटे)',
      lpgCylinders: 'एलपीजी सिलेंडर / वर्ष (14.2 किग्रा)',
      monthlyOutput: 'मासिक उत्सर्जन',
      yearlyOutput: 'वार्षिक उत्सर्जन',
      indiaAvg: 'भारत औसत (~2.0 टन/वर्ष)',
      globalAvg: 'वैश्विक औसत (~4.7 टन/वर्ष)',
      breakdownTitle: 'उत्सर्जन विभाजन',
      tipsTitle: 'आपके लिए 5 प्रमुख कटौती उपाय',
      categories: {
        commute: 'यात्रा',
        electricity: 'बिजली',
        diet: 'आहार',
        flights: 'उड़ानें',
        lpg: 'रसोई गैस (LPG)',
      },
      tipsPool: {
        commute_transit: 'सप्ताह में 2–3 दिन निजी वाहन की जगह मेट्रो, बस या कारपूल अपनाएं।',
        commute_ev: 'अपनी इलेक्ट्रिक कार को सोलर/ऑफ-पीक समय में चार्ज करें और टायर प्रेशर सही रखें।',
        electricity_solar: 'घरेलू बिजली उत्सर्जन घटाने के लिए रूफटॉप सोलर या हरित ऊर्जा विकल्प चुनें।',
        electricity_efficiency: 'एसी को 24–26°C पर चलाएं, LED बल्ब लगाएं और स्टैंडबाय उपकरण बंद रखें।',
        diet_plant: 'सप्ताह में 3 दिन मांसाहारी भोजन की जगह दालें और मौसमी सब्जियां चुनें।',
        flights_reduce: 'छोटी दूरी की उड़ानों के बजाय ट्रेन यात्रा और सीधी उड़ानों को प्राथमिकता दें।',
        lpg_induction: 'एलपीजी खपत 30% तक कम करने के लिए इंडक्शन कुकटॉप और प्रेशर कुकर का उपयोग करें।',
      },
    },
    voice: {
      title: 'AirAware वॉइस असिस्टेंट',
      subtitle: 'हिंदी, अंग्रेजी या मराठी में आज का AQI, दौड़ने की सुरक्षा या प्रमुख प्रदूषक पूछें।',
      startListening: 'बोलने के लिए माइक दबाएं',
      stopListening: 'सुनना बंद करें',
      listening: 'सुन रहा हूँ...',
      unsupported: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। नीचे अपना प्रश्न लिखें।',
      inputPlaceholder: 'पूछें: "आज AQI कितना है?" या "क्या बाहर दौड़ना सुरक्षित है?"',
      askButton: 'पूछें',
      speakToggle: 'उत्तर बोलकर सुनाएं',
      samplePromptsTitle: 'उदाहरण प्रश्न',
      samples: [
        'आज AQI कितना है?',
        'क्या बाहर दौड़ना सुरक्षित है?',
        'बाहर जाने का सबसे अच्छा समय क्या है?',
        'प्रमुख प्रदूषक कौन सा है?',
      ],
    },
    alerts: {
      bannerTitle: 'वायु गुणवत्ता आपातकालीन चेतावनी',
      bannerAction: 'सुरक्षा कदम देखें',
      modalTitle: 'गंभीर वायु प्रदूषण चेतावनी',
      modalSubtitle: 'वर्तमान AQI आपकी सुरक्षित सीमा से ऊपर है। तुरंत सावधानी बरतें।',
      safetySteps: [
        'तुरंत घर के अंदर जाएं और बाहरी दरवाजे व खिड़कियां बंद करें।',
        'HEPA एयर प्यूरीफायर चलाएं या साफ हवा वाला कमरा तैयार रखें।',
        'बाहर जाना बेहद जरूरी हो तो प्रमाणित N95/FFP2 मास्क पहनें।',
        'बाहरी व्यायाम, अगरबत्ती या बिना एग्जॉस्ट के धुआं करने से बचें।',
        'बच्चों, बुजुर्गों और अस्थमा रोगियों की सांस पर विशेष ध्यान दें।',
      ],
      closeModal: 'समझ गया, बंद करें',
      savedDrawerTitle: 'सहेजे गए स्थान और स्मार्ट अलर्ट',
      savedDrawerSubtitle: 'प्रत्येक शहर के लिए AQI सीमा सेट करें और ब्राउज़र नोटिफिकेशन पाएं।',
      addCurrentCity: 'वर्तमान शहर सहेजें',
      thresholdLabel: 'इस AQI से ऊपर अलर्ट',
      enableBrowserNotif: 'ब्राउज़र नोटिफिकेशन चालू करें',
      notifGranted: 'नोटिफिकेशन चालू हैं',
      notifDenied: 'ब्राउज़र में नोटिफिकेशन अवरुद्ध हैं',
      checkNow: 'अभी जांचें',
      remove: 'हटाएं',
      simulateAlert: 'आपातकालीन अलर्ट जांचें',
      noSaved: 'अभी कोई शहर सहेजा नहीं गया है। ऊपर से वर्तमान शहर सहेजें।',
    },
    footer: {
      dataSourceTitle: 'डेटा स्रोत',
      dataSourceBody:
        'लाइव वायु गुणवत्ता और पूर्वानुमान Open-Meteo Air Quality व Geocoding API द्वारा संचालित हैं। मानचित्र टाइलें OpenStreetMap से ली गई हैं।',
      disclaimerTitle: 'स्वास्थ्य अस्वीकरण',
      disclaimerBody:
        'AirAware केवल जानकारी के लिए पर्यावरणीय डेटा प्रदान करता है। यह किसी चिकित्सा सलाह या आपातकालीन उपचार का विकल्प नहीं है।',
      copyright: 'AirAware पर्यावरणीय बुद्धिमत्ता',
    },
  },
  mr: {
    brand: 'AirAware',
    nav: {
      dashboard: 'डॅशबोर्ड',
      forecast: 'अंदाज',
      history: 'इतिहास',
      sources: 'स्रोत',
      schoolMode: 'शाळा मोड',
      carbon: 'कार्बन',
      alerts: 'इशारे',
    },
    hero: {
      kicker: 'हवा गुणवत्ता निरीक्षण आणि अंदाज',
      headline: 'तुमच्या दैनंदिन निर्णयांसाठी स्वच्छ हवेची अचूक माहिती.',
      subtitle:
        'थेट प्रदूषकांची पातळी तपासा, बाहेर जाण्याची सर्वोत्तम वेळ जाणून घ्या, प्रदूषणाचे स्रोत ओळखा आणि तुमचा कार्बन फूटप्रिंट मोजा.',
      searchPlaceholder: 'शहर शोधा (उदा. पुणे, दिल्ली, मुंबई)...',
      searchButton: 'शोधा',
      useLocation: 'माझे ठिकाण',
      voiceAssistant: 'व्हॉइस असिस्टंट',
      savedAlerts: 'ठिकाणे आणि इशारे',
      demoBadge: 'डेमो डेटा',
      liveSource: 'Open-Meteo थेट',
      updatedAt: 'अद्यतनित',
      locating: 'ठिकाण शोधत आहे...',
      locationDenied: 'लोकेशन परवानगी नाकारली. पुणे दाखवत आहे.',
      noResults: 'जुळणारे शहर सापडले नाही.',
    },
    aqi: {
      title: 'थेट हवा गुणवत्ता निर्देशांक (AQI)',
      usAqiLabel: 'US AQI',
      euAqiLabel: 'EU AQI',
      dominantPollutant: 'प्रमुख प्रदूषक',
      scaleLabel: '0–500 US EPA श्रेणी',
      categories: {
        good: {
          label: 'चांगली (Good)',
          summary: 'हवा स्वच्छ आहे आणि सर्व गटांसाठी आरोग्याचा धोका अत्यल्प आहे.',
        },
        moderate: {
          label: 'मध्यम (Moderate)',
          summary: 'हवा समाधानकारक आहे; अतिसंवेदनशील व्यक्तींना सौम्य त्रास होऊ शकतो.',
        },
        sensitive: {
          label: 'संवेदनशील गटांसाठी अयोग्य',
          summary: 'मुले, ज्येष्ठ नागरिक आणि श्वसन/हृदय रुग्णांनी बाहेर जास्त वेळ श्रम करणे टाळावे.',
        },
        unhealthy: {
          label: 'अयोग्य (Unhealthy)',
          summary: 'सर्वांना आरोग्यावर परिणाम जाणवू शकतात; बाहेरचा जड व्यायाम कमी करा.',
        },
        very_unhealthy: {
          label: 'अतिशय अयोग्य (Very Unhealthy)',
          summary: 'आरोग्य इशारा: सर्वांसाठी श्वसन व हृदयाच्या त्रासाचा धोका वाढला आहे.',
        },
        hazardous: {
          label: 'धोकादायक (Hazardous)',
          summary: 'आणीबाणीची स्थिती: बाहेरच्या सर्व हालचाली टाळा आणि घरातच राहा.',
        },
      },
    },
    pollutants: {
      title: 'प्रदूषकांची पातळी',
      subtitle: 'मायक्रोग्रॅम प्रति घनमीटर (µg/m³) मधील थेट मोजमाप.',
      whoGuideline: 'WHO संदर्भ मर्यादा',
      elevated: 'जास्त',
      withinLimit: 'मर्यादेत',
      names: {
        pm2_5: { name: 'PM2.5', fullName: 'सूक्ष्म धूलिकण', unit: 'µg/m³' },
        pm10: { name: 'PM10', fullName: 'मोठे धूलिकण', unit: 'µg/m³' },
        no2: { name: 'NO₂', fullName: 'नायट्रोजन डायऑक्साइड', unit: 'µg/m³' },
        so2: { name: 'SO₂', fullName: 'सल्फर डायऑक्साइड', unit: 'µg/m³' },
        co: { name: 'CO', fullName: 'कार्बन मोनॉक्साइड', unit: 'µg/m³' },
        o3: { name: 'O₃', fullName: 'ओझोन', unit: 'µg/m³' },
      },
    },
    health: {
      title: 'आरोग्य मार्गदर्शन',
      subtitle: 'सध्याच्या हवा गुणवत्तेनुसार आवश्यक खबरदारी.',
      groups: {
        general: 'सर्वसामान्य नागरिक',
        children: 'मुले आणि विद्यार्थी',
        elderly: 'ज्येष्ठ नागरिक',
        sensitive: 'दमा आणि हृदय रुग्ण',
      },
      actionLabels: {
        mask: 'मास्क वापर',
        windows: 'घरातील हवा',
        exercise: 'बाहेरील व्यायाम',
      },
      adviceByTier: {
        low: {
          general: 'बाहेर फिरण्यासाठी, प्रवासासाठी आणि खेळासाठी उत्तम हवामान आहे.',
          children: 'मैदानी खेळ आणि शालेय उपक्रम पूर्णपणे सुरक्षित आहेत.',
          elderly: 'सकाळी किंवा संध्याकाळी नियमित चालणे सुरक्षित आहे.',
          sensitive: 'आज धोका कमी आहे; नेहमीची औषधे जवळ ठेवा.',
          mask: 'बाहेर मास्कची गरज नाही.',
          windows: 'ताज्या हवेसाठी खिडक्या उघड्या ठेवा.',
          exercise: 'धावणे, सायकलिंग आणि मैदानी खेळ सुरक्षित आहेत.',
        },
        moderate: {
          general: 'दैनंदिन कामांसाठी सुरक्षित; पुरेसे पाणी प्या.',
          children: 'बाहेर खेळणे सुरक्षित आहे; संवेदनशील मुलांकडे लक्ष द्या.',
          elderly: 'गर्दीच्या रस्त्यांपासून दूर उद्यानात फिरा.',
          sensitive: 'मुख्य रस्त्यांजवळ दीर्घकाळ जड व्यायाम टाळा.',
          mask: 'जास्त वाहतुकीच्या भागात मास्क वापरू शकता.',
          windows: 'वाहतुकीची गर्दी नसताना दुपारी खिडक्या उघडा.',
          exercise: 'मध्यम व्यायाम ठीक आहे; वर्दळीच्या रस्त्याशेजारी धावणे टाळा.',
        },
        high: {
          general: 'बाहेरील कष्टाची कामे कमी करा आणि घरात व्यायाम करा.',
          children: 'मैदानी खेळ ३० मिनिटांपेक्षा कमी ठेवा आणि विश्रांती घ्या.',
          elderly: 'सकाळ व संध्याकाळच्या धुक्यात घरातच राहा.',
          sensitive: 'बाहेर व्यायाम करू नका; इनहेलर जवळ ठेवा आणि लक्षणे तपासा.',
          mask: 'बाहेर पडताना N95 किंवा FFP2 मास्क वापरा.',
          windows: 'रस्त्याकडील खिडक्या बंद ठेवा आणि शक्य असल्यास एअर प्युरिफायर वापरा.',
          exercise: 'व्यायाम घराच्या आतच करा.',
        },
        severe: {
          general: 'बाहेर जाणे टाळा; अत्यावश्यक असल्यास N95 मास्क वापरा.',
          children: 'शाळेतील सर्व मैदानी उपक्रम रद्द करा आणि विद्यार्थ्यांना आत ठेवा.',
          elderly: 'स्वच्छ हवेच्या खोलीत राहा; श्वास आणि रक्तदाबाची काळजी घ्या.',
          sensitive: 'पूर्णपणे घरात राहा; श्वास घेण्यास त्रास झाल्यास डॉक्टरांचा सल्ला घ्या.',
          mask: 'बाहेर पाऊल ठेवताना N95/N99 मास्क अनिवार्य आहे.',
          windows: 'खिडक्या व दारे बंद ठेवा; धूळ कमी करण्यासाठी ओल्या फडक्याने पुसा.',
          exercise: 'बाहेर व्यायाम अजिबात करू नका; घरात हलके स्ट्रेचिंग करा.',
        },
      },
    },
    education: {
      title: 'हवा प्रदूषके समजून घ्या',
      subtitle: 'प्रत्येक प्रदूषक काय आहे, तो कोठून येतो आणि आरोग्यावर काय परिणाम करतो ते वाचा.',
      whatIsIt: 'ते काय आहे',
      causes: 'प्रमुख कारणे',
      effects: 'आरोग्य परिणाम',
      items: {
        pm2_5: {
          what: '२.५ मायक्रोमीटरपेक्षा लहान सूक्ष्म कण—मानवी केसापेक्षा सुमारे ३० पट बारीक.',
          causes: 'वाहनांचा धूर, कचरा व शेतातील पेंढा जाळणे, कोळसा वीज प्रकल्प.',
          effects: 'फुफ्फुसांच्या खोल भागात आणि रक्तात जाऊन हृदयविकार व दम्याचा धोका वाढवतात.',
        },
        pm10: {
          what: '१० मायक्रोमीटर किंवा त्यापेक्षा लहान धूलिकण.',
          causes: 'बांधकामाची धूळ, कच्चे रस्ते, दगड खाणी आणि वाऱ्याने उडणारी माती.',
          effects: 'डोळे, नाक व घशात जळजळ होते आणि श्वसननलिकेचा दाह होतो.',
        },
        no2: {
          what: 'उच्च तापमानावर इंधन जळल्यामुळे तयार होणारा तीव्र वायू.',
          causes: 'डिझेल ट्रक, पेट्रोल वाहने, कारखाने आणि शहरातील वाहतूक कोंडी.',
          effects: 'श्वसनमार्ग सुजतो आणि दम्याचा त्रास बळावतो.',
        },
        so2: {
          what: 'सल्फरयुक्त इंधन जळल्यामुळे बाहेर पडणारा उग्र वासाचा वायू.',
          causes: 'औष्णिक वीज केंद्रे, धातू कारखाने आणि तेल शुद्धीकरण प्रकल्प.',
          effects: 'श्वसननलिका आकुंचन पावते, खोकला व घसा खवखवणे जाणवते.',
        },
        co: {
          what: 'इंधन पूर्ण न जळल्यामुळे तयार होणारा गंधहीन व रंगहीन वायू.',
          causes: 'वाहतूक कोंडीत सुरू असलेली वाहने, जनरेटर आणि उघड्यावर कचरा जाळणे.',
          effects: 'रक्तातील ऑक्सिजन वहन कमी करते, ज्यामुळे थकवा व चक्कर येते.',
        },
        o3: {
          what: 'सूर्यप्रकाश आणि वाहनांच्या वायूंच्या रासायनिक क्रियेतून तयार होणारा ओझोन.',
          causes: 'दुपारच्या उन्हात वाहतूक आणि औद्योगिक वायूंची प्रक्रिया.',
          effects: 'छातीत दुखणे, खोकला आणि फुफ्फुसांची क्षमता कमी होणे.',
        },
      },
    },
    forecast: {
      title: 'AQI अंदाज आणि स्वच्छ हवेची वेळ',
      subtitle: 'प्रवास आणि मैदानी व्यायामाचे नियोजन करण्यासाठी तासागणिक अंदाज.',
      tab24h: '२४ तासांचा अंदाज',
      tab72h: '३ दिवसांचा अंदाज',
      bestWindowTitle: 'बाहेर जाण्याची सर्वोत्तम वेळ',
      bestWindowDesc: 'दिवसाच्या वेळेत (सकाळी ६ – रात्री ९) सर्वात कमी प्रदूषणाचा कालावधी.',
      avgPredictedAqi: 'सरासरी अंदाजित AQI',
      noGoodWindow: 'दिवसभर प्रदूषण जास्त राहण्याची शक्यता आहे; बाहेरचे काम मर्यादित ठेवा.',
      chartLabel: 'अंदाजित US AQI',
    },
    sources: {
      title: 'प्रदूषण स्रोत शोध आणि लोकसहभाग नकाशा',
      subtitle: 'प्रदूषक नमुन्यांवर आधारित स्वयंचलित विश्लेषण आणि स्थानिक नागरिकांच्या तक्रारी.',
      detectedHeading: 'संभाव्य सक्रिय स्रोत',
      confidence: 'खात्री पातळी',
      markersLabel: 'ओळखलेले संकेत',
      sourceTypes: {
        traffic: {
          title: 'वाहतूक आणि वाहनांचा धूर',
          detail: 'जास्त NO₂ आणि CO पातळी मोठ्या वाहतुकीचे व धुराचे निदर्शक आहे.',
        },
        industry: {
          title: 'उद्योग आणि वीज प्रकल्प',
          detail: 'वाढलेला SO₂ औद्योगिक इंधन ज्वलनाकडे निर्देश करतो.',
        },
        construction: {
          title: 'बांधकाम आणि रस्त्यावरील धूळ',
          detail: 'PM2.5 पेक्षा जास्त PM10 पातळी खोदकाम व रस्त्यावरील धूळ दर्शवते.',
        },
        burning: {
          title: 'कचरा, बायोमास किंवा पेंढा जाळणे',
          detail: 'जास्त PM2.5 प्रमाण आणि हिवाळी धुरकट हवा उघड्यावर जाळण्याचा परिणाम आहे.',
        },
        photochemical: {
          title: 'फोटोकेमिकल स्मॉग (ओझोन)',
          detail: 'सूर्यप्रकाश व शहरी वायूंमुळे जमिनीवरील ओझोन वाढत आहे.',
        },
      },
      reportHeading: 'स्थानिक प्रदूषण तक्रार नोंदवा',
      reportSubtitle: 'नकाशावर क्लिक करून ठिकाण निवडा किंवा सध्याचे शहर वापरा.',
      categoryLabel: 'प्रदूषणाचा प्रकार',
      descriptionLabel: 'तपशील',
      descriptionPlaceholder: 'उदा. महामार्गाजवळ मोठी धूळ किंवा कचरा जाळण्याचा धूर...',
      mapClickHint: 'निवडलेले निर्देशांक',
      submitReport: 'नकाशावर नोंद करा',
      reportAdded: 'तक्रार नकाशावर नोंदवली गेली',
      recentReports: 'नोंदवलेल्या तक्रारी',
      noReports: 'अद्याप कोणतीही तक्रार नोंदवलेली नाही.',
      categories: {
        smoke: 'धूर',
        dust: 'रस्ता / मातीची धूळ',
        garbage_burning: 'कचरा जाळणे',
        construction: 'बांधकाम स्थळ',
      },
    },
    school: {
      title: 'शाळा सुरक्षा मोड',
      subtitle: 'परिपाठ, मधली सुट्टी आणि क्रीडा तासांसाठी तासागणिक सुरक्षा वेळापत्रक.',
      toggleLabel: 'शाळा सुरक्षा मोड',
      toggleActive: 'सक्रिय',
      toggleInactive: 'सामान्य दृश्य',
      assemblyLabel: 'योग्य परिपाठ वेळ',
      sportsLabel: 'योग्य क्रीडा / मैदानी तास',
      indoorBannerTitle: 'फक्त इनडोअर उपक्रम इशारा',
      indoorBannerDesc:
        'शाळेच्या वेळेतील AQI सुरक्षित मर्यादेपेक्षा (150+) जास्त आहे. खेळ आणि परिपाठ सभागृहात घ्या.',
      statusSafe: 'बाहेर सुरक्षित',
      statusCaution: 'काळजी · हलके उपक्रम',
      statusIndoor: 'फक्त आत',
      hourlyTitle: 'शाळा दिवस वेळापत्रक (06:00 – 17:00)',
    },
    history: {
      title: 'ऐतिहासिक AQI विश्लेषण',
      subtitle: 'मागील ७ दिवस आणि ३ ते ६ महिन्यांचा कल पहा व दोन तारखांची तुलना करा.',
      tab7d: 'मागील ७ दिवस',
      tab3m: 'मागील ३ महिने',
      tab6m: 'मागील ६ महिने',
      compareTitle: 'दोन तारखा / महिन्यांची तुलना करा',
      compareA: 'कालावधी A',
      compareB: 'कालावधी B',
      trendImproving: 'हवेची गुणवत्ता सुधारत आहे',
      trendWorsening: 'हवेची गुणवत्ता खालावत आहे',
      trendStable: 'हवेची गुणवत्ता स्थिर आहे',
      deltaLabel: 'बदल',
      avgAqi: 'सरासरी AQI',
      peakAqi: 'कमाल AQI',
    },
    carbon: {
      title: 'कार्बन फूटप्रिंट कॅल्क्युलेटर',
      subtitle: 'तुमचे मासिक व वार्षिक CO₂e उत्सर्जन मोजा आणि कमी करण्याचे ५ उपाय मिळवा.',
      commuteMode: 'दैनिक प्रवासाचे साधन',
      commuteModes: {
        car_fuel: 'पेट्रोल / डिझेल कार',
        car_ev: 'इलेक्ट्रिक कार',
        two_wheeler: 'दुचाकी / स्कूटर',
        public_transit: 'बस / मेट्रो / रेल्वे',
        walk_cycle: 'चालणे / सायकल',
      },
      dailyKm: 'दररोजचा प्रवास (किमी)',
      electricityKwh: 'मासिक वीज वापर (kWh)',
      dietType: 'आहाराचा प्रकार',
      diets: {
        vegan: 'व्हेगन (पूर्ण वनस्पतीजन्य)',
        vegetarian: 'शाकाहारी',
        mixed: 'मिश्र आहार',
        high_meat: 'जास्त मांसाहार',
      },
      shortFlights: 'लहान विमान प्रवास / वर्ष (<3 तास)',
      longFlights: 'मोठे विमान प्रवास / वर्ष (>3 तास)',
      lpgCylinders: 'एलपीजी सिलेंडर / वर्ष (14.2 किग्रॅ)',
      monthlyOutput: 'मासिक उत्सर्जन',
      yearlyOutput: 'वार्षिक उत्सर्जन',
      indiaAvg: 'भारत सरासरी (~2.0 टन/वर्ष)',
      globalAvg: 'जागतिक सरासरी (~4.7 टन/वर्ष)',
      breakdownTitle: 'उत्सर्जन विभागणी',
      tipsTitle: 'तुमच्यासाठी ५ वैयक्तिक उपाय',
      categories: {
        commute: 'प्रवास',
        electricity: 'वीज',
        diet: 'आहार',
        flights: 'विमान प्रवास',
        lpg: 'स्वयंपाकाचा गॅस (LPG)',
      },
      tipsPool: {
        commute_transit: 'आठवड्यातून २–३ दिवस खासगी वाहनाऐवजी मेट्रो, बस किंवा कारपूल वापरा.',
        commute_ev: 'तुमची इलेक्ट्रिक गाडी सौर/कमी मागणीच्या वेळेत चार्ज करा आणि टायर हवा योग्य ठेवा.',
        electricity_solar: 'घरगुती वीज उत्सर्जन कमी करण्यासाठी रूफटॉप सोलर किंवा हरित वीज पर्याय निवडा.',
        electricity_efficiency: 'एसी २४–२६°C वर ठेवा, LED दिवे वापरा आणि स्टँडबाय उपकरणे बंद करा.',
        diet_plant: 'आठवड्यातील ३ जेवणांत मांसाहाराऐवजी कडधान्ये व स्थानिक भाज्यांचा समावेश करा.',
        flights_reduce: 'कमी अंतराच्या विमान प्रवासाऐवजी रेल्वे प्रवास निवडा आणि थेट उड्डाणे घ्या.',
        lpg_induction: 'एलपीजी वापर ३०% कमी करण्यासाठी इंडक्शन शेगडी आणि प्रेशर कुकरचा वापर करा.',
      },
    },
    voice: {
      title: 'AirAware व्हॉइस असिस्टंट',
      subtitle: 'मराठी, हिंदी किंवा इंग्रजीत आजचा AQI, धावण्याची सुरक्षितता किंवा प्रदूषकांविषयी विचारा.',
      startListening: 'बोलण्यासाठी माइक दाबा',
      stopListening: 'थांबा',
      listening: 'ऐकत आहे...',
      unsupported: 'या ब्राउझरमध्ये व्हॉइस इनपुट उपलब्ध नाही. खाली तुमचा प्रश्न टाइप करा.',
      inputPlaceholder: 'विचारा: "आज AQI किती आहे?" किंवा "बाहेर धावणे सुरक्षित आहे का?"',
      askButton: 'विचारा',
      speakToggle: 'उत्तर मोठ्याने वाचा',
      samplePromptsTitle: 'हे विचारून पहा',
      samples: [
        'आज AQI किती आहे?',
        'बाहेर धावणे सुरक्षित आहे का?',
        'बाहेर जाण्याची सर्वोत्तम वेळ कोणती?',
        'प्रमुख प्रदूषक कोणता आहे?',
      ],
    },
    alerts: {
      bannerTitle: 'हवा गुणवत्ता आणीबाणी इशारा',
      bannerAction: 'सुरक्षा उपाय पहा',
      modalTitle: 'तीव्र हवा प्रदूषण इशारा',
      modalSubtitle: 'सध्याचा AQI तुमच्या सुरक्षित मर्यादेपेक्षा जास्त आहे. तात्काळ काळजी घ्या.',
      safetySteps: [
        'तात्काळ घरात जा आणि सर्व दारे व खिडक्या बंद करा.',
        'HEPA एअर प्युरिफायर सुरू करा किंवा धूरमुक्त खोलीत राहा.',
        'बाहेर जाणे अपरिहार्य असल्यास प्रमाणित N95/FFP2 मास्क वापरा.',
        'बाहेरील व्यायाम, अगरबत्ती किंवा धूर करणारे स्वयंपाकाचे प्रकार टाळा.',
        'मुले, ज्येष्ठ नागरिक आणि दमा रुग्णांच्या श्वसनावर लक्ष ठेवा.',
      ],
      closeModal: 'समजले, बंद करा',
      savedDrawerTitle: 'जतन केलेली ठिकाणे आणि स्मार्ट इशारे',
      savedDrawerSubtitle: 'प्रत्येक शहरासाठी AQI मर्यादा ठरवा आणि ब्राउझर सूचना मिळवा.',
      addCurrentCity: 'सध्याचे शहर जतन करा',
      thresholdLabel: 'या AQI पेक्षा जास्त असल्यास इशारा',
      enableBrowserNotif: 'ब्राउझर सूचना सुरू करा',
      notifGranted: 'सूचना सुरू आहेत',
      notifDenied: 'ब्राउझरमध्ये सूचना बंद आहेत',
      checkNow: 'आता तपासा',
      remove: 'काढा',
      simulateAlert: 'आणीबाणी इशारा तपासा',
      noSaved: 'अद्याप कोणतेही शहर जतन केलेले नाही. वरून सध्याचे शहर जतन करा.',
    },
    footer: {
      dataSourceTitle: 'डेटा स्रोत',
      dataSourceBody:
        'थेट हवा गुणवत्ता आणि अंदाज Open-Meteo Air Quality व Geocoding API द्वारे दिले जातात. नकाशा माहिती OpenStreetMap योगदानकर्त्यांची आहे.',
      disclaimerTitle: 'आरोग्य सूचना',
      disclaimerBody:
        'AirAware केवळ माहितीसाठी पर्यावरणीय आकडेवारी देते. हा वैद्यकीय सल्ल्याचा किंवा आपत्कालीन उपचारांचा पर्याय नाही.',
      copyright: 'AirAware पर्यावरण माहिती प्रणाली',
    },
  },
};
