
import React from "react";

import {
  Camera,
  CloudSun,
  CalendarDays,
  Droplets,
  TrendingUp,
  Landmark,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

// 1. FARMER SERVICES

const features = [
  {
    title: "Soil Analysis",
    kn: "ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆ",
    description: "Upload a soil photograph for visual assessment.",
    knDescription: "ಮಣ್ಣಿನ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ವಿಶ್ಲೇಷಣೆ ಪಡೆಯಿರಿ.",
    icon: Camera,
    path: "/soil-analysis",
  },

  {
    title: "Weather Forecast",
    kn: "ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ",
    description: "Check temperature, rainfall and weather-based farming advice.",
    knDescription: "ತಾಪಮಾನ, ಮಳೆ ಮತ್ತು ಹವಾಮಾನ ಆಧಾರಿತ ಕೃಷಿ ಸಲಹೆ ಪಡೆಯಿರಿ.",
    icon: CloudSun,
    path: "/weather",
  },

  {
    title: "Crop Calendar",
    kn: "ಬೆಳೆ ಕ್ಯಾಲೆಂಡರ್",
    description: "Explore seasonal crop information.",
    knDescription: "ಋತುಮಾನಕ್ಕೆ ಅನುಗುಣವಾದ ಬೆಳೆ ಮಾಹಿತಿಯನ್ನು ತಿಳಿಯಿರಿ.",
    icon: CalendarDays,
    path: "/crop-calendar",
  },

  {
    title: "Smart Irrigation",
    kn: "ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ",
    description: "Explore irrigation guidance for your crops.",
    knDescription: "ನಿಮ್ಮ ಬೆಳೆಗಳಿಗೆ ಸೂಕ್ತವಾದ ನೀರಾವರಿ ಸಲಹೆ ಪಡೆಯಿರಿ.",
    icon: Droplets,
    path: "/irrigation",
  },

  {
    title: "Market Prices",
    kn: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು",
    description: "Explore agricultural market information.",
    knDescription: "ಕೃಷಿ ಉತ್ಪನ್ನಗಳ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ತಿಳಿಯಿರಿ.",
    icon: TrendingUp,
    path: "/market-prices",
  },

  {
    title: "Government Schemes",
    kn: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
    description: "Explore farmer welfare schemes.",
    knDescription: "ರೈತರ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
    icon: Landmark,
    path: "/government-schemes",
  },
];

// 2. DASHBOARD COMPONENT

function Dashboard() {
  const navigate = useNavigate();

  const { language, changeLanguage } = useLanguage();

  const isKannada = language === "kn";

  return (
    <div style={styles.container}>
      <div style={styles.topBar}>
        <div>
          <h1 style={styles.title}>
            {isKannada
              ? "ಸ್ಮಾರ್ಟ್ ಕೃಷಿಗೆ ಸ್ವಾಗತ 🌱"
              : "Welcome to SmartKrishi 🌱"}
          </h1>

          <p style={styles.subtitle}>
            {isKannada
              ? "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ, ಉತ್ತಮ ಭವಿಷ್ಯ"
              : "Smart Farming, Better Future"}
          </p>
        </div>

        <select
          value={language}
          onChange={(e) => changeLanguage(e.target.value)}
          style={styles.languageSelect}
          aria-label="Select language"
        >
          <option value="en">English</option>
          <option value="kn">ಕನ್ನಡ</option>
        </select>
      </div>

      <h2 style={styles.heading}>
        {isKannada ? "ರೈತ ಸೇವೆಗಳು" : "Farmer Services"}
      </h2>

      <div style={styles.grid}>
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.path}
              onClick={() => navigate(feature.path)}
              style={styles.card}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" ||
                  event.key === " "
                ) {
                  event.preventDefault();
                  navigate(feature.path);
                }
              }}
            >
              <Icon size={32} color="#15803d" />

              <h3 style={styles.cardTitle}>
                {isKannada ? feature.kn : feature.title}
              </h3>

              <p style={styles.description}>
                {isKannada
                  ? feature.knDescription
                  : feature.description}
              </p>

              <button
                type="button"
                style={styles.button}
                onClick={(event) => {
                  event.stopPropagation();
                  navigate(feature.path);
                }}
              >
                {isKannada ? "ತೆರೆಯಿರಿ" : "Open Module"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 3. DASHBOARD STYLES

const styles = {
  container: {
    padding: "25px",
  },

  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
  },

  title: {
    color: "#14532d",
    marginBottom: "8px",
  },

  subtitle: {
    color: "#64748b",
  },

  languageSelect: {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    background: "white",
    fontSize: "15px",
    cursor: "pointer",
  },

  heading: {
    marginTop: "30px",
    color: "#14532d",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },

  card: {
    background: "white",
    padding: "22px",
    borderRadius: "12px",
    border: "1px solid #d1d5db",
    cursor: "pointer",
    transition: "0.2s",
  },

  cardTitle: {
    color: "#14532d",
    marginTop: "15px",
  },

  description: {
    color: "#64748b",
    minHeight: "45px",
    lineHeight: "1.5",
  },

  button: {
    background: "#15803d",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Dashboard;
