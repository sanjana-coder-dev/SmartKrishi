
import React, { useEffect, useRef, useState } from "react";

const VOICE_API = "http://127.0.0.1:8001/speak";

const districts = {
  Bagalkot: [16.1850, 75.6960],
  Ballari: [15.1394, 76.9214],
  Belagavi: [15.8497, 74.4977],
  "Bengaluru Rural": [13.2257, 77.5750],
  "Bengaluru Urban": [12.9716, 77.5946],
  Bidar: [17.9104, 77.5199],
  Chamarajanagar: [11.9261, 76.9437],
  Chikkaballapur: [13.4355, 77.7315],
  Chikkamagaluru: [13.3161, 75.7720],
  Chitradurga: [14.2251, 76.3980],
  "Dakshina Kannada": [12.9141, 74.8560],
  Davanagere: [14.4644, 75.9218],
  Dharwad: [15.4589, 75.0078],
  Gadag: [15.4167, 75.6167],
  Hassan: [13.0033, 76.1004],
  Haveri: [14.7951, 75.3991],
  Kalaburagi: [17.3297, 76.8343],
  Kodagu: [12.4244, 75.7382],
  Kolar: [13.1367, 78.1292],
  Koppal: [15.3500, 76.1500],
  Mandya: [12.5222, 76.8950],
  Mysuru: [12.2958, 76.6394],
  Raichur: [16.2120, 77.3439],
  Ramanagara: [12.7150, 77.2810],
  Shivamogga: [13.9299, 75.5681],
  Tumakuru: [13.3379, 77.1173],
  Udupi: [13.3409, 74.7421],
  "Uttara Kannada": [14.7937, 74.6869],
  Vijayanagara: [15.3350, 76.4600],
  Vijayapura: [16.8302, 75.7100],
  Yadgir: [16.7700, 77.1400]
};

const kannadaDistricts = {
  "ಬಾಗಲಕೋಟೆ": "Bagalkot",
  "ಬಳ್ಳಾರಿ": "Ballari",
  "ಬೆಳಗಾವಿ": "Belagavi",
  "ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ": "Bengaluru Rural",
  "ಬೆಂಗಳೂರು ನಗರ": "Bengaluru Urban",
  "ಬೆಂಗಳೂರು": "Bengaluru Urban",
  "ಬೀದರ್": "Bidar",
  "ಚಾಮರಾಜನಗರ": "Chamarajanagar",
  "ಚಿಕ್ಕಬಳ್ಳಾಪುರ": "Chikkaballapur",
  "ಚಿಕ್ಕಮಗಳೂರು": "Chikkamagaluru",
  "ಚಿತ್ರದುರ್ಗ": "Chitradurga",
  "ದಕ್ಷಿಣ ಕನ್ನಡ": "Dakshina Kannada",
  "ಮಂಗಳೂರು": "Dakshina Kannada",
  "ದಾವಣಗೆರೆ": "Davanagere",
  "ಧಾರವಾಡ": "Dharwad",
  "ಗದಗ": "Gadag",
  "ಹಾಸನ": "Hassan",
  "ಹಾವೇರಿ": "Haveri",
  "ಕಲಬುರಗಿ": "Kalaburagi",
  "ಗುಲ್ಬರ್ಗ": "Kalaburagi",
  "ಕೊಡಗು": "Kodagu",
  "ಕೋಲಾರ": "Kolar",
  "ಕೊಪ್ಪಳ": "Koppal",
  "ಮಂಡ್ಯ": "Mandya",
  "ಮೈಸೂರು": "Mysuru",
  "ರಾಯಚೂರು": "Raichur",
  "ರಾಮನಗರ": "Ramanagara",
  "ಶಿವಮೊಗ್ಗ": "Shivamogga",
  "ತುಮಕೂರು": "Tumakuru",
  "ಉಡುಪಿ": "Udupi",
  "ಉತ್ತರ ಕನ್ನಡ": "Uttara Kannada",
  "ಕಾರವಾರ": "Uttara Kannada",
  "ವಿಜಯನಗರ": "Vijayanagara",
  "ವಿಜಯಪುರ": "Vijayapura",
  "ಬಿಜಾಪುರ": "Vijayapura",
  "ಯಾದಗಿರಿ": "Yadgir"
};

function getWeatherDescription(code) {
  if (code === 0) return "Clear sky";
  if ([1, 2].includes(code)) return "Partly cloudy";
  if (code === 3) return "Cloudy";
  if ([45, 48].includes(code)) return "Fog";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 66, 67].includes(code)) return "Rain";
  if ([71, 73, 75, 77].includes(code)) return "Snow";
  if ([80, 81, 82].includes(code)) return "Rain showers";
  if ([85, 86].includes(code)) return "Snow showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Weather information";
}

function getKannadaWeatherDescription(code) {
  if (code === 0) return "ಆಕಾಶ ಸ್ವಚ್ಛವಾಗಿದೆ";
  if ([1, 2].includes(code)) return "ಭಾಗಶಃ ಮೋಡ ಕವಿದಿದೆ";
  if (code === 3) return "ಮೋಡ ಕವಿದ ವಾತಾವರಣ";
  if ([45, 48].includes(code)) return "ಮಂಜು ಇದೆ";
  if ([51, 53, 55, 56, 57].includes(code)) return "ತುಂತುರು ಮಳೆ";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "ಮಳೆಯಾಗುತ್ತಿದೆ";
  if ([95, 96, 99].includes(code)) return "ಗುಡುಗು ಸಹಿತ ಮಳೆ";
  return "ಹವಾಮಾನ ಮಾಹಿತಿ";
}

function getWeatherIcon(code) {
  if (code === 0) return "☀️";
  if ([1, 2, 3].includes(code)) return "🌤️";
  if ([45, 48].includes(code)) return "🌫️";
  if ([51, 53, 55, 56, 57].includes(code)) return "🌦️";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "🌧️";
  if ([95, 96, 99].includes(code)) return "⛈️";
  return "🌥️";
}

function getFarmingAdvice(weather) {
  const current = weather.current;
  const daily = weather.daily;

  const maxRainChance = Math.max(...daily.precipitation_probability_max);
  const maxRainfall = Math.max(...daily.precipitation_sum);

  const advice = [];

  if (maxRainChance >= 70 || maxRainfall >= 20) {
    advice.push({
      type: "warning",
      icon: "🌧️",
      title: "Rain Alert",
      message:
        "Rain is forecast during the coming days. Check field drainage and avoid unnecessary irrigation. Protect harvested produce from rain."
    });
  } else if (maxRainChance >= 40) {
    advice.push({
      type: "caution",
      icon: "🌦️",
      title: "Possible Rain",
      message:
        "Rain may occur. Check the latest forecast before irrigation, sowing or field operations."
    });
  } else {
    advice.push({
      type: "good",
      icon: "☀️",
      title: "Lower Rain Probability",
      message:
        "The forecast shows a lower chance of rain. Check actual soil moisture before deciding whether irrigation is needed."
    });
  }

  if (current.wind_speed_10m >= 25) {
    advice.push({
      type: "warning",
      icon: "💨",
      title: "Strong Wind Alert",
      message:
        "Wind speeds are elevated. Avoid spraying pesticides or fertilizers in unsuitable windy conditions. Follow product label instructions."
    });
  } else {
    advice.push({
      type: "good",
      icon: "🍃",
      title: "Wind Conditions",
      message:
        "Current wind speed is not in the strong-wind alert range used by this app. Check local conditions before spraying."
    });
  }

  if (current.temperature_2m >= 35) {
    advice.push({
      type: "warning",
      icon: "🌡️",
      title: "High Temperature",
      message:
        "High temperatures are forecast. Monitor crops for heat stress and check soil moisture regularly."
    });
  } else if (current.temperature_2m <= 15) {
    advice.push({
      type: "caution",
      icon: "❄️",
      title: "Cool Weather",
      message:
        "Cool conditions are reported. Monitor sensitive crops and follow crop-specific local guidance."
    });
  } else {
    advice.push({
      type: "good",
      icon: "🌱",
      title: "Temperature",
      message:
        "Continue monitoring crop growth and soil moisture. Suitable conditions vary by crop and growth stage."
    });
  }

  return advice;
}

function getKannadaAdvice(weather) {
  const current = weather.current;
  const daily = weather.daily;

  const maxRainChance = Math.max(...daily.precipitation_probability_max);
  const maxRainfall = Math.max(...daily.precipitation_sum);

  const advice = [];

  if (maxRainChance >= 70 || maxRainfall >= 20) {
    advice.push(
      "ಮುಂದಿನ ದಿನಗಳಲ್ಲಿ ಮಳೆಯ ಮುನ್ಸೂಚನೆ ಇದೆ. ಹೊಲದಲ್ಲಿ ನೀರು ಹರಿದು ಹೋಗಲು ಸರಿಯಾದ ವ್ಯವಸ್ಥೆ ಮಾಡಿ. ಕೊಯ್ಲು ಮಾಡಿದ ಬೆಳೆಯನ್ನು ಮಳೆಯಿಂದ ರಕ್ಷಿಸಿ."
    );
  } else if (maxRainChance >= 40) {
    advice.push(
      "ಮಳೆಯಾಗುವ ಸಾಧ್ಯತೆ ಇದೆ. ನೀರಾವರಿ ಅಥವಾ ಕೃಷಿ ಕೆಲಸಗಳನ್ನು ಮಾಡುವ ಮೊದಲು ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ."
    );
  } else {
    advice.push(
      "ಮಳೆಯ ಸಾಧ್ಯತೆ ಕಡಿಮೆ ಇದೆ. ನೀರಾವರಿ ಮಾಡುವ ಮೊದಲು ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಪರಿಶೀಲಿಸಿ."
    );
  }

  if (current.wind_speed_10m >= 25) {
    advice.push(
      "ಗಾಳಿಯ ವೇಗ ಹೆಚ್ಚಾಗಿದೆ. ಹೆಚ್ಚು ಗಾಳಿ ಇರುವ ಸಮಯದಲ್ಲಿ ಕೀಟನಾಶಕ ಅಥವಾ ಗೊಬ್ಬರ ಸಿಂಪಡಿಸುವುದನ್ನು ತಪ್ಪಿಸಿ."
    );
  } else {
    advice.push(
      "ಪ್ರಸ್ತುತ ಗಾಳಿಯ ವೇಗವು ಈ ಅಪ್ಲಿಕೇಶನ್‌ನ ಎಚ್ಚರಿಕೆ ಮಿತಿಗಿಂತ ಕಡಿಮೆ ಇದೆ. ಸಿಂಪಡಿಸುವ ಮೊದಲು ಸ್ಥಳೀಯ ಪರಿಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ."
    );
  }

  if (current.temperature_2m >= 35) {
    advice.push(
      "ತಾಪಮಾನ ಹೆಚ್ಚಾಗಿದೆ. ಬೆಳೆಗಳಲ್ಲಿ ಬಿಸಿಲಿನ ಒತ್ತಡದ ಲಕ್ಷಣಗಳನ್ನು ಗಮನಿಸಿ ಮತ್ತು ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಪರಿಶೀಲಿಸಿ."
    );
  } else if (current.temperature_2m <= 15) {
    advice.push(
      "ಹವಾಮಾನ ತಂಪಾಗಿದೆ. ತಂಪಿಗೆ ಸೂಕ್ಷ್ಮವಾಗಿರುವ ಬೆಳೆಗಳನ್ನು ಗಮನಿಸಿ."
    );
  } else {
    advice.push(
      "ಬೆಳೆಗಳ ಬೆಳವಣಿಗೆ ಮತ್ತು ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ."
    );
  }

  return advice;
}

function findDistrict(transcript) {
  const spoken = transcript.toLowerCase().trim();

  for (const [kannadaName, englishName] of Object.entries(kannadaDistricts)) {
    if (spoken.includes(kannadaName.toLowerCase())) {
      return englishName;
    }
  }

  const names = Object.keys(districts).sort(
    (a, b) => b.length - a.length
  );

  for (const name of names) {
    if (spoken.includes(name.toLowerCase())) {
      return name;
    }
  }

  // Handle common English pronunciation variations.
  const aliases = {
    "mysore": "Mysuru",
    "gulbarga": "Kalaburagi",
    "bijapur": "Vijayapura",
    "bellary": "Ballari",
    "shimoga": "Shivamogga",
    "tumkur": "Tumakuru",
    "mangalore": "Dakshina Kannada",
    "karwar": "Uttara Kannada"
  };

  for (const [alias, district] of Object.entries(aliases)) {
    if (spoken.includes(alias)) return district;
  }

  return null;
}

function Weather() {
  const [district, setDistrict] = useState("Dharwad");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("en");
  const [listening, setListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const recognitionRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchWeather() {
      setLoading(true);
      setError("");
      setWeather(null);

      try {
        const [latitude, longitude] = districts[district];

        const params = new URLSearchParams({
          latitude: String(latitude),
          longitude: String(longitude),
          current:
            "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
          daily:
            "temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,weather_code",
          forecast_days: "7",
          timezone: "Asia/Kolkata"
        });

        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?${params}`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch weather information.");
        }

        const data = await response.json();

        if (!cancelled) setWeather(data);
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Weather service is unavailable.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchWeather();

    return () => {
      cancelled = true;
    };
  }, [district, refreshKey]);

  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    setVoiceMessage("");
  }

  async function speakText(text) {
    if (!text) return;

    stopSpeaking();

    if (language === "en") {
      if (!("speechSynthesis" in window)) {
        setVoiceMessage("English speech is not supported by this browser.");
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-IN";
      utterance.rate = 0.9;

      utterance.onend = () => setVoiceMessage("");
      utterance.onerror = () =>
        setVoiceMessage("English audio could not be played.");

      window.speechSynthesis.speak(utterance);
      setVoiceMessage("Speaking in English...");
      return;
    }

    let audioUrl;

    try {
      setVoiceMessage("ಕನ್ನಡ ಧ್ವನಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...");

      const response = await fetch(VOICE_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text })
      });

      if (!response.ok) {
        throw new Error(`Voice server error: ${response.status}`);
      }

      const audioBlob = await response.blob();
      audioUrl = URL.createObjectURL(audioBlob);

      const audio = new Audio(audioUrl);
      audioRef.current = audio;

      audio.onended = () => {
        URL.revokeObjectURL(audioUrl);
        audioRef.current = null;
        setVoiceMessage("");
      };

      audio.onerror = () => {
        URL.revokeObjectURL(audioUrl);
        audioRef.current = null;
        setVoiceMessage("ಕನ್ನಡ ಧ್ವನಿಯನ್ನು ಪ್ಲೇ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.");
      };

      await audio.play();
      setVoiceMessage("ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡುತ್ತಿದೆ...");
    } catch (err) {
      if (audioUrl) URL.revokeObjectURL(audioUrl);

      setVoiceMessage(
        "ಕನ್ನಡ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. Kannada voice server ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಪರಿಶೀಲಿಸಿ."
      );
      console.error("Kannada TTS error:", err);
    }
  }

  function startVoiceInput() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceMessage(
        language === "kn"
          ? "ಈ ಬ್ರೌಸರ್ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. Chrome ಬಳಸಿ ಅಥವಾ ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ."
          : "This browser does not support speech recognition. Use Chrome or select your district."
      );
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.abort();
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.lang = language === "kn" ? "kn-IN" : "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 5;

    recognition.onstart = () => {
      setListening(true);
      setVoiceMessage(
        language === "kn"
          ? "ಜಿಲ್ಲೆಯ ಹೆಸರನ್ನು ಹೇಳಿ..."
          : "Please speak your district name..."
      );
    };

    recognition.onresult = (event) => {
      const alternatives = Array.from(event.results[0]).map(
        (result) => result.transcript
      );

      console.log("Voice recognition results:", alternatives);

      let matchedDistrict = null;

      for (const transcript of alternatives) {
        matchedDistrict = findDistrict(transcript);
        if (matchedDistrict) break;
      }

      if (matchedDistrict) {
        setDistrict(matchedDistrict);
        setVoiceMessage(
          language === "kn"
            ? `${matchedDistrict} ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ. ಹವಾಮಾನ ಮಾಹಿತಿ ಪಡೆಯಲಾಗುತ್ತಿದೆ.`
            : `${matchedDistrict} selected. Getting weather information.`
        );
      } else {
        setVoiceMessage(
          language === "kn"
            ? `ಗುರುತಿಸಿದ ಪದಗಳು: ${alternatives.join(", ")}. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಪಟ್ಟಿಯಿಂದ ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.`
            : `Heard: ${alternatives.join(", ")}. District not recognized. Please try again.`
        );
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);

      const errors = {
        "not-allowed":
          "Microphone permission denied. Allow microphone access in Chrome.",
        "audio-capture":
          "Microphone not detected. Check your microphone connection.",
        "no-speech":
          "No speech detected. Please speak again.",
        "network":
          "Speech recognition network error. Check your internet connection.",
        "service-not-allowed":
          "Speech recognition service is not allowed.",
        "language-not-supported":
          "Kannada language is not supported by this browser service.",
        "aborted":
          "Voice recognition stopped."
      };

      const message =
        errors[event.error] ||
        `Speech recognition error: ${event.error}`;

      setVoiceMessage(message);
    };

    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };

    try {
      recognition.start();
    } catch (err) {
      console.error(err);
      setListening(false);
      setVoiceMessage("Unable to start microphone. Please try again.");
    }
  }

  function speakWeatherReport() {
    if (!weather) return;

    const current = weather.current;

    if (language === "kn") {
      const advice = getKannadaAdvice(weather);

      const report =
        `${district} ಜಿಲ್ಲೆಯ ಇಂದಿನ ಹವಾಮಾನ ಮಾಹಿತಿ. ` +
        `ತಾಪಮಾನ ${current.temperature_2m} ಡಿಗ್ರಿ ಸೆಲ್ಸಿಯಸ್. ` +
        `${getKannadaWeatherDescription(current.weather_code)}. ` +
        `ಅನುಭವವಾಗುವ ತಾಪಮಾನ ${current.apparent_temperature} ಡಿಗ್ರಿ. ` +
        `ಗಾಳಿಯ ಆರ್ದ್ರತೆ ${current.relative_humidity_2m} ಶೇಕಡಾ. ` +
        `ಮಳೆ ${current.precipitation} ಮಿಲಿಮೀಟರ್. ` +
        `ಗಾಳಿಯ ವೇಗ ${current.wind_speed_10m} ಕಿಲೋಮೀಟರ್ ಪ್ರತಿ ಗಂಟೆ. ` +
        `ರೈತರಿಗೆ ಸಲಹೆಗಳು. ${advice.join(" ")}`;

      speakText(report);
    } else {
      const advice = getFarmingAdvice(weather);

      const report =
        `Today's weather report for ${district}. ` +
        `Temperature is ${current.temperature_2m} degrees Celsius. ` +
        `Weather condition: ${getWeatherDescription(current.weather_code)}. ` +
        `Feels like ${current.apparent_temperature} degrees. ` +
        `Humidity is ${current.relative_humidity_2m} percent. ` +
        `Precipitation is ${current.precipitation} millimeters. ` +
        `Wind speed is ${current.wind_speed_10m} kilometers per hour. ` +
        `Farming advice. ${advice.map((item) => item.message).join(" ")}`;

      speakText(report);
    }
  }

  const farmingAdvice = weather ? getFarmingAdvice(weather) : [];

  return (
    <div style={styles.page}>
      <h1>🌦️ Weather Forecast</h1>

      <p style={styles.subtitle}>
        Weather information and farming advice for Karnataka farmers.
      </p>

      <div style={styles.voiceCard}>
        <h2>🎙️ Voice Assistant / ಧ್ವನಿ ಸಹಾಯಕ</h2>

        <label style={styles.label}>
          Select Language / ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ
        </label>

        <select
          value={language}
          onChange={(e) => {
            stopSpeaking();
            setLanguage(e.target.value);
          }}
          style={styles.select}
        >
          <option value="en">English</option>
          <option value="kn">ಕನ್ನಡ (Kannada)</option>
        </select>

        <div style={styles.voiceButtons}>
          <button
            style={{
              ...styles.button,
              background: listening ? "#b91c1c" : "#166534"
            }}
            onClick={startVoiceInput}
            disabled={listening}
          >
            {listening
              ? "🎙️ Listening..."
              : language === "kn"
              ? "🎤 ಜಿಲ್ಲೆಯನ್ನು ಹೇಳಿ"
              : "🎤 Speak District"}
          </button>

          <button
            style={{ ...styles.button, background: "#0369a1" }}
            onClick={speakWeatherReport}
            disabled={!weather || loading}
          >
            🔊 {language === "kn" ? "ಹವಾಮಾನವನ್ನು ಕೇಳಿ" : "Listen to Weather"}
          </button>

          <button
            style={{ ...styles.button, background: "#475569" }}
            onClick={stopSpeaking}
          >
            ⏹ Stop
          </button>
        </div>

        {voiceMessage && (
          <p style={styles.voiceMessage}>{voiceMessage}</p>
        )}

        <p style={styles.smallText}>
          {language === "kn"
            ? "ಉದಾಹರಣೆ: ಧಾರವಾಡ, ಮೈಸೂರು, ಬೆಂಗಳೂರು ಎಂದು ಹೇಳಿ."
            : "Example: Say Dharwad, Mysuru or Bengaluru."}
        </p>
      </div>

      <div style={styles.selector}>
        <label style={styles.label}>Select Your District</label>

        <select
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          style={styles.select}
        >
          {Object.keys(districts).sort().map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        <p style={styles.smallText}>
          Weather location: {district} district headquarters
        </p>
      </div>

      {loading && (
        <div style={styles.message}>
          <h3>⏳ Loading Weather...</h3>
          <p>Please wait while we get the latest forecast.</p>
        </div>
      )}

      {error && (
        <div style={styles.error}>
          <h3>Weather Unavailable</h3>
          <p>{error}</p>
          <button
            style={styles.button}
            onClick={() => setRefreshKey((old) => old + 1)}
          >
            Retry
          </button>
        </div>
      )}

      {weather && !loading && (
        <>
          <h2>📍 Current Weather - {district}</h2>

          <div style={styles.currentCard}>
            <div style={styles.temperature}>
              <div style={{ fontSize: 55 }}>
                {getWeatherIcon(weather.current.weather_code)}
              </div>

              <h1>{weather.current.temperature_2m}°C</h1>

              <p>
                {getWeatherDescription(weather.current.weather_code)}
              </p>
            </div>

            <div style={styles.metrics}>
              <div style={styles.metric}>
                🌡️ <strong>Feels Like</strong>
                <span>{weather.current.apparent_temperature}°C</span>
              </div>

              <div style={styles.metric}>
                💧 <strong>Humidity</strong>
                <span>{weather.current.relative_humidity_2m}%</span>
              </div>

              <div style={styles.metric}>
                🌧️ <strong>Precipitation</strong>
                <span>{weather.current.precipitation} mm</span>
              </div>

              <div style={styles.metric}>
                💨 <strong>Wind Speed</strong>
                <span>{weather.current.wind_speed_10m} km/h</span>
              </div>
            </div>
          </div>

          <h2>🌱 Smart Farming Weather Advice</h2>

          <p style={styles.subtitle}>
            General farming suggestions based on the weather forecast.
          </p>

          <div style={styles.adviceGrid}>
            {farmingAdvice.map((item, index) => (
              <div
                key={index}
                style={{
                  ...styles.adviceCard,
                  borderLeft:
                    item.type === "warning"
                      ? "5px solid #dc2626"
                      : item.type === "caution"
                      ? "5px solid #d97706"
                      : "5px solid #16a34a"
                }}
              >
                <h3>
                  {item.icon} {item.title}
                </h3>
                <p>{item.message}</p>
              </div>
            ))}
          </div>

          <h2>📅 7-Day Weather Forecast</h2>

          <div style={styles.forecastGrid}>
            {weather.daily.time.map((date, index) => (
              <div key={date} style={styles.dayCard}>
                <strong>
                  {new Date(date + "T00:00:00").toLocaleDateString(
                    "en-IN",
                    {
                      weekday: "short",
                      day: "numeric",
                      month: "short"
                    }
                  )}
                </strong>

                <div style={{ fontSize: 35, margin: "10px 0" }}>
                  {getWeatherIcon(weather.daily.weather_code[index])}
                </div>

                <p>
                  {getWeatherDescription(weather.daily.weather_code[index])}
                </p>

                <h3>
                  {weather.daily.temperature_2m_max[index]}°C
                </h3>

                <p>
                  Min: {weather.daily.temperature_2m_min[index]}°C
                </p>

                <p>
                  🌧️ Rain: {weather.daily.precipitation_sum[index]} mm
                </p>

                <p>
                  Rain chance: {weather.daily.precipitation_probability_max[index]}%
                </p>
              </div>
            ))}
          </div>

          <div style={styles.note}>
            <strong>Important for Farmers:</strong>
            <p>
              Weather forecasts can change. Check local conditions before
              making irrigation, spraying or harvesting decisions.
              These suggestions are general and are not crop-specific
              agricultural recommendations.
            </p>
          </div>
        </>
      )}

      <p style={styles.credit}>
        Weather data provided by Open-Meteo.
      </p>
    </div>
  );
}

const styles = {
  page: {
    padding: "25px",
    fontFamily: "Arial, sans-serif",
    color: "#14532d"
  },
  subtitle: {
    color: "#64748b",
    lineHeight: 1.6
  },
  voiceCard: {
    background: "#ecfdf5",
    border: "1px solid #bbf7d0",
    padding: "20px",
    borderRadius: "12px",
    margin: "20px 0",
    maxWidth: "650px"
  },
  voiceButtons: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "15px"
  },
  voiceMessage: {
    background: "white",
    padding: "10px",
    borderRadius: "7px",
    color: "#14532d",
    lineHeight: 1.5,
    overflowWrap: "anywhere"
  },
  selector: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    maxWidth: "450px",
    margin: "20px 0"
  },
  label: {
    display: "block",
    fontWeight: "bold",
    marginBottom: "10px"
  },
  select: {
    width: "100%",
    padding: "12px",
    borderRadius: "7px",
    border: "1px solid #cbd5e1",
    fontSize: "15px"
  },
  smallText: {
    fontSize: "12px",
    color: "#64748b",
    lineHeight: 1.6
  },
  currentCard: {
    display: "flex",
    flexWrap: "wrap",
    gap: "25px",
    alignItems: "center",
    background: "white",
    padding: "25px",
    borderRadius: "14px",
    margin: "20px 0"
  },
  temperature: {
    flex: "1",
    minWidth: "160px",
    textAlign: "center"
  },
  metrics: {
    flex: "2",
    minWidth: "220px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "12px"
  },
  metric: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    background: "#f0fdf4",
    padding: "15px",
    borderRadius: "10px"
  },
  adviceGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "15px",
    margin: "20px 0 30px"
  },
  adviceCard: {
    background: "white",
    padding: "18px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    lineHeight: 1.6
  },
  forecastGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "15px",
    marginTop: "20px"
  },
  dayCard: {
    background: "white",
    padding: "16px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    textAlign: "center"
  },
  note: {
    background: "#fffbeb",
    color: "#92400e",
    padding: "18px",
    borderRadius: "10px",
    marginTop: "25px",
    lineHeight: 1.6
  },
  message: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    marginTop: "20px"
  },
  error: {
    background: "#fee2e2",
    color: "#991b1b",
    padding: "20px",
    borderRadius: "10px"
  },
  button: {
    padding: "10px 16px",
    background: "#166534",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer"
  },
  credit: {
    marginTop: "25px",
    color: "#64748b",
    fontSize: "13px"
  }
};

export default Weather;
