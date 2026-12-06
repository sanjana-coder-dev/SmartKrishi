
import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import {
  LanguageProvider,
  useLanguage,
} from "./context/LanguageContext";

// 1. PAGE IMPORTS

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import SoilAnalysis from "./pages/SoilAnalysis";
import Weather from "./pages/Weather";
import CropCalendar from "./pages/CropCalendar";
import Irrigation from "./pages/Irrigation";
import MarketPrices from "./pages/MarketPrices";
import GovernmentSchemes from "./pages/GovernmentSchemes";

// 2. NAVIGATION

const navigation = [
  { key: "dashboard", path: "/" },
  { key: "profile", path: "/profile" },
  { key: "soilAnalysis", path: "/soil-analysis" },
  { key: "weather", path: "/weather" },
  { key: "cropCalendar", path: "/crop-calendar" },
  { key: "irrigation", path: "/irrigation" },
  { key: "marketPrices", path: "/market-prices" },
  { key: "governmentSchemes", path: "/government-schemes" },
];

// 3. TRANSLATIONS

const appTranslations = {
  en: {
    dashboard: "Dashboard",
    profile: "Profile",
    soilAnalysis: "Soil Analysis",
    weather: "Weather",
    cropCalendar: "Crop Calendar",
    irrigation: "Irrigation",
    marketPrices: "Market Prices",
    governmentSchemes: "Government Schemes",
    logout: "Logout",
    farmer: "Farmer",
    tagline: "Smart Farming, Better Future",
    language: "Language",
    footer: "SmartKrishi © 2026 | Smart Farming, Better Future",
  },

  kn: {
    dashboard: "ಮುಖ್ಯಪುಟ",
    profile: "ರೈತರ ವಿವರ",
    soilAnalysis: "ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆ",
    weather: "ಹವಾಮಾನ",
    cropCalendar: "ಬೆಳೆ ಕ್ಯಾಲೆಂಡರ್",
    irrigation: "ನೀರಾವರಿ",
    marketPrices: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು",
    governmentSchemes: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
    logout: "ಲಾಗ್ ಔಟ್",
    farmer: "ರೈತರು",
    tagline: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ, ಉತ್ತಮ ಭವಿಷ್ಯ",
    language: "ಭಾಷೆ",
    footer: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ © 2026 | ಸ್ಮಾರ್ಟ್ ಕೃಷಿ, ಉತ್ತಮ ಭವಿಷ್ಯ",
  },
};

// 4. HEADER

function Header() {
  const { farmer, logout } = useAuth();
  const { language, changeLanguage } = useLanguage();
  const navigate = useNavigate();

  const text = appTranslations[language] || appTranslations.en;

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <>
      <header className="main-header">
        <div>
          <h2>
            🌾 {language === "kn" ? "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ" : "SmartKrishi"}
          </h2>
          <p>{text.tagline}</p>
        </div>

        <div className="header-user">
          <span>{farmer?.full_name || text.farmer}</span>

          <span>
            {language === "kn" ? "ಕರ್ನಾಟಕ" : "Karnataka"}
          </span>

          <div className="header-language">
            <label htmlFor="app-language">
              {text.language}
            </label>

            <select
              id="app-language"
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>
          </div>

          <button type="button" onClick={handleLogout}>
            {text.logout}
          </button>
        </div>
      </header>

      <nav className="main-nav">
        {navigation.map(({ key, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {text[key]}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

// 5. PROTECTED LAYOUT

function ProtectedLayout() {
  const { token } = useAuth();
  const { language } = useLanguage();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const text = appTranslations[language] || appTranslations.en;

  return (
    <>
      <Header />

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="app-footer">
        {text.footer}
      </footer>
    </>
  );
}

// 6. PUBLIC ROUTE

function PublicRoute({ children }) {
  const { token } = useAuth();

  return token
    ? <Navigate to="/" replace />
    : children;
}

// 7. APPLICATION ROUTES

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      <Route element={<ProtectedLayout />}>
        <Route index element={<Dashboard />} />

        <Route path="profile" element={<Profile />} />

        <Route path="soil-analysis" element={<SoilAnalysis />} />

        <Route path="weather" element={<Weather />} />

        <Route path="crop-calendar" element={<CropCalendar />} />

        <Route path="irrigation" element={<Irrigation />} />

        <Route path="market-prices" element={<MarketPrices />} />

        <Route
          path="government-schemes"
          element={<GovernmentSchemes />}
        />
      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

// 8. MAIN APPLICATION

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}
