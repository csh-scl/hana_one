import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import StepIndicator from '@/components/layout/StepIndicator';
import DataInputForm from '@/components/input/DataInputForm';
import { Button } from '@/components/ui/button';
import { ArrowRight, User } from 'lucide-react';
import { mockUser } from '@/data/mockUser';

export default function DataInputPage() {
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
            <h1 className="text-xl font-bold text-slate-900">역량 데이터 입력</h1>
            <p className="text-sm text-slate-500 mt-0.5">각 항목의 역량 데이터를 확인하세요</p>
          </div>
          <div className="hidden md:block">
            <StepIndicator currentStep={1} />
          </div>
        </div>

        {/* Profile summary */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-hana-500 to-hana-700 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-900">{mockUser.name}</span>
                <span className="text-[10px] bg-hana-50 text-hana-600 px-2 py-0.5 rounded-full font-medium border border-hana-100">목업 데이터</span>
              </div>
              <p className="text-[13px] text-slate-500">{mockUser.university} {mockUser.major} · GPA {mockUser.gpa}/{mockUser.maxGpa}</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <div className="text-right">
              <div className="text-[10px] text-slate-400">입력 완성도</div>
              <div className="text-sm font-bold text-hana-600">100%</div>
            </div>
            <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full rounded-full bg-hana-500"
              />
            </div>
          </div>
        </div>

        {/* Form */}
        <DataInputForm />

        {/* Action bar */}
        <div className="mt-6 bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between">
          <p className="text-xs text-slate-400 hidden sm:block">모든 항목이 입력되었습니다. AI 분석을 시작할 수 있습니다.</p>
          <Button onClick={() => navigate('/analysis')} className="group ml-auto">
            AI 분석 시작
            <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
