"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import * as api from "@/lib/api";

export interface AuthState {
  loading: boolean;
  authenticated: boolean;
  email: string;
  name: string;
  picture: string;
  login: () => Promise<void>;
  handleCallback: (code: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);
export { AuthContext };

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function useAuthState(): AuthState {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [picture, setPicture] = useState("");

  const checkAuth = useCallback(async () => {
    try {
      const me = await api.getMe();
      setAuthenticated(me.authenticated);
      setEmail(me.email);
      setName(me.name);
      setPicture(me.picture);
    } catch {
      setAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const login = useCallback(async () => {
    const { url } = await api.getGoogleAuthUrl();
    window.location.href = url;
  }, []);

  const handleCallback = useCallback(
    async (code: string) => {
      const result = await api.googleCallback(code);
      setAuthenticated(true);
      setEmail(result.user_email);
      setName(result.user_name);
    },
    []
  );

  const logout = useCallback(async () => {
    await api.logout();
    setAuthenticated(false);
    setEmail("");
    setName("");
    setPicture("");
  }, []);

  return {
    loading,
    authenticated,
    email,
    name,
    picture,
    login,
    handleCallback,
    logout,
    checkAuth,
  };
}
