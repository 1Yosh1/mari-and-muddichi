'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';

// ── Types ──────────────────────────────────────────────────────────────────────
export type Language = 'it' | 'en' | 'es' | 'de';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
}

// ── Context ────────────────────────────────────────────────────────────────────
const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'mm-lang';
const DEFAULT_LANG: Language = 'it';

function isValidLanguage(value: unknown): value is Language {
  return value === 'it' || value === 'en' || value === 'es' || value === 'de';
}

// ── Provider ───────────────────────────────────────────────────────────────────
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANG);

  // Hydrate from localStorage after mount (avoids SSR mismatch)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (isValidLanguage(stored)) {
        setLanguageState(stored);
      }
    } catch {
      // localStorage may be unavailable (private browsing, etc.)
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Silently ignore storage errors
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────────────────────────────────────
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a <LanguageProvider>');
  }
  return ctx;
}
