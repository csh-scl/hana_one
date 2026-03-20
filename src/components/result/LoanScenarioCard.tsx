import { motion } from 'motion/react';
import { Wallet, GraduationCap, BookOpen } from 'lucide-react';
import { mockLoanScenarios } from '@/data/mockLoanScenarios';

const iconMap: Record<string, React.ElementType> = {
  Wallet, GraduationCap, BookOpen,
};

export default function LoanScenarioCards() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">추천 금융 시나리오</h3>
          <p className="text-xs text-slate-400 mt-0.5">스킬크레딧 NFT 기반 예상 시나리오</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-3">
        {mockLoanScenarios.map((scenario, index) => {
          const Icon = iconMap[scenario.icon] || Wallet;
          return (
            <motion.div
              key={scenario.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="p-4 rounded-lg border border-slate-200 hover:border-hana-200 transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-lg bg-hana-50 border border-hana-100 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-hana-600" />
                </div>
                <div>
                  <h4 className="text-[13px] font-semibold text-slate-800">{scenario.title}</h4>
                  <p className="text-[10px] text-slate-400">{scenario.subtitle}</p>
                </div>
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-[11px] text-slate-400">예상 한도</span>
                  <span className="text-sm font-bold text-hana-700">{scenario.estimatedLimit}</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-[11px] text-slate-400">예상 금리</span>
                  <span className="text-sm font-bold text-blue-700">{scenario.estimatedRate}</span>
                </div>
              </div>

              <div className="space-y-1 mb-3">
                {scenario.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <div className="w-1 h-1 rounded-full bg-hana-400 flex-shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>

              <p className="text-[10px] text-slate-300 border-t border-slate-100 pt-2">
                {scenario.disclaimer}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
