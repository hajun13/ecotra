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

// 프로젝트 갤러리
const Gallery = styled.div`
  margin-top: 60px;
`;

const GalleryTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 30px;
  text-align: center;
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const GalleryItem = styled(motion.div)`
  border-radius: 8px;
  overflow: hidden;
  box-shadow: var(--shadow);
  position: relative;
  height: 250px;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
  
  &:hover img {
    transform: scale(1.05);
  }
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 50%;
    background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover:after {
    opacity: 1;
  }
  
  h4 {
    position: absolute;
    bottom: 20px;
    left: 20px;
    color: white;
    z-index: 1;
    margin: 0;
    opacity: 0;
    transform: translateY(10px);
    transition: all 0.3s ease;
  }
  
  &:hover h4 {
    opacity: 1;
    transform: translateY(0);
  }
`;

// 고객사 목록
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

const InteriorBusinessPage = () => {
  // 페이지 로드 시 스크롤 위치 상단으로 이동
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // 갤러리 프로젝트 데이터
  const galleryProjects = [
    { id: 1, name: '학교 도서관 인테리어', image: 'https://via.placeholder.com/400x250?text=School+Library' },
    { id: 2, name: '공공기관 사무공간', image: 'https://via.placeholder.com/400x250?text=Office+Space' },
    { id: 3, name: '어린이집 놀이공간', image: 'https://via.placeholder.com/400x250?text=Kindergarten' },
    { id: 4, name: '아파트 커뮤니티센터', image: 'https://via.placeholder.com/400x250?text=Community+Center' },
    { id: 5, name: '기업 회의실 인테리어', image: 'https://via.placeholder.com/400x250?text=Meeting+Room' },
    { id: 6, name: '지리산 리조트 로비', image: 'https://via.placeholder.com/400x250?text=Resort+Lobby' }
  ];

  return (
    <PageContainer>
      {/* 페이지 헤더 */}
      <PageHeader>
        <div className="container">
          <PageTitle>인테리어 사업</PageTitle>
          <PageDescription>
            에코트라의 인테리어 사업은 학교, 공공기관, 기업을 위한 맞춤형 공간 디자인과<br/>
            효율적인 공간 활용을 위한 솔루션을 제공합니다.
          </PageDescription>
        </div>
      </PageHeader>

      {/* 서브 네비게이션 */}
      <SubNav>
        <SubNavContent>
          <SubNavLink to="/business/energy">에너지 사업</SubNavLink>
          <SubNavLink to="/business/mro">MRO 사업</SubNavLink>
          <SubNavLink to="/business/interior" className="active">인테리어 사업</SubNavLink>
        </SubNavContent>
      </SubNav>

      {/* 서비스 소개 섹션 */}
      <Section>
        <SectionContent>
          {/* 실내 디자인 */}
          <ServiceSection id="interior-design">
            <ServiceHeader>
              <ServiceTitle>인테리어 서비스</ServiceTitle>
              <ServiceSubtitle>
                에코트라는 공간의 가치를 높이는 맞춤형 인테리어 서비스를 제공합니다.
              </ServiceSubtitle>
            </ServiceHeader>
            
            <ServiceContent>
              <ServiceImage
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img src="/assets/images/InteriorDesign.jpg" alt="실내 디자인 서비스" />
              </ServiceImage>
              
              <ServiceInfo
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3>실내 디자인</h3>
                <p>
                  학교, 공공기관, 기업 등을 위한 전문적인 실내 디자인 및 설계, 공사 서비스를 제공합니다.
                  공간의 목적과 사용자의 니즈를 고려한 맞춤형 디자인으로 기능성과 심미성을 모두 충족시킵니다.
                </p>
                
                <ServiceFeatures>
                  <li>공간 분석 및 맞춤형 디자인 제안</li>
                  <li>3D 시뮬레이션을 통한 공간 미리보기</li>
                  <li>친환경 자재 사용 및 에너지 효율적 설계</li>
                  <li>법적 규제 및 안전 기준 준수</li>
                  <li>프로젝트 일정 및 예산 관리</li>
                </ServiceFeatures>
                
                <p>
                  피플라이프, 종로구청, 한국남동발전, 다올인테리어, 어린이집, 미성12차 아파트 등
                  다양한 고객사에 맞춤형 인테리어 서비스를 제공한 경험을 바탕으로 
                  최적의 공간 솔루션을 제안합니다.
                </p>
                
                <ServiceCTA>
                  <Link to="/contact">문의하기</Link>
                </ServiceCTA>
              </ServiceInfo>
            </ServiceContent>
          </ServiceSection>

          {/* 공간 구성 */}
          <ServiceSection id="space-planning">
            <ReversedServiceContent>
              <ServiceImage
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img src="/assets/images/SpacePlanning.jpg" alt="공간 구성 서비스" />
              </ServiceImage>
              
              <ServiceInfo
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3>공간 구성</h3>
                <p>
                  실내 디자인과 함께 공간의 효율적인 활용을 위한 가구 배치, 동선 계획 등 
                  합목적적 공간 구성 서비스를 제공합니다. 사용자의 행동 패턴과 공간의 목적을 
                  고려한 최적의 레이아웃을 설계합니다.
                </p>
                
                <ServiceFeatures>
                  <li>공간 활용도를 극대화하는 레이아웃 설계</li>
                  <li>사용자 중심의 동선 계획</li>
                  <li>기능별 공간 분할 및 연결</li>
                  <li>조명 계획 및 색채 디자인</li>
                  <li>가구 배치 시뮬레이션</li>
                </ServiceFeatures>
                
                <p>
                  학교, 사무실, 공공시설 등 다양한 공간의 특성에 맞는 맞춤형 공간 구성으로
                  공간 활용도를 높이고 사용자 경험을 향상시킵니다.
                </p>
                
                <ServiceCTA>
                  <Link to="/contact">문의하기</Link>
                </ServiceCTA>
              </ServiceInfo>
            </ReversedServiceContent>
          </ServiceSection>

          {/* 맞춤형 가구 */}
          <ServiceSection id="custom-furniture">
            <ServiceContent>
              <ServiceImage
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img src="/assets/images/CustomFurniture.jpg" alt="맞춤형 가구 서비스" />
              </ServiceImage>
              
              <ServiceInfo
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3>맞춤형 가구</h3>
                <p>
                  공간에 부합한 가구 재단, 자재 구성으로 공간 효율을 극대화하고 디자인을 활성화하는
                  맞춤형 가구 제작 서비스를 제공합니다. 표준화된 가구로는 해결할 수 없는 
                  특별한 요구사항을 충족시킵니다.
                </p>
                
                <ServiceFeatures>
                  <li>공간 특성에 맞는 맞춤형 설계</li>
                  <li>고품질 자재 사용 및 내구성 보장</li>
                  <li>기능성과 디자인의 조화</li>
                  <li>환경 친화적 자재 옵션 제공</li>
                  <li>정확한 치수 측정 및 설치 서비스</li>
                </ServiceFeatures>
                
                <p>
                  학교 도서관, 사무 공간, 상업 시설 등 다양한 공간에 최적화된 맞춤형 가구로
                  공간의 가치를 높이고 사용자의 만족도를 향상시킵니다.
                </p>
                
                <ServiceCTA>
                  <Link to="/contact">문의하기</Link>
                </ServiceCTA>
              </ServiceInfo>
            </ServiceContent>
          </ServiceSection>

          {/* 예산 컨설팅 */}
          <ServiceSection id="budget-consulting">
            <ReversedServiceContent>
              <ServiceImage
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img src="/assets/images/consulting.jpg" alt="예산 컨설팅 서비스" />
              </ServiceImage>
              
              <ServiceInfo
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3>예산 컨설팅</h3>
                <p>
                  공공부문 인테리어, 가구 구매, 맞춤형 가구 등 공간 구성에 필요한 예산 편성을 위한
                  전문적인 컨설팅 서비스를 제공합니다. 제한된 예산 내에서 최대의 효과를 얻을 수 있는
                  최적의 솔루션을 제안합니다.
                </p>
                
                <ServiceFeatures>
                  <li>프로젝트 규모 및 요구사항 분석</li>
                  <li>단계별 예산 계획 수립</li>
                  <li>비용 효율적인 자재 및 가구 추천</li>
                  <li>예산 변동 요인 분석 및 대응 방안</li>
                  <li>공공 조달 절차에 맞는 예산 편성 지원</li>
                </ServiceFeatures>
                
                <p>
                  티오피퍼니처, 위노스, 에이텍에이피, 그인토탈 등 다양한 협력사와 함께
                  고객의 니즈와 예산에 맞는 최적의 인테리어 솔루션을 제공합니다.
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

export default InteriorBusinessPage;