import React, { useContext } from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { AppContext } from "../context/ThemeLanguageContext.jsx";

const SettingsContainer = styled.div`
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
  min-height: 80vh;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  text-align: center;
  color: ${({ theme }) => theme.text};
`;

const PageDescription = styled.p`
  text-align: center;
  margin-bottom: 3rem;
  color: ${({ theme }) => theme.text};
  opacity: 0.8;
  font-size: 1.1rem;
`;

const SettingsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const SettingCard = styled.div`
  background: ${({ theme }) => theme.background};
  border: 1px solid ${({ theme }) => theme.toggleBackground};
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
  }
`;

const CardTitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const CurrentValue = styled.div`
  background: ${({ theme }) => theme.toggleBackground};
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;

  span {
    color: ${({ theme }) => theme.text};
    font-weight: 500;
  }
`;

const Icon = styled.span`
  font-size: 1.5rem;
`;

const ToggleButton = styled.button`
  background: ${({ theme }) => theme.body};
  border: 2px solid ${({ theme }) => theme.text};
  color: ${({ theme }) => theme.text};
  padding: 0.8rem 2rem;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: ${({ theme }) => theme.text};
    color: ${({ theme }) => theme.body};
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const LanguageSelect = styled.select`
  background: ${({ theme }) => theme.body};
  border: 2px solid ${({ theme }) => theme.toggleBackground};
  color: ${({ theme }) => theme.text};
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  width: 100%;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.text};
    box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1);
  }

  &:hover {
    border-color: ${({ theme }) => theme.text};
  }
`;

const Option = styled.option`
  background: ${({ theme }) => theme.body};
  color: ${({ theme }) => theme.text};
`;

const UpdateNotice = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  margin-top: 2rem;
  animation: fadeIn 0.5s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  p {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 500;
  }
`;

const Settings = () => {
  const { t } = useTranslation();
  const { theme, toggleTheme, language, changeLanguage } =
    useContext(AppContext);

  const handleLanguageChange = (event) => {
    changeLanguage(event.target.value);
  };

  const getThemeIcon = () => (theme === "light" ? "☀️" : "🌙");
  const getThemeText = () =>
    theme === "light" ? t("lightTheme") : t("darkTheme");
  const getLanguageText = () => {
    switch (language) {
      case "en":
        return t("english");
      case "de":
        return t("german");
      case "ar":
        return t("arabic");
      default:
        return t("english");
    }
  };

  return (
    <SettingsContainer>
      <PageTitle>{t("settings")}</PageTitle>
      <PageDescription>{t("settingsDescription")}</PageDescription>

      <SettingsGrid>
        {/* Theme Settings Card */}
        <SettingCard>
          <CardTitle>
            <Icon>🎨</Icon>
            {t("themeSettings")}
          </CardTitle>

          <CurrentValue>
            <span>
              {t("currentTheme")}: {getThemeText()}
            </span>
            <Icon>{getThemeIcon()}</Icon>
          </CurrentValue>

          <ToggleButton onClick={toggleTheme}>
            <Icon>{getThemeIcon()}</Icon>
            {t("toggleTheme")}
          </ToggleButton>
        </SettingCard>

        {/* Language Settings Card */}
        <SettingCard>
          <CardTitle>
            <Icon>🌍</Icon>
            {t("languageSettings")}
          </CardTitle>

          <CurrentValue>
            <span>
              {t("currentLanguage")}: {getLanguageText()}
            </span>
            <Icon>📝</Icon>
          </CurrentValue>

          <LanguageSelect value={language} onChange={handleLanguageChange}>
            <Option value="en">{t("english")}</Option>
            <Option value="de">{t("german")}</Option>
            <Option value="ar">{t("arabic")}</Option>
          </LanguageSelect>
        </SettingCard>
      </SettingsGrid>

      <UpdateNotice>
        <p>⚡ {t("instantUpdate")}</p>
      </UpdateNotice>
    </SettingsContainer>
  );
};

export default Settings;
