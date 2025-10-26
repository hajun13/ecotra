import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

// API 기본 URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

// API 서비스
const achievementsAPI = {
  getAll: async () => {
    try {
      const response = await axios.get(`${API_URL}/achievements`);
      return response.data;
    } catch (error) {
      console.error('Error fetching achievements:', error);
      throw error;
    }
  },
  
  getById: async (id) => {
    try {
      const response = await axios.get(`${API_URL}/achievements/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching achievement ${id}:`, error);
      throw error;
    }
  },
  
  create: async (achievementData) => {
    try {
      // ID 필드가 포함되어 있는지 확인하고 ID가 없으면 제거
      const dataToSend = { ...achievementData };
      if (dataToSend.id === null || dataToSend.id === undefined) {
        delete dataToSend.id; // ID 필드를 제거하여 서버가 새 ID를 할당하도록 함
      }
      
      const response = await axios.post(`${API_URL}/achievements`, dataToSend);
      return response.data;
    } catch (error) {
      console.error('Error creating achievement:', error);
      throw error;
    }
  },
  
  update: async (id, achievementData) => {
    try {
      // id를 숫자로 확인
      const numericId = parseInt(id);
      if (isNaN(numericId)) {
        throw new Error('Invalid ID format');
      }
      
      // 업데이트 데이터에서 id 필드를 제거하고 새로 넣어서 숫자 타입 보장
      const sanitizedData = { ...achievementData };
      delete sanitizedData.id;
      
      const response = await axios.put(`${API_URL}/achievements/${numericId}`, {
        ...sanitizedData,
        id: numericId
      });
      
      return response.data;
    } catch (error) {
      console.error(`Error updating achievement ${id}:`, error);
      throw error;
    }
  },
  
  // 수정된 API 서비스의 delete 함수
  delete: async (id) => {
    try {
      // 디버깅 로그 추가
      console.log('API delete called with id:', id, 'Type:', typeof id);
      
      // ID를 명시적으로 숫자로 변환
      const numericId = Number(id);
      
      if (isNaN(numericId)) {
        console.error('API: Invalid ID format:', id);
        throw new Error('Invalid ID format');
      }
      
      console.log('API sending delete request with numericId:', numericId);
      const response = await axios.delete(`${API_URL}/achievements/${numericId}`);
      console.log('API delete response:', response.data);
      return response.data;
    } catch (error) {
      console.error(`Error deleting achievement ${id}:`, error);
      throw error;
    }
  }
};



const authAPI = {
  login: async (password) => {
    try {
      const response = await axios.post(`${API_URL}/auth`, { password });
      return response.data;
    } catch (error) {
      console.error('Error during authentication:', error);
      throw error;
    }
  }
};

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

// 섹션 헤더
const SectionHeader = styled.div`
  margin-bottom: 40px;
`;

const SectionTitle = styled.h2`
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
`;

const SectionDescription = styled.p`
  color: var(--text-light);
  max-width: 800px;
  line-height: 1.6;
`;

// 검색 및 필터링
const SearchFilterContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 20px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const SearchBox = styled.div`
  display: flex;
  width: 300px;
  
  @media (max-width: 768px) {
    width: 100%;
  }
`;

const SearchInput = styled.input`
  flex-grow: 1;
  padding: 10px 15px;
  border: 1px solid var(--border);
  border-radius: 4px 0 0 4px;
  outline: none;
  
  &:focus {
    border-color: var(--primary);
  }
`;

const SearchButton = styled.button`
  background-color: var(--primary);
  color: white;
  border: none;
  padding: 0 20px;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  
  &:hover {
    background-color: var(--primary-dark);
  }
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 15px;
  
  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;

const FilterSelect = styled.select`
  padding: 10px 15px;
  border: 1px solid var(--border);
  border-radius: 4px;
  outline: none;
  
  &:focus {
    border-color: var(--primary);
  }
`;

// 테이블 스타일
const BoardTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 40px;
`;

const TableHead = styled.thead`
  background-color: var(--background-alt);
  
  th {
    padding: 15px;
    text-align: left;
    font-weight: 600;
    color: var(--text);
    border-top: 2px solid var(--primary);
    border-bottom: 1px solid var(--border);
  }
`;

const TableBody = styled.tbody`
  tr {
    border-bottom: 1px solid var(--border-light);
    transition: background-color 0.3s ease;
    
    &:hover {
      background-color: rgba(74, 60, 140, 0.05);
    }
  }
  
  td {
    padding: 15px;
    color: var(--text-light);
  }
`;

const TableTitle = styled.td`
  font-weight: 500;
  color: var(--text);
  cursor: pointer;
  
  &:hover {
    color: var(--primary);
    text-decoration: underline;
  }
`;

const CategoryBadge = styled.span`
  display: inline-block;
  padding: 5px 10px;
  font-size: 0.8rem;
  border-radius: 20px;
  background-color: ${props => 
    props.category === '논문' ? 'rgba(70, 130, 180, 0.1)' : 
    props.category === '연구과제' ? 'rgba(46, 139, 87, 0.1)' : 
    'rgba(74, 60, 140, 0.1)'};
  color: ${props => 
    props.category === '논문' ? '#4682b4' : 
    props.category === '연구과제' ? '#2e8b57' : 
    'var(--primary)'};
  margin-right: 10px;
`;

// 페이지네이션
const Pagination = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 50px;
`;

const PageButton = styled.button`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${props => props.active ? 'var(--primary)' : 'var(--border)'};
  background-color: ${props => props.active ? 'var(--primary)' : 'white'};
  color: ${props => props.active ? 'white' : 'var(--text)'};
  border-radius: 4px;
  margin: 0 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${props => props.active ? 'var(--primary)' : 'rgba(74, 60, 140, 0.1)'};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const NavButton = styled(PageButton)`
  width: auto;
  padding: 0 15px;
`;

// 모달 스타일
const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  opacity: ${props => props.show ? 1 : 0};
  visibility: ${props => props.show ? 'visible' : 'hidden'};
  transition: all 0.3s ease;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: 8px;
  width: 90%;
  max-width: 800px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transform: ${props => props.show ? 'translateY(0)' : 'translateY(-50px)'};
  transition: all 0.3s ease;
`;

const ModalHeader = styled.div`
  padding: 20px 25px;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ModalTitle = styled.h3`
  margin: 0;
  color: var(--primary);
  font-size: 1.5rem;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--text-light);
  
  &:hover {
    color: var(--primary);
  }
`;

const ModalBody = styled.div`
  padding: 25px;
`;

const DetailItem = styled.div`
  margin-bottom: 25px;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const DetailLabel = styled.h4`
  margin: 0 0 10px 0;
  font-size: 1.1rem;
  color: var(--text);
`;

const DetailValue = styled.div`
  color: var(--text-light);
  line-height: 1.6;
`;

// 관리자 컨트롤 스타일
const AdminControlsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const AdminButton = styled.button`
  background-color: var(--primary);
  color: white;
  border: none;
  border-radius: 4px;
  padding: 10px 20px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: var(--primary-dark);
  }
  
  &:disabled {
    background-color: var(--text-light);
    cursor: not-allowed;
  }
  
  &.edit {
    background-color: #4682b4;
    
    &:hover {
      background-color: #3a6d99;
    }
  }
  
  &.delete {
    background-color: #e74c3c;
    
    &:hover {
      background-color: #c0392b;
    }
  }
`;

// 폼 스타일
const FormContainer = styled.div`
  margin-bottom: 30px;
`;

const FormTitle = styled.h3`
  margin-bottom: 20px;
  font-size: 1.5rem;
  color: var(--primary);
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const FormLabel = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: var(--text);
`;

const FormInput = styled.input`
  width: 100%;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: 4px;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: var(--primary);
  }
`;

const FormTextarea = styled.textarea`
  width: 100%;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: 4px;
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: var(--primary);
  }
`;

const FormSelect = styled.select`
  width: 100%;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: 4px;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: var(--primary);
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;
`;

const ActionButton = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &.primary {
    background-color: var(--primary);
    color: white;
    
    &:hover {
      background-color: var(--primary-dark);
    }
  }
  
  &.secondary {
    background-color: #f1f1f1;
    color: var(--text);
    
    &:hover {
      background-color: #e1e1e1;
    }
  }
  
  &:disabled {
    background-color: #f1f1f1;
    color: var(--text-light);
    cursor: not-allowed;
  }
`;

// 관리자 액션 버튼
const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`;

const ActionIconButton = styled.button`
  background: none;
  border: none;
  font-size: 1rem;
  cursor: pointer;
  color: var(--text-light);
  padding: 5px;
  border-radius: 4px;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
    color: var(--primary);
  }
  
  &.edit {
    color: #4682b4;
    
    &:hover {
      color: #3a6d99;
    }
  }
  
  &.delete {
    color: #e74c3c;
    
    &:hover {
      color: #c0392b;
    }
  }
`;

// 인증 모달 스타일
const AuthModalContent = styled.div`
  background-color: white;
  border-radius: 8px;
  width: 90%;
  max-width: 400px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transform: ${props => props.show ? 'translateY(0)' : 'translateY(-50px)'};
  transition: all 0.3s ease;
`;

const AuthTitle = styled.h3`
  margin: 0 0 20px 0;
  color: var(--primary);
  font-size: 1.5rem;
  text-align: center;
`;

const AuthDescription = styled.p`
  margin-bottom: 20px;
  color: var(--text-light);
  text-align: center;
`;

const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const AuthInput = styled.input`
  width: 100%;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: 4px;
  font-size: 1rem;
  text-align: center;
  
  &:focus {
    outline: none;
    border-color: var(--primary);
  }
`;

const AuthButton = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  background-color: var(--primary);
  color: white;
  
  &:hover {
    background-color: var(--primary-dark);
  }
`;

const AuthError = styled.p`
  color: #e74c3c;
  margin: 10px 0 0;
  text-align: center;
  font-size: 0.9rem;
`;

const AdminLoginButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-light);
  padding: 5px;
  font-size: 0.9rem;
  transition: all 0.2s ease;
  margin-left: auto;
  
  &:hover {
    color: var(--primary);
    text-decoration: underline;
  }
`;

const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 50px 0;
  
  &:after {
    content: "";
    width: 40px;
    height: 40px;
    border: 5px solid var(--border);
    border-top-color: var(--primary);
    border-radius: 50%;
    animation: spinner 1s linear infinite;
  }
  
  @keyframes spinner {
    to {
      transform: rotate(360deg);
    }
  }
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: 50px 0;
  color: #e74c3c;
  font-weight: 500;
`;

// 메인 컴포넌트
const ResearchAchievementsPage = () => {
  // 페이지 로드 시 스크롤 위치 상단으로 이동
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // 상태 관리
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // 인증 관련 상태
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  
  // 폼 상태
  const [formData, setFormData] = useState({
    id: null,
    title: '',
    category: '정책연구', // 기본값을 '정책연구'로 변경
    date: '',
    year: new Date().getFullYear().toString(),
    author: '',
    institution: '',
    period: '',
    journal: '',
    volume: '',
    description: '',
    cooperation: ''
  });

  // 연구 실적 데이터
  const [achievements, setAchievements] = useState([]);

  // 데이터 로딩
  useEffect(() => {
    fetchAchievements();
  }, []);

  const fetchAchievements = async () => {
    setLoading(true);
    try {
      const data = await achievementsAPI.getAll();
      
          // 데이터를 ID 기준 내림차순으로 정렬 (최근 등록이 먼저 표시됨)
        const sortedData = [...data].sort((a, b) => {
          return b.id - a.id; // 내림차순 정렬 (높은 ID → 낮은 ID)
        });
      
      setAchievements(sortedData);
      setError(null);
    } catch (err) {
      console.error('Error fetching achievements:', err);
      setError('연구 실적 데이터를 불러오는 중 오류가 발생했습니다.');
      toast.error('데이터 로딩 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  // 현재 연도 옵션 계산
  const years = [...new Set(achievements.map(item => item.year))].sort().reverse();

  // 필터링된 데이터 계산
  const filteredData = achievements.filter(item => {
    // 카테고리 필터링
    if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
    
    // 연도 필터링
    if (yearFilter !== 'all' && item.year !== yearFilter) return false;
    
    // 검색어 필터링
    if (searchTerm && !item.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !item.author.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    return true;
  });

  // 페이지네이션 설정
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  // 현재 페이지 데이터 계산
  const currentData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // 모달 열기
  const openModal = (item) => {
    setSelectedItem(item);
    setShowModal(true);
    document.body.style.overflow = 'hidden'; // 배경 스크롤 방지
  };

  // 모달 닫기
  const closeModal = () => {
    setShowModal(false);
    document.body.style.overflow = 'auto'; // 배경 스크롤 복원
  };
  
  // 관리자 인증 모달 열기
  const openAuthModal = () => {
    setPassword('');
    setAuthError('');
    setShowAuthModal(true);
    document.body.style.overflow = 'hidden'; // 배경 스크롤 방지
  };

  // 관리자 인증 모달 닫기
  const closeAuthModal = () => {
    setShowAuthModal(false);
    document.body.style.overflow = 'auto'; // 배경 스크롤 복원
  };

  // 관리자 인증 처리
  const handleAuth = async (e) => {
    e.preventDefault();
    
    try {
      setAuthError('');
      const response = await authAPI.login(password);
      
      if (response.success) {
        setIsAdmin(true);
        closeAuthModal();
        toast.success('관리자 로그인 성공');
      } else {
        setAuthError('비밀번호가 일치하지 않습니다.');
      }
    } catch (error) {
      console.error('Auth error:', error);
      setAuthError('인증 중 오류가 발생했습니다.');
    }
  };

  // 관리자 모드 로그아웃
  const handleLogout = () => {
    setIsAdmin(false);
    setShowForm(false);
    toast.info('로그아웃 되었습니다.');
  };
  
  // 폼 초기화 (새 항목 생성용)
  const initializeForm = () => {
    setFormData({
      id: null,
      title: '',
      category: '정책연구',
      date: new Date().toISOString().split('T')[0],
      year: new Date().getFullYear().toString(),
      author: '',
      institution: '',
      period: '',
      journal: '',
      volume: '',
      description: '',
      cooperation: ''
    });
    setIsEditing(false);
    setEditingId(null);
    setShowForm(true);
  };
  
  // 폼 취소 핸들러
  const handleCancelForm = () => {
    setShowForm(false);
    setIsEditing(false);
    setEditingId(null);
  };
  
  // 폼 입력 변경 핸들러
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // 날짜가 변경되면 연도도 자동으로 업데이트
    if (name === 'date') {
      const year = value.split('-')[0];
      setFormData({
        ...formData,
        [name]: value,
        year: year
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };
  
  // 항목 수정 핸들러
  const handleEditItem = (item) => {
    setFormData({
      ...item
    });
    setIsEditing(true);
    setEditingId(item.id);
    setShowForm(true);
  };

  // 항목 삭제 핸들러 - 디버깅 로그 추가 및 ID 형식 확인
  const handleDeleteItem = async (id) => {
    // 디버깅 로그 추가
    console.log('Deleting item with ID:', id, 'Type:', typeof id);
    
    if (window.confirm('정말로 이 항목을 삭제하시겠습니까?')) {
      try {
        // ID가 숫자인지 확인하고 변환
        const numericId = Number(id);
        
        if (isNaN(numericId)) {
          console.error('Invalid ID format:', id);
          toast.error('삭제 중 오류: 유효하지 않은 ID 형식입니다.');
          return;
        }
        
        console.log('Sending delete request with ID:', numericId);
        const result = await achievementsAPI.delete(numericId);
        
        if (result && result.success) {
          // 성공 시 목록 새로고침
          fetchAchievements();
          toast.success('항목이 삭제되었습니다.');
        } else {
          toast.error('삭제 실패: ' + (result?.message || '알 수 없는 오류'));
        }
      } catch (error) {
        console.error('Delete error:', error);
        toast.error('삭제 중 오류가 발생했습니다: ' + (error.message || '알 수 없는 오류'));
      }
    }
  };
  
  // 폼 제출 핸들러
  const handleSubmitForm = async (e) => {
    e.preventDefault();
    
    // 카테고리별 필수 필드 검증
    let isValid = true;
    let missingFields = [];
    
    // 모든 카테고리 공통 필수 필드 - 제목은 항상 필수
    if (!formData.title) {
      isValid = false;
      missingFields.push('제목');
    }
    
    // 카테고리별 추가 필수 필드
    if (formData.category === '정책연구') {
      if (!formData.period) {
        isValid = false;
        missingFields.push('연구기간');
      }
      if (!formData.institution) {
        isValid = false;
        missingFields.push('발주 기관');
      }
    } else if (formData.category === 'R&D') {
      if (!formData.period) {
        isValid = false;
        missingFields.push('연구기간');
      }
      if (!formData.institution) {
        isValid = false;
        missingFields.push('발주 기관');
      }
      if (!formData.cooperation) {
        isValid = false;
        missingFields.push('협력 기관');
      }
    } else if (['해외개발', '기타'].includes(formData.category)) {
      if (!formData.period) {
        isValid = false;
        missingFields.push('연구기간');
      }
      if (!formData.institution) {
        isValid = false;
        missingFields.push('발주 기관');
      }
    }
    
    if (!isValid) {
      toast.warning(`다음 필드는 필수 입력 항목입니다: ${missingFields.join(', ')}`);
      return;
    }
    
    try {
      if (isEditing) {
        // 기존 항목 수정
        const updatedItem = await achievementsAPI.update(editingId, formData);
        setAchievements(achievements.map(item => 
          item.id === editingId ? updatedItem : item
        ));
        toast.success('항목이 수정되었습니다.');
      } else {
        // 새 항목 추가
        const newItem = await achievementsAPI.create(formData);
        setAchievements([...achievements, newItem]);
        toast.success('새 항목이 추가되었습니다.');
      }
      
      // 폼 초기화 및 닫기
      setShowForm(false);
      setIsEditing(false);
      setEditingId(null);
    } catch (error) {
      console.error('Submit error:', error);
      toast.error(isEditing ? '수정 중 오류가 발생했습니다.' : '등록 중 오류가 발생했습니다.');
    }
  };

  return (
    <PageContainer>
      <ToastContainer position="top-right" autoClose={3000} />
      
      {/* 페이지 헤더 */}
      <PageHeader>
        <div className="container">
          <PageTitle>학술 연구</PageTitle>
          <PageDescription>
            에코트라 기업부설연구소에서 수행한 다양한 연구 과제와 논문을 소개합니다.
          </PageDescription>
        </div>
      </PageHeader>

      {/* 서브 네비게이션 */}
      <SubNav>
        <SubNavContent>
          <SubNavLink to="/research">연구소 소개</SubNavLink>
          <SubNavLink to="/research/achievements" className="active">학술 연구</SubNavLink>
          <SubNavLink to="/research/patents">R&D 특허</SubNavLink>
        </SubNavContent>
      </SubNav>

      {/* 연구 실적 목록 섹션 */}
      <Section>
      <SectionContent>
    <HeaderContainer>
      <SectionTitle>연구 실적</SectionTitle>
      {!isAdmin ? (
        <AdminLoginButton onClick={openAuthModal}>관리자 로그인</AdminLoginButton>
      ) : (
        <AdminLoginButton onClick={handleLogout}>로그아웃</AdminLoginButton>
      )}
    </HeaderContainer>
    <SectionDescription>
      에코트라 기업부설연구소는 에너지 효율화, 환경 보전, 산업 혁신 분야에서
      다양한 연구 과제를 수행하고 논문을 발표하고 있습니다.
    </SectionDescription>
    
    {/* 관리자 컨트롤 */}
    {isAdmin && (
      <AdminControlsContainer>
        {!showForm ? (
          <AdminButton onClick={initializeForm}>
            새 연구 실적 등록
          </AdminButton>
        ) : (
          <div>관리자 모드</div>
        )}
      </AdminControlsContainer>
    )}
    
    {/* 연구 실적 등록 폼 */}
    {isAdmin && showForm && (
      <FormContainer>
        <FormTitle>{isEditing ? '연구 실적 수정' : '새 연구 실적 등록'}</FormTitle>
        <form onSubmit={handleSubmitForm}>
          <FormGroup>
            <FormLabel htmlFor="title">제목 *</FormLabel>
            <FormInput 
              type="text" 
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          
          <FormGroup>
            <FormLabel htmlFor="category">구분 *</FormLabel>
            <FormSelect 
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
            >
              <option value="정책연구">정책연구</option>
              <option value="R&D">R&D</option>
              <option value="해외개발">해외개발</option>
              <option value="기타">기타</option>
            </FormSelect>
          </FormGroup>
          
          <FormGroup>
            <FormLabel htmlFor="date">날짜 *</FormLabel>
            <FormInput 
              type="date" 
              id="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          
          {formData.category === '정책연구' && (
            <>
              <FormGroup>
                <FormLabel htmlFor="institution">발주 기관 *</FormLabel>
                <FormInput 
                  type="text" 
                  id="institution"
                  name="institution"
                  value={formData.institution}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
              <FormGroup>
                <FormLabel htmlFor="period">연구기간 *</FormLabel>
                <FormInput 
                  type="text" 
                  id="period"
                  name="period"
                  value={formData.period}
                  onChange={handleInputChange}
                  placeholder="예: 2023.01 ~ 2023.12"
                  required
                />
              </FormGroup>
            </>
          )}
          
          {formData.category === 'R&D' && (
            <>
              <FormGroup>
                <FormLabel htmlFor="institution">발주 기관 *</FormLabel>
                <FormInput 
                  type="text" 
                  id="institution"
                  name="institution"
                  value={formData.institution}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
              <FormGroup>
                <FormLabel htmlFor="cooperation">협력 기관 *</FormLabel>
                <FormInput 
                  type="text" 
                  id="cooperation"
                  name="cooperation"
                  value={formData.cooperation}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
              <FormGroup>
                <FormLabel htmlFor="period">연구기간 *</FormLabel>
                <FormInput 
                  type="text" 
                  id="period"
                  name="period"
                  value={formData.period}
                  onChange={handleInputChange}
                  placeholder="예: 2023.01 ~ 2023.12"
                  required
                />
              </FormGroup>
            </>
          )}
          
          {(formData.category === '해외개발' || formData.category === '기타') && (
            <>
              <FormGroup>
                <FormLabel htmlFor="institution">발주 기관 *</FormLabel>
                <FormInput 
                  type="text" 
                  id="institution"
                  name="institution"
                  value={formData.institution}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
              <FormGroup>
                <FormLabel htmlFor="cooperation">협력 기관</FormLabel>
                <FormInput 
                  type="text" 
                  id="cooperation"
                  name="cooperation"
                  value={formData.cooperation}
                  onChange={handleInputChange}
                />
              </FormGroup>
              <FormGroup>
                <FormLabel htmlFor="period">연구기간 *</FormLabel>
                <FormInput 
                  type="text" 
                  id="period"
                  name="period"
                  value={formData.period}
                  onChange={handleInputChange}
                  placeholder="예: 2023.01 ~ 2023.12"
                  required
                />
              </FormGroup>
            </>
          )}

          <FormGroup>
            <FormLabel htmlFor="description">연구 내용</FormLabel>
            <FormTextarea 
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              // required 속성 제거됨
            />
          </FormGroup>
          
          <ButtonGroup>
            <ActionButton 
              type="submit" 
              className="primary"
            >
              {isEditing ? '수정 완료' : '등록'}
            </ActionButton>
            <ActionButton 
              type="button" 
              className="secondary"
              onClick={handleCancelForm}
            >
              취소
            </ActionButton>
          </ButtonGroup>
        </form>
      </FormContainer>
    )}
    
    {/* 로딩 상태 표시 */}
    {loading && <LoadingSpinner />}
    
    {/* 에러 표시 */}
    {error && <ErrorMessage>{error}</ErrorMessage>}

    {/* 검색 및 필터링 */}
    {!loading && !error && (
      <SearchFilterContainer>
        <SearchBox>
          <SearchInput 
            type="text" 
            placeholder="제목 또는 저자 검색"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <SearchButton>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
            </svg>
          </SearchButton>
        </SearchBox>
        
        <FilterContainer>
          <FilterSelect 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">모든 카테고리</option>
            <option value="정책연구">정책연구</option>
            <option value="R&D">R&D</option>
            <option value="해외개발">해외개발</option>
            <option value="기타">기타</option>
          </FilterSelect>
          
          <FilterSelect 
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
          >
            <option value="all">모든 연도</option>
            {years.map(year => (
              <option key={year} value={year}>{year}년</option>
            ))}
          </FilterSelect>
        </FilterContainer>
      </SearchFilterContainer>
    )}
    
    {/* 연구 실적 테이블 */}
    {!loading && !error && (
      <BoardTable>
        <TableHead>
          <tr>
            <th width="15%">구분</th>
            <th>제목</th>
            <th width="15%"> </th>
            <th width="12%">등록일</th>
            {isAdmin && <th width="8%">관리</th>}
          </tr>
        </TableHead>
        <TableBody>
          {currentData.length > 0 ? (
            currentData.map(item => (
              <tr key={item.id}>
                <td>
                  <CategoryBadge category={item.category}>{item.category}</CategoryBadge>
                </td>
                <TableTitle onClick={() => openModal(item)}>
                  {item.title}
                </TableTitle>
                <td>{item.author.split(',')[0]} {item.author.includes(',') ? '외' : ''}</td>
                <td>{item.date}</td>
                {isAdmin && (
                  <td>
                    <ActionButtons>
                      <ActionIconButton 
                        className="edit"
                        title="수정"
                        onClick={() => handleEditItem(item)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                          <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168l10-10zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207 11.207 2.5zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293l6.5-6.5zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325z"/>
                        </svg>
                      </ActionIconButton>
                      <ActionIconButton 
                        className="delete"
                        title="삭제"
                        onClick={() => handleDeleteItem(item.id)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                          <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                          <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                        </svg>
                      </ActionIconButton>
                    </ActionButtons>
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={isAdmin ? 5 : 4} style={{ textAlign: 'center', padding: '30px 0' }}>
                검색 결과가 없습니다.
              </td>
            </tr>
          )}
        </TableBody>
      </BoardTable>
    )}
    
    {/* 페이지네이션 */}
    {!loading && !error && filteredData.length > 0 && (
      <Pagination>
        <NavButton 
          onClick={() => setCurrentPage(1)}
          disabled={currentPage === 1}
        >
          처음
        </NavButton>
        <NavButton 
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          이전
        </NavButton>
        
        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
          const startPage = Math.max(1, currentPage - 2);
          const pageNum = startPage + i;
          
          if (pageNum <= totalPages) {
            return (
              <PageButton 
                key={pageNum}
                active={pageNum === currentPage}
                onClick={() => setCurrentPage(pageNum)}
              >
                {pageNum}
              </PageButton>
            );
          }
          return null;
        })}
        
        <NavButton 
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          다음
        </NavButton>
        <NavButton 
          onClick={() => setCurrentPage(totalPages)}
          disabled={currentPage === totalPages}
        >
          마지막
        </NavButton>
      </Pagination>
    )}
    
    {/* 상세 정보 모달 */}
    <ModalBackdrop show={showModal} onClick={closeModal}>
      <ModalContent show={showModal} onClick={e => e.stopPropagation()}>
        {selectedItem && (
          <>
            <ModalHeader>
              <ModalTitle>{selectedItem.title}</ModalTitle>
              <CloseButton onClick={closeModal}>&times;</CloseButton>
            </ModalHeader>
            <ModalBody>
              <DetailItem>
                <DetailLabel>구분</DetailLabel>
                <DetailValue>
                  <CategoryBadge category={selectedItem.category}>
                    {selectedItem.category}
                  </CategoryBadge>
                </DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>날짜</DetailLabel>
                <DetailValue>{selectedItem.date}</DetailValue>
              </DetailItem>
              
              {/* 카테고리에 따른 추가 정보 */}
              {selectedItem.category === '정책연구' && (
                <>
                  <DetailItem>
                    <DetailLabel>발주 기관</DetailLabel>
                    <DetailValue>{selectedItem.institution}</DetailValue>
                  </DetailItem>
                  <DetailItem>
                    <DetailLabel>연구기간</DetailLabel>
                    <DetailValue>{selectedItem.period}</DetailValue>
                  </DetailItem>
                </>
              )}
              
              {(selectedItem.category === 'R&D' ||
                selectedItem.category === '해외개발' ||
                selectedItem.category === '기타') && (
                <>
                  <DetailItem>
                    <DetailLabel>발주 기관</DetailLabel>
                    <DetailValue>{selectedItem.institution}</DetailValue>
                  </DetailItem>
                  <DetailItem>
                    <DetailLabel>협력 기관</DetailLabel>
                    <DetailValue>{selectedItem.cooperation}</DetailValue>
                  </DetailItem>
                  <DetailItem>
                    <DetailLabel>연구기간</DetailLabel>
                    <DetailValue>{selectedItem.period}</DetailValue>
                  </DetailItem>
                </>
              )}
              
              <DetailItem>
                <DetailLabel>연구 내용</DetailLabel>
                <DetailValue>{selectedItem.description}</DetailValue>
              </DetailItem>
              
              {isAdmin && (
                <ButtonGroup>
                  <ActionButton 
                    className="primary"
                    onClick={() => {
                      closeModal();
                      handleEditItem(selectedItem);
                    }}
                  >
                    수정
                  </ActionButton>
                  <ActionButton 
                    className="secondary"
                    onClick={() => {
                      closeModal();
                      // ID가 숫자인지 확인
                      const numericId = Number(selectedItem.id);
                      console.log('Delete clicked with ID:', numericId);
                      handleDeleteItem(numericId);
                    }}
                  >
                    삭제
                  </ActionButton>
                </ButtonGroup>
              )}
            </ModalBody>
          </>
        )}
      </ModalContent>
    </ModalBackdrop>
          
          {/* 관리자 인증 모달 */}
          <ModalBackdrop show={showAuthModal} onClick={closeAuthModal}>
            <AuthModalContent show={showAuthModal} onClick={e => e.stopPropagation()}>
              <AuthTitle>관리자 인증</AuthTitle>
              <AuthDescription>
                연구 실적을 관리하려면 비밀번호를 입력하세요.
              </AuthDescription>
              <AuthForm onSubmit={handleAuth}>
                <AuthInput 
                  type="password" 
                  placeholder="비밀번호 입력"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                {authError && <AuthError>{authError}</AuthError>}
                <AuthButton type="submit">확인</AuthButton>
              </AuthForm>
            </AuthModalContent>
          </ModalBackdrop>
        </SectionContent>
      </Section>
    </PageContainer>
  );
};

export default ResearchAchievementsPage;