import React, { createContext, useContext, useState } from "react";
import type { AuthContextType, AuthToken } from "../Interface/Interface";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [token, setToken] = useState<AuthToken | null>(() => {
    const stored = localStorage.getItem("token");
    if (!stored) return null;
    try {
      return JSON.parse(stored);
    } catch (error) {
      console.error("Failed to parse token from localStorage", error);
      localStorage.removeItem("token");
      return null;
    }
  });

  const login = (authToken: AuthToken) => {
    localStorage.setItem("token", JSON.stringify(authToken));
    setToken(authToken);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider
      value={{ token, login, logout, isAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
