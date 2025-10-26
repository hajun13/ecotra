import React, { useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// 페이지 컨테이너
const PageContainer = styled.div`
  margin-top: 80px;
`;

// 페이지 헤더 섹션
const PageHeader = styled.div`
  background-color: var(--primary);
  color: white;
  padding: 60px 0;
  text-align: center;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: white;
`;

const PageDescription = styled.p`
  max-width: 800px;
  margin: 0 auto;
  font-size: 1.1rem;
  line-height: 1.6;
`;

// 섹션 컨테이너
const Section = styled.section`
  padding: 80px 0;
  background-color: ${props => props.bgColor || 'white'};
`;

const SectionContent = styled.div`
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
`;

// 서브 네비게이션
const SubNav = styled.div`
  background-color: white;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  position: sticky;
  top: 80px;
  z-index: 100;
`;

const SubNavContent = styled.div`
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
  display: flex;
  overflow-x: auto;
  
  @media (max-width: 768px) {
    justify-content: flex-start;
  }
`;

const SubNavLink = styled(Link)`
  padding: 20px 25px;
  white-space: nowrap;
  color: var(--text);
  text-decoration: none;
  position: relative;
  font-weight: 500;
  
  &.active {
    color: var(--primary);
    
    &:after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background-color: var(--primary);
    }
  }
  
  &:hover {
    color: var(--primary);
  }
`;

// 서비스 섹션
const ServiceSection = styled.div`
  margin-bottom: 100px;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const ServiceHeader = styled.div`
  margin-bottom: 40px;
  text-align: center;
`;

const ServiceTitle = styled.h2`
  font-size: 2.2rem;
  margin-bottom: 15px;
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

const ServiceSubtitle = styled.p`
  color: var(--text-light);
  max-width: 700px;
  margin: 0 auto;
  font-size: 1.1rem;
`;

// 서비스 컨텐츠
const ServiceContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
  
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const ServiceImage = styled(motion.div)`
  img {
    width: 100%;
    border-radius: 8px;
    box-shadow: var(--shadow);
  }
  
  @media (max-width: 992px) {
    grid-row: 1;
  }
`;

const ServiceInfo = styled(motion.div)`
  h3 {
    font-size: 1.8rem;
    margin-bottom: 20px;
    color: var(--primary);
  }
  
  p {
    margin-bottom: 15px;
    line-height: 1.7;
    color: var(--text-light);
  }
`;

const ServiceFeatures = styled.ul`
  margin: 25px 0;
  padding-left: 20px;
  
  li {
    margin-bottom: 10px;
    position: relative;
    padding-left: 15px;
    
    &:before {
      content: '';
      position: absolute;
      top: 10px;
      left: 0;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: var(--primary);
    }
  }
`;

const ServiceCTA = styled.div`
  margin-top: 30px;
  
  a {
    display: inline-block;
    padding: 12px 25px;
    background-color: var(--primary);
    color: white;
    border-radius: 4px;
    text-decoration: none;
    font-weight: 500;
    transition: all 0.3s ease;
    
    &:hover {
      background-color: var(--primary-dark);
      transform: translateY(-3px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }
  }
`;

// 이미지 순서 조정 (홀수/짝수 섹션)
const ReversedServiceContent = styled(ServiceContent)`
  @media (min-width: 993px) {
    & > ${ServiceImage} {
      order: 2;
    }
    & > ${ServiceInfo} {
      order: 1;
    }
  }
`;

// 고객사 로고 섹션
const ClientsSection = styled.div`
  margin-top: 60px;
`;

const ClientsTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 30px;
  text-align: center;
`;

const ClientLogos = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  @media (max-width: 576px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const ClientLogo = styled(motion.div)`
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: var(--shadow);
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100px;
  
  img {
    max-width: 100%;
    max-height: 80px;
    filter: grayscale(100%);
    opacity: 0.7;
    transition: all 0.3s ease;
  }
  
  &:hover img {
    filter: grayscale(0%);
    opacity: 1;
  }
`;

const MroBusinessPage = () => {
  // 페이지 로드 시 스크롤 위치 상단으로 이동
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageContainer>
      {/* 페이지 헤더 */}
      <PageHeader>
        <div className="container">
          <PageTitle>MRO 사업</PageTitle>
          <PageDescription>
            에코트라의 MRO 사업은 학교, 지자체, 기업을 위한 맞춤형 통합 구매대행 및 물품 납품 서비스를 제공합니다.<br/>
            고객의 필요에 맞는 최적의 제품을 적시에 공급하여 업무 효율성을 높이고 비용을 절감합니다.
          </PageDescription>
        </div>
      </PageHeader>

      {/* 서브 네비게이션 */}
      <SubNav>
        <SubNavContent>
          <SubNavLink to="/business/energy">에너지 사업</SubNavLink>
          <SubNavLink to="/business/mro" className="active">MRO 사업</SubNavLink>
          <SubNavLink to="/business/interior">인테리어 사업</SubNavLink>
        </SubNavContent>
      </SubNav>

      {/* 서비스 소개 섹션 */}
      <Section>
        <SectionContent>
          {/* 학교 맞춤형 사업 */}
          <ServiceSection id="school-service">
            <ServiceHeader>
              <ServiceTitle>MRO 서비스</ServiceTitle>
              <ServiceSubtitle>
                에코트라는 다양한 고객의 니즈에 맞는 맞춤형 MRO 서비스를 제공합니다.
              </ServiceSubtitle>
            </ServiceHeader>
            
            <ServiceContent>
              <ServiceImage
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img src="/assets/images/school.png" alt="학교 맞춤형 MRO 서비스" />
              </ServiceImage>
              
              <ServiceInfo
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3>학교 맞춤형 사업</h3>
                <p>
                  학교에서 구매하는 모든 물품의 통합 구매대행 및 납품 서비스를 제공합니다. 
                  문구류, 사무용품부터 교육기자재, 체육용품까지 학교 운영에 필요한 모든 품목을 
                  한 번에 제공하여 구매 과정을 간소화합니다.
                </p>
                
                <ServiceFeatures>
                  <li>온라인몰에 당일 탑재 가능한 신속한 서비스</li>
                  <li>긴급 시 당일 직접 배송 시행</li>
                  <li>학교별 맞춤형 상품 구성 및 납품</li>
                  <li>교육청 조달 계약 물품 공급</li>
                  <li>합리적인 가격과 높은 품질 보장</li>
                </ServiceFeatures>
                
                <p>
                  에코트라는 다년간의 학교 납품 경험을 바탕으로 교육 현장의 특성을 이해하고, 
                  학교의 예산과 일정에 맞춘 최적의 구매 솔루션을 제공합니다.
                </p>
                
                <ServiceCTA>
                  <Link to="/contact">문의하기</Link>
                </ServiceCTA>
              </ServiceInfo>
            </ServiceContent>
          </ServiceSection>

          {/* 지자체 납품 */}
          <ServiceSection id="government-service">
            <ReversedServiceContent>
              <ServiceImage
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img src="/assets/images/jonglo.png" alt="지자체 납품 서비스" />
              </ServiceImage>
              
              <ServiceInfo
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3>지자체 납품</h3>
                <p>
                  각 지자체별 필요한 화장지, 문구류 등 각종 행정 비품을 통합 납품하는 서비스입니다.
                  행정기관의 특성을 고려한 맞춤형 물품 공급으로 업무 효율성을 높이고 비용을 절감합니다.
                </p>
                
                <ServiceFeatures>
                  <li>지자체 조달 절차에 맞춘 납품 시스템</li>
                  <li>대량 주문 시 특별 할인 제공</li>
                  <li>전국 배송망을 통한 신속한 배송</li>
                  <li>각 지자체별 맞춤형 주문 관리</li>
                  <li>정기 납품 계약 서비스</li>
                </ServiceFeatures>
                
                <p>
                  행정기관의 구매 프로세스와 요구사항을 정확히 이해하고, 나라장터(G2B) 시스템을 통한
                  효율적인 납품 서비스를 제공합니다.
                </p>
                
                <ServiceCTA>
                  <Link to="/contact">문의하기</Link>
                </ServiceCTA>
              </ServiceInfo>
            </ReversedServiceContent>
          </ServiceSection>

          {/* 기업 MRO */}
          <ServiceSection id="corporate-service">
            <ServiceContent>
              <ServiceImage
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img src="/assets/images/mro.png" alt="기업 MRO 서비스" />
              </ServiceImage>
              
              <ServiceInfo
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3>기업 MRO</h3>
                <p>
                  기업 요청 상품에 대한 구매대행 및 적시/적소 배송 지원 서비스를 제공합니다.
                  사무용품, 소모품부터 산업 자재까지 기업 운영에 필요한 모든 품목을 효율적으로 관리합니다.
                </p>
                
                <ServiceFeatures>
                  <li>기업별 맞춤형 품목 관리 시스템</li>
                  <li>정기 발주 자동화 서비스</li>
                  <li>재고 관리 및 물품 보관 서비스</li>
                  <li>기업 규모에 맞는 유연한 납품 계약</li>
                  <li>전자 발주 시스템 제공</li>
                </ServiceFeatures>
                
                <p>
                  기업의 구매 프로세스를 최적화하여 물품 구매에 소요되는 시간과 비용을 절감하고,
                  핵심 비즈니스에 집중할 수 있도록 지원합니다.
                </p>
                
                <ServiceCTA>
                  <Link to="/contact">문의하기</Link>
                </ServiceCTA>
              </ServiceInfo>
            </ServiceContent>
          </ServiceSection>

          {/* 조달/납품 컨설팅 */}
          <ServiceSection id="consulting-service">
            <ReversedServiceContent>
              <ServiceImage
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img src="/assets/images/Procurement.jpg" alt="조달/납품 컨설팅 서비스" />
              </ServiceImage>
              
              <ServiceInfo
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3>조달/납품 컨설팅</h3>
                <p>
                  나라장터(G2B), 학교장터(S2B) 구매 컨설팅 및 현장관리 서비스를 제공합니다.
                  조달 시스템 활용법부터 효율적인 구매 전략 수립까지 전문적인 조언을 제공합니다.
                </p>
                
                <ServiceFeatures>
                  <li>필요시 물품선정위원회 자료 등 지원</li>
                  <li>필요시 예산 산정을 위한 기초자료 지원</li>
                  <li>조달 계약 절차 가이드 제공</li>
                  <li>맞춤형 구매 전략 수립 지원</li>
                  <li>조달 관련 법규 및 규정 안내</li>
                </ServiceFeatures>
                
                <p>
                  복잡한 조달 시스템과 절차를 쉽게 이해하고 활용할 수 있도록 돕고,
                  최적의 구매 방법을 통해 예산을 효율적으로 사용할 수 있도록 지원합니다.
                </p>
                
                <ServiceCTA>
                  <Link to="/contact">문의하기</Link>
                </ServiceCTA>
              </ServiceInfo>
            </ReversedServiceContent>
          </ServiceSection>
        </SectionContent>
      </Section>
    </PageContainer>
  );
};

export default MroBusinessPage;