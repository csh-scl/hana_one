import { motion } from 'motion/react';
import { AlertTriangle } from 'lucide-react';
import { improvementPoints } from '@/data/mockScores';

export default function ImprovementPanel() {
  return (
    <div className="bg-amber-50 rounded-xl border border-amber-200 p-5">
      <h3 className="text-sm font-semibold text-slate-800 mb-3">보완 포인트</h3>
      <div className="grid md:grid-cols-3 gap-3">
        {improvementPoints.map((point, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.08 }}
            className="flex items-start gap-2 text-[13px] text-slate-600"
          >
            <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
            <span>{point}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
