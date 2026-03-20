import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Loader2, Shield, Database, Github, Code2, Brain, Link } from 'lucide-react';
import { verificationSteps } from '@/data/mockScores';

interface AIVerificationProps {
  onComplete: () => void;
}

const stepIcons = [Shield, Database, Github, Code2, Brain, Link];

export default function AIVerification({ onComplete }: AIVerificationProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);

  useEffect(() => {
    if (currentStep >= verificationSteps.length) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setCompleted((prev) => [...prev, currentStep]);
      setCurrentStep((prev) => prev + 1);
    }, verificationSteps[currentStep].duration);

    return () => clearTimeout(timer);
  }, [currentStep, onComplete]);

  const progress = Math.round((completed.length / verificationSteps.length) * 100);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4 text-hana-500" />
          <h3 className="text-sm font-semibold text-slate-800">AI 검증 프로세스</h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-hana-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-xs font-medium text-slate-500">{progress}%</span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5">
        {verificationSteps.map((step, index) => {
          const Icon = stepIcons[index];
          const isCompleted = completed.includes(index);
          const isCurrent = currentStep === index;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`flex items-center gap-2.5 p-3 rounded-lg transition-all text-left ${
                isCompleted
                  ? 'bg-hana-50 border border-hana-200'
                  : isCurrent
                  ? 'bg-blue-50 border border-blue-200'
                  : 'bg-slate-50 border border-transparent'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                isCompleted
                  ? 'bg-hana-500 text-white'
                  : isCurrent
                  ? 'bg-blue-500 text-white'
                  : 'bg-slate-200 text-slate-400'
              }`}>
                {isCompleted ? (
                  <CheckCircle className="w-4 h-4" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Icon className="w-4 h-4" />
                )}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-700 truncate">{step.label}</div>
                <div className="text-[10px] text-slate-400 truncate">{step.description}</div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
