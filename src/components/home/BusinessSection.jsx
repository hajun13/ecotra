import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import BusinessCard from './BusinessCard';

const SectionContainer = styled.section`
  padding: 80px 0;
  background-color: var(--background-alt);
`;

const SectionContent = styled.div`
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 50px;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  margin-bottom: 20px;
  position: relative;
  display: inline-block;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background-color: var(--primary);
  }
`;

const SectionDescription = styled(motion.p)`
  color: var(--text-light);
  max-width: 700px;
  margin: 0 auto;
  font-size: 1.1rem;
`;

const BusinessGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const BusinessSection = ({ title, description }) => {
  // 사업 영역 데이터
  const businesses = [
    {
      id: 1,
      title: '에너지 사업',
      description: '폐수열 회수장치, 전력품질 개선 장치 등을 통해 에너지 절감 및 효율화를 실현합니다.',
      image: '/assets/images/energy-business.jpg',
      link: '/business/energy'
    },
    {
      id: 2,
      title: 'MRO 사업',
      description: '학교, 지자체, 기업을 위한 맞춤형 통합 구매대행 및 물품 납품 서비스를 제공합니다.',
      image: '/assets/images/mro-business.jpg',
      link: '/business/mro'
    },
    {
      id: 3,
      title: '인테리어 사업',
      description: '실내 디자인, 공간 구성, 맞춤형 가구 제작 등 종합 인테리어 솔루션을 제공합니다.',
      image: '/assets/images/interior-business.jpg',
      link: '/business/interior'
    },
    {
      id: 4,
      title: '정책 연구 및 R&D',
      description: '국가 등 정책 기획 연구 및 R&D 연구를 수행합니다.',
      image: '/assets/images/analysis-2030261_1280.jpg',
      link: '/research'
    }
  ];

  return (
    <SectionContainer>
      <SectionContent>
        <SectionHeader>
          <SectionTitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {title || '주요 사업 영역'}
          </SectionTitle>
          <SectionDescription
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {description || '에코트라는 다양한 분야에서 지속 가능한 발전과 혁신적인 솔루션을 제공합니다.'}
          </SectionDescription>
        </SectionHeader>
        
        <BusinessGrid>
          {businesses.map((business, index) => (
            <BusinessCard
              key={business.id}
              image={business.image}
              title={business.title}
              description={business.description}
              link={business.link}
              delay={0.1 * (index + 1)}
            />
          ))}
        </BusinessGrid>
      </SectionContent>
    </SectionContainer>
  );
};

export default BusinessSection;