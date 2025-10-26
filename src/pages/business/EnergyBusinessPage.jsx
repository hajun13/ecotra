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

// 제품 섹션
const ProductSection = styled.div`
  margin-bottom: 100px;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const ProductHeader = styled.div`
  margin-bottom: 40px;
  text-align: center;
`;

const ProductTitle = styled.h2`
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

const ProductSubtitle = styled.p`
  color: var(--text-light);
  max-width: 700px;
  margin: 0 auto;
  font-size: 1.1rem;
`;

// 제품 컨텐츠
const ProductContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
  
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const ProductImage = styled(motion.div)`
  img {
    width: 100%;
    border-radius: 8px;
    box-shadow: var(--shadow);
  }
  
  @media (max-width: 992px) {
    grid-row: 1;
  }
`;

const ProductInfo = styled(motion.div)`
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

const ProductFeatures = styled.ul`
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

const ProductCTA = styled.div`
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
const ReversedProductContent = styled(ProductContent)`
  @media (min-width: 993px) {
    & > ${ProductImage} {
      order: 2;
    }
    & > ${ProductInfo} {
      order: 1;
    }
  }
`;

const EnergyBusinessPage = () => {
  // 페이지 로드 시 스크롤 위치 상단으로 이동
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageContainer>
      {/* 페이지 헤더 */}
      <PageHeader>
        <div className="container">
          <PageTitle>에너지 사업</PageTitle>
          <PageDescription>
            에코트라의 에너지 사업은 첨단 기술과 혁신적인 솔루션으로<br/>
            에너지 효율성을 극대화하여 기업과 환경 모두에 기여합니다.
          </PageDescription>
        </div>
      </PageHeader>

      {/* 서브 네비게이션 */}
      <SubNav>
        <SubNavContent>
          <SubNavLink to="/business/energy" className="active">에너지 사업</SubNavLink>
          <SubNavLink to="/business/mro">MRO 사업</SubNavLink>
          <SubNavLink to="/business/interior">인테리어 사업</SubNavLink>
        </SubNavContent>
      </SubNav>

      {/* 제품 소개 섹션 */}
      <Section>
        <SectionContent>
          {/* 엔세이버 */}
          <ProductSection id="ensaver">
            <ProductHeader>
              <ProductTitle>에너지 절감 솔루션</ProductTitle>
              <ProductSubtitle>
                에코트라는 혁신적인 에너지 절감 기술을 통해 기업의 운영 비용 절감과 환경 보호에 기여합니다.
              </ProductSubtitle>
            </ProductHeader>
            
            <ProductContent>
              <ProductImage
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img src="/assets/images/ensaver.png" alt="엔세이버 제품 이미지" />
              </ProductImage>
              
              <ProductInfo
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3>엔세이버 (폐수열 회수장치)</h3>
                <p>
                  엔세이버는 배출되는 폐수의 열을 회수하여 에너지 비용을 절감하는 혁신적인 장치입니다. 
                  산업 현장, 상업 시설, 대형 건물 등 다양한 분야에서 활용 가능합니다.
                </p>
                
                <ProductFeatures>
                  <li>열 교환 효율 최대 95%로 에너지 비용 대폭 절감</li>
                  <li>자동 세척 시스템으로 유지보수 비용 최소화</li>
                  <li>내구성 높은 소재 사용으로 10년 이상 수명 보장</li>
                  <li>설치 공간 최소화 설계 및 모듈형 구조로 확장 용이</li>
                  <li>실시간 모니터링 시스템 연동 가능</li>
                </ProductFeatures>
                
                <p>
                  에코트라의 엔세이버는 최소한의 투자로 최대의 효과를 얻을 수 있는 솔루션으로, 
                  일반적으로 1-3년 내에 투자 비용 회수가 가능합니다.
                </p>
                
                <ProductCTA>
                  <Link to="/contact">문의하기</Link>
                </ProductCTA>
              </ProductInfo>
            </ProductContent>
          </ProductSection>

          {/* 수중카메라 */}
          <ProductSection id="underwater-camera">
            <ReversedProductContent>
              <ProductImage
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img src="/assets/images/Underwater_Camera.png" alt="수중카메라 제품 이미지" />
              </ProductImage>
              
              <ProductInfo
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3>특수 수중카메라</h3>
                <p>
                  해난구조 및 해저 작업용 특수 카메라는 극한 환경에서도 안정적인 성능을 발휘하는 첨단 장비입니다. 
                  고압, 저온 환경에서 선명한 영상을 제공하여 해양 작업의 효율성과 안전성을 높입니다.
                </p>
                
                <ProductFeatures>
                  <li>최대 300m 수심까지 작동 가능한 내압 설계</li>
                  <li>4K 고해상도 영상 제공</li>
                  <li>저조도 환경에서도 선명한 영상 캡처</li>
                  <li>원격 조작 및 실시간 모니터링 시스템</li>
                  <li>해양 환경에 적합한 내부식성 소재 사용</li>
                </ProductFeatures>
                
                <p>
                  해양 구조대, 해양 연구기관, 해양 건설 업체 등에 공급되며, 사용 환경에 맞는 맞춤형 시스템 구축도 가능합니다.
                </p>
                
                <ProductCTA>
                  <Link to="/contact">문의하기</Link>
                </ProductCTA>
              </ProductInfo>
            </ReversedProductContent>
          </ProductSection>

          {/* 연료필터 */}
          <ProductSection id="fuel-filter">
            <ProductContent>
              <ProductImage
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img src="/assets/images/fuelfilter.png" alt="연료필터 제품 이미지" />
              </ProductImage>
              
              <ProductInfo
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3>차량용 연료필터</h3>
                <p>
                  에코트라의 고성능 연료필터는 자동차 및 산업용 엔진의 성능과 수명을 향상시키는 제품입니다. 
                  최신 필터링 기술을 적용하여 연료 효율을 극대화하고 배출가스를 줄입니다.
                </p>
                
                <ProductFeatures>
                  <li>최신 필터링 기술로 99.9% 불순물 제거</li>
                  <li>연비 향상 및 엔진 보호 효과</li>
                  <li>내구성 강한 소재로 장기간 사용 가능</li>
                  <li>다양한 차종 및 산업용 엔진에 적용 가능</li>
                  <li>간편한 교체로 유지보수 용이</li>
                </ProductFeatures>
                
                <p>
                  국내외 다양한 자동차 제조사 및 정비소에 공급되고 있으며, OEM 납품 및 맞춤형 제작도 가능합니다.
                </p>
                
                <ProductCTA>
                  <Link to="/contact">문의하기</Link>
                </ProductCTA>
              </ProductInfo>
            </ProductContent>
          </ProductSection>

          
        </SectionContent>
      </Section>
    </PageContainer>
  );
};

export default EnergyBusinessPage;