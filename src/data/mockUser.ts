export const mockUser = {
  name: '김하나',
  university: '서울대학교',
  major: '컴퓨터공학과',
  studentId: '2021-12345',
  gpa: 3.89,
  maxGpa: 4.3,
  email: 'hana.kim@snu.ac.kr',
  phone: '010-1234-5678',
  birthYear: 2002,
  graduationYear: 2025,
  semester: 7,

  projects: [
    { name: 'AI 기반 금융 리스크 분석 시스템', role: '팀장', duration: '2024.03 - 2024.06', tech: ['Python', 'TensorFlow', 'FastAPI'], description: '머신러닝을 활용한 금융 리스크 예측 모델 개발' },
    { name: '블록체인 DID 인증 플랫폼', role: '백엔드 개발', duration: '2024.09 - 2024.12', tech: ['Solidity', 'React', 'Node.js'], description: '분산 신원 인증 시스템 설계 및 구현' },
    { name: '실시간 주식 포트폴리오 대시보드', role: '풀스택 개발', duration: '2023.09 - 2023.12', tech: ['React', 'TypeScript', 'WebSocket'], description: '실시간 주식 데이터 시각화 및 포트폴리오 관리' },
  ],

  internships: [
    { company: '하나금융티아이', position: 'IT 개발 인턴', duration: '2024.07 - 2024.08', description: '금융 API 개발 및 데이터 파이프라인 구축' },
  ],

  certificates: [
    { name: '정보처리기사', issuer: '한국산업인력공단', date: '2024.06', status: 'active' },
    { name: 'SQLD', issuer: '한국데이터산업진흥원', date: '2024.03', status: 'active' },
    { name: 'TOEIC 935', issuer: 'ETS', date: '2024.01', status: 'active' },
  ],

  education: [
    { name: 'AWS Cloud Practitioner 과정', provider: 'AWS', duration: '2024.05 - 2024.06', hours: 40 },
    { name: '금융 AI 부트캠프', provider: '하나금융그룹', duration: '2024.01 - 2024.02', hours: 160 },
  ],

  github: {
    username: 'hana-dev',
    repositories: 23,
    contributions: 847,
    stars: 156,
    streak: 45,
    languages: ['Python', 'TypeScript', 'Java', 'Solidity'],
  },

  activities: [
    { name: '대학생 금융 IT 학회', role: '부회장', duration: '2023.03 - 2024.12' },
    { name: '오픈소스 컨트리뷰션 아카데미', role: '참가자', duration: '2024.07 - 2024.09' },
  ],

  portfolio: {
    url: 'https://hana-portfolio.dev',
    projects: 5,
    blogPosts: 12,
    views: 3400,
  },
};
