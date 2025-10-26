import React, { useEffect } from 'react';
import Hero from '../components/home/Hero';
import BusinessSection from '../components/home/BusinessSection';
import AboutSection from '../components/home/AboutSection';
import ResearchHighlight from '../components/home/ResearchHighlight';
import ClientsSection from '../components/home/ClientsSection';

const HomePage = () => {
  // 페이지 로드 시 스크롤 위치 상단으로 이동
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Hero 
        title={<span>친환경 에너지 솔루션의<br />선두주자</span>}
        description="에코트라는 미래를 위한 지속 가능한 발전과 함께합니다. 에너지 사업, MRO, 인테리어 사업 등 다양한 분야에서 고객의 니즈에 맞는 최적의 솔루션을 제공합니다."
        backgroundImage="/assets/images/hero-bg.jpg"
      />
      <BusinessSection 
        title="주요 사업 영역"
        description="에코트라는 다양한 분야에서 지속 가능한 발전과 혁신적인 솔루션을 제공합니다."
      />
      <AboutSection />
      <ResearchHighlight />
      <ClientsSection />
    </>
  );
};

export default HomePage;