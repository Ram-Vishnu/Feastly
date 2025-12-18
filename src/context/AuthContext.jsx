// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/authApi.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("fd_user");
    const savedToken = localStorage.getItem("fd_token");

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const data = await authApi.login({ email, password });
      const userData = { name: data.name, email: data.email, id: data._id };
      
      setUser(userData);
      setToken(data.token);
      localStorage.setItem("fd_user", JSON.stringify(userData));
      localStorage.setItem("fd_token", data.token);
      
      return data;
    } catch (err) {
      throw new Error(err.message || "Login failed");
    }
  };

  const register = async (name, email, password) => {
    try {
      const data = await authApi.register({ name, email, password });
      const userData = { name: data.name, email: data.email, id: data._id };
      
      setUser(userData);
      setToken(data.token);
      localStorage.setItem("fd_user", JSON.stringify(userData));
      localStorage.setItem("fd_token", data.token);
      
      return data;
    } catch (err) {
      throw new Error(err.message || "Registration failed");
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("fd_user");
    localStorage.removeItem("fd_token");
  };

  const isAuthenticated = !!user && !!token;

  const value = {
    user,
    token,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
