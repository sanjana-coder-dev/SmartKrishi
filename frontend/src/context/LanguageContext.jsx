
import React, { createContext, useContext, useState } from "react";

const LanguageContext = createContext(null);

const translations = {
  en: {
    appName: "SmartKrishi",
    loginTitle: "Farmer Login",
    registerTitle: "Farmer Registration",
    tagline: "Smart Farming, Better Future",
    fullName: "Full Name",
    email: "Email Address",
    password: "Password",
    confirmPassword: "Confirm Password",
    district: "District",
    selectDistrict: "Select District",
    loginButton: "Login",
    registerButton: "Create Account",
    noAccount: "Don't have an account?",
    haveAccount: "Already have an account?",
    registerHere: "Register here",
    loginHere: "Login here",
    selectLanguage: "Select Language",
    loggingIn: "Logging in...",
    registering: "Creating account...",
    passwordMismatch: "Passwords do not match.",
    requiredFields: "Please fill in all required fields.",
    loginFailed: "Login failed. Please check your credentials.",
    registerFailed: "Registration failed. Please try again.",
  },

  kn: {
    appName: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ",
    loginTitle: "ರೈತರ ಲಾಗಿನ್",
    registerTitle: "ರೈತರ ನೋಂದಣಿ",
    tagline: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ, ಉತ್ತಮ ಭವಿಷ್ಯ",
    fullName: "ಪೂರ್ಣ ಹೆಸರು",
    email: "ಇಮೇಲ್ ವಿಳಾಸ",
    password: "ಪಾಸ್‌ವರ್ಡ್",
    confirmPassword: "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
    district: "ಜಿಲ್ಲೆ",
    selectDistrict: "ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    loginButton: "ಲಾಗಿನ್",
    registerButton: "ಖಾತೆ ರಚಿಸಿ",
    noAccount: "ಖಾತೆ ಇಲ್ಲವೇ?",
    haveAccount: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?",
    registerHere: "ಇಲ್ಲಿ ನೋಂದಣಿ ಮಾಡಿ",
    loginHere: "ಇಲ್ಲಿ ಲಾಗಿನ್ ಮಾಡಿ",
    selectLanguage: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    loggingIn: "ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ...",
    registering: "ಖಾತೆ ರಚಿಸಲಾಗುತ್ತಿದೆ...",
    passwordMismatch: "ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.",
    requiredFields: "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಅಗತ್ಯ ಮಾಹಿತಿಯನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
    loginFailed: "ಲಾಗಿನ್ ವಿಫಲವಾಗಿದೆ. ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    registerFailed: "ನೋಂದಣಿ ವಿಫಲವಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") || "en";
  });

  const changeLanguage = (newLanguage) => {
    if (!["en", "kn"].includes(newLanguage)) return;

    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
  };

  const t = (key) => {
    return translations[language]?.[key] ?? translations.en[key] ?? key;
  };

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage: changeLanguage, changeLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
