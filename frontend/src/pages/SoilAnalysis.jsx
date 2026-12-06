
import React, { useState } from "react";

const API_URL = "http://127.0.0.1:8000";
const VOICE_URL = "http://127.0.0.1:8001";

const questions = [
  {
    key: "district",
    en: "Which district is your farm located in?",
    kn: "ನಿಮ್ಮ ಜಮೀನು ಯಾವ ಜಿಲ್ಲೆಯಲ್ಲಿ ಇದೆ?",
    placeholderEn: "Example: Dharwad",
    placeholderKn: "ಉದಾಹರಣೆ: ಧಾರವಾಡ",
  },
  {
    key: "soil_type",
    en: "What type of soil do you have?",
    kn: "ನಿಮ್ಮ ಜಮೀನಿನಲ್ಲಿ ಯಾವ ರೀತಿಯ ಮಣ್ಣು ಇದೆ?",
    options: [
      { value: "Red", en: "Red soil", kn: "ಕೆಂಪು ಮಣ್ಣು" },
      { value: "Black", en: "Black soil", kn: "ಕಪ್ಪು ಮಣ್ಣು" },
      { value: "Sandy", en: "Sandy soil", kn: "ಮರಳು ಮಣ್ಣು" },
      { value: "Loamy", en: "Loamy soil", kn: "ಮರಳು ಮಿಶ್ರಿತ ಮಣ್ಣು" },
      { value: "Clay", en: "Clay soil", kn: "ಜೇಡಿ ಮಣ್ಣು" },
    ],
  },
  {
    key: "water",
    en: "How much water is available for farming?",
    kn: "ಕೃಷಿಗೆ ಎಷ್ಟು ನೀರು ಲಭ್ಯವಿದೆ?",
    options: [
      { value: "Low", en: "Low", kn: "ಕಡಿಮೆ" },
      { value: "Medium", en: "Medium", kn: "ಮಧ್ಯಮ" },
      { value: "High", en: "High", kn: "ಹೆಚ್ಚು" },
    ],
  },
  {
    key: "land_size",
    en: "How many acres of land do you have?",
    kn: "ನಿಮ್ಮ ಬಳಿ ಎಷ್ಟು ಎಕರೆ ಜಮೀನು ಇದೆ?",
    placeholderEn: "Enter land size in acres",
    placeholderKn: "ಎಕರೆಗಳಲ್ಲಿ ಜಮೀನಿನ ಅಳತೆ ನಮೂದಿಸಿ",
  },
  {
    key: "previous_crop",
    en: "Which crop did you grow previously?",
    kn: "ಹಿಂದೆ ನಿಮ್ಮ ಜಮೀನಿನಲ್ಲಿ ಯಾವ ಬೆಳೆ ಬೆಳೆದಿದ್ದಿರಿ?",
    placeholderEn: "Example: Jowar",
    placeholderKn: "ಉದಾಹರಣೆ: ಜೋಳ",
  },
  {
    key: "season",
    en: "Which season are you planning to grow crops?",
    kn: "ಯಾವ ಋತುವಿನಲ್ಲಿ ಬೆಳೆ ಬೆಳೆಯಲು ಬಯಸುತ್ತೀರಿ?",
    options: [
      { value: "Kharif", en: "Kharif (Monsoon)", kn: "ಮುಂಗಾರು" },
      { value: "Rabi", en: "Rabi (Winter)", kn: "ಹಿಂಗಾರು" },
      { value: "Summer", en: "Summer", kn: "ಬೇಸಿಗೆ" },
    ],
  },
  {
    key: "goal",
    en: "What is your farming goal?",
    kn: "ನಿಮ್ಮ ಕೃಷಿಯ ಉದ್ದೇಶವೇನು?",
    options: [
      { value: "High profit", en: "Higher profit", kn: "ಹೆಚ್ಚಿನ ಲಾಭ" },
      { value: "Low investment", en: "Low investment", kn: "ಕಡಿಮೆ ಖರ್ಚು" },
      { value: "Food", en: "Food for family", kn: "ಕುಟುಂಬದ ಆಹಾರ" },
    ],
  },
];

const cropNames = {
  Jowar: "ಜೋಳ",
  Chickpea: "ಕಡಲೆ",
  Sunflower: "ಸೂರ್ಯಕಾಂತಿ",
  Cotton: "ಹತ್ತಿ",
  Ragi: "ರಾಗಿ",
  Groundnut: "ಶೇಂಗಾ",
  "Tur Dal": "ತೊಗರಿ",
  "Pearl Millet": "ಸಜ್ಜೆ",
  "Green Gram": "ಹೆಸರುಕಾಳು",
  Maize: "ಮೆಕ್ಕೆಜೋಳ",
  Paddy: "ಭತ್ತ",
  Chilli: "ಮೆಣಸಿನಕಾಯಿ",
  "Black Gram": "ಉದ್ದು",
  Cowpea: "ಅಲಸಂದೆ",
  Safflower: "ಕುಸುಬೆ",
  "Field Bean": "ಅವರೆ",
  "Horse Gram": "ಹುರಳಿ",
  Tomato: "ಟೊಮೇಟೊ",
  Sugarcane: "ಕಬ್ಬು",
  Potato: "ಆಲೂಗಡ್ಡೆ",
  Turmeric: "ಅರಿಶಿನ",
  Wheat: "ಗೋಧಿ",
  Soybean: "ಸೋಯಾಬೀನ್",
  Onion: "ಈರುಳ್ಳಿ",
  Sesame: "ಎಳ್ಳು",
};

const cropDetails = {
  Jowar: "Jowar is a cereal crop that can grow with relatively less water.",
  Chickpea: "Chickpea is a pulse crop commonly grown during the Rabi season.",
  Sunflower: "Sunflower is an oilseed crop.",
  Cotton: "Cotton is an important commercial fibre crop.",
  Ragi: "Ragi is a nutritious millet crop.",
  Groundnut: "Groundnut is an oilseed and food crop.",
  Maize: "Maize is used as food and animal feed.",
  Paddy: "Paddy requires sufficient water for cultivation.",
  Tomato: "Tomato is a vegetable crop.",
  Onion: "Onion is an important vegetable crop.",
};

function SoilAnalysis() {
  const [language, setLanguage] = useState("kn");

  const [formData, setFormData] = useState({
    district: "",
    soil_type: "",
    water: "",
    land_size: "",
    previous_crop: "",
    season: "",
    goal: "",
  });

  const [soilFile, setSoilFile] = useState(null);
  const [soilMessage, setSoilMessage] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [selectedCrop, setSelectedCrop] = useState(null);

  const [loading, setLoading] = useState(false);
  const [listeningField, setListeningField] = useState("");
  const [error, setError] = useState("");

  const isKannada = language === "kn";

  const speak = async (text) => {
    if (!text) return;

    if (isKannada) {
      try {
        window.speechSynthesis?.cancel();

        const response = await fetch(`${VOICE_URL}/speak`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ text }),
        });

        if (!response.ok) {
          throw new Error("Kannada voice server returned an error");
        }

        const audioBlob = await response.blob();
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);

        audio.onended = () => URL.revokeObjectURL(audioUrl);
        audio.onerror = () => URL.revokeObjectURL(audioUrl);

        await audio.play();
      } catch (err) {
        console.error("Kannada voice error:", err);
        alert(
          "Kannada voice could not play. Please check that the voice server on port 8001 is running."
        );
      }
    } else {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-IN";
      utterance.rate = 0.9;

      window.speechSynthesis.speak(utterance);
    }
  };

  const updateField = (key, value) => {
    setFormData((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const startListening = (key) => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        isKannada
          ? "ನಿಮ್ಮ ಬ್ರೌಸರ್ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು Chrome ಬಳಸಿ."
          : "Speech recognition is not supported. Please use Chrome."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = isKannada ? "kn-IN" : "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    setListeningField(key);
    setError("");

    recognition.onresult = (event) => {
      const answer = event.results[0][0].transcript;
      updateField(key, answer);
      setListeningField("");
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setListeningField("");
      setError(
        isKannada
          ? "ಧ್ವನಿಯನ್ನು ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
          : "Could not recognize your voice. Please try again."
      );
    };

    recognition.onend = () => {
      setListeningField("");
    };

    recognition.start();
  };

  const uploadSoilPhoto = async () => {
    if (!soilFile) {
      setSoilMessage(
        isKannada
          ? "ದಯವಿಟ್ಟು ಮೊದಲು ಮಣ್ಣಿನ ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ."
          : "Please select a soil photo first."
      );
      return;
    }

    const data = new FormData();
    data.append("file", soilFile);

    try {
      setSoilMessage(
        isKannada ? "ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ..." : "Uploading photo..."
      );

      const response = await fetch(`${API_URL}/soil-analysis/analyze`, {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.detail || "Soil photo upload failed");
      }

      setSoilMessage(
        isKannada
          ? "ಮಣ್ಣಿನ ಫೋಟೋ ಯಶಸ್ವಿಯಾಗಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ. ಇದು ಇನ್ನೂ pH ಅಥವಾ ಪೋಷಕಾಂಶಗಳನ್ನು ಅಳೆಯುವುದಿಲ್ಲ."
          : result.message ||
              "Soil photo received. It does not measure pH or nutrients."
      );
    } catch (err) {
      console.error(err);
      setSoilMessage(
        isKannada
          ? "ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ. ಬ್ಯಾಕೆಂಡ್ ಪರಿಶೀಲಿಸಿ."
          : "Photo upload failed. Please check the backend."
      );
    }
  };

  const getRecommendations = async () => {
    setError("");
    setRecommendations([]);
    setSelectedCrop(null);

    const missing = questions.find(
      (question) => !String(formData[question.key]).trim()
    );

    if (missing) {
      setError(
        isKannada
          ? "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ."
          : `Please answer: ${missing.en}`
      );
      return;
    }

    const landSize = Number(formData.land_size);

    if (!Number.isFinite(landSize) || landSize <= 0) {
      setError(
        isKannada
          ? "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಜಮೀನಿನ ಅಳತೆಯನ್ನು ನಮೂದಿಸಿ."
          : "Please enter a valid land size."
      );
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...formData,
        land_size: landSize,
      };

      const response = await fetch(
        `${API_URL}/crop-recommendation/recommend`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.detail || "Could not get crop recommendations"
        );
      }

      const crops = result.recommended_crops || [];

      setRecommendations(crops);

      if (crops.length === 0) {
        setError(
          isKannada
            ? "ಶಿಫಾರಸುಗಳು ಲಭ್ಯವಿಲ್ಲ."
            : "No crop recommendations were returned."
        );
        return;
      }

      const names = crops
        .map((item) =>
          isKannada
            ? cropNames[item.crop] || item.crop
            : item.crop
        )
        .join(", ");

      await speak(
        isKannada
          ? `ನಿಮ್ಮ ಜಮೀನಿಗೆ ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆಗಳು: ${names}`
          : `Your recommended crops are: ${names}`
      );
    } catch (err) {
      console.error("Recommendation error:", err);
      setError(
        isKannada
          ? "ಬೆಳೆ ಶಿಫಾರಸು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬ್ಯಾಕೆಂಡ್ ಪರಿಶೀಲಿಸಿ."
          : err.message || "Could not get crop recommendations."
      );
    } finally {
      setLoading(false);
    }
  };

  const showCropDetails = async (crop) => {
    setSelectedCrop(crop);

    const name = isKannada
      ? cropNames[crop.crop] || crop.crop
      : crop.crop;

    const details =
      cropDetails[crop.crop] ||
      "This crop is included in the preliminary crop recommendation list.";

    await speak(
      isKannada
        ? `${name}. ${details}`
        : `${crop.crop}. ${details}`
    );
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "auto",
        padding: "25px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <h1>🌱 {isKannada ? "ಬೆಳೆ ಶಿಫಾರಸು" : "Crop Recommendation"}</h1>

        <select
          value={language}
          onChange={(event) => {
            window.speechSynthesis?.cancel();
            setLanguage(event.target.value);
          }}
          style={{ padding: "10px", borderRadius: "8px" }}
        >
          <option value="kn">ಕನ್ನಡ</option>
          <option value="en">English</option>
        </select>
      </div>

      <p>
        {isKannada
          ? "ನಿಮ್ಮ ಜಮೀನಿನ ವಿವರಗಳನ್ನು ನೀಡಿ. ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ಸೂಕ್ತವಾದ ಬೆಳೆಗಳನ್ನು ಸೂಚಿಸುತ್ತೇವೆ."
          : "Answer these questions about your farm to receive crop suggestions."}
      </p>

      <hr />

      <h2>
        {isKannada ? "👨‍🌾 ರೈತರ ಪ್ರಶ್ನೆಗಳು" : "👨‍🌾 Farmer Questions"}
      </h2>

      {questions.map((question, index) => (
        <div
          key={question.key}
          style={{
            marginBottom: "24px",
            padding: "18px",
            border: "1px solid #ddd",
            borderRadius: "10px",
          }}
        >
          <h3>
            {index + 1}. {isKannada ? question.kn : question.en}
          </h3>

          <button
            type="button"
            onClick={() =>
              speak(isKannada ? question.kn : question.en)
            }
            style={buttonStyle}
          >
            🔊 {isKannada ? "ಪ್ರಶ್ನೆ ಕೇಳಿ" : "Hear Question"}
          </button>

          {question.options ? (
            <select
              value={formData[question.key]}
              onChange={(event) =>
                updateField(question.key, event.target.value)
              }
              style={inputStyle}
            >
              <option value="">
                {isKannada ? "ಆಯ್ಕೆಮಾಡಿ" : "Select an answer"}
              </option>

              {question.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {isKannada ? option.kn : option.en}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={question.key === "land_size" ? "number" : "text"}
              min={question.key === "land_size" ? "0.01" : undefined}
              step={question.key === "land_size" ? "any" : undefined}
              value={formData[question.key]}
              onChange={(event) =>
                updateField(question.key, event.target.value)
              }
              placeholder={
                isKannada
                  ? question.placeholderKn
                  : question.placeholderEn
              }
              style={inputStyle}
            />
          )}

          <button
            type="button"
            onClick={() => startListening(question.key)}
            style={{
              ...buttonStyle,
              background:
                listeningField === question.key ? "#b91c1c" : "#166534",
            }}
          >
            🎤{" "}
            {listeningField === question.key
              ? isKannada
                ? "ಕೇಳುತ್ತಿದೆ..."
                : "Listening..."
              : isKannada
                ? "ಉತ್ತರ ಮಾತನಾಡಿ"
                : "Speak Answer"}
          </button>
        </div>
      ))}

      <hr />

      <h2>
        {isKannada
          ? "📷 ಮಣ್ಣಿನ ಫೋಟೋ (ಐಚ್ಛಿಕ)"
          : "📷 Soil Photo (Optional)"}
      </h2>

      <p>
        {isKannada
          ? "ನಿಮ್ಮ ಜಮೀನಿನ ಮಣ್ಣಿನ ಫೋಟೋ ಆಯ್ಕೆಮಾಡಬಹುದು."
          : "You can optionally upload a photograph of your farm soil."}
      </p>

      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(event) => {
          setSoilFile(event.target.files?.[0] || null);
          setSoilMessage("");
        }}
      />

      <button
        type="button"
        onClick={uploadSoilPhoto}
        style={buttonStyle}
      >
        📤 {isKannada ? "ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ" : "Upload Soil Photo"}
      </button>

      {soilMessage && <p>{soilMessage}</p>}

      <p style={{ color: "#777", fontSize: "13px" }}>
        {isKannada
          ? "ಗಮನಿಸಿ: ಪ್ರಸ್ತುತ ಫೋಟೋವನ್ನು ಸ್ವೀಕರಿಸಲಾಗುತ್ತದೆ ಮಾತ್ರ. pH, NPK ಅಥವಾ ಮಣ್ಣಿನ ಪೋಷಕಾಂಶಗಳನ್ನು ಅಳೆಯಲಾಗುವುದಿಲ್ಲ."
          : "Note: The current endpoint receives the photo but does not measure soil pH, NPK or nutrients."}
      </p>

      <hr />

      <button
        type="button"
        disabled={loading}
        onClick={getRecommendations}
        style={{
          ...buttonStyle,
          background: loading ? "#888" : "#15803d",
          width: "100%",
          padding: "16px",
          fontSize: "18px",
        }}
      >
        {loading
          ? isKannada
            ? "ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತಿದೆ..."
            : "Getting recommendations..."
          : isKannada
            ? "🌾 ಬೆಳೆಗಳನ್ನು ಶಿಫಾರಸು ಮಾಡಿ"
            : "🌾 Recommend Crops"}
      </button>

      {error && (
        <p style={{ color: "red", marginTop: "15px" }}>{error}</p>
      )}

      {recommendations.length > 0 && (
        <div style={{ marginTop: "30px" }}>
          <h2>
            🌾{" "}
            {isKannada
              ? "ನಿಮ್ಮ ಜಮೀನಿಗೆ ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆಗಳು"
              : "Recommended Crops for Your Farm"}
          </h2>

          {recommendations.map((item, index) => (
            <div
              key={`${item.crop}-${index}`}
              style={{
                border: "1px solid #b7d7bd",
                borderRadius: "10px",
                padding: "18px",
                marginBottom: "15px",
                background: "#f0fdf4",
              }}
            >
              <h3>
                {index + 1}.{" "}
                {isKannada
                  ? cropNames[item.crop] || item.crop
                  : item.crop}
              </h3>

              <p>
                {isKannada ? "ಅಂಕಗಳು" : "Score"}: {item.score}
              </p>

              {item.reasons?.length > 0 && (
                <>
                  <strong>
                    {isKannada ? "ಕಾರಣಗಳು:" : "Reasons:"}
                  </strong>
                  <ul>
                    {item.reasons.map((reason, i) => (
                      <li key={i}>{reason}</li>
                    ))}
                  </ul>
                </>
              )}

              <button
                type="button"
                onClick={() => showCropDetails(item)}
                style={buttonStyle}
              >
                🔊{" "}
                {isKannada
                  ? "ಈ ಬೆಳೆಯ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ"
                  : "Learn About This Crop"}
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedCrop && (
        <div
          style={{
            background: "#ecfdf5",
            padding: "18px",
            borderRadius: "10px",
            marginTop: "15px",
          }}
        >
          <h3>
            {isKannada
              ? cropNames[selectedCrop.crop] || selectedCrop.crop
              : selectedCrop.crop}
          </h3>
          <p>
            {cropDetails[selectedCrop.crop] ||
              "This crop is included in the preliminary recommendation list."}
          </p>
        </div>
      )}
    </div>
  );
}

const buttonStyle = {
  padding: "10px 16px",
  margin: "8px 8px 8px 0",
  border: "none",
  borderRadius: "7px",
  background: "#166534",
  color: "white",
  cursor: "pointer",
};

const inputStyle = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  padding: "12px",
  marginTop: "12px",
  marginBottom: "8px",
  border: "1px solid #ccc",
  borderRadius: "7px",
};

export default SoilAnalysis;
