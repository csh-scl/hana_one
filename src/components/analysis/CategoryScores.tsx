import { motion } from 'motion/react';
import { mockScores } from '@/data/mockScores';
import {
  GraduationCap, Code2, Github, Award,
  Building2, Users, BookOpen, Briefcase
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  GraduationCap, Code2, Github, Award, Building2, Users, BookOpen, Briefcase,
};

export default function CategoryScores() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h3 className="text-sm font-semibold text-slate-800 mb-4">항목별 점수</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
        {mockScores.map((item, index) => {
          const Icon = iconMap[item.icon] || Code2;
          const pct = (item.score / item.maxScore) * 100;

          return (
            <motion.div
              key={item.category}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.05 }}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5 text-hana-500" />
                  <span className="text-[13px] text-slate-700">{item.label}</span>
                </div>
                <span className="text-[13px] font-semibold text-slate-800">{item.score}</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.8, delay: 0.3 + index * 0.05, ease: 'easeOut' }}
                  className="h-full rounded-full bg-hana-500"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
