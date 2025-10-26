import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const HighlightContainer = styled.section`
  padding: 80px 0;
  background-color: #f0f0f0;
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, rgba(74, 60, 140, 0.9) 0%, rgba(74, 60, 140, 0.7) 100%);
    z-index: 1;
  }
`;

const HighlightContent = styled.div`
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
  position: relative;
  z-index: 2;
  color: white;
  text-align: center;
`;

const HighlightTitle = styled(motion.h2)`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: white;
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
    background-color: white;
  }
`;

const HighlightDescription = styled(motion.p)`
  font-size: 1.1rem;
  max-width: 800px;
  margin: 0 auto 40px;
  line-height: 1.8;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  margin-bottom: 50px;
  
  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const StatItem = styled(motion.div)`
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 30px 20px;
  backdrop-filter: blur(5px);
  transition: all 0.3s ease;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.2);
    transform: translateY(-5px);
  }
`;

const StatNumber = styled.h3`
  font-size: 2.5rem;
  margin-bottom: 10px;
  color: white;
`;

const StatTitle = styled.p`
  font-size: 1rem;
  margin-bottom: 0;
  color: rgba(255, 255, 255, 0.8);
`;

const HighlightButton = styled(Link)`
  display: inline-block;
  padding: 12px 30px;
  background-color: white;
  color: var(--primary);
  border-radius: 4px;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.9);
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
`;

const ResearchHighlight = () => {
  // 통계 데이터
  const stats = [
    {
      id: 1,
      number: '30+',
      title: '연구 프로젝트'
    },
    {
      id: 2,
      number: '2',
      title: '특허 및 기술'
    },
    {
      id: 3,
      number: '10',
      title: '연구원'
    },
    {
      id: 4,
      number: '5+',
      title: '협력 기관'
    }
  ];

  return (
    <HighlightContainer>
      <HighlightContent>
        <HighlightTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          기업부설연구소
        </HighlightTitle>
        <HighlightDescription
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          에코트라 기업부설연구소는 친환경 에너지 기술 개발과 신제품 연구를 통해 지속 가능한 미래를 위한 혁신적인 <br/> 솔루션을 개발하고 있습니다. 산학연 협력을 통해 국가 등 정책·기획 연구, R&D 사업으로 경쟁력을 높이고 있습니다
        </HighlightDescription>
        
        <StatsContainer>
          {stats.map((stat, index) => (
            <StatItem
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
            >
              <StatNumber>{stat.number}</StatNumber>
              <StatTitle>{stat.title}</StatTitle>
            </StatItem>
          ))}
        </StatsContainer>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <HighlightButton to="/research">연구소 더보기</HighlightButton>
        </motion.div>
      </HighlightContent>
    </HighlightContainer>
  );
};

export default ResearchHighlight;