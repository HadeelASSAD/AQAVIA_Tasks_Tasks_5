import React from "react";
import styled from "styled-components";

const ProfileContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 2rem;
  background: ${({ theme }) => theme.body};
  transition: all 0.4s ease;
`;

const ProfileCard = styled.div`
  background: ${({ theme }) => theme.background};
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  max-width: 400px;
  width: 100%;
  text-align: center;
  transition: all 0.4s ease;
  border: 2px solid ${({ theme }) => theme.toggleBackground};

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
  }

  @media (max-width: 768px) {
    margin: 1rem;
    padding: 1.5rem;
  }
`;

const ProfileImage = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  margin: 0 auto 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  border: 4px solid ${({ theme }) => theme.body};

  &::before {
    content: "";
    position: absolute;
    top: 30%;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.9);
    border-radius: 50%;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 20%;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 80px;
    background: rgba(255, 255, 255, 0.9);
    border-radius: 50px 50px 0 0;
  }
`;

const ProfileName = styled.h2`
  color: ${({ theme }) => theme.text};
  margin: 0 0 0.5rem 0;
  font-size: 1.8rem;
  font-weight: 600;
`;

const ProfileDescription = styled.p`
  color: ${({ theme }) => theme.text};
  margin: 0 0 1.5rem 0;
  font-size: 1rem;
  opacity: 0.8;
`;

const ProfileInfo = styled.div`
  text-align: left;
  margin-top: 1.5rem;
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.text};
`;

const Icon = styled.span`
  width: 20px;
  margin-right: 0.75rem;
  opacity: 0.7;
`;

const InfoText = styled.span`
  font-size: 0.95rem;
`;

const Profile = () => {
  return (
    <ProfileContainer>
      <ProfileCard>
        <ProfileImage />
        <ProfileName>Hadeel Asad</ProfileName>
        <ProfileDescription>Front-end Trainee</ProfileDescription>

        <ProfileInfo>
          <InfoItem>
            <Icon>📧</Icon>
            <InfoText>hadelasad2004@gmail.com</InfoText>
          </InfoItem>
          <InfoItem>
            <Icon>📱</Icon>
            <InfoText>09900572980</InfoText>
          </InfoItem>
          <InfoItem>
            <Icon>💼</Icon>
            <InfoText>Front-end Trainee</InfoText>
          </InfoItem>
        </ProfileInfo>
      </ProfileCard>
    </ProfileContainer>
  );
};

export default Profile;
