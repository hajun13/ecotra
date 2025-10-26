import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const SectionContainer = styled.section`
  padding: 80px 0;
  background-color: var(--background);
`;

const SectionContent = styled.div`
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
  
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const AboutImage = styled(motion.div)`
  position: relative;
  
  img {
    width: 100%;
    border-radius: 8px;
    box-shadow: var(--shadow);
  }
  
  &:before {
    content: '';
    position: absolute;
    top: -20px;
    left: -20px;
    width: 100%;
    height: 100%;
    border: 3px solid var(--primary);
    border-radius: 8px;
    z-index: -1;
  }
  
  @media (max-width: 992px) {
    margin-top: 30px;
  }
`;

const AboutText = styled(motion.div)`
  padding-left: 20px;
  
  @media (max-width: 992px) {
    padding-left: 0;
    order: -1;
  }
`;

const AboutTitle = styled.h2`
  font-size: 2.2rem;
  margin-bottom: 20px;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 60px;
    height: 3px;
    background-color: var(--primary);
  }
`;

const AboutDescription = styled.p`
  color: var(--text-light);
  font-size: 1.1rem;
  margin-bottom: 30px;
  line-height: 1.8;
`;

const AboutFeatures = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 30px;
`;

const FeatureItem = styled(motion.div)`
  display: flex;
  align-items: flex-start;
`;

const FeatureIcon = styled.div`
  width: 50px;
  height: 50px;
  background-color: rgba(74, 60, 140, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  flex-shrink: 0;
  
  svg {
    color: var(--primary);
    width: 24px;
    height: 24px;
  }
`;

const FeatureText = styled.div`
  h4 {
    font-size: 1.1rem;
    margin-bottom: 5px;
  }
  
  p {
    color: var(--text-light);
    font-size: 0.9rem;
    margin-bottom: 0;
  }
`;

const AboutButton = styled(Link)`
  display: inline-block;
  padding: 12px 30px;
  background-color: var(--primary);
  color: white;
  border-radius: 4px;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: var(--primary-dark);
  }
`;

const AboutSection = () => {
  // 특징 데이터
  const features = [
    {
      id: 1,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
      title: '품질 보증',
      description: '모든 제품과 서비스에 대한 품질을 보증합니다.'
    },
    {
      id: 2,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      title: '에너지 효율',
      description: '친환경 기술로 에너지 소비를 최적화합니다.'
    },
    {
      id: 3,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      title: '전문가 팀',
      description: '각 분야의 전문가들이 최상의 서비스를 제공합니다.'
    },
    {
      id: 4,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: '신속한 서비스',
      description: '고객의 요구에 빠르고 정확하게 대응합니다.'
    }
  ];

  return (
    <SectionContainer>
      <SectionContent>
        <AboutGrid>
          <AboutText
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <AboutTitle>최고의 에너지 솔루션과<br/>종합 서비스를 제공합니다</AboutTitle>
            <AboutDescription>
              에코트라는 2017년 설립 이후 지속적인 성장과 혁신을 통해 에너지, MRO, 인테리어 등 다양한 분야에서 전문성을 갖춘 기업으로 발전해왔습니다. 기업부설 지식산업연구소를 통한 R&D 활동과 고객 중심의 서비스 제공으로 신뢰받는 파트너가 되기 위해 노력하고 있습니다.
            </AboutDescription>
            
            <AboutFeatures>
              {features.map((feature, index) => (
                <FeatureItem
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                >
                  <FeatureIcon>{feature.icon}</FeatureIcon>
                  <FeatureText>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </FeatureText>
                </FeatureItem>
              ))}
            </AboutFeatures>
            
            <AboutButton to="/about">회사 소개 더보기</AboutButton>
          </AboutText>
          
          <AboutImage
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <img src="/assets/images/about-image.jpg" alt="에코트라 회사 이미지" />
          </AboutImage>
        </AboutGrid>
      </SectionContent>
    </SectionContainer>
  );
};

export default AboutSection;