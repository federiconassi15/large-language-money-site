"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createUser,
  getSession,
  getUserById,
  getUserByUsername,
  seedDatabase,
  setSession,
  updateUser,
} from "@/lib/storage";
import type { Session, User } from "@/lib/types";

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signup: (data: {
    username: string;
    email: string;
    password: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  refreshUser: () => void;
  updateCurrentUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSessionState] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(() => {
    const s = getSession();
    if (!s) {
      setUser(null);
      setSessionState(null);
      return;
    }
    const u = getUserById(s.userId);
    if (!u || u.status !== "active") {
      setSession(null);
      setUser(null);
      setSessionState(null);
      return;
    }
    setUser(u);
    setSessionState(s);
  }, []);

  useEffect(() => {
    // #region agent log
    fetch("http://127.0.0.1:7601/ingest/cb578553-d5b1-4dec-831d-4a50620d66e8", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "48caf7",
      },
      body: JSON.stringify({
        sessionId: "48caf7",
        runId: "debug-initial",
        hypothesisId: "H-auth-mount",
        location: "AuthProvider.tsx:useEffect:start",
        message: "AuthProvider mount effect start",
        data: { hasWindow: typeof window !== "undefined" },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion

    seedDatabase();
    refreshUser();
    setLoading(false);

    // #region agent log
    fetch("http://127.0.0.1:7601/ingest/cb578553-d5b1-4dec-831d-4a50620d66e8", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "48caf7",
      },
      body: JSON.stringify({
        sessionId: "48caf7",
        runId: "debug-initial",
        hypothesisId: "H-auth-mount",
        location: "AuthProvider.tsx:useEffect:end",
        message: "AuthProvider mount effect completed",
        data: {},
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion
  }, [refreshUser]);

  const login = useCallback(async (username: string, password: string) => {
    const found = getUserByUsername(username);
    if (!found || found.password !== password) {
      return { ok: false, error: "Invalid username or password" };
    }
    if (found.status === "suspended") {
      return { ok: false, error: "Account suspended. Contact support." };
    }
    if (found.status === "revoked") {
      return { ok: false, error: "Account revoked." };
    }
    const s: Session = {
      userId: found.id,
      username: found.username,
      role: found.role,
    };
    setSession(s);
    setSessionState(s);
    setUser(found);
    return { ok: true };
  }, []);

  const signup = useCallback(
    async (data: { username: string; email: string; password: string }) => {
      try {
        const newUser = createUser(data);
        const s: Session = {
          userId: newUser.id,
          username: newUser.username,
          role: newUser.role,
        };
        setSession(s);
        setSessionState(s);
        setUser(newUser);
        return { ok: true };
      } catch (e) {
        return {
          ok: false,
          error: e instanceof Error ? e.message : "Signup failed",
        };
      }
    },
    []
  );

  const logout = useCallback(() => {
    setSession(null);
    setUser(null);
    setSessionState(null);
  }, []);

  const updateCurrentUser = useCallback((u: User) => {
    updateUser(u);
    setUser(u);
  }, []);

  const value = useMemo(
    () => ({
      user,
      session,
      loading,
      login,
      signup,
      logout,
      refreshUser,
      updateCurrentUser,
    }),
    [user, session, loading, login, signup, logout, refreshUser, updateCurrentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
