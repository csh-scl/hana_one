import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { totalScore, maxTotalScore, grade } from '@/data/mockScores';

export default function ScoreGauge() {
  const [displayScore, setDisplayScore] = useState(0);
  const percentage = totalScore / maxTotalScore;
  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference * (1 - percentage);

  useEffect(() => {
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(eased * totalScore));
      if (progress < 1) requestAnimationFrame(animate);
    };

    const timer = setTimeout(() => requestAnimationFrame(animate), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 flex items-center gap-8">
      <div className="relative w-48 h-48 flex-shrink-0">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="90" fill="none" stroke="#f1f5f9" strokeWidth="10" />
          <motion.circle
            cx="100" cy="100" r="90" fill="none"
            stroke="url(#scoreGradient)"
            strokeWidth="10" strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 2, delay: 0.3, ease: 'easeOut' }}
          />
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#009178" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-4xl font-bold text-slate-900 tracking-tight">{displayScore}</div>
          <div className="text-xs text-slate-400">/ {maxTotalScore}</div>
        </div>
      </div>

      <div className="flex-1">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">종합 신용보완 점수</h3>
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2.5 py-1 rounded-md bg-gradient-to-r from-hana-500 to-blue-500 text-white text-xs font-bold">{grade}</span>
          <span className="text-sm text-slate-600">등급</span>
        </div>
        <div className="space-y-2 text-[13px] text-slate-500">
          <div className="flex justify-between">
            <span>상위 비율</span>
            <span className="font-semibold text-hana-600">상위 8%</span>
          </div>
          <div className="flex justify-between">
            <span>신용보완 효과</span>
            <span className="font-semibold text-slate-700">우수</span>
          </div>
          <div className="flex justify-between">
            <span>검증 항목</span>
            <span className="font-semibold text-slate-700">8개 완료</span>
          </div>
        </div>
      </div>
    </div>
  );
}
