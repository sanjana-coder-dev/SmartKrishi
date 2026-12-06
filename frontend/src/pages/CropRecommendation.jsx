
import React, { useState, useRef, useEffect } from "react";
import {
  Sprout,
  MapPin,
  Droplets,
  Thermometer,
  CloudRain,
  Leaf,
  RotateCcw,
  LoaderCircle,
  Volume2,
  Square
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import API from "../api/axios";

const KANNADA_VOICE_API = "http://127.0.0.1:8001";

const districts = [
  "Bagalkote", "Ballari", "Belagavi", "Bengaluru Rural",
  "Bengaluru Urban", "Bidar", "Chamarajanagar", "Chikkaballapur",
  "Chikkamagaluru", "Chitradurga", "Dakshina Kannada", "Davanagere",
  "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi", "Kodagu",
  "Kolar", "Koppal", "Mandya", "Mysuru", "Raichur", "Ramanagara",
  "Shivamogga", "Tumakuru", "Udupi", "Uttara Kannada",
  "Vijayanagara", "Vijayapura", "Yadgir"
];

const cropOptions = [
  { name: "Ragi", kn: "ರಾಗಿ" },
  { name: "Jowar", kn: "ಜೋಳ" },
  { name: "Maize", kn: "ಮೆಕ್ಕೆಜೋಳ" },
  { name: "Paddy", kn: "ಭತ್ತ" },
  { name: "Groundnut", kn: "ಕಡಲೆಕಾಯಿ" },
  { name: "Sunflower", kn: "ಸೂರ್ಯಕಾಂತಿ" },
  { name: "Tur / Pigeon Pea", kn: "ತೊಗರಿ" },
  { name: "Chickpea", kn: "ಕಡಲೆ" },
  { name: "Green Gram", kn: "ಹೆಸರುಕಾಳು" },
  { name: "Black Gram", kn: "ಉದ್ದು" },
  { name: "Cotton", kn: "ಹತ್ತಿ" },
  { name: "Sesame", kn: "ಎಳ್ಳು" }
];

const translations = {
  en: {
    title: "Crop Recommendation",
    subtitle: "Find crop options based on your farm details.",
    banner: "Smart Crop Recommendation",
    bannerText: "Tell us about your farm to explore suitable crop options.",
    details: "Your Farm Details",
    district: "Select your district",
    soil: "What type of soil do you have?",
    season: "Which season do you want to grow crops?",
    water: "How much water is available?",
    land: "Land size (acres)",
    temperature: "Temperature (°C)",
    rainfall: "Rainfall (mm)",
    previous: "Previous crop",
    select: "Select an option",
    black: "Black soil",
    red: "Red soil",
    sandy: "Sandy soil",
    clay: "Clay soil",
    loamy: "Loamy soil",
    kharif: "Rainy season (Kharif)",
    rabi: "Winter season (Rabi)",
    zaid: "Summer season (Zaid)",
    low: "Low",
    medium: "Medium",
    high: "High",
    none: "No previous crop",
    recommend: "Get Crop Recommendations",
    reset: "Reset",
    results: "Recommended Crop Options",
    loading: "Finding suitable crops...",
    noResults: "No matching crops found. Please try different farm details.",
    error: "Unable to get crop recommendations. Please check your backend server.",
    option: "Option",
    acres: "acres",
    disclaimer: "These are preliminary rule-based options, not guaranteed farming advice. Confirm local sowing dates, rainfall, soil conditions and water requirements with an agricultural expert before planting.",
    waterLabel: "Water",
    seasonLabel: "Season",
    listen: "Listen to Recommendations",
    speaking: "Generating audio...",
    stop: "Stop Audio",
    voiceError: "Unable to generate Kannada audio. Please check your voice server on port 8001.",
    noAudio: "There are no recommendations to read."
  },

  kn: {
    title: "ಬೆಳೆ ಸಲಹೆ",
    subtitle: "ನಿಮ್ಮ ಹೊಲದ ವಿವರಗಳ ಆಧಾರದ ಮೇಲೆ ಬೆಳೆ ಆಯ್ಕೆಗಳನ್ನು ತಿಳಿಯಿರಿ.",
    banner: "ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಸಲಹೆ",
    bannerText: "ನಿಮ್ಮ ಹೊಲದ ವಿವರಗಳನ್ನು ನೀಡಿ ಸೂಕ್ತ ಬೆಳೆ ಆಯ್ಕೆಗಳನ್ನು ತಿಳಿಯಿರಿ.",
    details: "ನಿಮ್ಮ ಹೊಲದ ವಿವರಗಳು",
    district: "ನಿಮ್ಮ ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    soil: "ನಿಮ್ಮ ಹೊಲದಲ್ಲಿ ಯಾವ ಮಣ್ಣಿದೆ?",
    season: "ಯಾವ ಋತುವಿನಲ್ಲಿ ಬೆಳೆ ಬೆಳೆಯಲು ಬಯಸುತ್ತೀರಿ?",
    water: "ನಿಮ್ಮ ಹೊಲಕ್ಕೆ ಎಷ್ಟು ನೀರು ಲಭ್ಯವಿದೆ?",
    land: "ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣ (ಎಕರೆ)",
    temperature: "ಉಷ್ಣಾಂಶ (°C)",
    rainfall: "ಮಳೆಯ ಪ್ರಮಾಣ (mm)",
    previous: "ಹಿಂದೆ ಬೆಳೆದ ಬೆಳೆ",
    select: "ಆಯ್ಕೆಮಾಡಿ",
    black: "ಕಪ್ಪು ಮಣ್ಣು",
    red: "ಕೆಂಪು ಮಣ್ಣು",
    sandy: "ಮರಳು ಮಣ್ಣು",
    clay: "ಜೇಡಿ ಮಣ್ಣು",
    loamy: "ಮರಳು ಮಿಶ್ರಿತ ಫಲವತ್ತಾದ ಮಣ್ಣು",
    kharif: "ಮಳೆಗಾಲ",
    rabi: "ಚಳಿಗಾಲ",
    zaid: "ಬೇಸಿಗೆ ಕಾಲ",
    low: "ಕಡಿಮೆ",
    medium: "ಮಧ್ಯಮ",
    high: "ಹೆಚ್ಚು",
    none: "ಹಿಂದಿನ ಬೆಳೆ ಇಲ್ಲ",
    recommend: "ಬೆಳೆ ಸಲಹೆ ಪಡೆಯಿರಿ",
    reset: "ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ",
    results: "ಬೆಳೆಯಲು ಸೂಕ್ತವಾಗಬಹುದಾದ ಬೆಳೆಗಳು",
    loading: "ಬೆಳೆಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    noResults: "ಹೊಂದುವ ಬೆಳೆ ಸಿಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಹೊಲದ ವಿವರಗಳನ್ನು ಬದಲಾಯಿಸಿ ಪ್ರಯತ್ನಿಸಿ.",
    error: "ಬೆಳೆ ಸಲಹೆ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬ್ಯಾಕೆಂಡ್ ಸರ್ವರ್ ಪರಿಶೀಲಿಸಿ.",
    option: "ಆಯ್ಕೆ",
    acres: "ಎಕರೆ",
    disclaimer: "ಇವು ಪ್ರಾಥಮಿಕ ನಿಯಮಗಳ ಆಧಾರದ ಮೇಲಿನ ಬೆಳೆ ಆಯ್ಕೆಗಳು ಮಾತ್ರ. ಬಿತ್ತನೆಗೂ ಮುನ್ನ ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಗಳ ಸಲಹೆ ಪಡೆಯಿರಿ.",
    waterLabel: "ನೀರು",
    seasonLabel: "ಋತು",
    listen: "ಬೆಳೆ ಸಲಹೆಯನ್ನು ಕೇಳಿ",
    speaking: "ಧ್ವನಿ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...",
    stop: "ಧ್ವನಿಯನ್ನು ನಿಲ್ಲಿಸಿ",
    voiceError: "ಕನ್ನಡ ಧ್ವನಿ ಸಿದ್ಧಪಡಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಪೋರ್ಟ್ 8001 ರ ಧ್ವನಿ ಸರ್ವರ್ ಪರಿಶೀಲಿಸಿ.",
    noAudio: "ಓದಲು ಬೆಳೆ ಸಲಹೆಗಳು ಲಭ್ಯವಿಲ್ಲ."
  }
};

const initialForm = {
  district: "",
  soil: "",
  season: "",
  water: "",
  landSize: "",
  temperature: "",
  rainfall: "",
  previousCrop: "None"
};

export default function CropRecommendation() {
  const { language } = useLanguage();
  const t = translations[language] || translations.en;
  const isKannada = language === "kn";

  const [form, setForm] = useState(initialForm);
  const [recommendations, setRecommendations] = useState([]);
  const [message, setMessage] = useState("");
  const [disclaimer, setDisclaimer] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const [voiceLoading, setVoiceLoading] = useState(false);
  const [voiceError, setVoiceError] = useState("");

  const audioRef = useRef(null);
  const audioUrlRef = useRef(null);

  // Clean up generated audio when leaving the page.
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }

      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
      }
    };
  }, []);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }

    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    setVoiceLoading(false);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    stopAudio();
    setVoiceError("");
    setLoading(true);
    setError("");
    setMessage("");
    setRecommendations([]);
    setSubmitted(false);

    try {
      const response = await API.post("/crop-recommendation/", {
        district: form.district,
        soil: form.soil,
        season: form.season,
        water: form.water,
        land_size: Number(form.landSize),
        temperature: Number(form.temperature),
        rainfall: Number(form.rainfall),
        previous_crop: form.previousCrop,
        language: language
      });

      const result = response.data;

      setRecommendations(result.recommendations || []);
      setMessage(result.message || "");
      setDisclaimer(result.disclaimer || "");
      setSubmitted(true);

    } catch (err) {
      console.error("Crop recommendation error:", err);

      setError(
        err.response?.data?.detail || t.error
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    stopAudio();

    setForm(initialForm);
    setRecommendations([]);
    setMessage("");
    setDisclaimer("");
    setError("");
    setVoiceError("");
    setSubmitted(false);
  };

  // Prepare the text that will be spoken.
  const createRecommendationText = () => {
    const parts = [];

    if (message) {
      parts.push(message);
    }

    recommendations.forEach((crop, index) => {
      parts.push(
        `${isKannada ? "ಆಯ್ಕೆ" : "Option"} ${index + 1}.`
      );

      if (crop.name) parts.push(crop.name);
      if (crop.description) parts.push(crop.description);

      const seasonLabel = seasonOptions.find(
        (item) => item.value === crop.season
      )?.label || crop.season;

      const waterLabel = waterOptions.find(
        (item) => item.value === crop.water
      )?.label || crop.water;

      if (crop.season) {
        parts.push(
          `${t.seasonLabel}: ${seasonLabel}`
        );
      }

      if (crop.water) {
        parts.push(
          `${t.waterLabel}: ${waterLabel}`
        );
      }
    });

    return parts.join(". ");
  };

  // Speak the crop recommendations.
  const handleSpeakRecommendations = async () => {
    if (!recommendations.length) {
      setVoiceError(t.noAudio);
      return;
    }

    stopAudio();
    setVoiceError("");

    const spokenText = createRecommendationText();

    if (!spokenText.trim()) {
      setVoiceError(t.noAudio);
      return;
    }

    // Kannada uses the existing Lyric Lite voice server.
    if (isKannada) {
      try {
        setVoiceLoading(true);

        const response = await fetch(
          `${KANNADA_VOICE_API}/speak`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              text: spokenText
            })
          }
        );

        if (!response.ok) {
          throw new Error("Kannada audio generation failed");
        }

        const audioBlob = await response.blob();
        const audioUrl = URL.createObjectURL(audioBlob);

        audioUrlRef.current = audioUrl;
        audioRef.current = new Audio(audioUrl);

        audioRef.current.onended = () => {
          if (audioUrlRef.current) {
            URL.revokeObjectURL(audioUrlRef.current);
            audioUrlRef.current = null;
          }

          audioRef.current = null;
          setVoiceLoading(false);
        };

        await audioRef.current.play();

      } catch (err) {
        console.error("Kannada voice error:", err);
        setVoiceError(t.voiceError);
        setVoiceLoading(false);
      }

      return;
    }

    // English uses browser speech synthesis.
    if ("speechSynthesis" in window) {
      const speech = new SpeechSynthesisUtterance(spokenText);

      speech.lang = "en-IN";

      speech.onstart = () => setVoiceLoading(true);
      speech.onend = () => setVoiceLoading(false);
      speech.onerror = () => setVoiceLoading(false);

      window.speechSynthesis.speak(speech);
    } else {
      setVoiceError(
        "Speech output is not supported in this browser."
      );
    }
  };

  const soilOptions = [
    { value: "Black", label: t.black },
    { value: "Red", label: t.red },
    { value: "Sandy", label: t.sandy },
    { value: "Clay", label: t.clay },
    { value: "Loamy", label: t.loamy }
  ];

  const seasonOptions = [
    { value: "Kharif", label: t.kharif },
    { value: "Rabi", label: t.rabi },
    { value: "Zaid", label: t.zaid }
  ];

  const waterOptions = [
    { value: "Low", label: t.low },
    { value: "Medium", label: t.medium },
    { value: "High", label: t.high }
  ];

  return (
    <div className="crop-recommendation-page">

      <div className="page-heading">
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <div className="crop-info-banner">
        <Sprout size={34} />
        <div>
          <h3>{t.banner}</h3>
          <p>{t.bannerText}</p>
        </div>
      </div>

      <form className="crop-form" onSubmit={handleSubmit}>

        <h2>{t.details}</h2>

        <div className="crop-form-grid">

          <div className="crop-input-group">
            <label><MapPin size={17} /> {t.district}</label>
            <select
              name="district"
              value={form.district}
              onChange={handleChange}
              required
            >
              <option value="">{t.select}</option>
              {districts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>

          <div className="crop-input-group">
            <label><Leaf size={17} /> {t.soil}</label>
            <select
              name="soil"
              value={form.soil}
              onChange={handleChange}
              required
            >
              <option value="">{t.select}</option>
              {soilOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="crop-input-group">
            <label><Sprout size={17} /> {t.season}</label>
            <select
              name="season"
              value={form.season}
              onChange={handleChange}
              required
            >
              <option value="">{t.select}</option>
              {seasonOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="crop-input-group">
            <label><Droplets size={17} /> {t.water}</label>
            <select
              name="water"
              value={form.water}
              onChange={handleChange}
              required
            >
              <option value="">{t.select}</option>
              {waterOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="crop-input-group">
            <label>{t.land}</label>
            <input
              type="number"
              name="landSize"
              min="0.01"
              step="0.01"
              placeholder="2.5"
              value={form.landSize}
              onChange={handleChange}
              required
            />
          </div>

          <div className="crop-input-group">
            <label><Thermometer size={17} /> {t.temperature}</label>
            <input
              type="number"
              name="temperature"
              min="-10"
              max="60"
              step="0.1"
              placeholder="28"
              value={form.temperature}
              onChange={handleChange}
              required
            />
          </div>

          <div className="crop-input-group">
            <label><CloudRain size={17} /> {t.rainfall}</label>
            <input
              type="number"
              name="rainfall"
              min="0"
              max="10000"
              step="0.1"
              placeholder="600"
              value={form.rainfall}
              onChange={handleChange}
              required
            />
          </div>

          <div className="crop-input-group">
            <label><RotateCcw size={17} /> {t.previous}</label>
            <select
              name="previousCrop"
              value={form.previousCrop}
              onChange={handleChange}
            >
              <option value="None">{t.none}</option>
              {cropOptions.map((crop) => (
                <option key={crop.name} value={crop.name}>
                  {isKannada ? crop.kn : crop.name}
                </option>
              ))}
            </select>
          </div>

        </div>

        <div className="crop-form-actions">

          <button
            type="submit"
            className="crop-submit-button"
            disabled={loading}
          >
            {loading ? (
              <>
                <LoaderCircle size={19} />
                {t.loading}
              </>
            ) : (
              <>
                <Sprout size={19} />
                {t.recommend}
              </>
            )}
          </button>

          <button
            type="button"
            className="crop-reset-button"
            onClick={handleReset}
          >
            {t.reset}
          </button>

        </div>
      </form>

      {error && (
        <div className="crop-error-message">
          {error}
        </div>
      )}

      {submitted && (
        <section className="crop-results">

          <h2>{t.results}</h2>

          {message && <p>{message}</p>}

          {recommendations.length > 0 ? (
            <>
              <div className="crop-results-grid">

                {recommendations.map((crop, index) => (
                  <div
                    className="crop-result-card"
                    key={`${crop.name}-${index}`}
                  >

                    <div className="crop-result-icon">
                      <Sprout size={28} />
                    </div>

                    <span className="crop-result-number">
                      {t.option} {index + 1}
                    </span>

                    <h3>{crop.name}</h3>

                    <p>{crop.description}</p>

                    <div className="crop-result-tags">
                      <span>
                        {t.seasonLabel}: {
                          seasonOptions.find(
                            (item) => item.value === crop.season
                          )?.label || crop.season
                        }
                      </span>

                      <span>
                        {t.waterLabel}: {
                          waterOptions.find(
                            (item) => item.value === crop.water
                          )?.label || crop.water
                        }
                      </span>
                    </div>

                  </div>
                ))}

              </div>

              <div className="crop-voice-actions">
                <button
                  type="button"
                  className="crop-submit-button"
                  onClick={handleSpeakRecommendations}
                  disabled={voiceLoading}
                >
                  <Volume2 size={19} />
                  {voiceLoading ? t.speaking : t.listen}
                </button>

                {voiceLoading && (
                  <button
                    type="button"
                    className="crop-reset-button"
                    onClick={stopAudio}
                  >
                    <Square size={16} />
                    {t.stop}
                  </button>
                )}
              </div>

              {voiceError && (
                <div className="crop-error-message">
                  {voiceError}
                </div>
              )}
            </>
          ) : (
            <div className="crop-no-results">
              {t.noResults}
            </div>
          )}

          {disclaimer && (
            <p className="crop-disclaimer">{disclaimer}</p>
          )}

        </section>
      )}

    </div>
  );
}
