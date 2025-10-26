import React, { useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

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

// 회사 개요 섹션
const CompanyOverviewGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
  
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const OverviewImage = styled(motion.div)`
  img {
    width: 100%;
    border-radius: 8px;
    box-shadow: var(--shadow);
  }
  
  @media (max-width: 992px) {
    order: -1;
  }
`;

const OverviewContent = styled(motion.div)`
  h2 {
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
  }
  
  p {
    margin-bottom: 15px;
    line-height: 1.7;
    color: var(--text-light);
  }
`;

// 연혁 섹션
const HistoryContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  padding: 40px 0;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    height: 100%;
    background-color: var(--primary-light);
    
    @media (max-width: 768px) {
      left: 30px;
    }
  }
`;

const HistoryHeader = styled.div`
  text-align: center;
  margin-bottom: 50px;
  
  h2 {
    font-size: 2.2rem;
    margin-bottom: 20px;
    display: inline-block;
    position: relative;
    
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
  }
  
  p {
    max-width: 600px;
    margin: 0 auto;
    color: var(--text-light);
  }
`;

// HistoryItem 컴포넌트 수정
const HistoryItem = styled(motion.div)`
  position: relative;
  margin-bottom: 50px;
  width: 45%;
  
  ${props => props.isLeft ? 'margin-right: auto;' : 'margin-left: auto;'}
  
  &:before {
    content: '';
    position: absolute;
    top: 20px;
    width: 20px;
    height: 20px;
    background-color: white;
    border: 3px solid var(--primary);
    border-radius: 50%;
    z-index: 1;
    
    ${props => props.isLeft ? 
      'right: -54px;' : // 오른쪽 원 위치 조정
      'left: -54px;'    // 왼쪽 원 위치 조정
    }
    
    @media (max-width: 768px) {
      left: -30px; // 모바일에서의 원 위치 조정
    }
  }
  
  @media (max-width: 768px) {
    width: 80%;
    margin-left: 60px;
  }
`;

const HistoryYear = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 10px;
  color: var(--primary);
`;

const HistoryContent = styled.div`
  background-color: white;
  padding: 25px;
  border-radius: 8px;
  box-shadow: var(--shadow);
  
  h4 {
    margin-bottom: 15px;
  }
  
  ul {
    margin: 0;
    padding-left: 20px;
  }
  
  li {
    color: var(--text-light);
    margin-bottom: 8px;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
`;

// 비전 및 미션 섹션
const VisionContainer = styled.div`
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
`;

const VisionHeader = styled.div`
  margin-bottom: 50px;
  
  h2 {
    font-size: 2.2rem;
    margin-bottom: 20px;
    display: inline-block;
    position: relative;
    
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
  }
  
  p {
    max-width: 600px;
    margin: 0 auto;
    color: var(--text-light);
  }
`;

const VisionMissionGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const VisionMissionCard = styled(motion.div)`
  background-color: white;
  padding: 40px 30px;
  border-radius: 8px;
  box-shadow: var(--shadow);
  text-align: left;
  height: 100%;
  
  h3 {
    font-size: 1.8rem;
    margin-bottom: 20px;
    color: var(--primary);
    position: relative;
    padding-bottom: 15px;
    
    &:after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 40px;
      height: 3px;
      background-color: var(--primary);
    }
  }
  
  p {
    color: var(--text-light);
    line-height: 1.8;
  }
`;

// 조직도 섹션
const OrganizationContainer = styled.div`
  max-width: 900px;
  margin: 0 auto;
`;

const OrganizationHeader = styled.div`
  text-align: center;
  margin-bottom: 50px;
  
  h2 {
    font-size: 2.2rem;
    margin-bottom: 20px;
    display: inline-block;
    position: relative;
    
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
  }
  
  p {
    max-width: 600px;
    margin: 0 auto;
    color: var(--text-light);
  }
`;

const OrgChart = styled(motion.div)`
  position: relative;
`;

const OrgLevel = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 50px;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -25px;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    height: 25px;
    background-color: var(--primary-light);
  }
  
  &:last-child:after {
    display: none;
  }
`;

const OrgBox = styled.div`
  background-color: white;
  padding: 15px 25px;
  border-radius: 8px;
  box-shadow: var(--shadow);
  text-align: center;
  min-width: 180px;
  
  h4 {
    font-size: 1.2rem;
    margin-bottom: 5px;
    color: var(--primary);
  }
  
  p {
    font-size: 0.9rem;
    margin-bottom: 0;
    color: var(--text-light);
  }
`;

const OrgBranches = styled.div`
  position: relative;
  
  &:before {
    content: '';
    position: absolute;
    top: -25px;
    left: 50%;
    transform: translateX(-50%);
    width: 70%;
    height: 2px;
    background-color: var(--primary-light);
  }
`;

const OrgDepartments = styled.div`
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 45px;
  }
`;

const OrgDepartment = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  
  &:before {
    content: '';
    position: absolute;
    top: -23px;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    height: 23px;
    background-color: var(--primary-light);
  }
  
  @media (max-width: 768px) {
    &:before {
      height: 25px;
      top: -25px;
    }
  }
`;

const AboutPage = () => {
  // 페이지 로드 시 스크롤 위치 상단으로 이동
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // 회사 연혁 데이터
// 회사 연혁 데이터
const historyData = [
  {
    year: '2024',
    title: '동천 기업부설연구소 등록', 
    items: [
      '아연정광 R&D과제 진행중',
      '장애인표준사업장 MRO사업 진출',
      '나라장터(G2B)사업 개시',
      '열교환기 내수판매 - 성남종합스포츠센터, 세종청사 제작 및 납품설치',
      '특수수중카메라 개발/판매개시',
      '수중카메라 내수판매 - ㈜원컴퍼니 납품',
      '국책(용역)수행 - 해양수산부 용역과제 / 인도네시아 및 파푸아뉴기니 ODA사업 분석 및 조사',
      '해양수산부 용역과제 / 수산기자재외 분석 및 조사',
      '한국수산자원공단 낚시진흥 기본계획 및 연근해 고객만족도 분석 및 조사외',
      '한국무역보험공사 ESG동향보고',
      '한국부동산원 분석 및 조사 보고',
      '해양경찰청 수상레저관련법 조사 및 분석보고'
    ]
  },
  {
    year: '2023',
    title: '해양경찰청 수중카메라제작 및 납품', 
    items: [
      '해양경찰청(인천,동해,제주도) 수중카메라제작 및 납품',
      '국책(용역)과제수행 - 해양수산부 용역과제 / 수산기자재외 분석 및 조사외',
      '한국무역보험공사 ESG동향보고',
      '한국부동산원 분석 및 조사 보고',
      '공동대표 취임 (윤승열)',
      '본사 주소변경 (서울->이천)',
      '열교환기 내수판매 - 부성TFC 열교환기 제작 및 납품'
    ]
  },
  {
    year: '2022',
    title: '공장이전(이천공장매매)', 
    items: [
      'R&D 과제수행 - 해양수산부 은하수산 (집단급식용 수산물 밀키트개발 R&D과제)',
      '열교환기 해외수출 - PT.IDOLA 해외수출 (인도네시아)'
    ]
  },
  {
    year: '2021',
    title: '서울 기업부설연구소 등록', 
    items: [
      'R&D 과제수행 - 해양수산부 한국식품연구원 (신선유통 스마트 기술개발 R&D과제)',
      '해양수산부 부경대학교 (내수면 순환여과양식 시스템 R&D과제)',
      '해양문화재연구소 수중카메라제작 및 납품',
      '열교환기 내수판매 - 포항시, 청주교육대 열교환기 제작 및 납품',
      '인테리어 사업개시 - 종로구청 화장실 공사, 춘천토이박물관 리모델링외'
    ]
  },
  {
    year: '2020',
    title: 'MRO 및 온라인몰 사업 개시', 
    items: [
      'www.ecotramall.com',
      '수중카메라 사업 개시',
      '열교환기 내수판매 및 해외수출 - 충주, 성남시체육관 열교환기 제작 및 납품',
      'SEIYA 해외수출 (일본)'
    ]
  },
  {
    year: '2019',
    title: '종사업장 및 공장등록',
    items: [
      '종사업장 및 공장등록 (일산 제1공장, 안산 제2공장)',
      '에너지절약설비 기기 및 자동차 연료펌프 사업 개시',
      'PT.NAGASATI & HR TEXTILE 열교환기 제작 및 해외수출 (인도네시아,방글라데시)',
      '경기도 고양시 열교환기 제작 및 납품'
    ]
  },
  {
    year: '2018',
    title: '한국무역협회 등록',
    items: [
      '한국무역협회 등록'
    ]
  },
  {
    year: '2017',
    title: '회사 설립',
    items: [
      '회사 설립 (서울사무소 설립)'
    ]
  }
];

  return (
    <PageContainer>
      {/* 페이지 헤더 */}
      <PageHeader>
        <div className="container">
          <PageTitle>회사 소개</PageTitle>
          <PageDescription>
            에코트라는 혁신적인 에너지 솔루션과 종합 비즈니스 서비스를 제공하는 기업으로,<br/>
            지속 가능한 미래를 위한 새로운 가치를 창출합니다.
          </PageDescription>
        </div>
      </PageHeader>

      {/* 회사 개요 섹션 */}
      <Section>
        <SectionContent>
          <CompanyOverviewGrid>
            <OverviewContent
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2>에코트라 소개</h2>
              <p>
                에코트라는 2017년 설립 이후 지속적인 성장과 혁신을 통해 에너지, MRO, 인테리어 등 다양한 분야에서 전문성을 갖춘 기업으로 발전해왔습니다.
              </p>
              <p>
                친환경 에너지 기술 개발과 효율적인 자원 활용을 통해 고객에게 최상의 가치를 제공하고, 기업부설연구소를 통한 국가 등 정책·기획 연구, R&D 사업등을 참여하며 미래 성장 동력을 확보하고 있습니다.
              </p>
              <p>
                고객 중심의 서비스 정신과 전문성을 바탕으로 다양한 산업 분야에서 신뢰받는 파트너로서 함께 성장해 나가고 있습니다.
              </p>
            </OverviewContent>
            <OverviewImage
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <img src="/assets/images/about-image.jpg" alt="에코트라 회사 이미지" />
            </OverviewImage>
          </CompanyOverviewGrid>
        </SectionContent>
      </Section>

      {/* 연혁 섹션 */}
      <Section bgColor="#f5f5f5">
        <SectionContent>
          <HistoryHeader>
            <h2>회사 연혁</h2>
            <p>에코트라가 걸어온 성장의 발자취입니다.</p>
          </HistoryHeader>
          
          <HistoryContainer>
            {historyData.map((item, index) => (
              <HistoryItem 
                key={index}
                isLeft={index % 2 === 0}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <HistoryYear>{item.year}</HistoryYear>
                <HistoryContent>
                  <h4>{item.title}</h4>
                  <ul>
                    {item.items.map((listItem, i) => (
                      <li key={i}>{listItem}</li>
                    ))}
                  </ul>
                </HistoryContent>
              </HistoryItem>
            ))}
          </HistoryContainer>
        </SectionContent>
      </Section>

      {/* 비전 및 미션 섹션 */}
      <Section>
        <SectionContent>
          <VisionContainer>
            <VisionHeader>
              <h2>비전 및 미션</h2>
              <p>에코트라가 추구하는 가치와 목표입니다.</p>
            </VisionHeader>
            
            <VisionMissionGrid>
              <VisionMissionCard
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h3>비전</h3>
                <p>
                  지속 가능한 미래를 위한 혁신적인 솔루션을 제공하여 글로벌 선도 기업으로 성장한다.
                </p>
                <p>
                  친환경 기술과 효율적인 비즈니스 모델을 통해 고객과 사회에 새로운 가치를 창출하는 기업이 된다.
                </p>
              </VisionMissionCard>
              
              <VisionMissionCard
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3>미션</h3>
                <p>
                  혁신적인 에너지 기술과 맞춤형 비즈니스 솔루션을 통해 고객의 가치를 극대화한다.
                </p>
                <p>
                  지속적인 연구 개발과 품질 향상으로 산업 발전에 기여하고 환경 보전에 앞장선다.
                </p>
                <p>
                  고객, 직원, 협력사와 함께 성장하는 상생의 기업 문화를 구축한다.
                </p>
              </VisionMissionCard>
            </VisionMissionGrid>
          </VisionContainer>
        </SectionContent>
      </Section>

      {/* 조직도 섹션 */}
      <Section bgColor="#f5f5f5">
        <SectionContent>
          <OrganizationContainer>
            <OrganizationHeader>
              <h2>조직도</h2>
              <p>에코트라의 조직 구성입니다.</p>
            </OrganizationHeader>
            
            <OrgChart
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <OrgLevel>
                <OrgBox>
                  <h4>대표이사</h4>
                  <p>CEO</p>
                </OrgBox>
              </OrgLevel>
              
              <OrgLevel>
                <OrgBox>
                  <h4>경영지원본부</h4>
                  <p>Management</p>
                </OrgBox>
              </OrgLevel>
              
              <OrgBranches>
                <OrgDepartments>
                  <OrgDepartment>
                    <OrgBox>
                      <h4>에너지사업부</h4>
                      <p>Energy Division</p>
                    </OrgBox>
                  </OrgDepartment>
                  
                  <OrgDepartment>
                    <OrgBox>
                      <h4>MRO사업부</h4>
                      <p>MRO Division</p>
                    </OrgBox>
                  </OrgDepartment>
                  
                  <OrgDepartment>
                    <OrgBox>
                      <h4>인테리어사업부</h4>
                      <p>Interior Division</p>
                    </OrgBox>
                  </OrgDepartment>
                  
                  <OrgDepartment>
                    <OrgBox>
                      <h4>기업부설연구소</h4>
                      <p>R&D Institute</p>
                    </OrgBox>
                  </OrgDepartment>
                </OrgDepartments>
              </OrgBranches>
            </OrgChart>
          </OrganizationContainer>
        </SectionContent>
      </Section>
    </PageContainer>
  );
};

export default AboutPage;