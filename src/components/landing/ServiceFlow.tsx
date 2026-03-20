import { motion } from 'motion/react';
import { FileText, Brain, BarChart3, Fingerprint, Landmark, ChevronRight } from 'lucide-react';

const steps = [
  { icon: FileText, label: '데이터 입력', desc: '8가지 역량 데이터 입력' },
  { icon: Brain, label: 'AI 분석', desc: '역량 데이터 검증·분석' },
  { icon: BarChart3, label: '점수 산출', desc: '신용보완 점수 산출' },
  { icon: Fingerprint, label: 'NFT 발행', desc: 'NFT 인증서 기록' },
  { icon: Landmark, label: '금융 연계', desc: '금융 시나리오 제안' },
];

export default function ServiceFlow() {
  return (
    <section id="service-flow" className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="mx-auto px-8 lg:px-16 xl:px-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-2">서비스 이용 흐름</h2>
          <p className="text-sm text-slate-500">5단계로 역량 기반 신용보완 NFT를 발행합니다</p>
        </motion.div>

        <div className="flex items-start justify-between">
          {steps.map((step, index) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center"
            >
              <div className="flex flex-col items-center text-center w-[120px]">
                <div className="relative mb-3">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center">
                    <step.icon className="w-5 h-5 text-hana-600" />
                  </div>
                  <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-hana-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-[13px] font-semibold text-slate-800 mb-0.5">{step.label}</h3>
                <p className="text-[11px] text-slate-400 leading-tight">{step.desc}</p>
              </div>
              {index < steps.length - 1 && (
                <ChevronRight className="w-4 h-4 text-slate-300 mx-2 mt-[-20px] flex-shrink-0" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
