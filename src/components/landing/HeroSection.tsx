import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Sparkles, Lock } from 'lucide-react';
import NFTCardPreview from './NFTCardPreview';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[calc(100vh-64px)] flex items-center overflow-hidden bg-gradient-to-b from-white via-hana-50/30 to-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-[480px] h-[480px] bg-hana-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-12 w-[320px] h-[320px] bg-blue-50/60 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto px-8 lg:px-16 xl:px-24 py-16 relative z-10 w-full">
        <div className="grid lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-hana-50 border border-hana-200/60 text-hana-700 text-xs font-medium mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              AI 역량 분석 · NFT 신용보완
            </div>

            <h1 className="text-[2.75rem] lg:text-5xl font-extrabold text-slate-900 leading-[1.15] tracking-tight mb-5">
              당신의 역량이
              <br />
              <span className="gradient-text">곧 신용입니다</span>
            </h1>

            <p className="text-base text-slate-500 leading-relaxed mb-8 max-w-[440px]">
              학점, 프로젝트, GitHub 활동 등 8가지 역량 데이터를 AI가 분석하여
              신용보완 점수를 산출하고, NFT로 안전하게 기록합니다.
            </p>

            <div className="flex items-center gap-3 mb-8">
              <Button size="lg" onClick={() => navigate('/input')} className="group">
                신용평가 시작하기
                <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
              </Button>
              <Button size="lg" variant="ghost" onClick={() => {
                document.getElementById('service-flow')?.scrollIntoView({ behavior: 'smooth' });
              }} className="text-slate-500">
                서비스 알아보기
              </Button>
            </div>

            <div className="flex items-center gap-5 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-hana-400" />
                <span>개인정보 안전 보호</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-hana-400" />
                <span>블록체인 투명성 보장</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex justify-center"
          >
            <NFTCardPreview />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
