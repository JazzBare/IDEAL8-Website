"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "th" | "en";

const STORAGE_KEY = "ideal8-lang";
const SUPPORTED: Lang[] = ["th", "en"];

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

const LangContext = createContext<LangContextValue | null>(null);

function detectLang(): Lang {
  if (typeof window === "undefined") return "th";
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && SUPPORTED.includes(stored as Lang)) return stored as Lang;
  if (navigator.language.toLowerCase().startsWith("th")) return "th";
  return "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("th");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLangState(detectLang());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
  }, [lang, ready]);

  const setLang = useCallback((next: Lang) => {
    if (SUPPORTED.includes(next)) setLangState(next);
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
