import { Github, GitBranch, Star, Flame } from 'lucide-react';

interface Props {
  data: typeof import('@/data/mockUser').mockUser;
}

export default function GithubSection({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 mb-4">
        <Github className="w-4 h-4 text-hana-500" />
        GitHub 활동
      </h3>

      <div className="p-3.5 rounded-lg border border-slate-100">
        <div className="flex items-center gap-2 mb-3">
          <Github className="w-4 h-4 text-slate-700" />
          <span className="text-[13px] font-semibold text-slate-800">@{data.github.username}</span>
        </div>

        <div className="grid grid-cols-4 gap-2.5 mb-3">
          {[
            { icon: GitBranch, value: data.github.repositories, label: '저장소', color: 'text-hana-500' },
            { icon: null, value: data.github.contributions, label: '기여', color: '' },
            { icon: Star, value: data.github.stars, label: '스타', color: 'text-amber-500' },
            { icon: Flame, value: `${data.github.streak}일`, label: '연속 커밋', color: 'text-orange-500' },
          ].map((item) => (
            <div key={item.label} className="text-center p-2 rounded-lg bg-slate-50">
              <div className="text-base font-bold text-slate-800">{item.value}</div>
              <div className="text-[10px] text-slate-400">{item.label}</div>
            </div>
          ))}
        </div>

        <div>
          <span className="text-[11px] text-slate-400">주요 언어</span>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {data.github.languages.map((lang) => (
              <span key={lang} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-50 text-slate-500 border border-slate-100">{lang}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
