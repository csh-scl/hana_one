import { motion } from 'motion/react';

export default function StatsSection() {
  return (
    <section className="py-16 bg-slate-900">
      <div className="mx-auto px-8 lg:px-16 xl:px-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-10">
            <h2 className="text-xl font-bold text-white mb-2">왜 스킬크레딧인가요?</h2>
            <p className="text-sm text-slate-400 max-w-xl mx-auto">
              많은 청년이 소득·자산 이력 부족으로 금융 접근에 어려움을 겪고 있습니다.
              스킬크레딧은 역량과 노력을 신용으로 전환합니다.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {[
              { value: '8개', sub: '역량 항목', desc: '학점부터 GitHub까지 종합 분석' },
              { value: 'AI', sub: '실시간 평가', desc: '투명한 점수 산출 근거 제공' },
              { value: 'NFT', sub: '블록체인 인증', desc: '위변조 불가능한 안전 기록' },
            ].map((stat, index) => (
              <motion.div
                key={stat.sub}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-xl bg-slate-800/50 border border-slate-700/50"
              >
                <div className="text-2xl font-bold text-hana-400 mb-0.5">{stat.value}</div>
                <div className="text-sm font-semibold text-white mb-1">{stat.sub}</div>
                <div className="text-xs text-slate-400">{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
