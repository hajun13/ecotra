import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

// API 기본 URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';
const SERVER_URL = API_URL.replace('/api', ''); // 서버 기본 URL

// 이미지 URL 구성 함수 추가
const getImageUrl = (relativePath) => {
  if (!relativePath) return null;
  if (relativePath.startsWith('http')) return relativePath;
  return `${SERVER_URL}${relativePath.startsWith('/') ? '' : '/'}${relativePath}`;
};


// API 서비스
const patentsAPI = {
  getAll: async () => {
    try {
      const response = await axios.get(`${API_URL}/patents`);
      return response.data;
    } catch (error) {
      console.error('Error fetching patents:', error);
      throw error;
    }
  },
  
  getById: async (id) => {
    try {
      const response = await axios.get(`${API_URL}/patents/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching patent ${id}:`, error);
      throw error;
    }
  },
  
  create: async (patentData, imageFile) => {
    try {
      const formData = new FormData();
      formData.append('data', JSON.stringify(patentData));
      
      if (imageFile) {
        formData.append('image', imageFile);
      }
      
      const response = await axios.post(`${API_URL}/patents`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error creating patent:', error);
      throw error;
    }
  },
  
  update: async (id, patentData, imageFile) => {
    try {
      const formData = new FormData();
      formData.append('data', JSON.stringify(patentData));
      
      if (imageFile) {
        formData.append('image', imageFile);
      }
      
      const response = await axios.put(`${API_URL}/patents/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error updating patent ${id}:`, error);
      throw error;
    }
  },
  
  delete: async (id) => {
    try {
      const response = await axios.delete(`${API_URL}/patents/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting patent ${id}:`, error);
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

// 스타일 컴포넌트
const PageContainer = styled.div`
  margin-top: 80px;
`;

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

const Section = styled.section`
  padding: 80px 0;
  background-color: ${props => props.bgColor || 'white'};
`;

const SectionContent = styled.div`
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
`;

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

const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const SectionTitle = styled.h2`
  font-size: 2.2rem;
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
  margin-bottom: 30px;
`;

// 검색 컴포넌트
const SearchContainer = styled.div`
  display: flex;
  margin-bottom: 30px;
`;

const SearchInput = styled.input`
  flex-grow: 1;
  max-width: 300px;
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

// 게시판 테이블
const BoardTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 30px;
`;

const TableHead = styled.thead`
  border-top: 2px solid var(--primary);
  border-bottom: 1px solid var(--border);
`;

const TableRow = styled.tr`
  &:hover {
    background-color: rgba(0, 0, 0, 0.02);
  }
  
  border-bottom: 1px solid var(--border);
`;

const TableHeader = styled.th`
  padding: 15px;
  text-align: center;
  font-weight: 600;
  color: var(--text);
`;

const TableCell = styled.td`
  padding: 15px;
  text-align: ${props => props.align || 'center'};
  color: var(--text);
  
  &.title {
    text-align: left;
    font-weight: 500;
  }
  
  &.date, &.views {
    color: var(--text-light);
    font-size: 0.9rem;
  }
`;

const TableLink = styled.a`
  color: var(--text);
  text-decoration: none;
  cursor: pointer;
  
  &:hover {
    color: var(--primary);
    text-decoration: underline;
  }
`;

// 페이지네이션
const Pagination = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 30px;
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

// 상세 페이지 컴포넌트
const DetailContainer = styled.div`
  margin-bottom: 40px;
`;

const DetailHeader = styled.div`
  margin-bottom: 30px;
  border-bottom: 1px solid var(--border);
  padding-bottom: 20px;
`;

const DetailTitle = styled.h3`
  font-size: 1.8rem;
  margin: 0 0 15px 0;
  color: var(--text);
`;

const DetailMeta = styled.div`
  display: flex;
  justify-content: space-between;
  color: var(--text-light);
  font-size: 0.9rem;
`;

const PatentImage = styled.div`
  margin: 30px 0;
  text-align: center;
  
  img {
    max-width: 100%;
    max-height: 600px;
    border-radius: 4px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }
  
  .no-image {
    padding: 100px 0;
    background-color: #f5f5f5;
    border-radius: 4px;
    color: var(--text-light);
    text-align: center;
    font-style: italic;
  }
`;

// 버튼 스타일
const Button = styled.button`
  padding: 10px 15px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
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
  
  &.danger {
    background-color: #e74c3c;
    color: white;
    
    &:hover {
      background-color: #c0392b;
    }
  }
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

const BackButton = styled(Button)`
  background: none;
  padding: 5px 0;
  color: var(--text-light);
  margin-bottom: 20px;
  
  &:hover {
    color: var(--primary);
    background: none;
  }
`;

const NewPostButton = styled(Button)`
  margin-left: auto;
  margin-bottom: 20px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 20px;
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
  min-height: 100px;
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

const FormFileInput = styled.div`
  margin-top: 10px;
  
  input[type="file"] {
    display: none;
  }
  
  .file-input-label {
    display: inline-block;
    padding: 10px 15px;
    background-color: #f1f1f1;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
      background-color: #e1e1e1;
    }
  }
  
  .file-name {
    margin-top: 8px;
    font-size: 0.9rem;
    color: var(--text-light);
  }
  
  .file-preview {
    margin-top: 15px;
    
    img {
      max-width: 100%;
      max-height: 200px;
      border-radius: 4px;
    }
  }
`;

// 관리자 로그인 모달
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
  max-width: 400px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transform: ${props => props.show ? 'translateY(0)' : 'translateY(-50px)'};
  transition: all 0.3s ease;
`;

const ModalTitle = styled.h3`
  margin: 0 0 20px 0;
  color: var(--primary);
  font-size: 1.5rem;
  text-align: center;
`;

const ModalDescription = styled.p`
  margin-bottom: 20px;
  color: var(--text-light);
  text-align: center;
`;

const LoginForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const LoginInput = styled(FormInput)`
  text-align: center;
`;

const ErrorMessage = styled.p`
  color: #e74c3c;
  margin: 5px 0 0;
  text-align: center;
  font-size: 0.9rem;
`;

const LoginButton = styled(Button)`
  width: 100%;
  justify-content: center;
`;

const AdminLoginButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-light);
  padding: 5px;
  font-size: 0.9rem;
  transition: all 0.2s ease;
  
  &:hover {
    color: var(--primary);
    text-decoration: underline;
  }
`;

// 로딩 & 에러 상태 컴포넌트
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

const ErrorAlert = styled.div`
  text-align: center;
  padding: 50px 0;
  color: #e74c3c;
  font-weight: 500;
`;

// 메인 컴포넌트
const ResearchPatentsPage = () => {
  // 페이지 로드 시 스크롤 위치 상단으로 이동
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // 상태 관리
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [patentDetail, setPatentDetail] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // 관리자 인증 관련 상태
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  
  // 이미지 관련 상태
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  
  // 폼 상태
  const [formData, setFormData] = useState({
    title: '',
    number: '',
    date: new Date().toISOString().split('T')[0],
    year: new Date().getFullYear().toString(),
    inventors: '',
    summary: '',
    description: '',
    status: '출원',
    field: ''
  });
  
  // 특허 데이터
  const [patents, setPatents] = useState([]);
  
  // 데이터 로딩
  useEffect(() => {
    fetchPatents();
  }, []);

  // 데이터 로딩 함수
  const fetchPatents = async () => {
    setLoading(true);
    try {
      const data = await patentsAPI.getAll();
      setPatents(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching patents:', err);
      setError('특허 데이터를 불러오는 중 오류가 발생했습니다.');
      toast.error('데이터 로딩 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };
  
  // 특정 특허 상세 정보 로딩
  const fetchPatentDetail = async (id) => {
    try {
      setLoading(true);
      const data = await patentsAPI.getById(id);
      setPatentDetail(data);
      setShowDetail(true);
    } catch (err) {
      console.error(`Error fetching patent ${id}:`, err);
      toast.error('특허 상세 정보를 불러오는 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };
  
  // 게시판 뷰로 돌아가기
  const backToList = () => {
    setShowDetail(false);
    setPatentDetail(null);
  };
  
  // 필터링된 데이터 계산
  const filteredData = patents.filter(item => {
    if (searchTerm && !item.title.toLowerCase().includes(searchTerm.toLowerCase())) {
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
  
  // 날짜 포맷팅 함수 (ISO 타임스탬프 -> YYYY-MM-DD HH:MM)
  const formatDateTime = (timestamp) => {
    if (!timestamp) return '';
    
    const date = new Date(timestamp);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}`;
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
      title: '',
      number: '',
      date: new Date().toISOString().split('T')[0],
      year: new Date().getFullYear().toString(),
      inventors: '',
      summary: '',
      description: '',
      status: '출원',
      field: ''
    });
    setImageFile(null);
    setImagePreview('');
    setIsEditing(false);
    setEditingId(null);
    setShowForm(true);
    setShowDetail(false);
  };
  
  // 폼 취소 핸들러
  const handleCancelForm = () => {
    setShowForm(false);
    setIsEditing(false);
    setEditingId(null);
    if (patentDetail) {
      setShowDetail(true);
    }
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
  
  // 이미지 파일 변경 핸들러
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      
      // 이미지 미리보기 생성
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  
  // 항목 수정 핸들러
  const handleEditItem = (item) => {
    setFormData({
      title: item.title || '',
      number: item.number || '',
      date: item.date || '',
      year: item.year || '',
      inventors: item.inventors || '',
      summary: item.summary || '',
      description: item.description || '',
      status: item.status || '출원',
      field: item.field || ''
    });
    setImageFile(null);
    setImagePreview(item.imageUrl ? `${API_URL}${item.imageUrl}` : '');
    setIsEditing(true);
    setEditingId(item.id);
    setShowForm(true);
    setShowDetail(false);
  };
  
  // 항목 삭제 핸들러
  const handleDeleteItem = async (id) => {
    if (window.confirm('정말로 이 특허를 삭제하시겠습니까?')) {
      try {
        await patentsAPI.delete(id);
        setPatents(patents.filter(item => item.id !== id));
        
        if (patentDetail && patentDetail.id === id) {
          setShowDetail(false);
          setPatentDetail(null);
        }
        
        toast.success('특허가 삭제되었습니다.');
      } catch (error) {
        console.error('Delete error:', error);
        toast.error('삭제 중 오류가 발생했습니다.');
      }
    }
  };
  
  // 폼 제출 핸들러
  const handleSubmitForm = async (e) => {
    e.preventDefault();
    
    // 필수 필드 검증
    if (!formData.title) {
      toast.warning('특허명은 필수 입력 항목입니다.');
      return;
    }
    
    try {
      if (isEditing) {
        // 기존 항목 수정
        const updatedItem = await patentsAPI.update(editingId, formData, imageFile);
        setPatents(prevPatents => prevPatents.map(item => 
          item.id === editingId ? updatedItem : item
        ));
        setPatentDetail(updatedItem);
        toast.success('특허 정보가 수정되었습니다.');
        setShowDetail(true);
      } else {
        // 새 항목 추가
        const newItem = await patentsAPI.create(formData, imageFile);
        setPatents(prevPatents => [newItem, ...prevPatents]);
        toast.success('새 특허가 등록되었습니다.');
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

  // 검색 핸들러
  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  return (
    <PageContainer>
      <ToastContainer position="top-right" autoClose={3000} />
      
      {/* 페이지 헤더 */}
      <PageHeader>
        <div className="container">
          <PageTitle>R&D 특허</PageTitle>
          <PageDescription>
            에코트라 기업부설연구소에서 보유하고 있는 특허 기술을 소개합니다.
          </PageDescription>
        </div>
      </PageHeader>

      {/* 서브 네비게이션 */}
      <SubNav>
        <SubNavContent>
          <SubNavLink to="/research">연구소 소개</SubNavLink>
          <SubNavLink to="/research/achievements">학술 용역</SubNavLink>
          <SubNavLink to="/research/patents" className="active">R&D 특허</SubNavLink>
        </SubNavContent>
      </SubNav>

      {/* 특허 목록 섹션 */}
      <Section>
        <SectionContent>
          <HeaderContainer>
            <SectionTitle>특허 게시판</SectionTitle>
            {!isAdmin ? (
              <AdminLoginButton onClick={openAuthModal}>관리자 로그인</AdminLoginButton>
            ) : (
              <AdminLoginButton onClick={handleLogout}>로그아웃</AdminLoginButton>
            )}
          </HeaderContainer>
          <SectionDescription>
            에코트라 기업부설연구소의 특허 기술 게시판입니다.
          </SectionDescription>
          
          {/* 로딩 상태 표시 */}
          {loading && <LoadingSpinner />}
          
          {/* 에러 표시 */}
          {error && <ErrorAlert>{error}</ErrorAlert>}
          
          {/* 특허 상세 보기 */}
          {showDetail && !loading && patentDetail && (
            <DetailContainer>
              <BackButton className="secondary" onClick={backToList}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
                목록으로 돌아가기
              </BackButton>

              <DetailHeader>
                <DetailTitle>{patentDetail.title}</DetailTitle>
                <DetailMeta>
                  <span>작성시간: {formatDateTime(patentDetail.createdAt)}</span>
                  <span>조회수: {patentDetail.views || 0}</span>
                </DetailMeta>
              </DetailHeader>
            
              <PatentImage>
                {patentDetail.imageUrl ? (
                  <img 
                    src={getImageUrl(patentDetail.imageUrl)} 
                    alt={patentDetail.title} 
                    onError={(e) => {
                      console.error('이미지 로드 오류:', patentDetail.imageUrl);
                      e.target.onerror = null;
                      e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f0f0f0"/><text x="50%" y="50%" font-family="Arial" font-size="18" fill="%23999" text-anchor="middle">이미지를 불러올 수 없습니다</text></svg>';
                    }}
                  />
                ) : (
                  <div className="no-image">등록된 이미지가 없습니다</div>
                )}
              </PatentImage>

              {isAdmin && (
                <ButtonGroup>
                  <Button 
                    className="primary"
                    onClick={() => handleEditItem(patentDetail)}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                    수정
                  </Button>
                  <Button 
                    className="danger"
                    onClick={() => handleDeleteItem(patentDetail.id)}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                      <line x1="10" y1="11" x2="10" y2="17"/>
                      <line x1="14" y1="11" x2="14" y2="17"/>
                    </svg>
                    삭제
                  </Button>
                </ButtonGroup>
              )}
            </DetailContainer>
          )}
          
          {/* 특허 등록/수정 폼 */}
          {isAdmin && showForm && (
            <FormContainer>
              <BackButton className="secondary" onClick={handleCancelForm}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
                취소
              </BackButton>
            
              <FormTitle>{isEditing ? '특허 정보 수정' : '새 특허 등록'}</FormTitle>
              <form onSubmit={handleSubmitForm}>
                <FormGroup>
                  <FormLabel htmlFor="title">특허명 *</FormLabel>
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
                  <FormLabel htmlFor="number">특허 번호</FormLabel>
                  <FormInput 
                    type="text" 
                    id="number"
                    name="number"
                    value={formData.number}
                    onChange={handleInputChange}
                    placeholder="예: 10-2023-0123456"
                  />
                </FormGroup>
                
                <FormGroup>
                  <FormLabel htmlFor="date">출원일</FormLabel>
                  <FormInput 
                    type="date" 
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                  />
                </FormGroup>
                
                <FormGroup>
                  <FormLabel htmlFor="inventors">발명자</FormLabel>
                  <FormInput 
                    type="text" 
                    id="inventors"
                    name="inventors"
                    value={formData.inventors}
                    onChange={handleInputChange}
                    placeholder="예: 홍길동, 김철수"
                  />
                </FormGroup>
                
                <FormGroup>
                  <FormLabel htmlFor="status">상태</FormLabel>
                  <FormSelect 
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="출원">출원</option>
                    <option value="등록">등록</option>
                  </FormSelect>
                </FormGroup>
                
                <FormGroup>
                  <FormLabel htmlFor="field">기술 분야</FormLabel>
                  <FormInput 
                    type="text" 
                    id="field"
                    name="field"
                    value={formData.field}
                    onChange={handleInputChange}
                    placeholder="예: 에너지 효율화"
                  />
                </FormGroup>
                
                <FormGroup>
                  <FormLabel htmlFor="summary">요약</FormLabel>
                  <FormTextarea 
                    id="summary"
                    name="summary"
                    value={formData.summary}
                    onChange={handleInputChange}
                  />
                </FormGroup>
                
                <FormGroup>
                  <FormLabel htmlFor="description">상세 설명</FormLabel>
                  <FormTextarea 
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                  />
                </FormGroup>
                
                <FormGroup>
                  <FormLabel htmlFor="image">특허 이미지</FormLabel>
                  <FormFileInput>
                    <input 
                      type="file" 
                      id="image" 
                      accept="image/*"
                      onChange={handleImageChange} 
                    />
                    <label htmlFor="image" className="file-input-label">
                      이미지 선택
                    </label>
                    {(imageFile || imagePreview) && (
                      <div className="file-name">
                        {imageFile ? imageFile.name : '기존 이미지'}
                      </div>
                    )}
                    {imagePreview && (
                      <div className="file-preview">
                        <img src={imagePreview} alt="미리보기" />
                      </div>
                    )}
                  </FormFileInput>
                </FormGroup>
                
                <ButtonGroup>
                  <Button 
                    type="submit" 
                    className="primary"
                  >
                    {isEditing ? '수정 완료' : '등록'}
                  </Button>
                </ButtonGroup>
              </form>
            </FormContainer>
          )}
          
          {/* 게시판 목록 */}
          {!showDetail && !showForm && !loading && !error && (
            <>
              {isAdmin && (
                <NewPostButton className="primary" onClick={initializeForm}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  새 특허 등록
                </NewPostButton>
              )}
            
              {/* 검색 */}
              <SearchContainer>
                <form onSubmit={handleSearch}>
                  <SearchInput 
                    type="text" 
                    placeholder="특허명 검색"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <SearchButton type="submit">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
                    </svg>
                  </SearchButton>
                </form>
              </SearchContainer>
              
              {currentData.length > 0 ? (
                <>
                  <BoardTable>
                    <TableHead>
                      <tr>
                        <TableHeader style={{ width: '10%' }}>번호</TableHeader>
                        <TableHeader style={{ width: '60%' }}>제목</TableHeader>
                        <TableHeader style={{ width: '15%' }}>작성시간</TableHeader>
                        <TableHeader style={{ width: '10%' }}>조회수</TableHeader>
                        {isAdmin && <TableHeader style={{ width: '10%' }}>관리</TableHeader>}
                      </tr>
                    </TableHead>
                    <tbody>
                      {currentData.map((patent) => (
                        <TableRow key={patent.id}>
                          <TableCell>{patent.id}</TableCell>
                          <TableCell className="title">
                            <TableLink onClick={() => fetchPatentDetail(patent.id)}>
                              {patent.title}
                            </TableLink>
                          </TableCell>
                          <TableCell className="date">{formatDateTime(patent.createdAt)}</TableCell>
                          <TableCell className="views">{patent.views || 0}</TableCell>
                          {isAdmin && (
                            <TableCell>
                              <Button
                                className="secondary"
                                onClick={() => handleEditItem(patent)}
                                style={{ padding: '5px 10px', fontSize: '0.8rem', marginRight: '5px' }}
                              >
                                수정
                              </Button>
                              <Button
                                className="danger"
                                onClick={() => handleDeleteItem(patent.id)}
                                style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                              >
                                삭제
                              </Button>
                            </TableCell>
                          )}
                        </TableRow>
                      ))}
                    </tbody>
                  </BoardTable>
                  
                  {/* 페이지네이션 */}
                  {totalPages > 1 && (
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
                        // 현재 페이지를 중심으로 표시할 페이지 계산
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
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '50px 0', color: 'var(--text-light)' }}>
                  검색 결과가 없습니다.
                </div>
              )}
            </>
          )}
          
          {/* 관리자 인증 모달 */}
          <ModalBackdrop show={showAuthModal} onClick={closeAuthModal}>
            <ModalContent show={showAuthModal} onClick={e => e.stopPropagation()}>
              <ModalTitle>관리자 인증</ModalTitle>
              <ModalDescription>
                특허 정보를 관리하려면 비밀번호를 입력하세요.
              </ModalDescription>
              <LoginForm onSubmit={handleAuth}>
                <LoginInput 
                  type="password" 
                  placeholder="비밀번호 입력"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                {authError && <ErrorMessage>{authError}</ErrorMessage>}
                <LoginButton type="submit" className="primary">확인</LoginButton>
              </LoginForm>
            </ModalContent>
          </ModalBackdrop>
        </SectionContent>
      </Section>
    </PageContainer>
  );
};

export default ResearchPatentsPage;