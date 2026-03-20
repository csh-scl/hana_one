import { Users } from 'lucide-react';

interface Props {
  data: typeof import('@/data/mockUser').mockUser;
}

export default function ActivitySection({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 mb-4">
        <Users className="w-4 h-4 text-hana-500" />
        대외활동
      </h3>

      <div className="space-y-2">
        {data.activities.map((activity, idx) => (
          <div key={idx} className="p-3 rounded-lg border border-slate-100 hover:border-slate-200 transition-colors">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h4 className="text-[13px] font-semibold text-slate-800">{activity.name}</h4>
              <span className="text-[10px] px-2 py-0.5 rounded bg-hana-50 text-hana-600 font-medium flex-shrink-0 border border-hana-100">{activity.role}</span>
            </div>
            <span className="text-[11px] text-slate-400">{activity.duration}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
