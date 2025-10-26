import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const FooterContainer = styled.footer`
background-color: #333;
color: #fff;
padding: 50px 0 30px;
`;

const FooterContent = styled.div`
max-width: 1200px;
margin: 0 auto;
padding: 0 20px;
display: grid;
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
gap: 30px;
`;

const FooterSection = styled.div`
margin-bottom: 20px;
`;

const FooterTitle = styled.h3`
color: #fff;
margin-bottom: 20px;
font-size: 18px;
font-weight: 600;

&:after {
    content: '';
    display: block;
    width: 40px;
    height: 2px;
    background-color: #4a3c8c;
    margin-top: 10px;
}
`;

const FooterLinks = styled.ul`
list-style: none;
padding: 0;
margin: 0;
`;

const FooterLink = styled.li`
margin-bottom: 10px;

a {
    color: #ccc;
    text-decoration: none;
    transition: color 0.3s ease;
    
    &:hover {
    color: #fff;
    }
}
`;

const ContactInfo = styled.div`
margin-bottom: 10px;
display: flex;
align-items: flex-start;

i {
    margin-right: 10px;
    color: #4a3c8c;
}
`;

const Copyright = styled.div`
max-width: 1200px;
margin: 0 auto;
padding: 20px;
text-align: center;
border-top: 1px solid rgba(255, 255, 255, 0.1);
margin-top: 30px;
font-size: 14px;
color: #999;
`;

const Footer = () => {
return (
    <FooterContainer>
<FooterContent>
        <FooterSection>
          <FooterTitle>사업 영역</FooterTitle>
          <FooterLinks>
            <FooterLink>
              <Link to="/business/energy">에너지 사업</Link>
            </FooterLink>
            <FooterLink>
              <Link to="/business/mro">MRO 사업</Link>
            </FooterLink>
            <FooterLink>
              <Link to="/business/interior">인테리어 사업</Link>
            </FooterLink>
          </FooterLinks>
        </FooterSection>
        
        <FooterSection>
          <FooterTitle>빠른 링크</FooterTitle>
          <FooterLinks>
            <FooterLink>
              <Link to="/about">회사소개</Link>
            </FooterLink>
            <FooterLink>
              <Link to="/research">기업부설연구소</Link>
            </FooterLink>
            <FooterLink>
              <a href="https://ecotramall.com" target="_blank" rel="noopener noreferrer">온라인몰</a>
            </FooterLink>
            <FooterLink>
              <Link to="/contact">고객문의</Link>
            </FooterLink>
          </FooterLinks>
        </FooterSection>
        
        <FooterSection>
          <FooterTitle>뉴스레터 구독</FooterTitle>
          <p style={{ color: '#ccc', marginBottom: '15px' }}>
            에코트라의 최신 소식과 프로모션 정보를 받아보세요.
          </p>
          <form>
            <input 
              type="email" 
              placeholder="이메일 주소" 
              style={{ 
                padding: '10px', 
                width: '100%', 
                marginBottom: '10px',
                borderRadius: '4px',
                border: 'none'
              }} 
            />
            <button 
              type="submit" 
              style={{ 
                padding: '10px 15px', 
                backgroundColor: '#4a3c8c', 
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              구독하기
            </button>
          </form>
        </FooterSection>
      </FooterContent>
      
      <Copyright>
        <p>(본사) 서울특별시 중구 세종대로 21길 49, 본관 305호<br/>
        (기업부설연구소) 경기도 용인시 수지구 신수로767 U TOWER 1809호<br/>
        (지식산업연구소) 서울특별시 중구 세종대로 21길 49, 본관 503호<br/>
        Tel : 02-722-0888    Email : ecotra@ecotra.kr <br/>
        &copy; {new Date().getFullYear()} (주)에코트라. All Rights Reserved.</p>
      </Copyright>
    </FooterContainer>
  );
};

export default Footer;