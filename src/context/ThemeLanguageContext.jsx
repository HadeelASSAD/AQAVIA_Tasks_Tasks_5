import React, { createContext, useState, useEffect } from "react";
import i18n from "../i18n";

const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [language, setLanguage] = useState(
    localStorage.getItem("lang") || "en"
  );

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("lang", language);
    i18n.changeLanguage(language);
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.body.style.textAlign = language === "ar" ? "right" : "left";
  }, [language]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  const changeLanguage = (lang) => setLanguage(lang);

  return (
    <AppContext.Provider
      value={{ theme, toggleTheme, language, changeLanguage }}
    >
      {children}
    </AppContext.Provider>
  );
};

export { AppContext };
export default AppProvider;
