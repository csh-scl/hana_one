import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import StepIndicator from '@/components/layout/StepIndicator';
import NFTCard from '@/components/result/NFTCard';
import LoanScenarioCards from '@/components/result/LoanScenarioCard';
import DataStorageInfo from '@/components/result/DataStorageInfo';
import BlockchainInfo from '@/components/result/BlockchainInfo';
import { mockNFT } from '@/data/mockNFT';
import { totalScore, grade } from '@/data/mockScores';
import { Star } from 'lucide-react';

export default function ResultPage() {
  const confettiRef = useRef(false);

  useEffect(() => {
    if (confettiRef.current) return;
    confettiRef.current = true;
    const end = Date.now() + 1500;
    const frame = () => {
      confetti({ particleCount: 2, angle: 60, spread: 55, origin: { x: 0, y: 0.7 }, colors: ['#009178', '#3b82f6', '#8b5cf6'] });
      confetti({ particleCount: 2, angle: 120, spread: 55, origin: { x: 1, y: 0.7 }, colors: ['#009178', '#3b82f6', '#8b5cf6'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-[calc(100vh-64px)] bg-slate-50"
    >
      <div className="mx-auto px-8 lg:px-16 xl:px-24 py-8">
        {/* Page header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-slate-900">NFT 발행 결과</h1>
            <p className="text-sm text-slate-500 mt-0.5">신용보완 NFT가 성공적으로 발행되었습니다</p>
          </div>
          <div className="hidden md:block">
            <StepIndicator currentStep={4} />
          </div>
        </div>

        {/* Row 1: NFT Card + Summary */}
        <div className="grid lg:grid-cols-[380px_1fr] gap-5 mb-5">
          <NFTCard />

          <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-4">발행 요약</h2>
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="p-3.5 rounded-lg bg-hana-50 border border-hana-100">
                  <div className="text-xs text-slate-500 mb-1">종합 점수</div>
                  <div className="text-2xl font-bold text-hana-700">{totalScore}<span className="text-sm font-normal text-slate-400"> /1000</span></div>
                </div>
                <div className="p-3.5 rounded-lg bg-blue-50 border border-blue-100">
                  <div className="text-xs text-slate-500 mb-1">등급</div>
                  <div className="flex items-center gap-1.5">
                    <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                    <span className="text-2xl font-bold text-slate-800">{grade}</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500 mb-1">Token ID</div>
                  <div className="text-sm font-mono font-semibold text-slate-700">{mockNFT.tokenId}</div>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500 mb-1">발행일</div>
                  <div className="text-sm font-semibold text-slate-700">{mockNFT.mintedAtFormatted}</div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {mockNFT.metadata.topSkills.map((skill) => (
                <span key={skill} className="px-2.5 py-1 rounded-md bg-hana-50 text-hana-600 text-xs font-medium border border-hana-100">
                  {skill}
                </span>
              ))}
              <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-600 text-xs font-medium border border-emerald-100">
                Verified
              </span>
            </div>
          </div>
        </div>

        {/* Row 2: Loan scenarios */}
        <div className="mb-5">
          <LoanScenarioCards />
        </div>

        {/* Row 3: Data + Blockchain */}
        <div className="grid lg:grid-cols-2 gap-5 mb-5">
          <DataStorageInfo />
          <BlockchainInfo />
        </div>

        {/* Disclaimer */}
        <div className="text-center py-4">
          <p className="text-xs text-slate-400">
            이 NFT는 금융기관 심사 시 신용보완 자료로 활용할 수 있는 예시입니다. 본 서비스는 하나 디지털 파워 온 공모전 출품용 프로토타입입니다.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
