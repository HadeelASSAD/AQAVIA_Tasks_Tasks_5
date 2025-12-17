import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      welcome: "Welcome",
      home: "Home",
      profile: "Profile",
      settings: "Settings",
      toggleTheme: "Toggle Theme",
      language: "Language",
      currentTheme: "Current Theme",
      currentLanguage: "Current Language",
      lightTheme: "Light Theme",
      darkTheme: "Dark Theme",
      selectLanguage: "Select Language",
      english: "English",
      german: "German",
      arabic: "Arabic",
      themeSettings: "Theme Settings",
      languageSettings: "Language Settings",
      settingsDescription: "Customize your app experience",
      instantUpdate: "Changes apply instantly",
      thanksMessage: "Special thanks to AQAVIA company",
      signature: "Hadeel Asad",
    },
  },

  de: {
    translation: {
      welcome: "Willkommen",
      home: "Startseite",
      profile: "Profil",
      settings: "Einstellungen",
      toggleTheme: "Thema wechseln",
      language: "Sprache",
      currentTheme: "Aktuelles Thema",
      currentLanguage: "Aktuelle Sprache",
      lightTheme: "Helles Thema",
      darkTheme: "Dunkles Thema",
      selectLanguage: "Sprache auswählen",
      english: "Englisch",
      german: "Deutsch",
      arabic: "Arabisch",
      themeSettings: "Thema-Einstellungen",
      languageSettings: "Spracheinstellungen",
      settingsDescription: "Passen Sie Ihre App-Erfahrung an",
      instantUpdate: "Änderungen gelten sofort",
      thanksMessage: "Besonderer Dank an die Firma AQAVIA",
      signature: "Hadeel Asad",
    },
  },

  ar: {
    translation: {
      welcome: "مرحبا",
      home: "الرئيسية",
      profile: "الملف الشخصي",
      settings: "الإعدادات",
      toggleTheme: "تغيير الوضع",
      language: "اللغة",
      currentTheme: "الثيم الحالي",
      currentLanguage: "اللغة الحالية",
      lightTheme: "الثيم الفاتح",
      darkTheme: "الثيم الداكن",
      selectLanguage: "اختر اللغة",
      english: "الإنجليزية",
      german: "الألمانية",
      arabic: "العربية",
      themeSettings: "إعدادات الثيم",
      languageSettings: "إعدادات اللغة",
      settingsDescription: "خصص تجربة تطبيقك",
      instantUpdate: "التغييرات تطبق فوراً",
      thanksMessage: "شكر خاص لشركة AQAVIA",
      signature: "هديل أسد",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem("lang") || "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
