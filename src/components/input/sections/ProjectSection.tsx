import { Code2 } from 'lucide-react';

interface Props {
  data: typeof import('@/data/mockUser').mockUser;
}

export default function ProjectSection({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 mb-4">
        <Code2 className="w-4 h-4 text-hana-500" />
        프로젝트 경험
      </h3>

      <div className="space-y-3">
        {data.projects.map((project, idx) => (
          <div key={idx} className="p-3.5 rounded-lg border border-slate-100 hover:border-slate-200 transition-colors">
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <h4 className="text-[13px] font-semibold text-slate-800">{project.name}</h4>
              <span className="text-[10px] px-2 py-0.5 rounded bg-hana-50 text-hana-600 font-medium flex-shrink-0 border border-hana-100">{project.role}</span>
            </div>
            <p className="text-[12px] text-slate-500 mb-2">{project.description}</p>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] text-slate-400">{project.duration}</span>
              <span className="text-slate-200">·</span>
              {project.tech.map((t) => (
                <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-50 text-slate-500 border border-slate-100">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
