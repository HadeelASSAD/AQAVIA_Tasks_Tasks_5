import React, { useContext } from "react";
import { AppContext } from "./context/ThemeLanguageContext.jsx";
import { useTranslation } from "react-i18next";
import { FaSun, FaMoon } from "react-icons/fa";
import { Link } from "react-router-dom";
import styled from "styled-components";

const NavbarContainer = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: ${({ isDark }) =>
    isDark
      ? "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)"
      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"};
  color: white;
  transition: all 0.4s ease;
  flex-direction: ${({ isRTL }) => (isRTL ? "row-reverse" : "row")};
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 0.75rem 1rem;
    flex-wrap: wrap;
  }

  @media (max-width: 480px) {
    padding: 0.5rem 0.75rem;
  }

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.1),
      transparent
    );
    transition: left 0.5s ease;
  }

  &:hover::before {
    left: 100%;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  }

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.3),
      transparent
    );
    transition: left 0.5s ease;
  }

  &:hover::before {
    left: 100%;
  }
`;

const ControlsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

const EnhancedToggleButton = styled.button`
  background: ${({ isDark }) =>
    isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0.2)"};
  border: 2px solid rgba(255, 255, 255, 0.3);
  cursor: pointer;
  padding: 0.75rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  color: white;
  font-size: 1.2rem;
  width: 50px;
  height: 50px;
  position: relative;
  overflow: hidden;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    border-color: rgba(255, 255, 255, 0.5);
    transform: scale(1.1) rotate(5deg);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  }

  &:active {
    transform: scale(0.95) rotate(-5deg);
  }

  &::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    transition: all 0.3s ease;
    transform: translate(-50%, -50%);
  }

  &:hover::before {
    width: 100px;
    height: 100px;
  }
`;

const EnhancedLanguageSelect = styled.select`
  background: ${({ isDark }) =>
    isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0.2)"};
  border: 2px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3e%3cpath d='M7 10l5 5 5-5z'/%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1rem;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    border-color: rgba(255, 255, 255, 0.5);
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  }

  &:focus {
    outline: none;
    background: rgba(255, 255, 255, 0.4);
    border-color: rgba(255, 255, 255, 0.7);
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.2);
  }

  option {
    background: ${({ isDark }) => (isDark ? "#1a1a2e" : "#667eea")};
    color: white;
    padding: 0.5rem;
  }
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(45deg, #fff, #f0f0f0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
`;

const Navbar = () => {
  const { toggleTheme, theme, changeLanguage, language } =
    useContext(AppContext);
  const { t, i18n } = useTranslation();
  const isDark = theme === "dark";
  const isRTL = i18n.language === "ar";

  return (
    <NavbarContainer isDark={isDark} isRTL={isRTL}>
      <Logo>{isRTL ? "تطبيقي" : "MyApp"}</Logo>

      <NavLinks>
        <NavLink to="/">{t("home")}</NavLink>
        <NavLink to="/profile">{t("profile")}</NavLink>
        <NavLink to="/settings">{t("settings")}</NavLink>
      </NavLinks>

      <ControlsContainer>
        <EnhancedToggleButton
          onClick={toggleTheme}
          isDark={isDark}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? <FaSun /> : <FaMoon />}
        </EnhancedToggleButton>

        <EnhancedLanguageSelect
          value={language}
          onChange={(e) => changeLanguage(e.target.value)}
          isDark={isDark}
          title="Select Language"
        >
          <option value="en">English</option>
          <option value="de">Deutsch</option>
          <option value="ar">العربية</option>
        </EnhancedLanguageSelect>
      </ControlsContainer>
    </NavbarContainer>
  );
};

export default Navbar;
