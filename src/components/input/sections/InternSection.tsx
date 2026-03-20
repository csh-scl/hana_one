import { Building2 } from 'lucide-react';

interface Props {
  data: typeof import('@/data/mockUser').mockUser;
}

export default function InternSection({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 mb-4">
        <Building2 className="w-4 h-4 text-hana-500" />
        인턴 경험
      </h3>

      <div className="space-y-3">
        {data.internships.map((intern, idx) => (
          <div key={idx} className="p-3.5 rounded-lg border border-slate-100">
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <h4 className="text-[13px] font-semibold text-slate-800">{intern.company}</h4>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 font-medium flex-shrink-0 border border-emerald-100">{intern.position}</span>
            </div>
            <p className="text-[12px] text-slate-500 mb-1.5">{intern.description}</p>
            <span className="text-[10px] text-slate-400">{intern.duration}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
