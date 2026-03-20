import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import StepIndicator from '@/components/layout/StepIndicator';
import AIVerification from '@/components/analysis/AIVerification';
import ScoreGauge from '@/components/analysis/ScoreGauge';
import RadarChart from '@/components/analysis/RadarChart';
import CategoryScores from '@/components/analysis/CategoryScores';
import ScoreReasonPanel from '@/components/analysis/ScoreReasonPanel';
import ImprovementPanel from '@/components/analysis/ImprovementPanel';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function AnalysisPage() {
  const [verificationComplete, setVerificationComplete] = useState(false);
  const navigate = useNavigate();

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
            <h1 className="text-xl font-bold text-slate-900">AI 역량 분석</h1>
            <p className="text-sm text-slate-500 mt-0.5">AI가 역량 데이터를 검증하고 점수를 산출합니다</p>
          </div>
          <div className="hidden md:block">
            <StepIndicator currentStep={2} />
          </div>
        </div>

        {/* Verification */}
        <div className="mb-6">
          <AIVerification onComplete={() => setVerificationComplete(true)} />
        </div>

        {/* Dashboard */}
        {verificationComplete && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-5"
          >
            <div className="grid lg:grid-cols-2 gap-5">
              <ScoreGauge />
              <RadarChart />
            </div>

            <div className="grid lg:grid-cols-[3fr_2fr] gap-5">
              <CategoryScores />
              <ScoreReasonPanel />
            </div>

            <ImprovementPanel />

            <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between">
              <p className="text-xs text-slate-400 hidden sm:block">분석이 완료되었습니다. NFT 발행 결과를 확인하세요.</p>
              <Button onClick={() => navigate('/result')} className="group ml-auto">
                NFT 발행 결과 확인
                <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
