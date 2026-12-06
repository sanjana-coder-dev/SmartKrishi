
import React from "react";
import ModulePage from "../components/ModulePage";
import { useLanguage } from "../context/LanguageContext";
import {
  ExternalLink,
  Newspaper,
  Sprout,
  Landmark,
  ShieldCheck,
  Leaf,
  ArrowUpRight
} from "lucide-react";
import "./GovernmentSchemes.css";

export default function GovernmentSchemes() {
  const { language } = useLanguage();
  const kn = language === "kn";

  const latestAnnouncements = [
    {
      title: kn
        ? "ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಉದ್ಯಮಿಗಳ ಹೊಸ ಉಪಕ್ರಮ"
        : "New Soil Health Entrepreneurs Initiative",
      description: kn
        ? "ಒಂದು ಲಕ್ಷ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಉದ್ಯಮಿಗಳನ್ನು ಅಭಿವೃದ್ಧಿಪಡಿಸುವ ಉಪಕ್ರಮ."
        : "Initiative to develop one lakh Soil Health Entrepreneurs.",
      date: "05 December 2026",
      url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2346017"
    },
    {
      title: kn
        ? "ಕರ್ನಾಟಕದ REWARD ಯೋಜನೆಯ ಪ್ರಗತಿ"
        : "Karnataka REWARD Programme Update",
      description: kn
        ? "ಜಲಾನಯನ ಅಭಿವೃದ್ಧಿ ಯೋಜನೆಗಳ ಪ್ರಗತಿಯ ಅಧಿಕೃತ ಮಾಹಿತಿ."
        : "Official update about watershed development projects in Karnataka.",
      date: "02 December 2026",
      url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2344583&lang=1&reg=3"
    },
    {
      title: kn
        ? "ಇತ್ತೀಚಿನ ಕೃಷಿ ಪ್ರಕಟಣೆಗಳು"
        : "Latest Agriculture Announcements",
      description: kn
        ? "ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯದ ಪ್ರಕಟಣೆಗಳು."
        : "Latest releases from the Ministry of Agriculture and Farmers Welfare.",
      url: "https://www.pib.gov.in/AllRelease.aspx?lang=1&reg=3"
    }
  ];

  const schemes = [
    {
      title: "PM-KISAN",
      kannada: "ಪ್ರಧಾನಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ",
      description: kn
        ? "ಅರ್ಹ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ಆದಾಯ ಬೆಂಬಲ."
        : "Income support for eligible farmer families.",
      category: kn ? "ಕೇಂದ್ರ ಸರ್ಕಾರ" : "Central Government",
      icon: Sprout,
      url: "https://pmkisan.gov.in/"
    },
    {
      title: "PMFBY",
      kannada: "ಪ್ರಧಾನಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ",
      description: kn
        ? "ಅರ್ಹ ಬೆಳೆ ನಷ್ಟದ ಸಂದರ್ಭಗಳಲ್ಲಿ ಬೆಳೆ ವಿಮೆ ರಕ್ಷಣೆ."
        : "Crop insurance protection against eligible crop losses.",
      category: kn ? "ಕೇಂದ್ರ ಸರ್ಕಾರ" : "Central Government",
      icon: ShieldCheck,
      url: "https://pmfby.gov.in/home"
    },
    {
      title: "Soil Health Card",
      kannada: "ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್",
      description: kn
        ? "ಮಣ್ಣಿನ ಪೋಷಕಾಂಶ ಮತ್ತು ಫಲವತ್ತತೆಯ ಮಾಹಿತಿ."
        : "Information about soil nutrients and fertility.",
      category: kn ? "ಕೇಂದ್ರ ಸರ್ಕಾರ" : "Central Government",
      icon: Leaf,
      url: "https://agriwelfare.gov.in/"
    },
    {
      title: "PM Dhan-Dhaanya Krishi Yojana",
      kannada: "ಪ್ರಧಾನಮಂತ್ರಿ ಧನ್-ಧಾನ್ಯ ಕೃಷಿ ಯೋಜನೆ",
      description: kn
        ? "ಕೃಷಿ ಅಭಿವೃದ್ಧಿಗೆ ಸಂಬಂಧಿಸಿದ ಯೋಜನೆಯ ಅಧಿಕೃತ ಮಾಹಿತಿ."
        : "Official information about this agricultural development scheme.",
      category: kn ? "ಕೇಂದ್ರ ಸರ್ಕಾರ" : "Central Government",
      icon: Sprout,
      url: "https://www.pib.gov.in/FactsheetDetails.aspx?Id=151112&lang=1&reg=3"
    }
  ];

  const websites = [
    {
      title: kn ? "ಕೇಂದ್ರ ಕೃಷಿ ಸಚಿವಾಲಯ" : "Ministry of Agriculture",
      description: kn
        ? "ಕೇಂದ್ರ ಸರ್ಕಾರದ ಕೃಷಿ ಯೋಜನೆಗಳ ಮಾಹಿತಿ."
        : "Agriculture schemes and official updates.",
      url: "https://agriwelfare.gov.in/"
    },
    {
      title: kn ? "ಕರ್ನಾಟಕ ಸರ್ಕಾರ" : "Government of Karnataka",
      description: kn
        ? "ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್."
        : "Official Karnataka Government portal.",
      url: "https://karnataka.gov.in/"
    }
  ];

  const openText = kn ? "ಅಧಿಕೃತ ಮಾಹಿತಿ ನೋಡಿ" : "View Official Details";

  return (
    <ModulePage
      title={kn ? "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು" : "Government Schemes"}
      description={
        kn
          ? "ರೈತರಿಗಾಗಿ ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಯೋಜನೆಗಳು ಹಾಗೂ ಪ್ರಕಟಣೆಗಳು."
          : "Explore Central and Karnataka Government schemes and announcements for farmers."
      }
    >
      <div className="gov-page">

        {/* Hero */}
        <div className="gov-hero">
          <div className="gov-hero-content">
            <span className="gov-tag">
              <Landmark size={15} />
              {kn ? "ರೈತರ ಮಾಹಿತಿ ಕೇಂದ್ರ" : "FARMER INFORMATION CENTER"}
            </span>

            <h2>
              {kn
                ? "ರೈತರಿಗಾಗಿ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು"
                : "Government Support for Farmers"}
            </h2>

            <p>
              {kn
                ? "ನಿಮಗೆ ಲಭ್ಯವಿರುವ ಕೃಷಿ ಯೋಜನೆಗಳು, ಪ್ರಯೋಜನಗಳು ಮತ್ತು ಅಧಿಕೃತ ಮಾಹಿತಿಯನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ತಿಳಿಯಿರಿ."
                : "Discover agricultural schemes, benefits and official information in one place."}
            </p>
          </div>

          <div className="gov-hero-icon">
            <Landmark size={76} strokeWidth={1.2} />
          </div>
        </div>

        {/* Statistics */}
        <div className="gov-stats">
          <div className="gov-stat-card">
            <Sprout size={25} />
            <div>
              <h3>04</h3>
              <p>{kn ? "ಯೋಜನೆಗಳು" : "Schemes listed"}</p>
            </div>
          </div>

          <div className="gov-stat-card">
            <Newspaper size={25} />
            <div>
              <h3>03</h3>
              <p>{kn ? "ಪ್ರಕಟಣೆಗಳು" : "Announcements"}</p>
            </div>
          </div>

          <div className="gov-stat-card">
            <Landmark size={25} />
            <div>
              <h3>02</h3>
              <p>{kn ? "ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳು" : "Government portals"}</p>
            </div>
          </div>
        </div>

        {/* Schemes */}
        <section className="gov-section">
          <div className="gov-section-heading">
            <div>
              <span>{kn ? "ಯೋಜನೆಗಳ ಮಾಹಿತಿ" : "EXPLORE SCHEMES"}</span>
              <h2>{kn ? "ಲಭ್ಯವಿರುವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು" : "Government Schemes"}</h2>
            </div>
            <Sprout size={28} />
          </div>

          <div className="gov-scheme-grid">
            {schemes.map((scheme) => {
              const Icon = scheme.icon;

              return (
                <article className="gov-scheme-card" key={scheme.title}>
                  <div className="gov-card-top">
                    <div className="gov-scheme-icon">
                      <Icon size={27} />
                    </div>
                    <span className="gov-category">
                      {scheme.category}
                    </span>
                  </div>

                  <h3>{kn ? scheme.kannada : scheme.title}</h3>

                  {kn && <h4>{scheme.title}</h4>}

                  <p>{scheme.description}</p>

                  <a
                    href={scheme.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gov-link"
                  >
                    {openText}
                    <ArrowUpRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* Announcements */}
        <section className="gov-section">
          <div className="gov-section-heading">
            <div>
              <span>{kn ? "ಹೊಸ ಮಾಹಿತಿ" : "LATEST UPDATES"}</span>
              <h2>
                {kn ? "ಇತ್ತೀಚಿನ ಸರ್ಕಾರಿ ಪ್ರಕಟಣೆಗಳು" : "Latest Announcements"}
              </h2>
            </div>
            <Newspaper size={28} />
          </div>

          <div className="gov-announcement-list">
            {latestAnnouncements.map((item, index) => (
              <article className="gov-announcement-card" key={index}>
                <div className="gov-announcement-icon">
                  <Newspaper size={23} />
                </div>

                <div className="gov-announcement-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {item.date && <small>{item.date}</small>}
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open announcement"
                  className="gov-arrow-link"
                >
                  <ExternalLink size={19} />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Official portals */}
        <section className="gov-section">
          <div className="gov-section-heading">
            <div>
              <span>{kn ? "ಅಧಿಕೃತ ಸಂಪರ್ಕ" : "OFFICIAL RESOURCES"}</span>
              <h2>
                {kn ? "ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್‌ಗಳು" : "Official Government Websites"}
              </h2>
            </div>
            <Landmark size={28} />
          </div>

          <div className="gov-portal-grid">
            {websites.map((site) => (
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="gov-portal-card"
                key={site.title}
              >
                <Landmark size={25} />
                <div>
                  <h3>{site.title}</h3>
                  <p>{site.description}</p>
                </div>
                <ExternalLink size={18} />
              </a>
            ))}
          </div>
        </section>

        <div className="gov-disclaimer">
          <ShieldCheck size={21} />
          <p>
            {kn
              ? "ಯೋಜನೆಗಳ ಅರ್ಹತೆ, ಪ್ರಯೋಜನಗಳು ಮತ್ತು ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆ ಬದಲಾಗಬಹುದು. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ."
              : "Eligibility, benefits and application procedures may change. Verify the latest details on the official government website before applying."}
          </p>
        </div>

      </div>
    </ModulePage>
  );
}
