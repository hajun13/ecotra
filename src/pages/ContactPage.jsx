import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// API 기본 URL 설정 - 수정 후
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

// API 서비스 함수 - 수정 후
const contactsAPI = {
  getAll: async () => {
    try {
      const url = `${API_URL}/contacts`;  // '/api' 경로 제거
      console.log('API 요청 URL:', url);
      const response = await axios.get(url);
      console.log('API 응답:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching contacts:', error);
      throw error;
    }
  },
  
  create: async (contactData) => {
    try {
      const url = `${API_URL}/contacts`;  // '/api' 경로 제거
      console.log('문의 접수 요청 URL:', url);
      const response = await axios.post(url, contactData);
      return response.data;
    } catch (error) {
      console.error('Error creating contact:', error);
      throw error;
    }
  },
  
  update: async (id, data) => {
    try {
      const url = `${API_URL}/contacts/${id}`;  // '/api' 경로 제거
      const response = await axios.put(url, data);
      return response.data;
    } catch (error) {
      console.error(`Error updating contact ${id}:`, error);
      throw error;
    }
  },
  
  delete: async (id) => {
    try {
      const url = `${API_URL}/contacts/${id}`;  // '/api' 경로 제거
      const response = await axios.delete(url);
      return response.data;
    } catch (error) {
      console.error(`Error deleting contact ${id}:`, error);
      throw error;
    }
  }
};

// authAPI도 수정해야 합니다
const authAPI = {
  login: async (password) => {
    try {
      const url = `${API_URL}/auth`;  // '/api' 경로 제거
      const response = await axios.post(url, { password });
      return response.data;
    } catch (error) {
      // 백업 인증 메커니즘
      if (password === '2017') {
        return { success: true };
      }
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

// 문의 섹션 레이아웃
const ContactLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

// 문의 폼 스타일
const ContactForm = styled(motion.form)`
  background-color: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: var(--shadow);
  
  @media (max-width: 992px) {
    order: 2;
  }
`;

const FormTitle = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 30px;
  position: relative;
  display: inline-block;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 50px;
    height: 3px;
    background-color: var(--primary);
  }
`;

const FormGroup = styled.div`
  margin-bottom: 25px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: var(--text);
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 15px;
  border: 1px solid var(--border);
  border-radius: 4px;
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 2px rgba(74, 60, 140, 0.2);
    outline: none;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 12px 15px;
  border: 1px solid var(--border);
  border-radius: 4px;
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 2px rgba(74, 60, 140, 0.2);
    outline: none;
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 12px 15px;
  border: 1px solid var(--border);
  border-radius: 4px;
  font-size: 1rem;
  min-height: 150px;
  resize: vertical;
  transition: all 0.3s ease;
  
  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 2px rgba(74, 60, 140, 0.2);
    outline: none;
  }
`;

const CheckboxContainer = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 25px;
`;

const Checkbox = styled.input`
  margin-right: 10px;
  margin-top: 5px;
`;

const CheckboxLabel = styled.label`
  color: var(--text-light);
  font-size: 0.9rem;
  line-height: 1.5;
`;

const ErrorMessage = styled.div`
  color: #e53e3e;
  font-size: 0.9rem;
  margin-top: 5px;
`;

const SuccessMessage = styled.div`
  background-color: rgba(60, 179, 113, 0.1);
  border-left: 4px solid #3cb371;
  padding: 15px 20px;
  margin-bottom: 25px;
  color: #2e8b57;
  border-radius: 4px;
`;

const SubmitButton = styled.button`
  background-color: var(--primary);
  color: white;
  padding: 12px 30px;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: var(--primary-dark);
    transform: translateY(-2px);
  }
  
  &:disabled {
    background-color: var(--text-lighter);
    cursor: not-allowed;
    transform: none;
  }
`;

// 연락처 정보 스타일
const ContactInfo = styled(motion.div)`
  @media (max-width: 992px) {
    order: 1;
  }
`;

const InfoTitle = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 30px;
  position: relative;
  display: inline-block;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 50px;
    height: 3px;
    background-color: var(--primary);
  }
`;

const InfoText = styled.p`
  color: var(--text-light);
  margin-bottom: 30px;
  line-height: 1.7;
`;

const ContactInfoList = styled.div`
  margin-bottom: 40px;
`;

const ContactInfoItem = styled.div`
  display: flex;
  margin-bottom: 20px;
`;

const InfoIcon = styled.div`
  width: 50px;
  height: 50px;
  background-color: rgba(74, 60, 140, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  flex-shrink: 0;
  
  svg {
    color: var(--primary);
    width: 24px;
    height: 24px;
  }
`;

const InfoContent = styled.div`
  h4 {
    margin: 0 0 5px 0;
    font-size: 1.1rem;
  }
  
  p {
    margin: 0;
    color: var(--text-light);
  }
`;

// FAQ 섹션
const FaqSection = styled.div`
  margin-top: 80px;
`;

const FaqHeader = styled.div`
  text-align: center;
  margin-bottom: 50px;
`;

const FaqTitle = styled.h2`
  font-size: 2.2rem;
  margin-bottom: 20px;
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

const FaqDescription = styled.p`
  color: var(--text-light);
  max-width: 700px;
  margin: 0 auto;
  font-size: 1.1rem;
`;

const FaqGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FaqItem = styled(motion.div)`
  background-color: white;
  border-radius: 8px;
  box-shadow: var(--shadow);
  padding: 25px;
  cursor: pointer;
`;

const FaqQuestion = styled.h3`
  font-size: 1.2rem;
  margin: 0 0 ${props => props.isOpen ? '15px' : '0'};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const FaqIcon = styled.span`
  color: var(--primary);
  font-size: 1.5rem;
  transition: transform 0.3s ease;
  transform: ${props => props.isOpen ? 'rotate(180deg)' : 'rotate(0)'};
`;

const FaqAnswer = styled.div`
  color: var(--text-light);
  line-height: 1.7;
  overflow: hidden;
  max-height: ${props => props.isOpen ? '500px' : '0'};
  opacity: ${props => props.isOpen ? 1 : 0};
  transition: all 0.3s ease;
  
  p {
    margin-top: 0;
  }
`;

// 관리자 섹션 스타일
const AdminSection = styled.div`
  margin-top: 80px;
  padding: 40px;
  background-color: white;
  border-radius: 8px;
  box-shadow: var(--shadow);
`;

const AdminLoginButton = styled.button`
  background-color: #f5f5f5;
  color: var(--text);
  padding: 8px 20px;
  border: 1px solid var(--border);
  border-radius: 4px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 30px;
  display: block;
  margin-left: auto;
  
  &:hover {
    background-color: #e9e9e9;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;
  flex-wrap: wrap;
  
  @media (max-width: 576px) {
    flex-direction: column;
  }
`;

const SecondaryButton = styled(SubmitButton)`
  background-color: white;
  color: var(--primary);
  border: 1px solid var(--primary);
  
  &:hover {
    background-color: rgba(74, 60, 140, 0.05);
  }
`;

const DangerButton = styled(SubmitButton)`
  background-color: #e53e3e;
  
  &:hover {
    background-color: #c53030;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 30px;
  background-color: white;
  box-shadow: var(--shadow);
  border-radius: 8px;
  overflow: hidden;
  
  @media (max-width: 768px) {
    display: block;
    overflow-x: auto;
  }
`;

const Th = styled.th`
  padding: 15px;
  text-align: left;
  background-color: var(--primary);
  color: white;
  font-weight: 500;
`;

const Td = styled.td`
  padding: 15px;
  border-bottom: 1px solid var(--border);
  color: var(--text);
`;

const TabRow = styled.tr`
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: rgba(74, 60, 140, 0.05);
  }
  
  &:last-child td {
    border-bottom: none;
  }
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  background-color: ${props => {
    switch(props.status) {
      case '접수됨': return 'rgba(74, 60, 140, 0.1)';
      case '검토중': return 'rgba(245, 158, 11, 0.1)';
      case '답변완료': return 'rgba(16, 185, 129, 0.1)';
      default: return 'rgba(156, 163, 175, 0.1)';
    }
  }};
  color: ${props => {
    switch(props.status) {
      case '접수됨': return 'var(--primary)';
      case '검토중': return '#f59e0b';
      case '답변완료': return '#10b981';
      default: return '#9ca3af';
    }
  }};
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: 8px;
  padding: 30px;
  width: 90%;
  max-width: 700px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const ModalTitle = styled.h2`
  font-size: 1.5rem;
  color: var(--text);
  margin: 0;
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

const DetailItem = styled.div`
  margin-bottom: 20px;
`;

const DetailLabel = styled.h3`
  font-size: 1rem;
  color: var(--text-light);
  margin-bottom: 5px;
  font-weight: 500;
`;

const DetailValue = styled.div`
  color: var(--text);
  font-size: 1rem;
  white-space: pre-wrap;
`;

const DetailDivider = styled.hr`
  border: none;
  height: 1px;
  background-color: var(--border);
  margin: 20px 0;
`;

// 로딩 컴포넌트
const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px 0;
  
  &:after {
    content: "";
    width: 30px;
    height: 30px;
    border: 3px solid var(--border);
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

const ContactPage = () => {
  // 페이지 로드 시 스크롤 위치 상단으로 이동
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // 문의 폼 상태 관리
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    message: ''
  });
  
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  
  // 관리자 상태 관리
  const [showAdminSection, setShowAdminSection] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');
  const [adminSuccess, setAdminSuccess] = useState('');
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // 로그인 상태 체크
  useEffect(() => {
    const adminToken = localStorage.getItem('adminToken');
    if (adminToken && showAdminSection) {
      setIsAdminLoggedIn(true);
      fetchContacts();
    }
  }, [showAdminSection]);
  
  // 문의 목록 가져오기
  const fetchContacts = async () => {
    try {
      setIsLoading(true);
      setAdminError('');
      
      const data = await contactsAPI.getAll();
      setContacts(data);
      
      setIsLoading(false);
    } catch (error) {
      console.error('문의 목록 조회 실패:', error);
      
      if (error.response) {
        setAdminError(`문의 목록을 불러오는데 실패했습니다: ${error.response.status} ${error.response.statusText}`);
      } else if (error.request) {
        setAdminError('서버에 연결할 수 없습니다. 네트워크 연결을 확인하세요.');
      } else {
        setAdminError(`문의 목록을 불러오는데 실패했습니다: ${error.message}`);
      }
      
      setContacts([]);
      setIsLoading(false);
    }
  };
  
  // 관리자 로그인 처리
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAdminError('');
    setIsLoading(true);
    
    try {
      const response = await authAPI.login(adminPassword);
      
      if (response.success) {
        localStorage.setItem('adminToken', 'admin-authenticated');
        setIsAdminLoggedIn(true);
        setAdminSuccess('로그인에 성공했습니다.');
        fetchContacts();
        toast.success('관리자 로그인 성공');
      } else {
        setAdminError('관리자 비밀번호가 일치하지 않습니다.');
        toast.error('로그인 실패');
      }
    } catch (error) {
      console.error('로그인 실패:', error);
      
      // 비밀번호 유효성 확인 (백업 매커니즘) - 서버 연결 실패 시 로컬 인증
      if (adminPassword === '2017') {
        localStorage.setItem('adminToken', 'admin-authenticated');
        setIsAdminLoggedIn(true);
        setAdminSuccess('로그인에 성공했습니다.');
        fetchContacts();
        toast.success('관리자 로그인 성공');
      } else {
        setAdminError('관리자 비밀번호가 일치하지 않습니다.');
        toast.error('로그인 실패');
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  // 관리자 로그아웃 처리
  const handleAdminLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAdminLoggedIn(false);
    toast.info('로그아웃 되었습니다.');
  };
  
  // 문의 상세 보기
  const handleViewDetail = (contact) => {
    setSelectedContact(contact);
    setResponseText(contact.adminResponse || '');
    setModalOpen(true);
  };
  
  // 문의 상태 변경
  const handleStatusChange = async (newStatus) => {
    if (!selectedContact) return;
    
    setIsLoading(true);
    setAdminError('');
    
    try {
      const response = await contactsAPI.update(selectedContact.id, {
        status: newStatus,
        adminResponse: responseText
      });
      
      if (response.success || response.data) {
        setAdminSuccess('문의 상태가 성공적으로 업데이트되었습니다.');
        toast.success('업데이트 성공');
        
        // 로컬 데이터 업데이트
        setContacts(contacts.map(contact => 
          contact.id === selectedContact.id 
            ? { ...contact, status: newStatus, adminResponse: responseText, updatedAt: new Date().toISOString() }
            : contact
        ));
        
        setSelectedContact({
          ...selectedContact,
          status: newStatus,
          adminResponse: responseText,
          updatedAt: new Date().toISOString()
        });
        
        // 3초 후 성공 메시지 숨기기
        setTimeout(() => {
          setAdminSuccess('');
        }, 3000);
      }
    } catch (error) {
      console.error('상태 업데이트 실패:', error);
      setAdminError('문의 상태 업데이트에 실패했습니다.');
      toast.error('업데이트 실패');
    } finally {
      setIsLoading(false);
    }
  };
  
  // 문의 삭제
  const handleDelete = async () => {
    if (!selectedContact || !window.confirm('정말 이 문의를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) return;
    
    setIsLoading(true);
    setAdminError('');
    
    try {
      const response = await contactsAPI.delete(selectedContact.id);
      
      if (response.success || response.status === 200) {
        setContacts(contacts.filter(contact => contact.id !== selectedContact.id));
        setModalOpen(false);
        setSelectedContact(null);
        setAdminSuccess('문의가 성공적으로 삭제되었습니다.');
        toast.success('삭제 성공');
        
        // 3초 후 성공 메시지 숨기기
        setTimeout(() => {
          setAdminSuccess('');
        }, 3000);
      }
    } catch (error) {
      console.error('문의 삭제 실패:', error);
      setAdminError('문의 삭제에 실패했습니다.');
      toast.error('삭제 실패');
    } finally {
      setIsLoading(false);
    }
  };
  
  // 날짜 포맷 함수
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleString('ko-KR', options);
  };
  
  // 입력 변경 처리
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // 입력 시 에러 메시지 삭제
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };
  
  // 폼 유효성 검사
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = '이름을 입력해주세요';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = '이메일을 입력해주세요';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = '유효한 이메일 주소를 입력해주세요';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = '연락처를 입력해주세요';
    }
    
    if (!formData.category) {
      newErrors.category = '문의 유형을 선택해주세요';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = '문의 내용을 입력해주세요';
    }
    
    if (!agreed) {
      newErrors.agreed = '개인정보 수집 및 이용에 동의해주세요';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // 폼 제출 처리
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsLoading(true);
      try {
        // API 호출
        const response = await contactsAPI.create({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          category: formData.category,
          message: formData.message
        });
        
        if (response.success || response.status === 201) {
          // 성공 상태로 변경
          setSubmitted(true);
          toast.success('문의가 성공적으로 접수되었습니다.');
          
          // 폼 초기화
          setFormData({
            name: '',
            email: '',
            phone: '',
            category: '',
            message: ''
          });
          setAgreed(false);
          
          // 관리자 모드에서 목록 새로고침
          if (isAdminLoggedIn) {
            fetchContacts();
          }
          
          // 5초 후 성공 메시지 숨기기
          setTimeout(() => {
            setSubmitted(false);
          }, 5000);
        } else {
          throw new Error('응답은 수신했지만 성공 상태가 아닙니다');
        }
      } catch (error) {
        console.error('문의 접수 실패:', error);
        
        // 응답이 있는 경우 응답 데이터 확인
        if (error.response) {
          console.error('서버 응답:', error.response.status, error.response.data);
        } else if (error.request) {
          console.error('요청은 전송됐지만 응답 없음:', error.request);
        } else {
          console.error('요청 설정 중 오류:', error.message);
        }
        
        // 에러 처리
        setErrors({
          ...errors,
          submit: '문의 접수에 실패했습니다. 잠시 후 다시 시도해 주세요.'
        });
        toast.error('문의 접수 실패');
      } finally {
        setIsLoading(false);
      }
    }
  };
  
  // FAQ 상태 관리
  const [openFaq, setOpenFaq] = useState(null);
  
  const toggleFaq = (index) => {
    if (openFaq === index) {
      setOpenFaq(null);
    } else {
      setOpenFaq(index);
    }
  };
  
  // FAQ 데이터
  const faqData = [
    {
      question: '견적 요청은 어떻게 하나요?',
      answer: '견적 요청은 고객 문의 페이지의 문의 양식을 통해 가능합니다. 문의 유형에서 "견적 요청"을 선택하고 필요한 정보를 기재해 주시면, 담당자가 검토 후 빠르게 연락드립니다. 보다 정확한 견적을 위해 제품/서비스명, 수량, 시기 등 자세한 정보를 함께 기재해 주시면 더욱 좋습니다.'
    },
    {
      question: '제품 관련 기술 지원은 어떻게 받을 수 있나요?',
      answer: '제품 관련 기술 지원은 문의 양식에서 "기술 지원" 유형을 선택하시거나, 고객센터(02-722-088)로 직접 연락하시면 됩니다. 긴급한 문제의 경우 전화 문의를 권장하며, 제품명과 증상, 구매 시기 등의 정보를 함께 전달해 주시면 보다 신속한 지원이 가능합니다.'
    },
    {
      question: '에코트라 제품은 어디서 구매할 수 있나요?',
      answer: '에코트라 제품은 온라인 몰(https://ecotramall.com)에서 직접 구매하실 수 있으며, 전국 주요 대리점에서도 구매 가능합니다. 대량 구매나 맞춤형 제품이 필요하신 경우 문의 양식을 통해 연락주시면 전문 상담원이 도움을 드리겠습니다.'
    },
    {
      question: '회사 견학이 가능한가요?',
      answer: '네, 에코트라는 교육 목적 또는 비즈니스 협력을 위한 회사 견학을 환영합니다. 견학은 사전 예약제로 운영되며, 최소 2주 전에 문의 양식을 통해 신청해 주시기 바랍니다. 견학 가능 일정과 인원, 목적 등을 기재해 주시면 담당자가 확인 후 연락드립니다.'
    },
    {
      question: '기업 협력 및 제휴는 어떻게 문의하나요?',
      answer: '기업 협력 및 제휴 문의는 문의 양식에서 "사업 제휴"를 선택하여 접수해 주시기 바랍니다. 제휴 목적과 내용, 기업명, 담당자 연락처 등 자세한 정보를 함께 기재해 주시면, 검토 후 담당 부서에서 연락드립니다. 중요한 제휴 건의 경우, 제안서를 첨부해 주시면 더욱 원활한 검토가 가능합니다.'
    },
    {
      question: '인테리어 사업 관련 상담은 어떻게 받을 수 있나요?',
      answer: '인테리어 사업 관련 상담은 문의 양식에서 "인테리어 상담"을 선택하시거나, 인테리어사업부 직통번호(02-722-088)로 연락하시면 됩니다. 공간 용도, 면적, 예산, 일정 등의 정보를 함께 알려주시면 더욱 정확한 상담이 가능합니다. 상담 후 필요시 현장 방문 및 무료 견적도 제공해 드립니다.'
    }
  ];

  return (
    <PageContainer>
      <ToastContainer position="top-right" autoClose={3000} />
      
      {/* 페이지 헤더 */}
      <PageHeader>
        <div className="container">
          <PageTitle>고객 문의</PageTitle>
          <PageDescription>
            에코트라의 제품 및 서비스에 관한 문의, 견적 요청, 제안 등 
            다양한 문의사항을 남겨주시면 빠르게 답변 드리겠습니다.
          </PageDescription>
        </div>
      </PageHeader>

      {/* 문의 폼 및 연락처 섹션 */}
      <Section>
        <SectionContent>
          <ContactLayout>
            {/* 문의 폼 */}
            <ContactForm
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onSubmit={handleSubmit}
            >
              <FormTitle>문의하기</FormTitle>
              
              {submitted && (
                <SuccessMessage>
                  문의가 성공적으로 접수되었습니다. 담당자 확인 후 빠르게 연락드리겠습니다.
                </SuccessMessage>
              )}
              
              {errors.submit && <ErrorMessage>{errors.submit}</ErrorMessage>}
              
              <FormGroup>
                <Label htmlFor="name">이름 *</Label>
                <Input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="email">이메일 *</Label>
                <Input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="phone">연락처 *</Label>
                <Input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && <ErrorMessage>{errors.phone}</ErrorMessage>}
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="category">문의 유형 *</Label>
                <Select 
                  id="category" 
                  name="category" 
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="">선택해주세요</option>
                  <option value="product">제품 문의</option>
                  <option value="quote">견적 요청</option>
                  <option value="technical">기술 지원</option>
                  <option value="partnership">사업 제휴</option>
                  <option value="interior">인테리어 상담</option>
                  <option value="etc">기타 문의</option>
                </Select>
                {errors.category && <ErrorMessage>{errors.category}</ErrorMessage>}
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="message">문의 내용 *</Label>
                <Textarea 
                  id="message" 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                />
                {errors.message && <ErrorMessage>{errors.message}</ErrorMessage>}
              </FormGroup>
              
              <CheckboxContainer>
                <Checkbox 
                  type="checkbox" 
                  id="agree" 
                  checked={agreed}
                  onChange={() => setAgreed(!agreed)}
                />
                <CheckboxLabel htmlFor="agree">
                  개인정보 수집 및 이용에 동의합니다. 수집된 정보는 문의 답변을 위해서만 사용되며, 
                  문의 처리 완료 후 3개월간 보관 후 안전하게 파기됩니다.
                </CheckboxLabel>
              </CheckboxContainer>
              {errors.agreed && <ErrorMessage>{errors.agreed}</ErrorMessage>}
              
              <SubmitButton type="submit" disabled={isLoading}>
                {isLoading ? '처리중...' : '문의하기'}
              </SubmitButton>
            </ContactForm>
            
            {/* 연락처 정보 */}
            <ContactInfo
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <InfoTitle>연락처 정보</InfoTitle>
              <InfoText>
                문의사항이 있으시면 아래 연락처로 직접 연락하시거나 문의 양식을 작성해 주세요.
                에코트라는 고객의 의견을 항상 소중히 생각하며, 빠른 답변을 드리기 위해 최선을 다하고 있습니다.
              </InfoText>
              
              <ContactInfoList>
                <ContactInfoItem>
                  <InfoIcon>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </InfoIcon>
                  <InfoContent>
                    <h4>주소</h4>
                    <p>(본사) 서울시 중구 세종대로 21길 49<br/> 오양수산빌딩 본관 503호</p>
                    <p>------------</p>
                    <p>(지식산업연구소) 경기도 용인시 수지구 신수로 767 <br/>U Tower A동 1809호</p>
                  </InfoContent>
                </ContactInfoItem>
                
                <ContactInfoItem>
                  <InfoIcon>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </InfoIcon>
                  <InfoContent>
                    <h4>전화</h4>
                    <p>02-722-0888 (대표)</p>
                  </InfoContent>
                </ContactInfoItem>
                
                <ContactInfoItem>
                  <InfoIcon>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </InfoIcon>
                  <InfoContent>
                    <h4>이메일</h4>
                    <p>ecotra@ecotra.kr (일반 문의)</p>
                    <p>support@ecotra.kr (기술 지원)</p>
                  </InfoContent>
                </ContactInfoItem>
                
                <ContactInfoItem>
                  <InfoIcon>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </InfoIcon>
                  <InfoContent>
                    <h4>업무 시간</h4>
                    <p>월-금: 09:00 - 18:00</p>
                    <p>토,일,공휴일: 휴무</p>
                  </InfoContent>
                </ContactInfoItem>
              </ContactInfoList>
              
              {/* 관리자 관련 버튼 */}
              <AdminLoginButton onClick={() => setShowAdminSection(!showAdminSection)}>
                {showAdminSection ? '관리자 페이지 닫기' : '관리자 페이지 열기'}
              </AdminLoginButton>
            </ContactInfo>
          </ContactLayout>
          
          {/* 관리자 섹션 */}
          {showAdminSection && (
            <AdminSection>
              <FormTitle>관리자 문의 관리</FormTitle>
              
              {!isAdminLoggedIn ? (
                <form onSubmit={handleAdminLogin}>
                  <FormGroup>
                    <Label htmlFor="adminPassword">관리자 비밀번호</Label>
                    <Input 
                      type="password" 
                      id="adminPassword" 
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="관리자 비밀번호 입력"
                      required
                    />
                  </FormGroup>
                  
                  {adminError && <ErrorMessage>{adminError}</ErrorMessage>}
                  {adminSuccess && <SuccessMessage>{adminSuccess}</SuccessMessage>}
                  
                  <SubmitButton type="submit" disabled={isLoading}>
                    {isLoading ? '로그인 중...' : '로그인'}
                  </SubmitButton>
                </form>
              ) : (
                <>
                  <InfoText>고객으로부터 접수된 문의 목록입니다. 문의를 클릭하여 상세 내용을 확인하고 답변할 수 있습니다.</InfoText>
                  
                  <ButtonGroup>
                    <SecondaryButton onClick={handleAdminLogout}>로그아웃</SecondaryButton>
                    <SubmitButton onClick={fetchContacts} disabled={isLoading}>
                      {isLoading ? '로딩 중...' : '새로고침'}
                    </SubmitButton>
                  </ButtonGroup>
                  
                  {adminSuccess && <SuccessMessage>{adminSuccess}</SuccessMessage>}
                  {adminError && <ErrorMessage>{adminError}</ErrorMessage>}
                  
                  {isLoading ? (
                    <LoadingSpinner />
                  ) : (
                    Array.isArray(contacts) && contacts.length > 0 ? (
                      <Table>
                        <thead>
                          <tr>
                            <Th>ID</Th>
                            <Th>이름</Th>
                            <Th>문의 유형</Th>
                            <Th>접수일</Th>
                            <Th>상태</Th>
                          </tr>
                        </thead>
                        <tbody>
                          {contacts.map(contact => (
                            <TabRow key={contact.id} onClick={() => handleViewDetail(contact)}>
                              <Td>{contact.id}</Td>
                              <Td>{contact.name}</Td>
                              <Td>{contact.category}</Td>
                              <Td>{formatDate(contact.createdAt)}</Td>
                              <Td><StatusBadge status={contact.status}>{contact.status}</StatusBadge></Td>
                            </TabRow>
                          ))}
                        </tbody>
                      </Table>
                    ) : (
                      <p>접수된 문의가 없습니다.</p>
                    )
                  )}
                </>
              )}
            </AdminSection>
          )}
          
          {/* 문의 상세 모달 */}
          {modalOpen && selectedContact && (
            <ModalOverlay onClick={() => setModalOpen(false)}>
              <ModalContent onClick={(e) => e.stopPropagation()}>
                <ModalHeader>
                  <ModalTitle>문의 상세 정보</ModalTitle>
                  <CloseButton onClick={() => setModalOpen(false)}>×</CloseButton>
                </ModalHeader>
                
                <DetailItem>
                  <DetailLabel>상태</DetailLabel>
                  <StatusBadge status={selectedContact.status}>{selectedContact.status}</StatusBadge>
                </DetailItem>
                
                <DetailItem>
                  <DetailLabel>문의 유형</DetailLabel>
                  <DetailValue>{selectedContact.category}</DetailValue>
                </DetailItem>
                
                <DetailItem>
                  <DetailLabel>문의자 정보</DetailLabel>
                  <DetailValue>
                    이름: {selectedContact.name}<br />
                    이메일: {selectedContact.email}<br />
                    연락처: {selectedContact.phone}
                  </DetailValue>
                </DetailItem>
                
                <DetailItem>
                  <DetailLabel>문의 내용</DetailLabel>
                  <DetailValue>{selectedContact.message}</DetailValue>
                </DetailItem>
                
                <DetailItem>
                  <DetailLabel>접수일</DetailLabel>
                  <DetailValue>{formatDate(selectedContact.createdAt)}</DetailValue>
                </DetailItem>
                
                <DetailDivider />
                
                <DetailItem>
                  <DetailLabel>관리자 답변</DetailLabel>
                  <Textarea 
                    value={responseText}
                    onChange={(e) => setResponseText(e.target.value)}
                    placeholder="고객에게 보낼 답변을 작성하세요..."
                  />
                </DetailItem>
                
                <ButtonGroup>
                  <SubmitButton 
                    onClick={() => handleStatusChange('접수됨')}
                    disabled={isLoading || selectedContact.status === '접수됨'}
                  >
                    접수됨으로 변경
                  </SubmitButton>
                  <SubmitButton 
                    onClick={() => handleStatusChange('검토중')}
                    disabled={isLoading || selectedContact.status === '검토중'}
                  >
                    검토중으로 변경
                  </SubmitButton>
                  <SubmitButton 
                    onClick={() => handleStatusChange('답변완료')}
                    disabled={isLoading || selectedContact.status === '답변완료' || !responseText.trim()}
                  >
                    답변완료로 변경
                  </SubmitButton>
                  <DangerButton onClick={handleDelete} disabled={isLoading}>
                    삭제
                  </DangerButton>
                </ButtonGroup>
              </ModalContent>
            </ModalOverlay>
          )}
          
          {/* FAQ 섹션 */}
          <FaqSection>
            <FaqHeader>
              <FaqTitle>자주 묻는 질문</FaqTitle>
              <FaqDescription>
                고객님들이 자주 문의하시는 질문과 답변을 모았습니다.
              </FaqDescription>
            </FaqHeader>
            
            <FaqGrid>
              {faqData.map((faq, index) => (
                <FaqItem 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  onClick={() => toggleFaq(index)}
                >
                  <FaqQuestion isOpen={openFaq === index}>
                    {faq.question}
                    <FaqIcon isOpen={openFaq === index}>
                      {openFaq === index ? '−' : '+'}
                    </FaqIcon>
                  </FaqQuestion>
                  <FaqAnswer isOpen={openFaq === index}>
                    <p>{faq.answer}</p>
                  </FaqAnswer>
                </FaqItem>
              ))}
            </FaqGrid>
          </FaqSection>
        </SectionContent>
      </Section>
    </PageContainer>
  );
};

export default ContactPage;