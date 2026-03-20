export interface CategoryScore {
  category: string;
  score: number;
  maxScore: number;
  label: string;
  icon: string;
}

export const mockScores: CategoryScore[] = [
  { category: 'academic', score: 92, maxScore: 100, label: '학점', icon: 'GraduationCap' },
  { category: 'project', score: 95, maxScore: 100, label: '프로젝트', icon: 'Code2' },
  { category: 'github', score: 91, maxScore: 100, label: 'GitHub', icon: 'Github' },
  { category: 'certificate', score: 88, maxScore: 100, label: '자격증', icon: 'Award' },
  { category: 'internship', score: 85, maxScore: 100, label: '인턴', icon: 'Building2' },
  { category: 'activity', score: 78, maxScore: 100, label: '대외활동', icon: 'Users' },
  { category: 'education', score: 84, maxScore: 100, label: '교육', icon: 'BookOpen' },
  { category: 'portfolio', score: 90, maxScore: 100, label: '포트폴리오', icon: 'Briefcase' },
];

export const totalScore = 847;
export const maxTotalScore = 1000;
export const grade = 'A+';

export const scoreReasons = [
  '프로젝트 완성도 우수 — 3건의 프로젝트에서 팀장 및 핵심 역할 수행',
  'GitHub 활동 지속성 높음 — 847회 기여, 45일 연속 커밋',
  '인턴 경험 보유 — 하나금융티아이 IT 개발 인턴 수료',
  '학점 안정적 — GPA 3.89/4.3 (상위 10% 수준)',
  '자격증·교육 이수 확인 — 정보처리기사 외 2건, 교육 200시간+',
];

export const improvementPoints = [
  '대외활동 다양성 부족 — 금융 외 분야 활동 확대 권장',
  '포트폴리오 정량 성과 부족 — 프로젝트 성과 지표(MAU, 성능 개선율 등) 추가 권장',
  '실무 인증 데이터 추가 필요 — 추가 인턴십 또는 실무 프로젝트 경험 확보 권장',
];

export const verificationSteps = [
  { label: '학적 정보 검증', description: '학교·학과·학점 데이터 확인', duration: 1200 },
  { label: '자격증 진위 확인', description: '발급기관 API 연동 검증', duration: 1000 },
  { label: 'GitHub 활동 분석', description: '커밋·PR·이슈 데이터 수집 및 분석', duration: 1500 },
  { label: '프로젝트 평가', description: '프로젝트 복잡도·완성도 AI 분석', duration: 1800 },
  { label: '종합 점수 산출', description: 'AI 모델 기반 신용보완 점수 계산', duration: 1000 },
  { label: '블록체인 기록', description: 'NFT 메타데이터 생성 및 온체인 기록', duration: 800 },
];
