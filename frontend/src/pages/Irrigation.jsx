
import React, { useState } from "react";
import ModulePage from "../components/ModulePage";

const VOICE_API = "http://127.0.0.1:8001/speak";

const questions = {
  en: {
    crop: "Which crop are you growing?",
    soil: "What type of soil do you have?",
    water: "How much water is available?",
  },
  kn: {
    crop: "ನೀವು ಯಾವ ಬೆಳೆ ಬೆಳೆಯುತ್ತಿದ್ದೀರಿ?",
    soil: "ನಿಮ್ಮ ಮಣ್ಣು ಯಾವ ವಿಧದ್ದು?",
    water: "ನಿಮ್ಮ ಹೊಲದಲ್ಲಿ ನೀರಿನ ಲಭ್ಯತೆ ಹೇಗಿದೆ?",
  },
};

const options = {
  crop: [
    { en: "Paddy", kn: "ಭತ್ತ" },
    { en: "Ragi", kn: "ರಾಗಿ" },
    { en: "Jowar", kn: "ಜೋಳ" },
    { en: "Maize", kn: "ಮೆಕ್ಕೆಜೋಳ" },
    { en: "Wheat", kn: "ಗೋಧಿ" },
    { en: "Sugarcane", kn: "ಕಬ್ಬು" },
    { en: "Groundnut", kn: "ಶೇಂಗಾ" },
    { en: "Sunflower", kn: "ಸೂರ್ಯಕಾಂತಿ" },
    { en: "Chickpea", kn: "ಕಡಲೆ" },
    { en: "Cotton", kn: "ಹತ್ತಿ" },
  ],
  soil: [
    { en: "Red Soil", kn: "ಕೆಂಪು ಮಣ್ಣು" },
    { en: "Black Soil", kn: "ಕಪ್ಪು ಮಣ್ಣು" },
    { en: "Sandy Soil", kn: "ಮರಳು ಮಣ್ಣು" },
    { en: "Clay Soil", kn: "ಜೇಡಿ ಮಣ್ಣು" },
    { en: "Loamy Soil", kn: "ಲೋಮಿ ಮಣ್ಣು" },
  ],
  water: [
    { en: "Low", kn: "ಕಡಿಮೆ" },
    { en: "Medium", kn: "ಮಧ್ಯಮ" },
    { en: "High", kn: "ಹೆಚ್ಚು" },
  ],
};

const kannadaAliases = {
  crop: {
    "ಭತ್ತ": "Paddy",
    "ಭತ್ತದ ಬೆಳೆ": "Paddy",
    "ರಾಗಿ": "Ragi",
    "ಜೋಳ": "Jowar",
    "ಮೆಕ್ಕೆಜೋಳ": "Maize",
    "ಗೋಧಿ": "Wheat",
    "ಕಬ್ಬು": "Sugarcane",
    "ಶೇಂಗಾ": "Groundnut",
    "ಸೂರ್ಯಕಾಂತಿ": "Sunflower",
    "ಕಡಲೆ": "Chickpea",
    "ಹತ್ತಿ": "Cotton",
  },
  soil: {
    "ಕೆಂಪು ಮಣ್ಣು": "Red Soil",
    "ಕೆಂಪು": "Red Soil",
    "ಕಪ್ಪು ಮಣ್ಣು": "Black Soil",
    "ಕಪ್ಪು": "Black Soil",
    "ಮರಳು ಮಣ್ಣು": "Sandy Soil",
    "ಮರಳು": "Sandy Soil",
    "ಜೇಡಿ ಮಣ್ಣು": "Clay Soil",
    "ಜೇಡಿ": "Clay Soil",
    "ಲೋಮಿ ಮಣ್ಣು": "Loamy Soil",
  },
  water: {
    "ಕಡಿಮೆ": "Low",
    "ಮಧ್ಯಮ": "Medium",
    "ಹೆಚ್ಚು": "High",
  },
};

function normalize(text) {
  return text.toLowerCase().trim().replace(/[.,!?]/g, "");
}

function identifyAnswer(type, transcript, language) {
  const spoken = normalize(transcript);

  if (language === "kn") {
    const aliases = kannadaAliases[type];

    for (const [phrase, value] of Object.entries(aliases)) {
      if (spoken.includes(normalize(phrase))) return value;
    }
  }

  for (const option of options[type]) {
    const name = normalize(option.en);

    if (spoken.includes(name)) return option.en;
  }

  // Handle common English voice variations.
  if (type === "water") {
    if (spoken.includes("little") || spoken.includes("less")) return "Low";
    if (spoken.includes("moderate")) return "Medium";
    if (spoken.includes("plenty") || spoken.includes("enough")) return "High";
  }

  if (type === "soil") {
    if (spoken.includes("red")) return "Red Soil";
    if (spoken.includes("black")) return "Black Soil";
    if (spoken.includes("sand")) return "Sandy Soil";
    if (spoken.includes("clay")) return "Clay Soil";
    if (spoken.includes("loam")) return "Loamy Soil";
  }

  return null;
}

function getAdvice(crop, soil, water, language) {
  const isKannada = language === "kn";

  let cropAdvice = "";
  let soilAdvice = "";
  let waterAdvice = "";
  let method = "";

  if (crop === "Paddy") {
    cropAdvice = isKannada
      ? "ಭತ್ತದ ಬೆಳೆಗೆ ಬೆಳವಣಿಗೆಯ ಹಂತಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಸೂಕ್ತ ತೇವಾಂಶವನ್ನು ಕಾಪಾಡಿ. ಅನಗತ್ಯವಾಗಿ ನಿರಂತರವಾಗಿ ನೀರು ನಿಲ್ಲಿಸಬೇಡಿ."
      : "Maintain suitable field moisture according to the paddy growth stage. Avoid unnecessary continuous flooding.";
    method = isKannada
      ? "ನಿಯಂತ್ರಿತ ನೀರಾವರಿ ವಿಧಾನ"
      : "Controlled irrigation";
  } else if (crop === "Sugarcane") {
    cropAdvice = isKannada
      ? "ಕಬ್ಬಿನ ಬೆಳವಣಿಗೆಗೆ ಅನುಗುಣವಾಗಿ ಮಣ್ಣಿನ ತೇವಾಂಶ ಕಾಪಾಡಿ. ನೀರು ಉಳಿಸಲು ಹನಿ ನೀರಾವರಿಯನ್ನು ಪರಿಗಣಿಸಿ."
      : "Maintain soil moisture according to sugarcane growth. Consider drip irrigation to save water.";
    method = isKannada ? "ಹನಿ ನೀರಾವರಿ" : "Drip irrigation";
  } else if (crop === "Groundnut" || crop === "Chickpea") {
    cropAdvice = isKannada
      ? "ಶೇಂಗಾ ಮತ್ತು ಕಡಲೆ ಬೆಳೆಗಳಲ್ಲಿ ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ. ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ನೀರು ಕೊಡಿ."
      : "Avoid waterlogging in groundnut and chickpea. Irrigate only when needed.";
    method = isKannada ? "ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕ ನೀರಾವರಿ" : "Need-based irrigation";
  } else {
    cropAdvice = isKannada
      ? "ಬೆಳೆಯ ಬೆಳವಣಿಗೆಯ ಹಂತ ಮತ್ತು ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಗಮನಿಸಿ ನೀರು ಕೊಡಿ."
      : "Irrigate according to the crop growth stage and soil moisture.";
    method = isKannada
      ? "ಹನಿ ಅಥವಾ ತುಂತುರು ನೀರಾವರಿ"
      : "Drip or sprinkler irrigation";
  }

  if (soil === "Sandy Soil") {
    soilAdvice = isKannada
      ? "ಮರಳು ಮಣ್ಣಿನಲ್ಲಿ ನೀರು ಬೇಗನೆ ಹರಿದುಹೋಗುತ್ತದೆ. ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ."
      : "Sandy soil drains water quickly. Check soil moisture regularly.";
  } else if (soil === "Clay Soil" || soil === "Black Soil") {
    soilAdvice = isKannada
      ? "ಈ ಮಣ್ಣು ನೀರನ್ನು ಹೆಚ್ಚು ಕಾಲ ಹಿಡಿದಿಡಬಹುದು. ಅತಿಯಾದ ನೀರಾವರಿ ಮತ್ತು ನೀರು ನಿಲ್ಲುವುದನ್ನು ತಪ್ಪಿಸಿ."
      : "This soil may retain water longer. Avoid over-irrigation and waterlogging.";
  } else {
    soilAdvice = isKannada
      ? "ನೀರಾವರಿ ಮಾಡುವ ಮೊದಲು ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಪರಿಶೀಲಿಸಿ."
      : "Check soil moisture before irrigation.";
  }

  if (water === "Low") {
    waterAdvice = isKannada
      ? "ನೀರಿನ ಲಭ್ಯತೆ ಕಡಿಮೆ ಇದೆ. ನೀರನ್ನು ಮಿತವಾಗಿ ಬಳಸಿ ಮತ್ತು ಹನಿ ನೀರಾವರಿಯನ್ನು ಪರಿಗಣಿಸಿ."
      : "Water availability is low. Use water carefully and consider drip irrigation.";
  } else if (water === "Medium") {
    waterAdvice = isKannada
      ? "ನೀರನ್ನು ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ ಬಳಸಿ. ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಗಮನಿಸಿ."
      : "Use water according to crop needs and monitor soil moisture.";
  } else {
    waterAdvice = isKannada
      ? "ನೀರು ಲಭ್ಯವಿದ್ದರೂ ಅಗತ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು ನೀರು ಕೊಡಬೇಡಿ."
      : "Even when water is available, avoid giving more water than needed.";
  }

  const warning = isKannada
    ? "ಇವು ಸಾಮಾನ್ಯ ಸಲಹೆಗಳು ಮಾತ್ರ. ಮಳೆ, ಹವಾಮಾನ, ಬೆಳೆ ಬೆಳವಣಿಗೆಯ ಹಂತ ಮತ್ತು ಹೊಲದ ಪರಿಸ್ಥಿತಿಯನ್ನು ಗಮನಿಸಿ ನೀರಾವರಿ ನಿರ್ಧರಿಸಿ."
    : "These are general suggestions. Consider rainfall, weather, crop growth stage and field conditions before deciding irrigation.";

  return { cropAdvice, soilAdvice, waterAdvice, method, warning };
}

export default function Irrigation() {
  const [language, setLanguage] = useState("en");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    crop: "",
    soil: "",
    water: "",
  });
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const steps = ["crop", "soil", "water"];

  function speakEnglish(text) {
    return new Promise((resolve) => {
      if (!("speechSynthesis" in window)) {
        setMessage("English speech is not supported by this browser.");
        resolve();
        return;
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-IN";
      utterance.rate = 0.9;
      utterance.onend = resolve;
      utterance.onerror = resolve;

      window.speechSynthesis.speak(utterance);
    });
  }

  async function speakKannada(text) {
    try {
      const response = await fetch(VOICE_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error("Kannada voice server is not responding.");
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);

      await new Promise((resolve, reject) => {
        audio.onended = resolve;
        audio.onerror = reject;
        audio.play().catch(reject);
      });

      URL.revokeObjectURL(audioUrl);
    } catch (error) {
      setMessage("Kannada voice server error. Please check that it is running.");
      console.error(error);
    }
  }

  async function speak(text) {
    if (language === "kn") {
      await speakKannada(text);
    } else {
      await speakEnglish(text);
    }
  }

  function stopVoice() {
    window.speechSynthesis?.cancel();
    setListening(false);
  }

  async function askCurrentQuestion() {
    const type = steps[step];
    if (!type) return;

    setMessage("");
    await speak(questions[language][type]);
  }

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessage(
        "Voice recognition is not supported. Please use Chrome or Edge, or select your answer manually."
      );
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language === "kn" ? "kn-IN" : "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 5;

    setListening(true);
    setMessage(
      language === "kn"
        ? "ದಯವಿಟ್ಟು ಮಾತನಾಡಿ..."
        : "Listening... Please speak."
    );

    recognition.onresult = async (event) => {
      setListening(false);

      let answer = null;

      for (const item of event.results[0]) {
        answer = identifyAnswer(
          steps[step],
          item.transcript,
          language
        );
        if (answer) break;
      }

      if (answer) {
        await saveAnswer(answer);
      } else {
        setMessage(
          language === "kn"
            ? "ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೆಳಗಿನ ಪಟ್ಟಿಯಿಂದ ಆಯ್ಕೆಮಾಡಿ."
            : "Could not understand your answer. Try again or select an option manually."
        );
      }
    };

    recognition.onerror = (event) => {
      setListening(false);

      const errors = {
        "not-allowed": "Please allow microphone access.",
        "no-speech": "No speech detected. Please try again.",
        "audio-capture": "No microphone was detected.",
        network: "Voice recognition network error. Try again.",
      };

      setMessage(
        errors[event.error] ||
          "Voice recognition failed. Please try again or select manually."
      );
    };

    recognition.onend = () => setListening(false);

    try {
      recognition.start();
    } catch (error) {
      setListening(false);
      setMessage("Could not start the microphone. Please try again.");
    }
  }

  async function saveAnswer(answer) {
    const type = steps[step];
    const updated = { ...answers, [type]: answer };

    setAnswers(updated);

    const display = options[type].find(
      (item) => item.en === answer
    );

    const answerText =
      language === "kn" ? display?.kn || answer : answer;

    setMessage(
      language === "kn"
        ? `ನಿಮ್ಮ ಉತ್ತರ: ${answerText}`
        : `Your answer: ${answerText}`
    );

    if (step < 2) {
      setStep(step + 1);
      await speak(
        questions[language][steps[step + 1]]
      );
    } else {
      const advice = getAdvice(
        updated.crop,
        updated.soil,
        updated.water,
        language
      );

      setResult(advice);

      const spokenReport =
        language === "kn"
          ? `ನಿಮ್ಮ ಬೆಳೆ ${options.crop.find(x => x.en === updated.crop)?.kn}. ನಿಮ್ಮ ಮಣ್ಣು ${options.soil.find(x => x.en === updated.soil)?.kn}. ನೀರಿನ ಲಭ್ಯತೆ ${options.water.find(x => x.en === updated.water)?.kn}. ${advice.cropAdvice} ${advice.soilAdvice} ${advice.waterAdvice}`
          : `Your crop is ${updated.crop}. Your soil is ${updated.soil}. Water availability is ${updated.water}. ${advice.cropAdvice} ${advice.soilAdvice} ${advice.waterAdvice}`;

      setMessage(
        language === "kn"
          ? "ನಿಮ್ಮ ನೀರಾವರಿ ಸಲಹೆ ಸಿದ್ಧವಾಗಿದೆ."
          : "Your irrigation recommendation is ready."
      );

      await speak(spokenReport);
    }
  }

  async function chooseManually(answer) {
    await saveAnswer(answer);
  }

  function resetForm() {
    stopVoice();
    setAnswers({ crop: "", soil: "", water: "" });
    setStep(0);
    setResult(null);
    setMessage("");
  }

  async function changeLanguage(nextLanguage) {
    stopVoice();
    setLanguage(nextLanguage);
    setMessage("");
    setResult(null);
    setAnswers({ crop: "", soil: "", water: "" });
    setStep(0);

    const firstQuestion = questions[nextLanguage].crop;

    if (nextLanguage === "kn") {
      await speakKannada(firstQuestion);
    } else {
      await speakEnglish(firstQuestion);
    }
  }

  const currentType = steps[step];

  return (
    <ModulePage
      title="Smart Irrigation"
      description="Get irrigation guidance by speaking in Kannada or English."
    >
      <div style={styles.container}>
        <h2>Choose Language / ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ</h2>

        <div style={styles.row}>
          <button
            style={{
              ...styles.languageButton,
              background: language === "en" ? "#166534" : "#e5e7eb",
              color: language === "en" ? "white" : "#111827",
            }}
            onClick={() => changeLanguage("en")}
          >
            English
          </button>

          <button
            style={{
              ...styles.languageButton,
              background: language === "kn" ? "#166534" : "#e5e7eb",
              color: language === "kn" ? "white" : "#111827",
            }}
            onClick={() => changeLanguage("kn")}
          >
            ಕನ್ನಡ
          </button>
        </div>

        {!result && (
          <>
            <h3>
              {language === "kn"
                ? `ಪ್ರಶ್ನೆ ${step + 1} / 3`
                : `Question ${step + 1} / 3`}
            </h3>

            <div style={styles.question}>
              {questions[language][currentType]}
            </div>

            <button
              style={styles.primaryButton}
              onClick={askCurrentQuestion}
              disabled={busy}
            >
              🔊 {language === "kn" ? "ಪ್ರಶ್ನೆ ಕೇಳಿ" : "Hear Question"}
            </button>

            <button
              style={{
                ...styles.voiceButton,
                opacity: listening ? 0.7 : 1,
              }}
              onClick={startListening}
              disabled={listening}
            >
              {listening
                ? "🎙️ Listening..."
                : language === "kn"
                ? "🎤 ಮಾತನಾಡಿ"
                : "🎤 Speak Answer"}
            </button>

            <p style={styles.or}>
              {language === "kn"
                ? "ಅಥವಾ ಕೆಳಗಿನಿಂದ ಆಯ್ಕೆಮಾಡಿ"
                : "Or select your answer below"}
            </p>

            <div style={styles.options}>
              {options[currentType].map((item) => (
                <button
                  key={item.en}
                  style={styles.optionButton}
                  onClick={() => chooseManually(item.en)}
                  disabled={listening}
                >
                  {language === "kn" ? item.kn : item.en}
                </button>
              ))}
            </div>

            <button style={styles.resetButton} onClick={resetForm}>
              {language === "kn" ? "ಮರುಹೊಂದಿಸಿ" : "Start Again"}
            </button>
          </>
        )}

        {message && (
          <p style={styles.message} role="status">
            {message}
          </p>
        )}

        {result && (
          <div style={styles.result}>
            <h2>
              {language === "kn"
                ? "ನಿಮ್ಮ ನೀರಾವರಿ ಸಲಹೆ"
                : "Your Irrigation Advice"}
            </h2>

            <h3>{language === "kn" ? "ಬೆಳೆ ಸಲಹೆ" : "Crop Guidance"}</h3>
            <p>{result.cropAdvice}</p>

            <h3>{language === "kn" ? "ಮಣ್ಣಿನ ಸಲಹೆ" : "Soil Guidance"}</h3>
            <p>{result.soilAdvice}</p>

            <h3>{language === "kn" ? "ನೀರಿನ ಸಲಹೆ" : "Water Guidance"}</h3>
            <p>{result.waterAdvice}</p>

            <h3>
              {language === "kn"
                ? "ಸೂಕ್ತ ನೀರಾವರಿ ವಿಧಾನ"
                : "Suggested Irrigation Method"}
            </h3>
            <p>{result.method}</p>

            <div style={styles.warning}>
              <strong>
                {language === "kn" ? "ಮುಖ್ಯ ಸೂಚನೆ: " : "Important: "}
              </strong>
              {result.warning}
            </div>

            <button
              style={styles.primaryButton}
              onClick={() => speak(
                language === "kn"
                  ? `${result.cropAdvice} ${result.soilAdvice} ${result.waterAdvice} ${result.warning}`
                  : `${result.cropAdvice} ${result.soilAdvice} ${result.waterAdvice} ${result.warning}`
              )}
            >
              🔊 {language === "kn" ? "ಮತ್ತೆ ಕೇಳಿ" : "Listen Again"}
            </button>

            <button style={styles.resetButton} onClick={resetForm}>
              {language === "kn"
                ? "ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ"
                : "Start New Recommendation"}
            </button>
          </div>
        )}
      </div>
    </ModulePage>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "20px auto",
    padding: "20px",
    background: "#f8fafc",
    borderRadius: "14px",
    color: "#1f2937",
  },
  row: {
    display: "flex",
    gap: "12px",
    marginBottom: "25px",
  },
  languageButton: {
    flex: 1,
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  question: {
    padding: "18px",
    background: "#dcfce7",
    borderRadius: "10px",
    fontSize: "19px",
    fontWeight: "bold",
    marginBottom: "15px",
  },
  primaryButton: {
    width: "100%",
    padding: "13px",
    background: "#166534",
    color: "white",
    border: "none",
    borderRadius: "8px",
    marginBottom: "12px",
    cursor: "pointer",
  },
  voiceButton: {
    width: "100%",
    padding: "15px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "17px",
    cursor: "pointer",
  },
  or: {
    textAlign: "center",
    margin: "18px 0",
  },
  options: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
    gap: "10px",
  },
  optionButton: {
    padding: "12px",
    background: "white",
    border: "1px solid #9ca3af",
    borderRadius: "8px",
    cursor: "pointer",
  },
  resetButton: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    background: "#e5e7eb",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  message: {
    marginTop: "18px",
    padding: "12px",
    background: "#dbeafe",
    borderRadius: "8px",
  },
  result: {
    marginTop: "25px",
    padding: "18px",
    background: "white",
    borderRadius: "10px",
    lineHeight: 1.7,
  },
  warning: {
    padding: "12px",
    background: "#fef3c7",
    borderRadius: "8px",
    marginTop: "15px",
    marginBottom: "15px",
  },
};
