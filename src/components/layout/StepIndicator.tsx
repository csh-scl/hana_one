import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StepIndicatorProps {
  currentStep: number;
}

const steps = [
  { number: 1, label: '데이터 입력' },
  { number: 2, label: 'AI 분석' },
  { number: 3, label: '결과 확인' },
];

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center gap-0">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all",
                currentStep > step.number
                  ? "bg-hana-500 text-white"
                  : currentStep === step.number
                  ? "bg-hana-500 text-white ring-4 ring-hana-100"
                  : "bg-slate-100 text-slate-400"
              )}
            >
              {currentStep > step.number ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                step.number
              )}
            </div>
            <span
              className={cn(
                "text-[13px] font-medium whitespace-nowrap",
                currentStep >= step.number ? "text-slate-800" : "text-slate-400"
              )}
            >
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={cn(
                "w-12 h-px mx-4 transition-all",
                currentStep > step.number ? "bg-hana-400" : "bg-slate-200"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
