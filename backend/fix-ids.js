const fs = require('fs').promises;
const path = require('path');

// 데이터 파일 경로
const dataDir = path.join(__dirname, 'data');
const achievementsFile = path.join(dataDir, 'achievements.json');

async function fixIds() {
  try {
    // 데이터 파일 읽기
    console.log('Reading achievements data file...');
    const data = await fs.readFile(achievementsFile, 'utf8');
    
    // JSON 파싱
    let achievements = JSON.parse(data);
    console.log(`Found ${achievements.length} items`);
    
    // ID 필드 확인 및 수정
    let modified = 0;
    achievements = achievements.map((item, index) => {
      if (item.id === null || item.id === undefined) {
        modified++;
        return {
          ...item,
          id: index + 1 // ID를 1부터 시작하는 인덱스로 설정
        };
      }
      return item;
    });
    
    console.log(`Modified ${modified} items`);
    
    // 수정된 데이터 저장
    console.log('Saving fixed data...');
    await fs.writeFile(achievementsFile, JSON.stringify(achievements, null, 2), 'utf8');
    console.log('Data saved successfully!');
    
    // 데이터 확인
    console.log('Fixed data sample:');
    console.log(achievements.slice(0, 2));
    
  } catch (error) {
    console.error('Error fixing IDs:', error);
  }
}

// 스크립트 실행
fixIds();