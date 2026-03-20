import { BookOpen, Clock } from 'lucide-react';

interface Props {
  data: typeof import('@/data/mockUser').mockUser;
}

export default function EducationSection({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 mb-4">
        <BookOpen className="w-4 h-4 text-hana-500" />
        교육 이수
      </h3>

      <div className="space-y-3">
        {data.education.map((edu, idx) => (
          <div key={idx} className="p-3.5 rounded-lg border border-slate-100">
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <h4 className="text-[13px] font-semibold text-slate-800">{edu.name}</h4>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-50 text-slate-500 font-medium flex-shrink-0 border border-slate-100">{edu.provider}</span>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-slate-400">
              <span>{edu.duration}</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{edu.hours}시간</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
