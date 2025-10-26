import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';

// 스타일 컴포넌트
const HeaderContainer = styled.header`
position: fixed;
width: 100%;
top: 0;
left: 0;
z-index: 1000;
background-color: white;
box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
transition: all 0.3s ease;
`;

const HeaderContent = styled.div`
display: flex;
justify-content: space-between;
align-items: center;
max-width: 1200px;
margin: 0 auto;
padding: 0 20px;
height: 80px;
`;

const Logo = styled(Link)`
display: flex;
align-items: center;
text-decoration: none;

img {
    height: 40px;
    margin-right: 10px;
}

span {
    font-size: 24px;
    font-weight: 700;
    color: #4a3c8c;
}
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  
  @media (max-width: 768px) {
    display: ${({ isOpen }) => (isOpen ? 'flex' : 'none')};
    flex-direction: column;
    position: absolute;
    top: 80px;
    left: 0;
    width: 100%;
    background-color: white;
    box-shadow: 0 10px 10px rgba(0, 0, 0, 0.1);
    padding: 20px 0;
  }
`;

const NavLink = styled(Link)`
  margin: 0 15px;
  text-decoration: none;
  color: #333;
  font-weight: 500;
  position: relative;
  padding: 10px 5px;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background-color: #4a3c8c;
    transition: width 0.3s ease;
  }
  
  &.active, &:hover {
    color: #4a3c8c;
    
    &:after {
      width: 100%;
    }
  }
  
  @media (max-width: 768px) {
    margin: 10px 0;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  // 스크롤에 따른 헤더 스타일 변경
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // 모바일 메뉴 토글
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  
  // 현재 경로에 따른 active 클래스 추가
  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return 'active';
    if (path !== '/' && location.pathname.startsWith(path)) return 'active';
    return '';
  };
  
  return (
    <HeaderContainer style={{ height: scrolled ? '70px' : '80px' }}>
      <HeaderContent>
        <Logo to="/">
          <img src="/logo.png" alt="에코트라 로고" />
          <span>에코트라</span>
        </Logo>
        
        <MobileMenuButton onClick={toggleMenu}>
          {isOpen ? '✕' : '☰'}
        </MobileMenuButton>
        
        <Nav isOpen={isOpen}>
        <NavLink to="/" className={isActive('/')}>홈</NavLink>
        <NavLink to="/about" className={isActive('/about')}>회사소개</NavLink>
        <NavLink to="/business/energy" className={isActive('/business')}>사업영역</NavLink>
        <NavLink to="/research" className={isActive('/research')}>기업부설연구소</NavLink>
          <NavLink to="https://ecotramall.com" target="_blank" rel="noopener noreferrer">온라인몰</NavLink>
          <NavLink to="/contact" className={isActive('/contact')}>고객문의</NavLink>
        </Nav>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;