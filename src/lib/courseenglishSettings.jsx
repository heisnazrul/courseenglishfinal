"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const SettingsContext = createContext({
  currency: "SAR",
  language: "en",
  setCurrency: () => {},
  setLanguage: () => {},
  isArabic: false,
});

export function CourseEnglishSettingsProvider({ children }) {
  // Keep server/client initial render consistent to avoid hydration mismatch.
  const [currency, setCurrency] = useState("SAR");
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedCurrency = window.localStorage.getItem("ce_currency");
    const storedLanguage = window.localStorage.getItem("ce_language");
    if (storedCurrency && storedCurrency !== currency) setCurrency(storedCurrency);
    if (storedLanguage && storedLanguage !== language) setLanguage(storedLanguage);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("ce_currency", currency);
    window.localStorage.setItem("ce_language", language);
  }, [currency, language]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = language === "ar" ? "ar" : "en";
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const value = useMemo(
    () => ({
      currency,
      language,
      setCurrency,
      setLanguage,
      isArabic: language === "ar",
    }),
    [currency, language]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useCourseEnglishSettings() {
  return useContext(SettingsContext);
}
