
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  UserCircle,
  Sprout,
  ScanSearch,
  Layers,
  CloudSun,
  CalendarDays,
  Droplets,
  FlaskConical,
  TrendingUp,
  Landmark,
  MessageCircle,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

import { useState } from "react";

const navigation = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/profile", label: "Profile", icon: UserCircle },
  { path: "/crop-recommendation", label: "Crop Recommendation", icon: Sprout },
  { path: "/disease-detection", label: "Disease Detection", icon: ScanSearch },
  { path: "/soil-analysis", label: "Soil Analysis", icon: Layers },
  { path: "/weather", label: "Weather", icon: CloudSun },
  { path: "/crop-calendar", label: "Crop Calendar", icon: CalendarDays },
  { path: "/irrigation", label: "Irrigation", icon: Droplets },
  { path: "/fertilizer", label: "Fertilizer", icon: FlaskConical },
  { path: "/market-prices", label: "Market Prices", icon: TrendingUp },
  { path: "/government-schemes", label: "Government Schemes", icon: Landmark },
  { path: "/farmer-assistant", label: "Farmer Assistant", icon: MessageCircle },
];

function Layout({ children }) {
  const { farmer, logout } = useAuth();
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-layout">
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-header">
          <div className="brand">
            <Sprout size={28} />
            <div>
              <h2>SmartKrishi</h2>
              <p>Smart Farming</p>
            </div>
          </div>

          <button
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        <div className="sidebar-farmer">
          <UserCircle size={32} />
          <div>
            <strong>{farmer?.full_name || "Farmer"}</strong>
            <span>{farmer?.district || "Karnataka"}</span>
            <small>{farmer?.farmer_id || ""}</small>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-button" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="main-section">
        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={24} />
          </button>

          <div className="topbar-title">
            <h3>SmartKrishi</h3>
            <span>AI-Powered Agriculture System</span>
          </div>

          <select
            className="language-select"
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            aria-label="Select language"
          >
            <option value="kn">ಕನ್ನಡ</option>
            <option value="en">English</option>
          </select>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}

export default Layout;
