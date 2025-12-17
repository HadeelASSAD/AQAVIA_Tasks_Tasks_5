import React, { useContext } from "react";
import AppProvider, { AppContext } from "./context/ThemeLanguageContext.jsx";
import { ThemeProvider, createGlobalStyle } from "styled-components";
import { lightTheme, darkTheme } from "./theme.jsx";
import Navbar from "./Navbar.jsx";
import Home from "./pages/Home.jsx";
import Profile from "./pages/Profile.jsx";
import Settings from "./pages/Settings.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./i18n.jsx";

const GlobalStyle = createGlobalStyle`
  body {
    background-color: ${({ theme }) => theme.body};
    color: ${({ theme }) => theme.text};
    text-align: ${({ theme }) => theme.textAlign};
    transition: all 0.4s ease;
    margin: 0;
    font-family: sans-serif;
  }
`;

function AppContent() {
  const { theme } = useContext(AppContext);

  return (
    <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
      <GlobalStyle />
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
