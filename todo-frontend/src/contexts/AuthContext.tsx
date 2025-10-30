import { createContext, useContext, useState, type ReactNode } from "react";
import type { LoginResponse } from "../types/api/auth";
import apiClient from "../services/apiClient";

interface AuthContextType {
  auth: LoginResponse | null;
  setAuth: (auth: LoginResponse | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [auth, setAuth] = useState<LoginResponse | null>(() => {
    const storedAuth = localStorage.getItem("auth");

    if (storedAuth) {
      const authData: LoginResponse = JSON.parse(storedAuth);
      apiClient.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${authData.accessToken}`;
      return authData;
    }
    return null;
  });

  const handleSetAuth = (authData: LoginResponse | null) => {
    setAuth(authData);
    if (authData) {
      localStorage.setItem("auth", JSON.stringify(authData));
      apiClient.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${authData.accessToken}`;
    } else {
      localStorage.removeItem("auth");
      delete apiClient.defaults.headers.common["Authorization"];
    }
  };

  return (
    <AuthContext.Provider value={{ auth, setAuth: handleSetAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
