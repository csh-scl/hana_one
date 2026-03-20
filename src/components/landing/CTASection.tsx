import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="py-20">
      <div className="mx-auto px-8 lg:px-16 xl:px-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-br from-hana-50 to-blue-50 rounded-2xl border border-hana-100 p-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-2">지금 바로 시작하세요</h2>
          <p className="text-sm text-slate-500 mb-6 max-w-md mx-auto">
            역량 데이터를 입력하고 AI 기반 신용보완 점수를 확인해 보세요.
          </p>
          <Button size="lg" onClick={() => navigate('/input')} className="group">
            신용평가 시작하기
            <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
