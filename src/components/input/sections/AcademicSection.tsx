import { GraduationCap } from 'lucide-react';

interface Props {
  data: typeof import('@/data/mockUser').mockUser;
}

export default function AcademicSection({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 mb-4">
        <GraduationCap className="w-4 h-4 text-hana-500" />
        학적 정보
      </h3>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {[
          { label: '대학교', value: data.university },
          { label: '학과', value: data.major },
          { label: '학번', value: data.studentId },
          { label: '학기', value: `${data.semester}학기` },
          { label: '학점 (GPA)', value: `${data.gpa.toFixed(2)} / ${data.maxGpa}` },
          { label: '졸업 예정', value: `${data.graduationYear}년` },
        ].map((field) => (
          <div key={field.label}>
            <label className="block text-[11px] text-slate-400 mb-1">{field.label}</label>
            <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-[13px] text-slate-800">{field.value}</div>
          </div>
        ))}
      </div>

      <div className="p-3 rounded-lg bg-hana-50 border border-hana-100 flex items-center justify-between">
        <span className="text-xs text-hana-700 font-medium">학점 환산 점수</span>
        <div className="flex items-center gap-2">
          <div className="w-20 h-1.5 bg-hana-100 rounded-full overflow-hidden">
            <div className="h-full bg-hana-500 rounded-full" style={{ width: `${(data.gpa / data.maxGpa) * 100}%` }} />
          </div>
          <span className="text-sm font-bold text-hana-600">{((data.gpa / data.maxGpa) * 100).toFixed(0)}점</span>
        </div>
      </div>
    </div>
  );
}
