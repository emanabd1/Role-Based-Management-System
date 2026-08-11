import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { login as loginRequest, logout as logoutRequest } from "../api/authApi";

const AuthContext = createContext(null);

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(getStoredUser);

  useEffect(() => {
    const handleExpired = () => {
      setToken(null);
      setUser(null);
      window.location.href = "/login";
    };
    window.addEventListener("auth-expired", handleExpired);
    return () => window.removeEventListener("auth-expired", handleExpired);
  }, []);

  const login = async (credentials) => {
    const response = await loginRequest(credentials);
    const data = response.data;

    const receivedToken = data.token;
    const receivedUser = data.user;

    if (!receivedToken || !receivedUser) {
      throw new Error("Login response did not contain token and user.");
    }

    localStorage.setItem("token", receivedToken);
    localStorage.setItem("user", JSON.stringify(receivedUser));
    setToken(receivedToken);
    setUser(receivedUser);

    return data;
  };

  const logout = async () => {
    try {
      if (token) await logoutRequest();
    } catch {
      // Logout locally even if the server request fails.
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setToken(null);
      setUser(null);
    }
  };

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token && user),
      login,
      logout
    }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
