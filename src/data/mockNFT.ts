export const mockNFT = {
  tokenId: '0x7A3F...B847',
  contractAddress: '0x1234...5678',
  network: 'Ethereum (Sepolia Testnet)',
  dataHash: '0xQmT7s2K9...f4d8e2a1b3c5',
  owner: '0xAbCd...EfGh',
  mintedAt: '2025-03-19T14:30:00Z',
  mintedAtFormatted: '2025년 3월 19일',
  status: 'verified' as const,

  metadata: {
    name: '김하나 스킬크레딧 NFT',
    description: '서울대학교 컴퓨터공학과 김하나의 역량 기반 신용보완 인증 토큰',
    score: 847,
    grade: 'A+',
    topSkills: ['프로젝트', '학점', 'GitHub'],
    verifiedItems: 8,
    issuer: '하나 스킬크레딧',
  },

  onChainData: [
    { label: 'Token ID', value: '0x7A3F...B847' },
    { label: '컨트랙트 주소', value: '0x1234...5678' },
    { label: '데이터 해시', value: '0xQmT7s2K9...f4d8e2a1b3c5' },
    { label: '네트워크', value: 'Ethereum Sepolia' },
    { label: '검증 상태', value: 'Verified ✓' },
    { label: '블록 번호', value: '#4,821,337' },
    { label: '발행 시각', value: '2025-03-19 14:30:00 UTC' },
  ],

  offChainData: [
    '학적 정보 (학교, 학과, 학점)',
    '프로젝트 상세 내역',
    '인턴십 경험 상세',
    '자격증 원본 데이터',
    '교육 이수 기록',
    'GitHub 활동 상세',
    '포트폴리오 콘텐츠',
    '대외활동 내역',
  ],
};
