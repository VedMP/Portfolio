"use client";

/**
 * @file AccessibilityProvider.tsx
 * @description External-store React context synchronizing WCAG AAA high-contrast
 * (`data-contrast="high"`), 112.5% text scaling (`data-text-scale="large"`), and
 * reduced-motion (`data-motion="reduced"`) preferences with localStorage and root DOM attributes.
 */

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  ReactNode,
} from "react";

const KEYS = {
  highContrast: "a11y-high-contrast",
  largeText: "a11y-large-text",
  reducedMotion: "a11y-reduced-motion",
} as const;

type A11yKey = keyof typeof KEYS;

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (
      e.key === KEYS.highContrast ||
      e.key === KEYS.largeText ||
      e.key === KEYS.reducedMotion
    ) {
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function readFlag(key: A11yKey): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(KEYS[key]) === "1";
  } catch {
    return false;
  }
}

function writeFlag(key: A11yKey, value: boolean) {
  if (typeof window === "undefined") return;
  try {
    if (value) {
      window.localStorage.setItem(KEYS[key], "1");
    } else {
      window.localStorage.removeItem(KEYS[key]);
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
  notify();
}

function syncRootAttributes(
  highContrast: boolean,
  largeText: boolean,
  reducedMotion: boolean
) {
  const root = document.documentElement;
  if (highContrast) root.setAttribute("data-contrast", "high");
  else root.removeAttribute("data-contrast");

  if (largeText) root.setAttribute("data-text-scale", "large");
  else root.removeAttribute("data-text-scale");

  if (reducedMotion) root.setAttribute("data-motion", "reduced");
  else root.removeAttribute("data-motion");
}

interface AccessibilityContextValue {
  highContrast: boolean;
  largeText: boolean;
  reducedMotion: boolean;
  toggleHighContrast: () => void;
  toggleLargeText: () => void;
  toggleReducedMotion: () => void;
  resetAccessibility: () => void;
}

const AccessibilityContext = createContext<
  AccessibilityContextValue | undefined
>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const highContrast = useSyncExternalStore(
    subscribe,
    () => readFlag("highContrast"),
    () => false
  );
  const largeText = useSyncExternalStore(
    subscribe,
    () => readFlag("largeText"),
    () => false
  );
  const reducedMotion = useSyncExternalStore(
    subscribe,
    () => readFlag("reducedMotion"),
    () => false
  );

  useEffect(() => {
    syncRootAttributes(highContrast, largeText, reducedMotion);
  }, [highContrast, largeText, reducedMotion]);

  const toggleHighContrast = () => writeFlag("highContrast", !highContrast);
  const toggleLargeText = () => writeFlag("largeText", !largeText);
  const toggleReducedMotion = () => writeFlag("reducedMotion", !reducedMotion);
  const resetAccessibility = () => {
    writeFlag("highContrast", false);
    writeFlag("largeText", false);
    writeFlag("reducedMotion", false);
  };

  return (
    <AccessibilityContext.Provider
      value={{
        highContrast,
        largeText,
        reducedMotion,
        toggleHighContrast,
        toggleLargeText,
        toggleReducedMotion,
        resetAccessibility,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error(
      "useAccessibility must be used within an AccessibilityProvider"
    );
  }
  return ctx;
}
