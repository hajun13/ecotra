import React from 'react';
import styled from 'styled-components';
import Header from './Header';
import Footer from './Footer';

const Main = styled.main`
  min-height: calc(100vh - 200px); // 헤더와 푸터 높이를 고려한 최소 높이
  padding-top: 80px; // 헤더 높이
`;

const Layout = ({ children }) => {
return (
    <>
    <Header />
    <Main>{children}</Main>
    <Footer />
    </>
);
};

export default Layout;