
import React, { createContext, useContext, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  );

  const [farmer, setFarmer] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("farmer")) || null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  // REGISTER
  const register = async (formData) => {
    setLoading(true);

    try {
      const response = await api.post("/register", {
        full_name: formData.full_name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        district: formData.district,
        preferred_language: formData.preferred_language,
      });

      return response.data;
    } catch (error) {
      const detail = error.response?.data?.detail;

      const message =
        typeof detail === "string"
          ? detail
          : Array.isArray(detail)
          ? detail.map((item) => item.msg).join(", ")
          : error.message || "Registration failed.";

      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  // LOGIN
  const login = async (email, password) => {
    setLoading(true);

    try {
      const response = await api.post("/login", {
        email: email.trim().toLowerCase(),
        password,
      });

      const data = response.data;

      if (!data.access_token || !data.farmer) {
        throw new Error("Invalid login response from backend.");
      }

      const farmerData = data.farmer;

      localStorage.setItem("token", data.access_token);
      localStorage.setItem("farmer", JSON.stringify(farmerData));

      setToken(data.access_token);
      setFarmer(farmerData);

      return data;
    } catch (error) {
      const detail = error.response?.data?.detail;

      throw new Error(
        typeof detail === "string"
          ? detail
          : error.message || "Login failed."
      );
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("farmer");

    setToken(null);
    setFarmer(null);
  };

  // UPDATE PROFILE
  const updateFarmer = (farmerData) => {
    setFarmer(farmerData);
    localStorage.setItem("farmer", JSON.stringify(farmerData));
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        farmer,
        user: farmer,
        loading,
        isLoggedIn: Boolean(token),
        register,
        login,
        logout,
        updateFarmer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}

export default AuthContext;
