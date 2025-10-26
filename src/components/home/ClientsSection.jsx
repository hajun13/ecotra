import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const SectionContainer = styled.section`
  padding: 60px 0;
  background-color: white;
`;

const SectionContent = styled.div`
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2rem;
  margin-bottom: 15px;
  position: relative;
  display: inline-block;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 50px;
    height: 3px;
    background-color: var(--primary);
  }
`;

const SectionDescription = styled(motion.p)`
  color: var(--text-light);
  max-width: 700px;
  margin: 0 auto 20px;
`;

const LogoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 30px;
  align-items: center;
  
  @media (max-width: 992px) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  @media (max-width: 576px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const LogoItem = styled(motion.div)`
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  filter: grayscale(100%);
  opacity: 0.7;
  transition: all 0.3s ease;
  
  &:hover {
    filter: grayscale(0%);
    opacity: 1;
  }
  
  img {
    max-width: 100%;
    max-height: 60px;
  }
`;

const ClientsSection = () => {
  // 고객 로고 데이터
  const clients = [
    { id: 1, name: '피플라이프', image: '/assets/images/clients/client1.png' },
    { id: 2, name: '종로구청', image: '/assets/images/clients/client2.png' },
    { id: 3, name: '한국남동발전', image: '/assets/images/clients/client3.png' },
    { id: 4, name: '다올인테리어', image: '/assets/images/clients/client4.png' },
    { id: 5, name: '지리산', image: '/assets/images/clients/client5.png' },
    { id: 6, name: '아파트', image: '/assets/images/clients/client6.png' },
    { id: 7, name: '피플라이프', image: '/assets/images/clients/client7.png' },
    { id: 8, name: '종로구청', image: '/assets/images/clients/client8.png' },
    { id: 9, name: '한국남동발전', image: '/assets/images/clients/client9.png' },
    { id: 10, name: '다올인테리어', image: '/assets/images/clients/client10.png' },
    { id: 11, name: '지리산', image: '/assets/images/clients/client11.png' },
    { id: 12, name: '아파트', image: '/assets/images/clients/client12.png' },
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
            고객사 및 협력사
          </SectionTitle>
          <SectionDescription
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            함께 성장하는 에코트라의 소중한 파트너들입니다.
          </SectionDescription>
        </SectionHeader>
        
        <LogoGrid>
          {clients.map((client, index) => (
            <LogoItem
              key={client.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 0.7, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 * (index % 6) }}
            >
              <img src={client.image} alt={client.name} />
            </LogoItem>
          ))}
        </LogoGrid>
      </SectionContent>
    </SectionContainer>
  );
};

export default ClientsSection;