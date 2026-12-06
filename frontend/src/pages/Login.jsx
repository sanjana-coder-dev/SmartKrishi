
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { language, changeLanguage, t } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError(t("requiredFields"));
      return;
    }

    try {
      setLoading(true);

      await login(email.trim(), password);

      navigate("/", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        t("loginFailed")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="language-control">
          <label>{t("selectLanguage")}</label>

          <select
            value={language}
            onChange={(e) => changeLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="kn">ಕನ್ನಡ</option>
          </select>
        </div>

        <div className="auth-logo">🌾</div>

        <h1>{t("appName")}</h1>
        <p className="auth-tagline">{t("tagline")}</p>

        <h2>{t("loginTitle")}</h2>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="auth-field">
            <label>{t("email")}</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("email")}
              autoComplete="email"
              required
            />
          </div>

          <div className="auth-field">
            <label>{t("password")}</label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t("password")}
              autoComplete="current-password"
              required
            />
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? t("loggingIn") : t("loginButton")}
          </button>
        </form>

        <p className="auth-footer">
          {t("noAccount")}{" "}
          <Link to="/register">{t("registerHere")}</Link>
        </p>

      </div>
    </div>
  );
}
