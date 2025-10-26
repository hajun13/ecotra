# 🌱 ECOTRA 기업 웹사이트

> 친환경 에너지 솔루션 전문 기업 에코트라(ECOTRA)의 공식 웹사이트

[![React](https://img.shields.io/badge/React-18.2.0-61dafb?logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18-339933?logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.21.2-000000?logo=express)](https://expressjs.com/)
[![Docker](https://img.shields.io/badge/Docker-Supported-2496ed?logo=docker)](https://www.docker.com/)

## 📋 프로젝트 개요

에코트라는 친환경 에너지 솔루션을 제공하는 기업으로, 본 프로젝트는 기업의 사업 영역, 연구 실적, 특허 정보 등을 효과적으로 전달하기 위한 풀스택 웹 애플리케이션입니다.

**개발 기간**: 2025.02 ~ 2025.03
**배포 URL**: [가비아 호스팅 배포]
**개발자**: 1인 개발

## ✨ 주요 기능

### 🏠 메인 페이지
- **히어로 섹션**: 기업 비전 강조
- **사업 영역 소개**: 에너지, MRO, 인테리어 사업 카드형 레이아웃
- **회사 소개**: 기업 정보 및 철학 전달
- **연구소 하이라이트**: 주요 연구 성과 시각화
- **주요 고객사**: 파트너십 강조

### 🏢 회사 소개 (About)
- 기업 비전 및 미션
- 연혁 및 주요 성과
- 조직 구조

### 💼 사업 영역 (Business)
- **에너지 사업**: 친환경 에너지 솔루션
- **MRO 사업**: 설비 유지보수 및 관리
- **인테리어 사업**: 상업공간 인테리어
- 각 사업 영역별 상세 페이지

### 🔬 연구소 (Research)
- **연구 실적 관리**
  - 카테고리별 필터링 (논문, 프로젝트, 발표 등)
  - 연도별 검색 및 정렬
  - 상세 정보 모달
  - 관리자 모드: CRUD 기능
  
- **특허 관리**
  - 특허 목록 조회 및 검색
  - 연도별 필터링
  - 상세 정보 확인
  - 관리자 모드: CRUD 기능

### 📞 문의 (Contact)
- 연락처 정보
- 오시는 길 (지도)

### 🔐 관리자 기능
- 비밀번호 인증 시스템
- 연구 실적 및 특허 데이터 관리
- 실시간 데이터 추가/수정/삭제

## 🛠 기술 스택

### Frontend
- **Framework**: React 18.2.0
- **Routing**: React Router DOM 6.11.2
- **Styling**: Styled Components 5.3.10
- **Animation**: Framer Motion 10.12.16
- **HTTP Client**: Axios 1.8.3
- **Notification**: React Toastify 11.0.5

### Backend
- **Runtime**: Node.js 18
- **Framework**: Express 4.21.2
- **File Upload**: Multer 1.4.5
- **Data Storage**: JSON 파일 기반

### DevOps
- **Containerization**: Docker
- **Deployment**: 가비아 호스팅
- **Build Tool**: Create React App

## 📂 프로젝트 구조

```
ecotra-website/
├── backend/                    # 백엔드 서버
│   ├── data/                   # JSON 데이터베이스
│   │   ├── achievements.json   # 연구 실적 데이터
│   │   └── patents.json        # 특허 데이터
│   ├── uploads/                # 업로드 파일 저장소
│   ├── server.js               # Express 서버
│   └── package.json
│
├── src/                        # 프론트엔드 소스
│   ├── components/             # 컴포넌트
│   │   ├── common/            # 공통 (Header, Footer, Layout)
│   │   ├── home/              # 홈페이지
│   │   ├── about/             # 회사 소개
│   │   ├── business/          # 사업 영역
│   │   ├── research/          # 연구소
│   │   └── contact/           # 문의
│   │
│   ├── pages/                  # 페이지 컴포넌트
│   │   ├── HomePage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── business/          # 사업별 페이지
│   │   ├── ResearchPage.jsx
│   │   ├── ResearchAchievementsPage.jsx
│   │   ├── ResearchPatentsPage.jsx
│   │   ├── ContactPage.jsx
│   │   └── NotFoundPage.jsx
│   │
│   ├── hooks/                  # 커스텀 훅
│   ├── context/                # Context API
│   ├── services/               # API 서비스
│   ├── utils/                  # 유틸리티 함수
│   └── assets/                 # 스타일 및 정적 자산
│
├── public/                     # 정적 파일
│   └── assets/images/          # 이미지 자산
│
├── Dockerfile                  # Docker 설정
├── .env                        # 환경 변수
└── package.json
```

## 🚀 설치 및 실행

### Prerequisites
```bash
Node.js 18 이상
npm 또는 yarn
```

### 1. 로컬 개발 환경

#### 프론트엔드 실행
```bash
# 의존성 설치
npm install

# 개발 서버 실행 (포트 3000)
npm start
```

#### 백엔드 실행
```bash
# 백엔드 디렉토리로 이동
cd backend

# 의존성 설치
npm install

# 서버 실행 (포트 5001)
npm start

# 또는 개발 모드 (nodemon)
npm run dev
```

### 2. Docker를 이용한 실행

```bash
# Docker 이미지 빌드
docker build -t ecotra-website .

# 컨테이너 실행
docker run -p 3000:3000 ecotra-website
```

### 3. 프로덕션 빌드

```bash
# 프론트엔드 빌드
npm run build

# 빌드된 파일은 /build 디렉토리에 생성됨
# 백엔드 서버가 정적 파일로 제공
```

## 🔧 환경 변수 설정

`.env` 파일 생성:
```env
REACT_APP_API_URL=/api
```

## 📡 API 엔드포인트

### 연구 실적 API
```
GET    /api/achievements        # 전체 목록 조회
GET    /api/achievements/:id    # 단일 항목 조회
POST   /api/achievements        # 새 항목 추가 (관리자)
PUT    /api/achievements/:id    # 항목 수정 (관리자)
DELETE /api/achievements/:id    # 항목 삭제 (관리자)
```

### 특허 API
```
GET    /api/patents              # 전체 목록 조회
GET    /api/patents/:id          # 단일 항목 조회
POST   /api/patents              # 새 항목 추가 (관리자)
PUT    /api/patents/:id          # 항목 수정 (관리자)
DELETE /api/patents/:id          # 항목 삭제 (관리자)
```

### 인증 API
```
POST   /api/auth                 # 관리자 인증
```

## 🎨 주요 기술 구현

### 1. 컴포넌트 기반 아키텍처
- **재사용 가능한 컴포넌트**: Header, Footer, Modal 등
- **페이지별 컴포넌트 분리**: 유지보수성 향상
- **Styled Components**: CSS-in-JS로 스타일 캡슐화

### 2. 라우팅 시스템
- React Router DOM을 활용한 SPA 구현
- 중첩 라우팅을 통한 사업 영역 페이지 구성
- 404 페이지 처리

### 3. 상태 관리
- React Hooks (useState, useEffect, useContext)
- Context API를 통한 전역 상태 관리
- 관리자 인증 상태 관리

### 4. 애니메이션
- Framer Motion을 활용한 페이지 전환 효과
- 스크롤 애니메이션
- 호버 인터랙션

### 5. 데이터 관리
- JSON 파일 기반 경량 데이터베이스
- RESTful API 설계
- 파일 업로드 기능 (Multer)

### 6. 반응형 디자인
- 모바일 퍼스트 접근
- 미디어 쿼리를 통한 다양한 화면 크기 대응
- 터치 인터랙션 최적화

## 🎯 주요 구현 사항

### 관리자 모드
- 비밀번호 인증 시스템
- 데이터 CRUD 작업
- 실시간 UI 업데이트
- Toast 알림 시스템

### 검색 및 필터링
- 카테고리별 필터링
- 연도별 정렬
- 키워드 검색 기능
- 실시간 검색 결과 업데이트

### 모달 시스템
- 상세 정보 표시
- 편집 폼
- 삭제 확인 다이얼로그

### 성능 최적화
- 이미지 최적화
- 코드 스플리팅
- Lazy Loading

## 🚢 배포 프로세스

### 가비아 호스팅 배포 단계

1. **빌드 준비**
```bash
npm run build
```

2. **Docker 이미지 생성**
```bash
docker build -t ecotra-website .
```

3. **서버 배포**
- 가비아 호스팅 서버에 파일 업로드
- Node.js 환경 설정
- PM2를 통한 프로세스 관리

4. **도메인 연결**
- 가비아 도메인 설정
- SSL 인증서 적용

## 🔒 보안 고려사항

- 관리자 비밀번호 암호화 필요 (현재: 단순 비교)
- HTTPS 적용
- CORS 정책 설정
- 입력값 검증 및 sanitization

## 🐛 트러블슈팅

### CORS 오류
백엔드 `server.js`에서 CORS 설정 확인:
```javascript
app.use(cors());
```

### API 연결 실패
환경 변수 확인:
```bash
REACT_APP_API_URL=/api
```

### Styled Components 경고
Transient Props 사용:
```javascript
// ❌ 기존
<Component show={true}>

// ✅ 수정
<Component $show={true}>
```

## 📚 참고 자료

- [React 공식 문서](https://reactjs.org/)
- [Express 공식 문서](https://expressjs.com/)
- [Styled Components 문서](https://styled-components.com/)
- [Framer Motion 문서](https://www.framer.com/motion/)

## 👨‍💻 개발자

**정하준** - Full Stack Developer
- 기획, 디자인, 개발, 배포 전 과정 수행
- 프론트엔드 및 백엔드 구현
- 가비아 호스팅 배포 및 운영

## 📝 라이선스

이 프로젝트는 에코트라(ECOTRA)의 자산입니다.

---

**Made with ❤️ by HaJun**
