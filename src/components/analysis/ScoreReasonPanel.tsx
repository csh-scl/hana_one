import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';
import { scoreReasons } from '@/data/mockScores';

export default function ScoreReasonPanel() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h3 className="text-sm font-semibold text-slate-800 mb-3">점수 산출 근거</h3>
      <div className="space-y-2">
        {scoreReasons.map((reason, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 + index * 0.08 }}
            className="flex items-start gap-2 text-[13px] text-slate-600"
          >
            <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
            <span>{reason}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
