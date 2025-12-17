import React from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components";

const ThanksContainer = styled.div`
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
  min-height: 80vh;

  @media (max-width: 768px) {
    padding: 1rem;
  }

  @media (max-width: 480px) {
    padding: 0.5rem;
  }
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  text-align: center;
  color: ${({ theme }) => theme.text};

  @media (max-width: 768px) {
    font-size: 2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.75rem;
  }
`;

const PageDescription = styled.p`
  text-align: center;
  margin-bottom: 3rem;
  color: ${({ theme }) => theme.text};
  opacity: 0.8;
  font-size: 1.1rem;

  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 2rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    margin-bottom: 1.5rem;
  }
`;

const ThanksCard = styled.div`
  background: ${({ theme }) => theme.background};
  border: 1px solid ${({ theme }) => theme.toggleBackground};
  border-radius: 12px;
  padding: 2.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  text-align: center;
  max-width: 500px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 2rem;
  }

  @media (max-width: 480px) {
    padding: 1.5rem;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
  }
`;

const CardIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1.5rem;
`;

const CardTitle = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.text};
  font-weight: 700;
`;

const ThanksMessage = styled.div`
  background: ${({ theme }) => theme.toggleBackground};
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;

  p {
    margin: 0;
    color: ${({ theme }) => theme.text};
    font-size: 1.1rem;
    line-height: 1.6;
  }
`;

const CompanyName = styled.h3`
  font-size: 1.5rem;
  color: #667eea;
  margin-bottom: 1rem;
  font-weight: 700;

  @media (prefers-color-scheme: dark) {
    color: #8b9dc3;
  }
`;

const SignatureSection = styled.div`
  border-top: 2px solid ${({ theme }) => theme.toggleBackground};
  padding-top: 1.5rem;

  p {
    margin: 0;
    color: ${({ theme }) => theme.text};
    font-weight: 600;
  }

  .title {
    font-size: 0.9rem;
    opacity: 0.8;
    margin-bottom: 0.5rem;
  }

  .name {
    font-size: 1.2rem;
  }
`;

const Home = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <ThanksContainer>
      <PageTitle>{t("welcome")}</PageTitle>
      <PageDescription>{t("home")}</PageDescription>

      <ThanksCard>
        <CardIcon>🙏</CardIcon>
        <CardTitle>
          {isRTL ? "شكر وتقدير" : "Gratitude & Appreciation"}
        </CardTitle>

        <ThanksMessage>
          <p>
            {isRTL
              ? "نتقدم بخالص الشكر والتقدير إلى شركة AQAVIA الرائدة، لما تقدمه من دعم مستمر وخدمات متميزة في مجال التكنولوجيا والابتكار. إن التزامكم بالتميز والجودة قد كان له الأثر الكبير في نجاح مشاريعنا وتطوير أعمالنا."
              : "We extend our sincere gratitude and appreciation to AQAVIA, a leading company, for their continuous support and excellent services in the field of technology and innovation. Their commitment to excellence and quality has had a significant impact on our project success and business development."}
          </p>
        </ThanksMessage>

        <CompanyName>{t("thanksMessage")}</CompanyName>

        <SignatureSection>
          <p className="title">
            {isRTL ? "مع أطيب التحيات" : "With Best Regards"}
          </p>
          <p className="name">{t("signature")}</p>
        </SignatureSection>
      </ThanksCard>
    </ThanksContainer>
  );
};

export default Home;
