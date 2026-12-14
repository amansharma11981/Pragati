"use client";

import * as React from "react";

export type ThemeMode = "light" | "dark" | "system";

interface ThemeContextValue {
  theme: ThemeMode;
  resolvedTheme: "light" | "dark";
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "learntrack-theme";
const listeners = new Set<() => void>();

function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredTheme(): ThemeMode {
  if (typeof window === "undefined") {
    return "system";
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "light" || stored === "dark" || stored === "system") {
    return stored;
  }
  return "system";
}

function applyThemeToDom(mode: ThemeMode): void {
  if (typeof document === "undefined") {
    return;
  }
  const resolved = mode === "system" ? getSystemTheme() : mode;
  document.documentElement.classList.toggle("dark", resolved === "dark");
  document.documentElement.style.colorScheme = resolved;
}

function subscribeTheme(callback: () => void): () => void {
  listeners.add(callback);
  const media =
    typeof window !== "undefined" ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const onMediaChange = () => {
    if (getStoredTheme() === "system") {
      applyThemeToDom("system");
      callback();
    }
  };
  media?.addEventListener("change", onMediaChange);
  return () => {
    listeners.delete(callback);
    media?.removeEventListener("change", onMediaChange);
  };
}

function getClientSnapshot(): string {
  const mode = getStoredTheme();
  const resolved = mode === "system" ? getSystemTheme() : mode;
  return `${mode}:${resolved}`;
}

function getServerSnapshot(): string {
  return "system:light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const snapshot = React.useSyncExternalStore(
    subscribeTheme,
    getClientSnapshot,
    getServerSnapshot,
  );

  const [rawMode, rawResolved] = snapshot.split(":");
  const theme = (rawMode === "light" || rawMode === "dark" ? rawMode : "system") as ThemeMode;
  const resolvedTheme = (rawResolved === "dark" ? "dark" : "light") as "light" | "dark";

  React.useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  const setTheme = React.useCallback((mode: ThemeMode) => {
    window.localStorage.setItem(STORAGE_KEY, mode);
    document.cookie = `${STORAGE_KEY}=${mode}; path=/; max-age=31536000; SameSite=Lax`;
    applyThemeToDom(mode);
    listeners.forEach((listener) => listener());
  }, []);

  const value = React.useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
