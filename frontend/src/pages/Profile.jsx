
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import API from "../api/axios";
import "./Profile.css";

import {
  User,
  Mail,
  MapPin,
  Languages,
  ShieldCheck,
  Save,
  LoaderCircle,
  Sprout,
  CheckCircle2,
} from "lucide-react";

const districts = [
  { en: "Bagalkote", kn: "ಬಾಗಲಕೋಟೆ" },
  { en: "Ballari", kn: "ಬಳ್ಳಾರಿ" },
  { en: "Belagavi", kn: "ಬೆಳಗಾವಿ" },
  { en: "Bengaluru Rural", kn: "ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ" },
  { en: "Bengaluru Urban", kn: "ಬೆಂಗಳೂರು ನಗರ" },
  { en: "Bidar", kn: "ಬೀದರ್" },
  { en: "Chamarajanagar", kn: "ಚಾಮರಾಜನಗರ" },
  { en: "Chikkaballapur", kn: "ಚಿಕ್ಕಬಳ್ಳಾಪುರ" },
  { en: "Chikkamagaluru", kn: "ಚಿಕ್ಕಮಗಳೂರು" },
  { en: "Chitradurga", kn: "ಚಿತ್ರದುರ್ಗ" },
  { en: "Dakshina Kannada", kn: "ದಕ್ಷಿಣ ಕನ್ನಡ" },
  { en: "Davanagere", kn: "ದಾವಣಗೆರೆ" },
  { en: "Dharwad", kn: "ಧಾರವಾಡ" },
  { en: "Gadag", kn: "ಗದಗ" },
  { en: "Hassan", kn: "ಹಾಸನ" },
  { en: "Haveri", kn: "ಹಾವೇರಿ" },
  { en: "Kalaburagi", kn: "ಕಲಬುರಗಿ" },
  { en: "Kodagu", kn: "ಕೊಡಗು" },
  { en: "Kolar", kn: "ಕೋಲಾರ" },
  { en: "Koppal", kn: "ಕೊಪ್ಪಳ" },
  { en: "Mandya", kn: "ಮಂಡ್ಯ" },
  { en: "Mysuru", kn: "ಮೈಸೂರು" },
  { en: "Raichur", kn: "ರಾಯಚೂರು" },
  { en: "Ramanagara", kn: "ರಾಮನಗರ" },
  { en: "Shivamogga", kn: "ಶಿವಮೊಗ್ಗ" },
  { en: "Tumakuru", kn: "ತುಮಕೂರು" },
  { en: "Udupi", kn: "ಉಡುಪಿ" },
  { en: "Uttara Kannada", kn: "ಉತ್ತರ ಕನ್ನಡ" },
  { en: "Vijayanagara", kn: "ವಿಜಯನಗರ" },
  { en: "Vijayapura", kn: "ವಿಜಯಪುರ" },
  { en: "Yadgir", kn: "ಯಾದಗಿರಿ" },
];

const translations = {
  en: {
    title: "Farmer Profile",
    subtitle: "Manage your personal information and preferences.",
    badge: "Farmer Account",
    personal: "Personal Information",
    account: "Account Information",
    fullName: "Full Name",
    email: "Email Address",
    farmerId: "Farmer ID",
    district: "District",
    selectDistrict: "Select your district",
    preferredLanguage: "Preferred Language",
    english: "English",
    kannada: "Kannada (ಕನ್ನಡ)",
    save: "Save Changes",
    saving: "Saving Changes...",
    success: "Profile updated successfully!",
    error: "Unable to update profile. Please try again.",
    unavailable: "Farmer profile not available.",
    tip: "Keep your profile information updated to get a better SmartKrishi experience.",
  },
  kn: {
    title: "ರೈತರ ಪ್ರೊಫೈಲ್",
    subtitle: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಮತ್ತು ಆದ್ಯತೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ.",
    badge: "ರೈತರ ಖಾತೆ",
    personal: "ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ",
    account: "ಖಾತೆಯ ಮಾಹಿತಿ",
    fullName: "ಪೂರ್ಣ ಹೆಸರು",
    email: "ಇಮೇಲ್ ವಿಳಾಸ",
    farmerId: "ರೈತ ಗುರುತಿನ ಸಂಖ್ಯೆ",
    district: "ಜಿಲ್ಲೆ",
    selectDistrict: "ನಿಮ್ಮ ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    preferredLanguage: "ಆದ್ಯತೆಯ ಭಾಷೆ",
    english: "ಇಂಗ್ಲಿಷ್",
    kannada: "ಕನ್ನಡ",
    save: "ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ",
    saving: "ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
    success: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ!",
    error: "ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    unavailable: "ರೈತರ ಪ್ರೊಫೈಲ್ ಲಭ್ಯವಿಲ್ಲ.",
    tip: "ಉತ್ತಮ SmartKrishi ಅನುಭವಕ್ಕಾಗಿ ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಮಾಹಿತಿಯನ್ನು ನವೀಕರಿಸಿ.",
  },
};

function Profile() {
  const { farmer, setFarmer } = useAuth();
  const { language, setLanguage } = useLanguage();

  const text = translations[language] || translations.en;
  const isKannada = language === "kn";

  const [fullName, setFullName] = useState(farmer?.full_name || "");
  const [district, setDistrict] = useState(farmer?.district || "");
  const [preferredLanguage, setPreferredLanguage] = useState(
    farmer?.preferred_language || language || "en"
  );

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const initials = (fullName || farmer?.full_name || "F")
    .trim()
    .charAt(0)
    .toUpperCase();

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await API.put("/profile", {
        full_name: fullName.trim(),
        district,
        preferred_language: preferredLanguage,
      });

      const updatedFarmer = {
        ...farmer,
        ...response.data,
      };

      setFarmer((previous) => ({
        ...previous,
        ...updatedFarmer,
      }));

      localStorage.setItem(
        "farmer",
        JSON.stringify(updatedFarmer)
      );

      setLanguage(preferredLanguage);

      setMessage(
        preferredLanguage === "kn"
          ? translations.kn.success
          : translations.en.success
      );
    } catch (err) {
      setError(
        err.response?.data?.detail || text.error
      );
    } finally {
      setLoading(false);
    }
  };

  if (!farmer) {
    return (
      <div className="profile-unavailable">
        {text.unavailable}
      </div>
    );
  }

  return (
    <div className="profile-page">

      {/* Page Heading */}
      <div className="profile-heading">
        <div>
          <span className="profile-eyebrow">
            <Sprout size={16} />
            SMARTKRISHI
          </span>

          <h1>{text.title}</h1>
          <p>{text.subtitle}</p>
        </div>
      </div>

      {/* Profile Hero */}
      <div className="profile-hero">
        <div className="profile-hero-content">
          <div className="profile-avatar">
            {initials}
          </div>

          <div className="profile-hero-info">
            <span className="profile-account-badge">
              <ShieldCheck size={15} />
              {text.badge}
            </span>

            <h2>{farmer.full_name || fullName}</h2>
            <p>{farmer.email}</p>
          </div>
        </div>

        <div className="profile-hero-decoration">
          <Sprout size={100} />
        </div>
      </div>

      {/* Information Cards */}
      <div className="profile-info-grid">

        <div className="profile-info-card">
          <div className="profile-info-icon">
            <ShieldCheck size={22} />
          </div>
          <div>
            <span>{text.farmerId}</span>
            <strong>{farmer.farmer_id || "-"}</strong>
          </div>
        </div>

        <div className="profile-info-card">
          <div className="profile-info-icon">
            <Mail size={22} />
          </div>
          <div>
            <span>{text.email}</span>
            <strong>{farmer.email || "-"}</strong>
          </div>
        </div>

      </div>

      {/* Edit Profile Form */}
      <div className="profile-main-card">

        <div className="profile-section-heading">
          <div className="profile-section-icon">
            <User size={21} />
          </div>

          <div>
            <h3>{text.personal}</h3>
            <p>{text.account}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="profile-fields-grid">

            {/* Full Name */}
            <div className="profile-field">
              <label htmlFor="fullName">
                <User size={17} />
                {text.fullName}
              </label>

              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(event) =>
                  setFullName(event.target.value)
                }
                minLength={2}
                maxLength={100}
                required
              />
            </div>

            {/* District */}
            <div className="profile-field">
              <label htmlFor="district">
                <MapPin size={17} />
                {text.district}
              </label>

              <select
                id="district"
                value={district}
                onChange={(event) =>
                  setDistrict(event.target.value)
                }
                required
              >
                <option value="">
                  {text.selectDistrict}
                </option>

                {districts.map((item) => (
                  <option key={item.en} value={item.en}>
                    {isKannada ? item.kn : item.en}
                  </option>
                ))}
              </select>
            </div>

            {/* Preferred Language */}
            <div className="profile-field profile-language-field">
              <label htmlFor="preferredLanguage">
                <Languages size={17} />
                {text.preferredLanguage}
              </label>

              <select
                id="preferredLanguage"
                value={preferredLanguage}
                onChange={(event) =>
                  setPreferredLanguage(event.target.value)
                }
              >
                <option value="en">{text.english}</option>
                <option value="kn">{text.kannada}</option>
              </select>
            </div>

          </div>

          {/* Information Tip */}
          <div className="profile-tip">
            <Sprout size={20} />
            <p>{text.tip}</p>
          </div>

          {/* Success / Error */}
          {message && (
            <div className="profile-message success">
              <CheckCircle2 size={19} />
              {message}
            </div>
          )}

          {error && (
            <div className="profile-message error">
              {error}
            </div>
          )}

          {/* Save Button */}
          <div className="profile-form-footer">
            <button
              type="submit"
              className="profile-save-button"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle className="profile-spinner" size={19} />
                  {text.saving}
                </>
              ) : (
                <>
                  <Save size={19} />
                  {text.save}
                </>
              )}
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}

export default Profile;
