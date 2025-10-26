import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import axios from 'axios';

// API 관련 코드를 추가합니다 - ResearchPage 상단에 배치
// API 기본 URL 설정
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

// 연구원 API 서비스
const researchersAPI = {
  // 모든 연구원 조회
  getAll: async () => {
    try {
      const response = await axios.get(`${API_URL}/researchers`);
      return response.data;
    } catch (error) {
      console.error('Error fetching researchers:', error);
      throw error;
    }
  },
  
  // 특정 연구원 조회
  getById: async (id) => {
    try {
      const response = await axios.get(`${API_URL}/researchers/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching researcher ${id}:`, error);
      throw error;
    }
  },
  
  // 연구원 추가
  create: async (researcherData) => {
    try {
      // ID 필드가 포함되어 있으면 제거 (서버에서 ID 할당)
      const dataToSend = { ...researcherData };
      if (dataToSend.id === null || dataToSend.id === undefined) {
        delete dataToSend.id;
      }
      
      const response = await axios.post(`${API_URL}/researchers`, dataToSend);
      return response.data;
    } catch (error) {
      console.error('Error creating researcher:', error);
      throw error;
    }
  },
  
  // 연구원 수정
  update: async (id, researcherData) => {
    try {
      // ID를 숫자로 변환
      const numericId = parseInt(id);
      if (isNaN(numericId)) {
        throw new Error('Invalid ID format');
      }
      
      // 업데이트 데이터에서 ID 필드 제거하고 새로 추가 (숫자 타입 보장)
      const sanitizedData = { ...researcherData };
      delete sanitizedData.id;
      
      const response = await axios.put(`${API_URL}/researchers/${numericId}`, {
        ...sanitizedData,
        id: numericId
      });
      
      return response.data;
    } catch (error) {
      console.error(`Error updating researcher ${id}:`, error);
      throw error;
    }
  },
  
  // 연구원 삭제
  delete: async (id) => {
    try {
      // ID를 숫자로 변환
      const numericId = Number(id);
      
      if (isNaN(numericId)) {
        console.error('API: Invalid ID format:', id);
        throw new Error('Invalid ID format');
      }
      
      const response = await axios.delete(`${API_URL}/researchers/${numericId}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting researcher ${id}:`, error);
      throw error;
    }
  }
};

// 인증 API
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

// 관리자 모달 스타일 컴포넌트
const AdminModal = styled.div`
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
`;

const ModalContent = styled.div`
  background-color: white;
  padding: 30px;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
  padding-bottom: 15px;
`;

const ModalTitle = styled.h3`
  font-size: 1.5rem;
  color: var(--primary);
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #666;
  
  &:hover {
    color: var(--primary);
  }
`;

const PasswordInput = styled.input`
  width: 100%;
  padding: 12px 15px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  
  &:focus {
    border-color: var(--primary);
    outline: none;
    box-shadow: 0 0 0 2px rgba(74, 60, 140, 0.2);
  }
`;

const Button = styled.button`
  background-color: var(--primary);
  color: white;
  border: none;
  border-radius: 4px;
  padding: 10px 15px;
  font-size: 1rem;
  cursor: pointer;
  margin-right: 10px;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: var(--primary-dark);
  }
  
  &:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
  }
`;

const SecondaryButton = styled(Button)`
  background-color: #6c757d;
  
  &:hover {
    background-color: #5a6268;
  }
`;

const DangerButton = styled(Button)`
  background-color: #dc3545;
  
  &:hover {
    background-color: #c82333;
  }
`;

const AdminActions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin: 20px 0;
`;

const FormGroup = styled.div`
  margin-bottom: 15px;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--text);
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  
  &:focus {
    border-color: var(--primary);
    outline: none;
    box-shadow: 0 0 0 2px rgba(74, 60, 140, 0.2);
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;
  
  &:focus {
    border-color: var(--primary);
    outline: none;
    box-shadow: 0 0 0 2px rgba(74, 60, 140, 0.2);
  }
`;

const ErrorMessage = styled.div`
  color: #dc3545;
  margin-top: 10px;
  font-size: 0.9rem;
`;

const SuccessMessage = styled.div`
  color: #28a745;
  margin-top: 10px;
  font-size: 0.9rem;
`;

// 관리자 액션 버튼
const AdminButton = styled.button`
  position: fixed;
  bottom: 20px;
  right: 20px;
  background-color: var(--primary);
  color: white;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: none;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 100;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: var(--primary-dark);
    transform: translateY(-3px);
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3);
  }
`;

// AdminIcon 컴포넌트
const AdminIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 3a2.82 2.82 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
  </svg>
);

// 연구원 관리 모달 컴포넌트 - API 통합
const ResearcherAdminModal = ({ isOpen, onClose, researchers, onResearchersChanged }) => {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [isEditing, setIsEditing] = useState(false);
  const [currentResearcher, setCurrentResearcher] = useState(null);
  
  // 로컬 연구원 데이터 관리 (백업용)
  const [localResearchers, setLocalResearchers] = useState([]);
  const [nextId, setNextId] = useState(1);
  
  // 초기 폼 상태
  const emptyForm = {
    name: '',
    position: '',
    major: '',
    research: '',
    email: '',
    note: ''
  };
  
  const [formData, setFormData] = useState(emptyForm);
  
  // 컴포넌트 마운트 시 연구원 데이터 초기화
  useEffect(() => {
    if (researchers && researchers.length > 0) {
      setLocalResearchers(researchers);
      // 다음 ID 계산
      const maxId = Math.max(...researchers.map(r => r.id || 0));
      setNextId(maxId + 1);
    }
  }, [researchers]);
  
  // 인증 시도 - API 사용
  const authenticate = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await authAPI.login(password);
      
      if (response.success) {
        setAuthenticated(true);
        setSuccess('인증에 성공했습니다.');
      } else {
        setError('비밀번호가 올바르지 않습니다.');
      }
    } catch (error) {
      console.error('API 인증 실패, 로컬 인증으로 폴백:', error);
      
      // API 호출 실패 시 로컬에서 비밀번호 확인
      if (password === '2017') {
        setAuthenticated(true);
        setSuccess('인증에 성공했습니다.');
      } else {
        setError('비밀번호가 올바르지 않습니다.');
      }
    } finally {
      setLoading(false);
    }
  };
  
  // 폼 입력값 변경 핸들러
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // 연구원 추가 모드 활성화
  const handleAddResearcher = () => {
    setIsEditing(true);
    setCurrentResearcher(null);
    setFormData(emptyForm);
    setError('');
    setSuccess('');
  };
  
  // 연구원 수정 모드 활성화
  const handleEditResearcher = (researcher) => {
    setIsEditing(true);
    setCurrentResearcher(researcher);
    setFormData({
      name: researcher.name || '',
      position: researcher.position || '',
      major: researcher.major || '',
      research: researcher.research || '',
      email: researcher.email || '',
      note: researcher.note || ''
    });
    setError('');
    setSuccess('');
  };
  
  // 연구원 삭제 핸들러 - API 통합
  const handleDeleteResearcher = async (id) => {
    if (!window.confirm('정말로 이 연구원을 삭제하시겠습니까?')) {
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      // API를 통해 서버에서 삭제 시도
      const response = await researchersAPI.delete(id);
      
      if (response.success) {
        setSuccess('연구원이 삭제되었습니다.');
        // 부모 컴포넌트에 변경 알림 (새로고침)
        onResearchersChanged();
      } else {
        // API 응답은 성공했지만 삭제 실패 (드문 경우)
        setError('연구원 삭제 중 오류가 발생했습니다.');
        console.error('Delete failed:', response);
      }
    } catch (error) {
      // API 호출 자체가 실패한 경우
      console.error('API Delete error:', error);
      
      // 로컬 데이터에서 삭제 시도 (백업 메커니즘)
      try {
        const updatedResearchers = localResearchers.filter(r => r.id !== id);
        setLocalResearchers(updatedResearchers);
        // 부모 컴포넌트에 로컬 데이터 전달
        onResearchersChanged(updatedResearchers);
        setSuccess('연구원이 로컬에서 삭제되었습니다. (오프라인 모드)');
      } catch (localError) {
        setError('연구원 삭제 중 오류가 발생했습니다.');
      }
    } finally {
      setLoading(false);
    }
  };
  
  // 폼 제출 핸들러 - API 통합
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 기본 유효성 검사
    if (!formData.name.trim()) {
      setError('이름은 필수입니다.');
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      let response;
      
      // 클라이언트에서 보낼 데이터 준비
      const dataToSubmit = {
        name: formData.name.trim(),
        position: formData.position.trim() || '',
        major: formData.major.trim() || '',
        research: formData.research.trim() || '',
        email: formData.email.trim() || '',
        note: formData.note.trim() || '',
      };
      
      if (currentResearcher) {
        // 기존 연구원 수정 - API 사용
        response = await researchersAPI.update(currentResearcher.id, dataToSubmit);
        setSuccess('연구원 정보가 업데이트되었습니다.');
      } else {
        // 새 연구원 추가 - API 사용
        response = await researchersAPI.create(dataToSubmit);
        setSuccess('새 연구원이 추가되었습니다.');
      }
      
      // 폼 리셋 및 편집 모드 종료
      setFormData(emptyForm);
      setIsEditing(false);
      setCurrentResearcher(null);
      
      // 부모 컴포넌트에 변경 알림 (데이터 새로고침)
      onResearchersChanged();
    } catch (error) {
      console.error('API Save error:', error);
      
      // API 호출 실패 시 로컬 데이터 처리 (백업 메커니즘)
      try {
        let updatedResearchers;
        
        if (currentResearcher) {
          // 기존 연구원 수정 (로컬)
          updatedResearchers = localResearchers.map(r => 
            r.id === currentResearcher.id ? { ...formData, id: currentResearcher.id } : r
          );
        } else {
          // 새 연구원 추가 (로컬)
          const newResearcher = {
            ...formData,
            id: nextId
          };
          updatedResearchers = [...localResearchers, newResearcher];
          setNextId(nextId + 1);
        }
        
        setLocalResearchers(updatedResearchers);
        onResearchersChanged(updatedResearchers);
        
        setFormData(emptyForm);
        setIsEditing(false);
        setCurrentResearcher(null);
        setSuccess('연구원 정보가 로컬에서 저장되었습니다. (오프라인 모드)');
      } catch (localError) {
        setError('연구원 정보 저장 중 오류가 발생했습니다.');
      }
    } finally {
      setLoading(false);
    }
  };
  
  // 폼 취소 핸들러
  const handleCancel = () => {
    setIsEditing(false);
    setCurrentResearcher(null);
    setFormData(emptyForm);
    setError('');
  };
  
  if (!isOpen) return null;
  
  return (
    <AdminModal>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>
            {!authenticated ? '관리자 인증' : isEditing ? (currentResearcher ? '연구원 정보 수정' : '새 연구원 추가') : '연구원 관리'}
          </ModalTitle>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </ModalHeader>
        
        {!authenticated ? (
          // 인증 폼
          <>
            <FormGroup>
              <Label>관리자 비밀번호</Label>
              <PasswordInput
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="비밀번호를 입력하세요"
                onKeyPress={(e) => e.key === 'Enter' && authenticate()}
              />
            </FormGroup>
            <Button onClick={authenticate} disabled={loading}>
              {loading ? '인증 중...' : '인증'}
            </Button>
            {error && <ErrorMessage>{error}</ErrorMessage>}
            {success && <SuccessMessage>{success}</SuccessMessage>}
          </>
        ) : isEditing ? (
          // 연구원 추가/수정 폼
          <form onSubmit={handleSubmit}>
            <FormGroup>
              <Label htmlFor="name">이름 *</Label>
              <Input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="이름 (필수)"
                required
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="position">직책</Label>
              <Input
                type="text"
                id="position"
                name="position"
                value={formData.position}
                onChange={handleInputChange}
                placeholder="직책 (선택사항)"
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="major">전공</Label>
              <Input
                type="text"
                id="major"
                name="major"
                value={formData.major}
                onChange={handleInputChange}
                placeholder="전공 (선택사항)"
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="research">연구분야</Label>
              <Input
                type="text"
                id="research"
                name="research"
                value={formData.research}
                onChange={handleInputChange}
                placeholder="연구분야 (선택사항)"
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="email">이메일</Label>
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="이메일 (선택사항)"
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="note">비고</Label>
              <Textarea
                id="note"
                name="note"
                value={formData.note}
                onChange={handleInputChange}
                placeholder="비고 사항 (선택사항)"
              />
            </FormGroup>
            
            <AdminActions>
              <SecondaryButton type="button" onClick={handleCancel}>
                취소
              </SecondaryButton>
              <Button type="submit" disabled={loading}>
                {loading ? '저장 중...' : '저장'}
              </Button>
            </AdminActions>
            
            {error && <ErrorMessage>{error}</ErrorMessage>}
            {success && <SuccessMessage>{success}</SuccessMessage>}
          </form>
        ) : (
          // 연구원 목록 및 관리 옵션
          <>
            <AdminActions>
              <Button onClick={handleAddResearcher}>
                새 연구원 추가
              </Button>
            </AdminActions>
            
            {localResearchers.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-light)' }}>
                등록된 연구원이 없습니다.
              </div>
            ) : (
              localResearchers.map(researcher => (
                <div key={researcher.id} style={{ border: '1px solid #eee', borderRadius: '4px', padding: '15px', marginBottom: '15px' }}>
                  <h4 style={{ margin: '0 0 10px 0' }}>{researcher.name}</h4>
                  <p style={{ margin: '0 0 5px 0' }}><strong>직책:</strong> {researcher.position}</p>
                  {researcher.major && <p style={{ margin: '0 0 5px 0' }}><strong>전공:</strong> {researcher.major}</p>}
                  {researcher.research && <p style={{ margin: '0 0 5px 0' }}><strong>연구분야:</strong> {researcher.research}</p>}
                  {researcher.email && <p style={{ margin: '0 0 5px 0' }}><strong>이메일:</strong> {researcher.email}</p>}
                  {researcher.note && <p style={{ margin: '0 0 5px 0' }}><strong>비고:</strong> {researcher.note}</p>}
                  
                  <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'flex-end' }}>
                    <SecondaryButton 
                      style={{ marginRight: '5px' }}
                      onClick={() => handleEditResearcher(researcher)}
                    >
                      수정
                    </SecondaryButton>
                    <DangerButton onClick={() => handleDeleteResearcher(researcher.id)}>
                      삭제
                    </DangerButton>
                  </div>
                </div>
              ))
            )}
            
            {error && <ErrorMessage>{error}</ErrorMessage>}
            {success && <SuccessMessage>{success}</SuccessMessage>}
          </>
        )}
      </ModalContent>
    </AdminModal>
  );
};

// 수정된 연구소 페이지 컴포넌트 - API 통합
const ResearchPage = () => {
  // 상태 정의
  const [pageDescription] = useState('혁신적인 R&D 활동을 통해 미래 에너지 기술과 환경 솔루션 개발에 앞장서고 있습니다.');
  const [introContent] = useState({
    paragraph1: '에코트라 기업부설연구소는 2017년 설립되어 에너지 효율화, 환경 보전, 산업 혁신을 위한 다양한 연구 활동을 수행하고 있습니다. 친환경 에너지 기술 개발과 신제품 연구를 통해 지속 가능한 미래를 위한 솔루션을 제공합니다.',
    paragraph2: '우리 연구소는 각 분야 전문가들로 구성된 연구팀을 통해 국가 등 정책 및 기획 연구,산학연 협력 및 국가 R&D 과제를 성공적으로 수행하며 기술 경쟁력을 높이고 있습니다. 특히 폐수열 회수, 전력품질 개선, 에너지 모니터링 시스템 등의 분야에서 혁신적인 기술을 개발하고 있습니다.',
    paragraph3: '지속적인 연구개발과 혁신을 통해 에너지 효율화 및 환경 보전에 기여하며, 미래 성장 동력을 확보하기 위해 노력하고 있습니다.'
  });
  
  // 관리자 모달 상태
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  
  // 연구원 데이터 상태
  const [researchers, setResearchers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 연구원 데이터 불러오기 - API 사용
  const fetchResearchers = async () => {
    setLoading(true);
    try {
      const data = await researchersAPI.getAll();
      setResearchers(data);
    } catch (error) {
      console.error('API error fetching researchers:', error);
      
      // 백엔드 연결 실패 시 기본 데이터 사용 (선택 사항)
      setResearchers([
        {
          id: 1,
          name: '방태진',
          position: '연구위원',
          major: '수산경영학',
          research: '해양수산업 정책',
          email: '',
          note: '해양수산업 정책 전문가'
        },
        {
          id: 2,
          name: '최재선',
          position: '책임연구원',
          major: '법학',
          research: '해양법, 국제법',
          email: '',
          note: '해양법 전문가'
        }
        // 필요한 경우 더 많은 기본 데이터 추가
      ]);
    } finally {
      setLoading(false);
    }
  };
  
  // 연구원 데이터 변경 처리 함수 - API 통합
  const handleResearchersChanged = (updatedResearchers) => {
    if (updatedResearchers) {
      // 이미 업데이트된 데이터를 받은 경우 (로컬 변경)
      setResearchers(updatedResearchers);
    } else {
      // 서버에서 다시 데이터 로드
      fetchResearchers();
    }
  };
  
  // 페이지 로드 시 데이터 불러오기
  useEffect(() => {
    window.scrollTo(0, 0);
    fetchResearchers();
  }, []);

  return (
    <PageContainer>      
      {/* 관리자 액션 버튼 */}
      <AdminButton onClick={() => setIsAdminModalOpen(true)}>
        <AdminIcon />
      </AdminButton>
      
      {/* 관리자 모달 */}
      <ResearcherAdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        researchers={researchers}
        onResearchersChanged={handleResearchersChanged}
      />
      
      {/* 페이지 헤더 */}
      <PageHeader>
        <div className="container">
          <PageTitle>기업부설연구소</PageTitle>
          <PageDescription>{pageDescription}</PageDescription>
        </div>
      </PageHeader>

      {/* 서브 네비게이션 */}
      <SubNav>
        <SubNavContent>
          <SubNavLink to="/research" className="active">연구소 소개</SubNavLink>
          <SubNavLink to="/research/achievements">학술 용역</SubNavLink>
          <SubNavLink to="/research/patents">R&D 특허</SubNavLink>
        </SubNavContent>
      </SubNav>

      {/* 연구소 소개 섹션 */}
      <Section>
        <SectionContent>
          <IntroSection>
            <IntroGrid>
              <IntroContent
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2>연구소 소개</h2>
                <p>{introContent.paragraph1}</p>
                <p>{introContent.paragraph2}</p>
                <p>{introContent.paragraph3}</p>
              </IntroContent>
              
              <IntroImage
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <img src="/assets/images/empty-room-with-chairs-desks.jpg" alt="에코트라 지식산업연구소" />
              </IntroImage>
            </IntroGrid>
          </IntroSection>

          {/* 연구 분야 섹션 */}
          <ResearchAreasSection>
            <SectionHeader>
              <SectionTitle>주요 연구 분야</SectionTitle>
              <SectionSubtitle>
                에코트라 지식산업연구소는 다음과 같은 핵심 분야를 중점적으로 연구하고 있습니다.
              </SectionSubtitle>
            </SectionHeader>
            
            <ResearchAreasGrid>
              {[
                {
                  title: "에너지 효율화 기술",
                  description: "폐수열 회수 시스템, 전력품질 개선 장치 등 에너지 효율을 극대화하는 기술을 연구합니다. 산업 현장과 건물에서의 에너지 손실을 최소화하고 효율적인 에너지 활용 방안을 개발합니다.",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  )
                },
                {
                  title: "해양수산부 연구",
                  description: "해양수산부와 협력하여 해양 환경 보전 및 수산자원 관리를 위한 다양한 정책과제와 연구 용역을 수행하고 있습니다. 해양 오염 저감 기술, 연안 생태계 보전, 스마트 양식 기술, 해양에너지 활용 방안 등의 연구를 통해 지속가능한 해양 자원 관리에 기여하고 있습니다.",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  )
                },
                {
                  title: "국방부 용역 연구",
                  description: "국방경제학 분석, 국방 OMS/MP(작전임무수행 및 유지보수패키지), 방위산업 사업타당성 분석, 국방 R&D 등 방산 및 국방 운영 분야의 전문적인 연구를 수행합니다. 군수품 조달 최적화, 국방자원 관리 효율화, 방위산업 육성 정책 수립 등에 관한 연구용역을 진행하며, 국방 분야의 혁신적인 기술 도입 및 최적화 방안을 제시하고 있습니다.",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )
                },
                {
                  title: "정책 · 기획 연구",
                  description: "국가, 지자체 등 정책 및 기획 연구를 수행합니다",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                    </svg>
                  )
                },
              ].map((area, index) => (
                <ResearchAreaCard
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <ResearchAreaIcon>{area.icon}</ResearchAreaIcon>
                  <ResearchAreaTitle>{area.title}</ResearchAreaTitle>
                  <ResearchAreaText>{area.description}</ResearchAreaText>
                </ResearchAreaCard>
              ))}
            </ResearchAreasGrid>
          </ResearchAreasSection>

          {/* 통계 섹션 */}
          <StatsSection>
            <SectionContent>
              <StatsGrid>
                {[
                  { number: "30+", title: "연구 프로젝트" },
                  { number: "2", title: "특허 및 기술" },
                  { number: "10", title: "연구원" },
                  { number: "5+", title: "협력 기관" }
                ].map((stat, index) => (
                  <StatItem
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                  >
                    <StatNumber>{stat.number}</StatNumber>
                    <StatTitle>{stat.title}</StatTitle>
                  </StatItem>
                ))}
              </StatsGrid>
            </SectionContent>
          </StatsSection>

          {/* 연구원 소개 섹션 - 비고 란 추가 */}
          <TeamSection>
            <SectionHeader>
              <SectionTitle>연구원 소개</SectionTitle>
              <SectionSubtitle>
                에코트라 지식산업연구소는 다양한 분야의 전문가들로 구성되어 있습니다.
              </SectionSubtitle>
            </SectionHeader>
            
            <TeamGrid>
              {loading ? (
                <div>연구원 정보를 불러오고 있습니다...</div>
              ) : researchers.length === 0 ? (
                <div>등록된 연구원이 없습니다.</div>
              ) : (
                researchers.map((researcher, index) => (
                  <TeamMemberCard
                    key={researcher.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                  >
                    <TeamMemberInfo>
                      <TeamMemberName>{researcher.name}</TeamMemberName>
                      <TeamMemberDetails>
                        <tbody>
                          <DetailRow>
                            <DetailLabel>직책</DetailLabel>
                            <DetailValue>{researcher.position}</DetailValue>
                          </DetailRow>
                          {researcher.major && (
                            <DetailRow>
                              <DetailLabel>전공</DetailLabel>
                              <DetailValue>{researcher.major}</DetailValue>
                            </DetailRow>
                          )}
                          {researcher.research && (
                            <DetailRow>
                              <DetailLabel>연구분야</DetailLabel>
                              <DetailValue>{researcher.research}</DetailValue>
                            </DetailRow>
                          )}
                          {researcher.email && (
                            <DetailRow>
                              <DetailLabel>이메일</DetailLabel>
                              <DetailValue>{researcher.email}</DetailValue>
                            </DetailRow>
                          )}
                          {researcher.note && (
                            <DetailRow>
                              <DetailLabel>비고</DetailLabel>
                              <DetailValue>{researcher.note}</DetailValue>
                            </DetailRow>
                          )}
                        </tbody>
                      </TeamMemberDetails>
                    </TeamMemberInfo>
                  </TeamMemberCard>
                ))
              )}</TeamGrid>
              </TeamSection>
    
              {/* CTA 섹션 */}
              <CTASection
                as={motion.div}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <CTATitle>기술 협력 및 공동 연구</CTATitle>
                <CTAText>
                  에코트라 지식산업연구소는 다양한 기관과의 기술 협력 및 공동 연구를 환영합니다.
                  혁신적인 아이디어와 기술을 함께 발전시킬 파트너를 찾고 있습니다.
                </CTAText>
                <CTAButton as={Link} to="/contact">문의하기</CTAButton>
              </CTASection>
            </SectionContent>
          </Section>
        </PageContainer>
      );
    };
    
    // 페이지 컨테이너 및 기타 스타일 컴포넌트 정의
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
      text-align: center;
      margin-bottom: 50px;
    `;
    
    const SectionTitle = styled.h2`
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
    
    const SectionSubtitle = styled.p`
      color: var(--text-light);
      max-width: 700px;
      margin: 0 auto;
      font-size: 1.1rem;
    `;
    
    // 연구소 소개 섹션
    const IntroSection = styled.div`
      margin-bottom: 80px;
    `;
    
    const IntroGrid = styled.div`
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 50px;
      align-items: center;
      
      @media (max-width: 992px) {
        grid-template-columns: 1fr;
      }
    `;
    
    const IntroImage = styled(motion.div)`
      img {
        width: 100%;
        border-radius: 8px;
        box-shadow: var(--shadow);
      }
      
      @media (max-width: 992px) {
        grid-row: 1;
      }
    `;
    
    const IntroContent = styled(motion.div)`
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
    
    // 연구 분야 섹션
    const ResearchAreasSection = styled.div`
      margin-bottom: 80px;
    `;
    
    const ResearchAreasGrid = styled.div`
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 30px;
      
      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }
    `;
    
    const ResearchAreaCard = styled(motion.div)`
      background-color: white;
      border-radius: 8px;
      box-shadow: var(--shadow);
      padding: 30px;
      height: 100%;
      transition: all 0.3s ease;
      
      &:hover {
        transform: translateY(-5px);
        box-shadow: var(--shadow-lg);
      }
    `;
    
    const ResearchAreaIcon = styled.div`
      width: 70px;
      height: 70px;
      background-color: rgba(74, 60, 140, 0.1);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 20px;
      
      svg {
        color: var(--primary);
        width: 35px;
        height: 35px;
      }
    `;
    
    const ResearchAreaTitle = styled.h3`
      font-size: 1.5rem;
      margin-bottom: 15px;
      color: var(--primary);
    `;
    
    const ResearchAreaText = styled.p`
      color: var(--text-light);
      line-height: 1.6;
    `;
    
    // 통계 섹션
    const StatsSection = styled.div`
      background-color: var(--primary);
      padding: 60px 0;
      color: white;
      margin-bottom: 80px;
    `;
    
    const StatsGrid = styled.div`
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
      
      @media (max-width: 992px) {
        grid-template-columns: repeat(2, 1fr);
        gap: 40px 30px;
      }
      
      @media (max-width: 576px) {
        grid-template-columns: 1fr;
      }
    `;
    
    const StatItem = styled(motion.div)`
      text-align: center;
    `;
    
    const StatNumber = styled.div`
      font-size: 3rem;
      font-weight: 700;
      margin-bottom: 10px;
    `;
    
    const StatTitle = styled.div`
      font-size: 1.1rem;
      opacity: 0.8;
    `;
    
    // 연구원 소개 섹션
    const TeamSection = styled.div`
      margin-bottom: 80px;
    `;
    
    const TeamGrid = styled.div`
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
      
      @media (max-width: 992px) {
        grid-template-columns: repeat(2, 1fr);
      }
      
      @media (max-width: 576px) {
        grid-template-columns: 1fr;
      }
    `;
    
    const TeamMemberCard = styled(motion.div)`
      background-color: white;
      border-radius: 8px;
      box-shadow: var(--shadow);
      overflow: hidden;
      height: 100%;
      display: flex;
      flex-direction: column;
    `;
    
    const TeamMemberInfo = styled.div`
      padding: 25px;
      flex-grow: 1;
      display: flex;
      flex-direction: column;
    `;
    
    const TeamMemberName = styled.h3`
      font-size: 1.3rem;
      margin-bottom: 15px;
      color: var(--primary);
    `;
    
    const TeamMemberDetails = styled.table`
      width: 100%;
      border-collapse: collapse;
      margin-top: auto;
    `;
    
    const DetailRow = styled.tr`
      &:not(:last-child) td {
        padding-bottom: 10px;
      }
    `;
    
    const DetailLabel = styled.td`
      font-weight: 600;
      width: 100px;
      vertical-align: top;
      color: var(--text);
    `;
    
    const DetailValue = styled.td`
      color: var(--text-light);
    `;
    
    // CTA 섹션
    const CTASection = styled.div`
      background-color: var(--background-alt);
      padding: 60px 40px;
      border-radius: 12px;
      text-align: center;
    `;
    
    const CTATitle = styled.h2`
      font-size: 2rem;
      margin-bottom: 20px;
      color: var(--primary);
    `;
    
    const CTAText = styled.p`
      font-size: 1.1rem;
      max-width: 700px;
      margin: 0 auto 30px;
      color: var(--text-light);
    `;
    
    const CTAButton = styled.a`
      display: inline-block;
      padding: 15px 30px;
      background-color: var(--primary);
      color: white;
      border-radius: 4px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.3s ease;
      
      &:hover {
        background-color: var(--primary-dark);
        transform: translateY(-3px);
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
      }
    `;
    
    export default ResearchPage;