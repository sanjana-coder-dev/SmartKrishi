
import React, {
  createContext,
  useContext,
  useState,
} from "react";

import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  // LOAD TOKEN FROM LOCAL STORAGE
  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  );

  // LOAD FARMER DETAILS
  const [farmer, setFarmer] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("farmer")
      ) || null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  // --------------------------------
  // REGISTER FARMER
  // --------------------------------
  const register = async (formData) => {

    setLoading(true);

    try {

      const response = await api.post("/register", {
        full_name: formData.full_name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        district: formData.district,
        preferred_language:
          formData.preferred_language || "en",
      });

      return response.data;

    } catch (error) {

      console.error(
        "Registration Error:",
        error.response?.data || error.message
      );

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

  // --------------------------------
  // LOGIN FARMER
  // --------------------------------
  const login = async (email, password) => {

    setLoading(true);

    try {

      const response = await api.post("/login", {
        email: email.trim().toLowerCase(),
        password: password,
      });

      const data = response.data;

      if (
        !data.access_token ||
        !data.farmer
      ) {
        throw new Error(
          "Invalid login response from backend."
        );
      }

      // SAVE AUTHENTICATION DATA
      localStorage.setItem(
        "token",
        data.access_token
      );

      localStorage.setItem(
        "farmer",
        JSON.stringify(data.farmer)
      );

      setToken(data.access_token);
      setFarmer(data.farmer);

      return data;

    } catch (error) {

      console.error(
        "Login Error:",
        error.response?.data || error.message
      );

      const detail = error.response?.data?.detail;

      const message =
        typeof detail === "string"
          ? detail
          : Array.isArray(detail)
          ? detail.map((item) => item.msg).join(", ")
          : error.message || "Login failed.";

      throw new Error(message);

    } finally {
      setLoading(false);
    }
  };

  // --------------------------------
  // LOGOUT FARMER
  // --------------------------------
  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("farmer");

    setToken(null);
    setFarmer(null);
  };

  // --------------------------------
  // UPDATE FARMER PROFILE
  // --------------------------------
  const updateFarmer = (farmerData) => {

    setFarmer(farmerData);

    localStorage.setItem(
      "farmer",
      JSON.stringify(farmerData)
    );
  };

  // --------------------------------
  // AUTHENTICATION CONTEXT
  // --------------------------------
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

// --------------------------------
// CUSTOM AUTH HOOK
// --------------------------------
export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}

export default AuthContext;
