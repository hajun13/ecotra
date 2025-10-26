import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const HeroContainer = styled.section`
  height: 80vh;
  min-height: 600px;
  position: relative;
  display: flex;
  align-items: center;
  background-color: #f5f5f5;
  overflow: hidden;

  @media (max-width: 768px) {
    height: auto;
    padding: 100px 0 50px;
  }
`;

const HeroBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.1) 100%);
    z-index: 2;
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  position: relative;
  z-index: 3;
  width: 100%;
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const HeroText = styled.div`
  color: white;
  
  h1 {
    font-size: 3rem;
    margin-bottom: 20px;
    color: white;
    
    @media (max-width: 768px) {
      font-size: 2.5rem;
    }
  }
  
  p {
    font-size: 1.2rem;
    margin-bottom: 30px;
    line-height: 1.6;
    max-width: 500px;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  
  @media (max-width: 576px) {
    flex-direction: column;
    gap: 10px;
  }
`;

const Button = styled(Link)`
  display: inline-block;
  padding: 12px 30px;
  border-radius: 4px;
  font-weight: 500;
  text-align: center;
  transition: all 0.3s ease;
  
  &.primary {
    background-color: var(--primary);
    color: white;
    
    &:hover {
      background-color: var(--primary-dark);
    }
  }
  
  &.secondary {
    background-color: transparent;
    border: 2px solid white;
    color: white;
    
    &:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
  }
`;

const HeroImage = styled(motion.div)`
  @media (max-width: 768px) {
    display: none;
  }
`;

const Hero = ({ 
  title = "친환경 에너지 솔루션의 선두주자",
  description = "에코트라는 미래를 위한 지속 가능한 발전과 함께합니다. 에너지 사업, MRO, 인테리어 사업 등 다양한 분야에서 고객의 니즈에 맞는 최적의 솔루션을 제공합니다.",
  backgroundImage = "/assets/images/hero-bg.jpg",
  primaryButtonText = "사업 분야",
  primaryButtonLink = "/business/energy",
  secondaryButtonText = "회사 소개",
  secondaryButtonLink = "/about"
}) => {
  // 애니메이션 변수
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.3,
        delayChildren: 0.3
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <HeroContainer>
      <HeroBackground>
        <img src={backgroundImage} alt="에코트라 배경" />
      </HeroBackground>
      
      <HeroContent>
        <HeroGrid>
          <HeroText as={motion.div} 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 variants={itemVariants}>{title}</motion.h1>
            <motion.p variants={itemVariants}>{description}</motion.p>
            
            <ButtonGroup as={motion.div} variants={itemVariants}>
              <Button to={primaryButtonLink} className="primary">
                {primaryButtonText}
              </Button>
              <Button to={secondaryButtonLink} className="secondary">
                {secondaryButtonText}
              </Button>
            </ButtonGroup>
          </HeroText>
          
          <HeroImage
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {/* 여기에 이미지나 일러스트레이션 추가 가능 */}
            
          </HeroImage>
        </HeroGrid>
      </HeroContent>
    </HeroContainer>
  );
}



export default Hero;