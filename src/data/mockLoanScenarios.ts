export interface LoanScenario {
  id: number;
  title: string;
  subtitle: string;
  estimatedLimit: string;
  estimatedRate: string;
  icon: string;
  features: string[];
  disclaimer: string;
}

export const mockLoanScenarios: LoanScenario[] = [
  {
    id: 1,
    title: '청년 신용대출 시나리오',
    subtitle: '사회 초년생을 위한 신용 기반 대출',
    estimatedLimit: '최대 3,000만원대',
    estimatedRate: '연 3%대',
    icon: 'Wallet',
    features: [
      '스킬크레딧 NFT 기반 신용보완',
      '소득 증빙 없이 역량 평가 반영',
      '최대 5년 상환',
    ],
    disclaimer: '※ 실제 금융기관 심사에 따라 달라질 수 있습니다',
  },
  {
    id: 2,
    title: '학자금 전환 시나리오',
    subtitle: '기존 학자금 대출 조건 개선',
    estimatedLimit: '최대 2,000만원대',
    estimatedRate: '연 3~4%대',
    icon: 'GraduationCap',
    features: [
      '기존 학자금 대출 금리 인하',
      '역량 기반 추가 한도 확보',
      '졸업 후 유예 기간 제공',
    ],
    disclaimer: '※ 실제 금융기관 심사에 따라 달라질 수 있습니다',
  },
  {
    id: 3,
    title: '교육·취업준비 자금 시나리오',
    subtitle: '자기개발 및 취업 준비 지원',
    estimatedLimit: '최대 1,500만원대',
    estimatedRate: '연 2~3%대',
    icon: 'BookOpen',
    features: [
      '교육비·자격증 취득 비용 지원',
      '취업 준비 생활비 대출',
      '취업 성공 시 금리 우대',
    ],
    disclaimer: '※ 실제 금융기관 심사에 따라 달라질 수 있습니다',
  },
];
