
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

const districts = [
  "Bagalkot",
  "Ballari",
  "Belagavi",
  "Bengaluru Rural",
  "Bengaluru Urban",
  "Bidar",
  "Chamarajanagar",
  "Chikkaballapur",
  "Chikkamagaluru",
  "Chitradurga",
  "Dakshina Kannada",
  "Davanagere",
  "Dharwad",
  "Gadag",
  "Hassan",
  "Haveri",
  "Kalaburagi",
  "Kodagu",
  "Kolar",
  "Koppal",
  "Mandya",
  "Mysuru",
  "Raichur",
  "Ramanagara",
  "Shivamogga",
  "Tumakuru",
  "Udupi",
  "Uttara Kannada",
  "Vijayanagara",
  "Vijayapura",
  "Yadgir",
];

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { language, changeLanguage, t } = useLanguage();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
    district: "",
    preferred_language: language,
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLanguageChange = (value) => {
    changeLanguage(value);

    setFormData((previous) => ({
      ...previous,
      preferred_language: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.full_name.trim() ||
      !formData.email.trim() ||
      !formData.password ||
      !formData.confirmPassword ||
      !formData.district
    ) {
      setError(t("requiredFields"));
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(t("passwordMismatch"));
      return;
    }

    try {
      setLoading(true);

      const registrationData = {
        full_name: formData.full_name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        district: formData.district,
        preferred_language: formData.preferred_language,
      };

      await register(registrationData);

      navigate("/login", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        t("registerFailed")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card register-card">

        <div className="language-control">
          <label>{t("selectLanguage")}</label>

          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
          >
            <option value="en">English</option>
            <option value="kn">ಕನ್ನಡ</option>
          </select>
        </div>

        <div className="auth-logo">🌾</div>

        <h1>{t("appName")}</h1>
        <p className="auth-tagline">{t("tagline")}</p>

        <h2>{t("registerTitle")}</h2>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>

          <div className="auth-field">
            <label>{t("fullName")}</label>

            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              placeholder={t("fullName")}
              autoComplete="name"
              required
            />
          </div>

          <div className="auth-field">
            <label>{t("email")}</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t("email")}
              autoComplete="email"
              required
            />
          </div>

          <div className="auth-field">
            <label>{t("password")}</label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={t("password")}
              autoComplete="new-password"
              minLength={6}
              required
            />
          </div>

          <div className="auth-field">
            <label>{t("confirmPassword")}</label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder={t("confirmPassword")}
              autoComplete="new-password"
              required
            />
          </div>

          <div className="auth-field">
            <label>{t("district")}</label>

            <select
              name="district"
              value={formData.district}
              onChange={handleChange}
              required
            >
              <option value="">{t("selectDistrict")}</option>

              {districts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? t("registering") : t("registerButton")}
          </button>

        </form>

        <p className="auth-footer">
          {t("haveAccount")}{" "}
          <Link to="/login">{t("loginHere")}</Link>
        </p>

      </div>
    </div>
  );
}
