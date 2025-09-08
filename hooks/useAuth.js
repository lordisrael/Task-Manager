"use client";
import { useEffect, useState } from "react";
import { getToken, clearToken } from "../lib/auth";

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = getToken();
    setIsAuthenticated(!!token);
  }, []);

  function logout() {
    clearToken();
    setIsAuthenticated(false);
    window.location.href = "/auth/login";
  }

  return { isAuthenticated, logout };
}
