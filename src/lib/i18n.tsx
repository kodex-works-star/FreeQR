"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import esDict from "../dictionaries/es.json";
import enDict from "../dictionaries/en.json";

type Language = "es" | "en";
type Dictionary = typeof esDict;

interface I18nContextProps {
  lang: Language;
  t: Dictionary;
  setLang: (lang: Language) => void;
}

const I18nContext = createContext<I18nContextProps | undefined>(undefined);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Language>("es");
  const [dict, setDict] = useState<Dictionary>(esDict);

  useEffect(() => {
    // Check local storage for saved language
    const savedLang = localStorage.getItem("lang") as Language | null;
    if (savedLang && (savedLang === "es" || savedLang === "en")) {
      setLangState(savedLang);
      setDict(savedLang === "es" ? esDict : enDict);
    } else {
      // Auto-detect browser language if not set
      const browserLang = navigator.language.startsWith("en") ? "en" : "es";
      setLangState(browserLang);
      setDict(browserLang === "es" ? esDict : enDict);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    setDict(newLang === "es" ? esDict : enDict);
    localStorage.setItem("lang", newLang);
  };

  return (
    <I18nContext.Provider value={{ lang, t: dict, setLang }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
};
