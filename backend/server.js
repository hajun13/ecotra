// backend/server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// 미들웨어 설정
app.use(cors());
app.use(bodyParser.json());

// 데이터 및 업로드 디렉토리 경로
const dataDir = path.join(__dirname, 'data');
const uploadsDir = path.join(__dirname, 'uploads');
const achievementsFile = path.join(dataDir, 'achievements.json');
const patentsFile = path.join(dataDir, 'patents.json');
const researchersFile = path.join(dataDir, 'researchers.json');
const contactsFile = path.join(dataDir, 'contacts.json');

// 정적 파일 제공 설정
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 파일 업로드 설정
const storage = multer.diskStorage({
  destination: async function (req, file, cb) {
    try {
      await fs.access(uploadsDir);
    } catch (error) {
      await fs.mkdir(uploadsDir, { recursive: true });
    }
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, 'patent-' + uniqueSuffix + ext);
  }
});

const upload = multer({ storage: storage });

// 디렉토리 확인 및 생성
async function ensureDirectories() {
  try {
    await fs.access(dataDir);
  } catch (error) {
    await fs.mkdir(dataDir, { recursive: true });
  }
  
  try {
    await fs.access(uploadsDir);
  } catch (error) {
    await fs.mkdir(uploadsDir, { recursive: true });
  }
}

// 데이터 읽기 함수
async function readData(filePath) {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error);
    return [];
  }
}

// 데이터 쓰기 함수
async function writeData(filePath, data) {
  try {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error(`Error writing file ${filePath}:`, error);
    return false;
  }
}

// 초기 데이터 파일 생성
async function initializeDataFiles() {
  // researchers.json 파일 존재 확인
  try {
    await fs.access(researchersFile);
  } catch (error) {
    // 초기 연구원 데이터
    const initialResearchers = [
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
      },
      {
        id: 3,
        name: '백정구',
        position: '책임연구원',
        major: '',
        research: '',
        email: 'platoon109@ecotra.kr',
        note: ''
      },
      {
        id: 4,
        name: '염기웅',
        position: '수석연구원',
        major: '우주항공/해양공학',
        research: '에너지 장비, 터보기기, 유체역학',
        email: 'giung.yum@gmail.com',
        note: '유체역학 전문가'
      },
      {
        id: 5,
        name: '박보임',
        position: '연구원',
        major: '수산경영학',
        research: '수산경영, 국제무역',
        email: 'qhdla9365@ecotra.kr',
        note: ''
      },
      {
        id: 6,
        name: '박헌수',
        position: '책임연구원',
        major: '경영과학/행정학',
        research: '미래안보전략, 해양권익',
        email: '',
        note: '국방 분야 전문가'
      },
      {
        id: 7,
        name: '황선일',
        position: '수석연구원',
        major: '경영학',
        research: 'SCM, 국제물류, ESG전략',
        email: '',
        note: 'ESG 전략 전문가'
      },
      {
        id: 8,
        name: '김승현',
        position: '연구원',
        major: '무역실무',
        research: '',
        email: 'kim6874@hanmail.net',
        note: ''
      },
      {
        id: 9,
        name: '양현호',
        position: '연구원',
        major: '기계공학',
        research: '열관리, 에너지',
        email: '',
        note: '에너지 분야 전문가'
      },
      {
        id: 10,
        name: '이호갑',
        position: '고문',
        major: '사회복지학',
        research: '노인복지, 보건',
        email: 'leehokap@naver.com',
        note: '복지 분야 자문'
      }
    ];
    await fs.writeFile(researchersFile, JSON.stringify(initialResearchers, null, 2));
  }

  // achievements.json 파일 존재 확인
  try {
    await fs.access(achievementsFile);
  } catch (error) {
    // 초기 연구 실적 데이터
    const initialAchievements = [
      {
        id: 1,
        title: '폐수열 회수 시스템의 효율성 향상을 위한 열교환기 최적화 연구',
        category: '정책연구',
        date: '2023-10-15',
        year: '2023',
        author: '김연구, 정미래',
        institution: '산업통상자원부',
        period: '2023.03 ~ 2023.10',
        description: '산업 현장에서 배출되는 폐수의 열을 효율적으로 회수하여 에너지 비용을 절감하기 위한 열교환기 최적화 연구를 수행하였습니다. 기존 대비 열교환 효율을 20% 향상시키는 결과를 달성하였으며, 현장 적용 테스트를 통해 연간 약 3천만원의 에너지 비용 절감 효과를 검증하였습니다.'
      }
    ];
    await fs.writeFile(achievementsFile, JSON.stringify(initialAchievements, null, 2));
  }

  // patents.json 파일 존재 확인
  try {
    await fs.access(patentsFile);
  } catch (error) {
    // 초기 특허 데이터 (게시판 형식으로 수정)
    const initialPatents = [
      {
        id: 1,
        title: '폐수열 회수 장치 및 그 제어 방법',
        number: '10-2023-0123456',
        date: '2023-09-20',
        year: '2023',
        inventors: '김연구, 정미래',
        summary: '산업 현장에서 발생하는 폐수의 열을 효율적으로 회수하여 에너지 비용을 절감할 수 있는 장치 및 그 제어 방법에 관한 특허입니다.',
        description: '본 발명은 산업용 폐수의 열을 회수하여 에너지를 절약하는 기술에 관한 것으로, 특히 열교환 효율을 극대화하고 스케일 형성을 자동으로 제거하는 자가 세척 기능을 갖춘 폐수열 회수 장치 및 그 제어 방법에 관한 것입니다.',
        status: '출원',
        field: '에너지 효율화',
        views: 0,
        imageUrl: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    await fs.writeFile(patentsFile, JSON.stringify(initialPatents, null, 2));
  }

  // contacts.json 파일 존재 확인
  try {
    await fs.access(contactsFile);
  } catch (error) {
    // 초기 문의 데이터
    const initialContacts = [];
    await fs.writeFile(contactsFile, JSON.stringify(initialContacts, null, 2));
  }
}

// 서버 초기화
async function initializeServer() {
  await ensureDirectories();
  await initializeDataFiles();
  console.log('Server initialized with data files');
}

// API 엔드포인트 - 관리자 인증
app.post('/api/auth', (req, res) => {
  const { password } = req.body;
  // 실제 환경에서는 환경변수나 데이터베이스에서 관리하는 것이 좋습니다
  const correctPassword = '2017';
  
  if (password === correctPassword) {
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false, message: '비밀번호가 일치하지 않습니다.' });
  }
});

// API 엔드포인트: 연구원 관련
// 모든 연구원 조회
app.get('/api/researchers', async (req, res) => {
  try {
    const researchers = await readData(researchersFile);
    res.json(researchers);
  } catch (error) {
    console.error('Error getting researchers:', error);
    res.status(500).json({ message: '연구원 조회 중 오류가 발생했습니다.' });
  }
});

// 특정 연구원 조회
app.get('/api/researchers/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const researchers = await readData(researchersFile);
    const researcher = researchers.find(item => item.id === id);
    
    if (researcher) {
      res.json(researcher);
    } else {
      res.status(404).json({ message: '연구원을 찾을 수 없습니다.' });
    }
  } catch (error) {
    console.error('Error getting researcher by id:', error);
    res.status(500).json({ message: '연구원 조회 중 오류가 발생했습니다.' });
  }
});

// 연구원 추가 API 수정
app.post('/api/researchers', async (req, res) => {
  try {
    // 요청 로깅 추가
    console.log('요청 본문:', req.body);
    
    // 최소한 이름 필드는 필요
    if (!req.body.name || req.body.name.trim() === '') {
      return res.status(400).json({ success: false, message: '이름은 필수 항목입니다.' });
    }
    
    const researchers = await readData(researchersFile);
    
    // 마지막 ID 찾기
    const validIds = researchers
      .map(item => item.id)
      .filter(id => id !== null && id !== undefined && !isNaN(Number(id)) && Number(id) > 0);
    
    const newId = validIds.length > 0 ? Math.max(...validIds) + 1 : 1;
    
    // 클라이언트에서 보낸 데이터에서 id 필드 제거 (서버에서 할당)
    const researcherData = { ...req.body };
    delete researcherData.id; 
    
    // 빈 문자열을 빈 문자열로 유지 (undefined로 변환하지 않음)
    const newResearcher = {
      id: newId,
      name: researcherData.name || '',
      position: researcherData.position || '',
      major: researcherData.major || '',
      research: researcherData.research || '',
      email: researcherData.email || '',
      note: researcherData.note || ''
    };
    
    researchers.push(newResearcher);
    const success = await writeData(researchersFile, researchers);
    
    if (success) {
      res.status(201).json(newResearcher);
    } else {
      res.status(500).json({ message: '연구원 추가 중 오류가 발생했습니다.' });
    }
  } catch (error) {
    console.error('Error creating researcher:', error);
    res.status(500).json({ message: '연구원 추가 중 오류가 발생했습니다: ' + error.message });
  }
});

// 연구원 수정 API 수정
app.put('/api/researchers/:id', async (req, res) => {
  try {
    // 요청 로깅 추가
    console.log('수정 요청 본문:', req.body);
    console.log('수정 대상 ID:', req.params.id);
    
    const id = parseInt(req.params.id);
    const researchers = await readData(researchersFile);
    const index = researchers.findIndex(item => item.id === id);
    
    if (index !== -1) {
      // 최소한 이름 필드는 필요
      if (!req.body.name || req.body.name.trim() === '') {
        return res.status(400).json({ success: false, message: '이름은 필수 항목입니다.' });
      }
      
      // 기존 데이터를 유지하면서 업데이트
      const updatedResearcher = {
        ...researchers[index],
        name: req.body.name,
        position: req.body.position !== undefined ? req.body.position : researchers[index].position,
        major: req.body.major !== undefined ? req.body.major : researchers[index].major,
        research: req.body.research !== undefined ? req.body.research : researchers[index].research,
        email: req.body.email !== undefined ? req.body.email : researchers[index].email,
        note: req.body.note !== undefined ? req.body.note : researchers[index].note,
        id: id // ID는 숫자로 명시적 지정
      };
      
      researchers[index] = updatedResearcher;
      const success = await writeData(researchersFile, researchers);
      
      if (success) {
        res.json({ success: true, data: updatedResearcher });
      } else {
        res.status(500).json({ success: false, message: '연구원 수정 중 오류가 발생했습니다.' });
      }
    } else {
      res.status(404).json({ success: false, message: '연구원을 찾을 수 없습니다.' });
    }
  } catch (error) {
    console.error('Error updating researcher:', error);
    res.status(500).json({ success: false, message: '연구원 수정 중 오류가 발생했습니다: ' + error.message });
  }
});

// 연구원 삭제
app.delete('/api/researchers/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    let researchers = await readData(researchersFile);
    const initialLength = researchers.length;
    
    researchers = researchers.filter(item => item.id !== id);
    
    if (researchers.length < initialLength) {
      const success = await writeData(researchersFile, researchers);
      
      if (success) {
        res.json({ success: true, message: '연구원이 삭제되었습니다.' });
      } else {
        res.status(500).json({ success: false, message: '연구원 삭제 중 오류가 발생했습니다.' });
      }
    } else {
      res.status(404).json({ success: false, message: '연구원을 찾을 수 없습니다.' });
    }
  } catch (error) {
    console.error('Error deleting researcher:', error);
    res.status(500).json({ success: false, message: '연구원 삭제 중 오류가 발생했습니다: ' + error.message });
  }
});

// API 엔드포인트: 연구 실적 관련
// 모든 연구 실적 조회
app.get('/api/achievements', async (req, res) => {
  try {
    const achievements = await readData(achievementsFile);
    res.json(achievements);
  } catch (error) {
    console.error('Error getting achievements:', error);
    res.status(500).json({ message: '연구 실적 조회 중 오류가 발생했습니다.' });
  }
});

// 특정 연구 실적 조회
app.get('/api/achievements/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const achievements = await readData(achievementsFile);
    const achievement = achievements.find(item => item.id === id);
    
    if (achievement) {
      res.json(achievement);
    } else {
      res.status(404).json({ message: '연구 실적을 찾을 수 없습니다.' });
    }
  } catch (error) {
    console.error('Error getting achievement by id:', error);
    res.status(500).json({ message: '연구 실적 조회 중 오류가 발생했습니다.' });
  }
});

// 연구 실적 추가
app.post('/api/achievements', async (req, res) => {
  try {
    const achievements = await readData(achievementsFile);
    
    // 마지막 ID 찾기 (0이거나 음수인 ID는 무시)
    const validIds = achievements
      .map(item => item.id)
      .filter(id => id !== null && id !== undefined && !isNaN(Number(id)) && Number(id) > 0);
    
    const newId = validIds.length > 0 ? Math.max(...validIds) + 1 : 1;
    
    // 클라이언트에서 보낸 데이터에서 id 필드 제거 (서버에서 할당)
    const achievementData = { ...req.body };
    delete achievementData.id; 
    
    const newAchievement = {
      id: newId,
      ...achievementData
    };
    
    achievements.push(newAchievement);
    const success = await writeData(achievementsFile, achievements);
    
    if (success) {
      res.status(201).json(newAchievement);
    } else {
      res.status(500).json({ message: '연구 실적 추가 중 오류가 발생했습니다.' });
    }
  } catch (error) {
    console.error('Error creating achievement:', error);
    res.status(500).json({ message: '연구 실적 추가 중 오류가 발생했습니다.' });
  }
});

// 연구 실적 수정
app.put('/api/achievements/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const achievements = await readData(achievementsFile);
    const index = achievements.findIndex(item => item.id === id);
    
    if (index !== -1) {
      // ID는 URL에서 가져오고, 나머지는 요청 본문에서 가져옴
      const updatedItem = { 
        ...req.body,
        id: id // ID는 숫자로 명시적 지정
      };
      
      achievements[index] = updatedItem;
      const success = await writeData(achievementsFile, achievements);
      
      if (success) {
        res.json(updatedItem);
      } else {
        res.status(500).json({ message: '연구 실적 수정 중 오류가 발생했습니다.' });
      }
    } else {
      res.status(404).json({ message: '연구 실적을 찾을 수 없습니다.' });
    }
  } catch (error) {
    console.error('Error updating achievement:', error);
    res.status(500).json({ message: '연구 실적 수정 중 오류가 발생했습니다: ' + error.message });
  }
});

// 연구 실적 삭제
app.delete('/api/achievements/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    let achievements = await readData(achievementsFile);
    const initialLength = achievements.length;
    
    achievements = achievements.filter(item => item.id !== id);
    
    if (achievements.length < initialLength) {
      const success = await writeData(achievementsFile, achievements);
      
      if (success) {
        res.json({ success: true, message: '연구 실적이 삭제되었습니다.' });
      } else {
        res.status(500).json({ success: false, message: '연구 실적 삭제 중 오류가 발생했습니다.' });
      }
    } else {
      res.status(404).json({ success: false, message: '연구 실적을 찾을 수 없습니다.' });
    }
  } catch (error) {
    console.error('Error deleting achievement:', error);
    res.status(500).json({ success: false, message: '연구 실적 삭제 중 오류가 발생했습니다: ' + error.message });
  }
});

// API 엔드포인트: 특허 관련 (게시판 형식으로 수정)
// 모든 특허 조회 (목록용)
app.get('/api/patents', async (req, res) => {
  try {
    let patents = await readData(patentsFile);
    // 이전 형식의 데이터에 createdAt, updatedAt, views가 없는 경우 추가
    patents = patents.map(patent => {
      // 이전 데이터 호환성 추가
      if (!patent.createdAt) {
        patent.createdAt = new Date().toISOString();
      }
      if (!patent.updatedAt) {
        patent.updatedAt = new Date().toISOString();
      }
      if (patent.views === undefined) {
        patent.views = 0;
      }
      return patent;
    });
    
    // 최신 데이터가 상단에 오도록 정렬
    patents.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    // 변경된 데이터 저장
    await writeData(patentsFile, patents);
    
    res.json(patents);
  } catch (error) {
    console.error('Error getting patents:', error);
    res.status(500).json({ message: '특허 조회 중 오류가 발생했습니다.' });
  }
});

// 특정 특허 조회 (상세 페이지용, 조회수 증가)
app.get('/api/patents/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const patents = await readData(patentsFile);
    const index = patents.findIndex(item => item.id === id);
    
    if (index !== -1) {
      // 조회수 증가
      patents[index].views = (patents[index].views || 0) + 1;
      
      // 이전 데이터 호환성 추가
      if (!patents[index].createdAt) {
        patents[index].createdAt = new Date().toISOString();
      }
      if (!patents[index].updatedAt) {
        patents[index].updatedAt = new Date().toISOString();
      }
      
      await writeData(patentsFile, patents);
      
      res.json(patents[index]);
    } else {
      res.status(404).json({ message: '특허를 찾을 수 없습니다.' });
    }
  } catch (error) {
    console.error('Error getting patent by id:', error);
    res.status(500).json({ message: '특허 조회 중 오류가 발생했습니다.' });
  }
});

// 특허 추가 (이미지 업로드 포함)
app.post('/api/patents', upload.single('image'), async (req, res) => {
  try {
    // 데이터가 FormData로 오거나 JSON으로 올 수 있으므로 둘 다 처리
    const patentData = req.body.data ? JSON.parse(req.body.data) : req.body;
    
    const patents = await readData(patentsFile);
    const newId = patents.length > 0 ? Math.max(...patents.map(item => item.id)) + 1 : 1;
    
    const now = new Date().toISOString();
    
    const newPatent = {
      id: newId,
      title: patentData.title || '',
      number: patentData.number || '',
      date: patentData.date || now.split('T')[0],
      year: patentData.year || now.split('-')[0],
      inventors: patentData.inventors || '',
      summary: patentData.summary || '',
      description: patentData.description || '',
      status: patentData.status || '출원',
      field: patentData.field || '',
      views: 0,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : null,
      createdAt: now,
      updatedAt: now
    };
    
    patents.push(newPatent);
    const success = await writeData(patentsFile, patents);
    
    if (success) {
      res.status(201).json(newPatent);
    } else {
      res.status(500).json({ message: '특허 등록 중 오류가 발생했습니다.' });
    }
  } catch (error) {
    console.error('Error creating patent:', error);
    res.status(500).json({ message: '특허 등록 중 오류가 발생했습니다: ' + error.message });
  }
});

// 특허 수정 (이미지 업로드 포함)
app.put('/api/patents/:id', upload.single('image'), async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const patents = await readData(patentsFile);
    const index = patents.findIndex(item => item.id === id);
    
    if (index !== -1) {
      // 데이터가 FormData로 오거나 JSON으로 올 수 있으므로 둘 다 처리
      const patentData = req.body.data ? JSON.parse(req.body.data) : req.body;
      
      const now = new Date().toISOString();
      
      // 기존 데이터 가져오고 업데이트할 필드 덮어쓰기
      const updatedPatent = {
        ...patents[index],
        title: patentData.title !== undefined ? patentData.title : patents[index].title,
        number: patentData.number !== undefined ? patentData.number : patents[index].number,
        date: patentData.date !== undefined ? patentData.date : patents[index].date,
        year: patentData.year !== undefined ? patentData.year : patents[index].year,
        inventors: patentData.inventors !== undefined ? patentData.inventors : patents[index].inventors,
        summary: patentData.summary !== undefined ? patentData.summary : patents[index].summary,
        description: patentData.description !== undefined ? patentData.description : patents[index].description,
        status: patentData.status !== undefined ? patentData.status : patents[index].status,
        field: patentData.field !== undefined ? patentData.field : patents[index].field,
        updatedAt: now
      };
      
      // 새 이미지가 업로드된 경우
      if (req.file) {
        // 기존 이미지 파일 삭제 시도
        if (updatedPatent.imageUrl) {
          const oldImagePath = path.join(__dirname, updatedPatent.imageUrl);
          try {
            await fs.access(oldImagePath);
            await fs.unlink(oldImagePath);
          } catch (error) {
            console.log('기존 이미지 파일 삭제 실패:', error);
          }
        }
        
        // 새 이미지 URL 설정
        updatedPatent.imageUrl = `/uploads/${req.file.filename}`;
      }
      
      patents[index] = updatedPatent;
      const success = await writeData(patentsFile, patents);
      
      if (success) {
        res.json(updatedPatent);
      } else {
        res.status(500).json({ message: '특허 수정 중 오류가 발생했습니다.' });
      }
    } else {
      res.status(404).json({ message: '특허를 찾을 수 없습니다.' });
    }
  } catch (error) {
    console.error('Error updating patent:', error);
    res.status(500).json({ message: '특허 수정 중 오류가 발생했습니다: ' + error.message });
  }
});

app.delete('/api/patents/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const patents = await readData(patentsFile);
    const patentToDelete = patents.find(item => item.id === id);
    
    if (patentToDelete) {
      // 이미지 파일이 있으면 삭제
      if (patentToDelete.imageUrl) {
        const imagePath = path.join(__dirname, patentToDelete.imageUrl);
        try {
          await fs.access(imagePath);
          await fs.unlink(imagePath);
        } catch (error) {
          console.log('이미지 파일 삭제 실패:', error);
        }
      }
      
      // 데이터에서 해당 특허 제거
      const updatedPatents = patents.filter(item => item.id !== id);
      const success = await writeData(patentsFile, updatedPatents);
      
      if (success) {
        res.json({ success: true, message: '특허가 삭제되었습니다.' });
      } else {
        res.status(500).json({ success: false, message: '특허 삭제 중 오류가 발생했습니다.' });
      }
    } else {
      res.status(404).json({ success: false, message: '특허를 찾을 수 없습니다.' });
    }
  } catch (error) {
    console.error('Error deleting patent:', error);
    res.status(500).json({ success: false, message: '특허 삭제 중 오류가 발생했습니다: ' + error.message });
  }
});

// 문의 접수 API
app.post('/api/contacts', async (req, res) => {
    try {
      const contacts = await readData(contactsFile);
      
      // 마지막 ID 찾기
      const validIds = contacts
        .map(item => item.id)
        .filter(id => id !== null && id !== undefined && !isNaN(Number(id)) && Number(id) > 0);
      
      const newId = validIds.length > 0 ? Math.max(...validIds) + 1 : 1;
      
      // 현재 날짜/시간 추가
      const now = new Date().toISOString();
      
      const newContact = {
        id: newId,
        ...req.body,
        status: '접수됨', // 초기 상태
        createdAt: now,
        updatedAt: now,
        adminResponse: '' // 관리자 응답 필드
      };
      
      contacts.push(newContact);
      const success = await writeData(contactsFile, contacts);
      
      if (success) {
        res.status(201).json({ success: true, message: '문의가 성공적으로 접수되었습니다.' });
      } else {
        res.status(500).json({ success: false, message: '문의 접수 중 오류가 발생했습니다.' });
      }
    } catch (error) {
      console.error('Error creating contact:', error);
      res.status(500).json({ success: false, message: '문의 접수 중 오류가 발생했습니다: ' + error.message });
    }
  });
  
  // 모든 문의 조회 (관리자용)
  app.get('/api/contacts', async (req, res) => {
    try {
      const contacts = await readData(contactsFile);
      
      // 최신 데이터가 상단에 오도록 정렬
      contacts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      res.json(contacts);
    } catch (error) {
      console.error('Error getting contacts:', error);
      res.status(500).json({ message: '문의 조회 중 오류가 발생했습니다.' });
    }
  });
  
  // 특정 문의 조회
  app.get('/api/contacts/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const contacts = await readData(contactsFile);
      const contact = contacts.find(item => item.id === id);
      
      if (contact) {
        res.json(contact);
      } else {
        res.status(404).json({ message: '문의를 찾을 수 없습니다.' });
      }
    } catch (error) {
      console.error('Error getting contact by id:', error);
      res.status(500).json({ message: '문의 조회 중 오류가 발생했습니다.' });
    }
  });
  
  // 문의 상태 업데이트 (관리자용)
  app.put('/api/contacts/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const contacts = await readData(contactsFile);
      const index = contacts.findIndex(item => item.id === id);
      
      if (index !== -1) {
        // 업데이트 할 필드
        const { status, adminResponse } = req.body;
        
        contacts[index] = {
          ...contacts[index],
          status: status || contacts[index].status,
          adminResponse: adminResponse !== undefined ? adminResponse : contacts[index].adminResponse,
          updatedAt: new Date().toISOString()
        };
        
        const success = await writeData(contactsFile, contacts);
        
        if (success) {
          res.json({ success: true, data: contacts[index] });
        } else {
          res.status(500).json({ success: false, message: '문의 업데이트 중 오류가 발생했습니다.' });
        }
      } else {
        res.status(404).json({ success: false, message: '문의를 찾을 수 없습니다.' });
      }
    } catch (error) {
      console.error('Error updating contact:', error);
      res.status(500).json({ success: false, message: '문의 업데이트 중 오류가 발생했습니다: ' + error.message });
    }
  });
  
  // 문의 삭제 (관리자용)
  app.delete('/api/contacts/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      let contacts = await readData(contactsFile);
      const initialLength = contacts.length;
      
      contacts = contacts.filter(item => item.id !== id);
      
      if (contacts.length < initialLength) {
        const success = await writeData(contactsFile, contacts);
        
        if (success) {
          res.json({ success: true, message: '문의가 삭제되었습니다.' });
        } else {
          res.status(500).json({ success: false, message: '문의 삭제 중 오류가 발생했습니다.' });
        }
      } else {
        res.status(404).json({ success: false, message: '문의를 찾을 수 없습니다.' });
      }
    } catch (error) {
      console.error('Error deleting contact:', error);
      res.status(500).json({ success: false, message: '문의 삭제 중 오류가 발생했습니다: ' + error.message });
    }
  });

    // 정적 파일 서빙 (React 빌드된 결과)
  app.use(express.static(path.join(__dirname, '../public')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
  });
  
  // 서버 시작
  initializeServer().then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  }).catch(error => {
    console.error('Failed to initialize server:', error);
  });