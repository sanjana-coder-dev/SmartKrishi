
import React, { useState } from "react";
import ModulePage from "../components/ModulePage";
import { useLanguage } from "../context/LanguageContext";
import {
  Sprout,
  CalendarDays,
  Flower2,
  Wheat,
  Clock,
  CheckCircle2,
  Leaf
} from "lucide-react";
import "./CropCalendar.css";

const cropData = {
  Kharif: [
    {
      name: "Rice",
      kn: "ಭತ್ತ",
      sowing: "June – July",
      sowingKn: "ಜೂನ್ – ಜುಲೈ",
      growing: "July – September",
      growingKn: "ಜುಲೈ – ಸೆಪ್ಟೆಂಬರ್",
      harvesting: "October – November",
      harvestingKn: "ಅಕ್ಟೋಬರ್ – ನವೆಂಬರ್",
      stages: ["ಭೂಮಿ ಸಿದ್ಧತೆ", "ಬಿತ್ತನೆ / ನಾಟಿ", "ಕವಲು ಬೆಳವಣಿಗೆ", "ಹೂ ಬಿಡುವ ಹಂತ", "ಕೊಯ್ಲು"]
    },
    {
      name: "Maize",
      kn: "ಮೆಕ್ಕೆಜೋಳ",
      sowing: "June – July",
      sowingKn: "ಜೂನ್ – ಜುಲೈ",
      growing: "July – September",
      growingKn: "ಜುಲೈ – ಸೆಪ್ಟೆಂಬರ್",
      harvesting: "September – October",
      harvestingKn: "ಸೆಪ್ಟೆಂಬರ್ – ಅಕ್ಟೋಬರ್",
      stages: ["ಭೂಮಿ ಸಿದ್ಧತೆ", "ಬಿತ್ತನೆ", "ಸಸ್ಯ ಬೆಳವಣಿಗೆ", "ಹೂ ಬಿಡುವ ಹಂತ", "ಕೊಯ್ಲು"]
    },
    {
      name: "Jowar",
      kn: "ಜೋಳ",
      sowing: "June – July",
      sowingKn: "ಜೂನ್ – ಜುಲೈ",
      growing: "July – September",
      growingKn: "ಜುಲೈ – ಸೆಪ್ಟೆಂಬರ್",
      harvesting: "October – November",
      harvestingKn: "ಅಕ್ಟೋಬರ್ – ನವೆಂಬರ್",
      stages: ["ಭೂಮಿ ಸಿದ್ಧತೆ", "ಬಿತ್ತನೆ", "ಸಸ್ಯ ಬೆಳವಣಿಗೆ", "ಕಾಳು ತುಂಬುವ ಹಂತ", "ಕೊಯ್ಲು"]
    }
  ],
  Rabi: [
    {
      name: "Wheat",
      kn: "ಗೋಧಿ",
      sowing: "October – November",
      sowingKn: "ಅಕ್ಟೋಬರ್ – ನವೆಂಬರ್",
      growing: "December – January",
      growingKn: "ಡಿಸೆಂಬರ್ – ಜನವರಿ",
      harvesting: "February – March",
      harvestingKn: "ಫೆಬ್ರವರಿ – ಮಾರ್ಚ್",
      stages: ["ಭೂಮಿ ಸಿದ್ಧತೆ", "ಬಿತ್ತನೆ", "ಕವಲು ಬೆಳವಣಿಗೆ", "ಕಾಳು ಬೆಳವಣಿಗೆ", "ಕೊಯ್ಲು"]
    },
    {
      name: "Chickpea",
      kn: "ಕಡಲೆ",
      sowing: "October – November",
      sowingKn: "ಅಕ್ಟೋಬರ್ – ನವೆಂಬರ್",
      growing: "December – January",
      growingKn: "ಡಿಸೆಂಬರ್ – ಜನವರಿ",
      harvesting: "February – March",
      harvestingKn: "ಫೆಬ್ರವರಿ – ಮಾರ್ಚ್",
      stages: ["ಭೂಮಿ ಸಿದ್ಧತೆ", "ಬಿತ್ತನೆ", "ರೆಂಬೆ ಬೆಳವಣಿಗೆ", "ಹೂ ಬಿಡುವ ಹಂತ", "ಕೊಯ್ಲು"]
    },
    {
      name: "Sunflower",
      kn: "ಸೂರ್ಯಕಾಂತಿ",
      sowing: "October – November",
      sowingKn: "ಅಕ್ಟೋಬರ್ – ನವೆಂಬರ್",
      growing: "December – January",
      growingKn: "ಡಿಸೆಂಬರ್ – ಜನವರಿ",
      harvesting: "February – March",
      harvestingKn: "ಫೆಬ್ರವರಿ – ಮಾರ್ಚ್",
      stages: ["ಭೂಮಿ ಸಿದ್ಧತೆ", "ಬಿತ್ತನೆ", "ಸಸ್ಯ ಬೆಳವಣಿಗೆ", "ಹೂ ಬಿಡುವ ಹಂತ", "ಕೊಯ್ಲು"]
    }
  ],
  Zaid: [
    {
      name: "Green Gram",
      kn: "ಹೆಸರುಕಾಳು",
      sowing: "March – April",
      sowingKn: "ಮಾರ್ಚ್ – ಏಪ್ರಿಲ್",
      growing: "April – May",
      growingKn: "ಏಪ್ರಿಲ್ – ಮೇ",
      harvesting: "May – June",
      harvestingKn: "ಮೇ – ಜೂನ್",
      stages: ["ಭೂಮಿ ಸಿದ್ಧತೆ", "ಬಿತ್ತನೆ", "ಸಸ್ಯ ಬೆಳವಣಿಗೆ", "ಹೂ ಬಿಡುವ ಹಂತ", "ಕೊಯ್ಲು"]
    },
    {
      name: "Watermelon",
      kn: "ಕಲ್ಲಂಗಡಿ",
      sowing: "February – March",
      sowingKn: "ಫೆಬ್ರವರಿ – ಮಾರ್ಚ್",
      growing: "March – April",
      growingKn: "ಮಾರ್ಚ್ – ಏಪ್ರಿಲ್",
      harvesting: "April – May",
      harvestingKn: "ಏಪ್ರಿಲ್ – ಮೇ",
      stages: ["ಭೂಮಿ ಸಿದ್ಧತೆ", "ಬಿತ್ತನೆ", "ಬಳ್ಳಿ ಬೆಳವಣಿಗೆ", "ಹಣ್ಣಿನ ಬೆಳವಣಿಗೆ", "ಕೊಯ್ಲು"]
    }
  ]
};

const seasonInfo = {
  Kharif: {
    kn: "ಮುಂಗಾರು",
    period: "June – October",
    periodKn: "ಜೂನ್ – ಅಕ್ಟೋಬರ್",
    detail: "Monsoon season",
    detailKn: "ಮುಂಗಾರು ಹಂಗಾಮು",
    icon: "rain"
  },
  Rabi: {
    kn: "ಹಿಂಗಾರು",
    period: "October – March",
    periodKn: "ಅಕ್ಟೋಬರ್ – ಮಾರ್ಚ್",
    detail: "Winter season",
    detailKn: "ಹಿಂಗಾರು ಹಂಗಾಮು",
    icon: "winter"
  },
  Zaid: {
    kn: "ಬೇಸಿಗೆ",
    period: "March – June",
    periodKn: "ಮಾರ್ಚ್ – ಜೂನ್",
    detail: "Summer season",
    detailKn: "ಬೇಸಿಗೆ ಹಂಗಾಮು",
    icon: "summer"
  }
};

const englishStages = [
  "Land preparation",
  "Sowing / Transplanting",
  "Vegetative growth",
  "Flowering / Grain development",
  "Harvesting"
];

export default function CropCalendar() {
  const { language } = useLanguage();
  const kn = language === "kn";

  const [selectedSeason, setSelectedSeason] = useState("Kharif");
  const [selectedCrop, setSelectedCrop] = useState("Rice");

  const crops = cropData[selectedSeason];

  const activeCrop =
    crops.find((crop) => crop.name === selectedCrop) || crops[0];

  const handleSeasonChange = (season) => {
    setSelectedSeason(season);
    setSelectedCrop(cropData[season][0].name);
  };

  const growthDetails = [
    {
      title: kn ? "ಬಿತ್ತನೆ ಸಮಯ" : "Sowing Period",
      value: kn ? activeCrop.sowingKn : activeCrop.sowing,
      icon: Sprout
    },
    {
      title: kn ? "ಬೆಳವಣಿಗೆ ಅವಧಿ" : "Growing Period",
      value: kn ? activeCrop.growingKn : activeCrop.growing,
      icon: Flower2
    },
    {
      title: kn ? "ಕೊಯ್ಲು ಸಮಯ" : "Harvesting Period",
      value: kn ? activeCrop.harvestingKn : activeCrop.harvesting,
      icon: Wheat
    }
  ];

  return (
    <ModulePage
      title={kn ? "ಬೆಳೆ ಕ್ಯಾಲೆಂಡರ್" : "Crop Calendar"}
      description={
        kn
          ? "ಕರ್ನಾಟಕದ ರೈತರಿಗಾಗಿ ಹಂಗಾಮುವಾರು ಬೆಳೆ ಯೋಜನೆ."
          : "Season-wise crop planning for Karnataka."
      }
    >
      <div className="crop-calendar-page">

        {/* Hero */}
        <div className="crop-hero">
          <div>
            <span className="crop-hero-tag">
              <CalendarDays size={15} />
              {kn ? "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಯೋಜನೆ" : "SMART FARMING PLANNER"}
            </span>

            <h2>
              {kn ? "ನಿಮ್ಮ ಕೃಷಿ ಚಟುವಟಿಕೆಗಳನ್ನು ಯೋಜಿಸಿ" : "Plan Your Farming Activities"}
            </h2>

            <p>
              {kn
                ? "ಸರಿಯಾದ ಸಮಯದಲ್ಲಿ ಬಿತ್ತನೆ, ಬೆಳೆ ಬೆಳವಣಿಗೆ ಮತ್ತು ಕೊಯ್ಲಿನ ಮಾಹಿತಿಯನ್ನು ತಿಳಿಯಿರಿ."
                : "Track sowing, crop growth and harvesting periods for different seasons."}
            </p>
          </div>

          <div className="crop-hero-icon">
            <Sprout size={75} strokeWidth={1.3} />
          </div>
        </div>

        {/* Seasons */}
        <section className="crop-section">
          <div className="crop-heading">
            <div>
              <span>{kn ? "ಹಂಗಾಮುವಾರು ಯೋಜನೆ" : "SEASONAL PLANNING"}</span>
              <h2>{kn ? "ಕೃಷಿ ಹಂಗಾಮುಗಳು" : "Agricultural Seasons"}</h2>
            </div>
            <CalendarDays size={27} />
          </div>

          <div className="crop-season-grid">
            {Object.entries(seasonInfo).map(([key, season]) => (
              <button
                type="button"
                key={key}
                className={`crop-season-card ${
                  selectedSeason === key ? "active" : ""
                }`}
                onClick={() => handleSeasonChange(key)}
              >
                <div className="crop-season-icon">
                  {key === "Kharif" && <Sprout size={25} />}
                  {key === "Rabi" && <Leaf size={25} />}
                  {key === "Zaid" && <Wheat size={25} />}
                </div>

                <h3>{kn ? season.kn : key}</h3>
                <strong>{kn ? season.periodKn : season.period}</strong>
                <p>{kn ? season.detailKn : season.detail}</p>

                {selectedSeason === key && (
                  <span className="crop-selected">
                    <CheckCircle2 size={17} />
                    {kn ? "ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ" : "Selected"}
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Crop selection */}
        <section className="crop-section">
          <div className="crop-heading">
            <div>
              <span>{kn ? "ಬೆಳೆ ಆಯ್ಕೆ" : "CHOOSE YOUR CROP"}</span>
              <h2>{kn ? "ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ" : "Select a Crop"}</h2>
            </div>
            <Sprout size={27} />
          </div>

          <div className="crop-choice-grid">
            {crops.map((crop) => (
              <button
                type="button"
                key={crop.name}
                className={`crop-choice-card ${
                  selectedCrop === crop.name ? "active" : ""
                }`}
                onClick={() => setSelectedCrop(crop.name)}
              >
                <Sprout size={22} />
                <span>{kn ? crop.kn : crop.name}</span>
                {selectedCrop === crop.name && (
                  <CheckCircle2 size={18} />
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Selected crop */}
        <section className="crop-section">
          <div className="crop-heading">
            <div>
              <span>{kn ? "ಬೆಳೆ ವಿವರಗಳು" : "CROP INFORMATION"}</span>
              <h2>
                {kn
                  ? `${activeCrop.kn} – ಬೆಳವಣಿಗೆ ಕ್ಯಾಲೆಂಡರ್`
                  : `${activeCrop.name} – Growing Calendar`}
              </h2>
            </div>
            <Leaf size={27} />
          </div>

          <div className="crop-period-grid">
            {growthDetails.map((detail) => {
              const Icon = detail.icon;

              return (
                <div className="crop-period-card" key={detail.title}>
                  <div className="crop-period-icon">
                    <Icon size={25} />
                  </div>
                  <p>{detail.title}</p>
                  <h3>{detail.value}</h3>
                </div>
              );
            })}
          </div>
        </section>

        {/* Growth stages */}
        <section className="crop-section">
          <div className="crop-heading">
            <div>
              <span>{kn ? "ಬೆಳೆ ಬೆಳವಣಿಗೆ" : "GROWTH JOURNEY"}</span>
              <h2>
                {kn ? "ಬೆಳೆಯ ಬೆಳವಣಿಗೆಯ ಹಂತಗಳು" : "Crop Growth Stages"}
              </h2>
            </div>
            <Flower2 size={27} />
          </div>

          <div className="crop-timeline">
            {activeCrop.stages.map((stage, index) => (
              <div className="crop-timeline-item" key={index}>
                <div className="crop-timeline-marker">
                  <span>{index + 1}</span>
                </div>

                <div className="crop-timeline-content">
                  <span>
                    {kn ? `ಹಂತ ${index + 1}` : `STAGE ${index + 1}`}
                  </span>
                  <h3>{kn ? stage : englishStages[index]}</h3>
                </div>

                {index !== activeCrop.stages.length - 1 && (
                  <div className="crop-timeline-line" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Notice */}
        <div className="crop-notice">
          <Clock size={22} />
          <p>
            {kn
              ? "ಸೂಚನೆ: ಇವು ಸಾಮಾನ್ಯ ಹಂಗಾಮುವಾರು ಅವಧಿಗಳು. ನಿಖರವಾದ ಬಿತ್ತನೆ ಮತ್ತು ಕೊಯ್ಲಿನ ಸಮಯವು ಜಿಲ್ಲೆ, ಮಳೆ, ಬೆಳೆ ತಳಿ ಮತ್ತು ನೀರಾವರಿ ಸೌಲಭ್ಯಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗುತ್ತದೆ."
              : "Note: These are general seasonal periods. Actual dates vary by district, rainfall, crop variety and irrigation availability. Confirm local recommendations before planning."}
          </p>
        </div>

      </div>
    </ModulePage>
  );
}
