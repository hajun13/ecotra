import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// 레이아웃 컴포넌트
import Layout from './components/common/Layout';

// 페이지 컴포넌트
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import EnergyBusinessPage from './pages/business/EnergyBusinessPage';
import MroBusinessPage from './pages/business/MroBusinessPage';
import InteriorBusinessPage from './pages/business/InteriorBusinessPage';
import ResearchPage from './pages/ResearchPage';
import ResearchAchievementsPage from './pages/ResearchAchievementsPage';
import ResearchPatentsPage from './pages/ResearchPatentsPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';


// 스타일
import './assets/styles/global.css';

function App() {
  return (
    <div className="App">
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/business/energy" element={<EnergyBusinessPage />} />
          <Route path="/business/mro" element={<MroBusinessPage />} />
          <Route path="/business/interior" element={<InteriorBusinessPage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/research/achievements" element={<ResearchAchievementsPage />} />
          <Route path="/research/patents" element={<ResearchPatentsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </Router>
    <ToastContainer />
    </div>
  );
}

export default App;