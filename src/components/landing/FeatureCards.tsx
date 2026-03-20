import { motion } from 'motion/react';
import { GraduationCap, Code2, Fingerprint, Landmark } from 'lucide-react';

const features = [
  {
    icon: GraduationCap,
    title: '학점·역량 분석',
    description: '학점, 프로젝트, 인턴 등 8가지 역량 항목을 종합 분석합니다.',
    color: 'text-hana-600 bg-hana-50 border-hana-100',
  },
  {
    icon: Code2,
    title: 'AI 기반 검증',
    description: 'AI가 데이터 진위를 검증하고 신뢰할 수 있는 점수를 산출합니다.',
    color: 'text-blue-600 bg-blue-50 border-blue-100',
  },
  {
    icon: Fingerprint,
    title: 'NFT 인증서 발행',
    description: '역량 점수를 NFT로 발행하여 위변조 불가능한 인증서를 제공합니다.',
    color: 'text-violet-600 bg-violet-50 border-violet-100',
  },
  {
    icon: Landmark,
    title: '금융 시나리오 연계',
    description: 'NFT 기반 신용보완 점수로 맞춤형 금융 시나리오를 제안합니다.',
    color: 'text-amber-600 bg-amber-50 border-amber-100',
  },
];

export default function FeatureCards() {
  return (
    <section className="py-20">
      <div className="mx-auto px-8 lg:px-16 xl:px-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-2">핵심 기능</h2>
          <p className="text-sm text-slate-500">8개 역량 항목 분석 · AI 기반 실시간 평가</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="flex items-start gap-4 p-5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition-all"
            >
              <div className={`w-10 h-10 rounded-lg ${feature.color} border flex items-center justify-center flex-shrink-0`}>
                <feature.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-slate-800 mb-1">{feature.title}</h3>
                <p className="text-[13px] text-slate-500 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
