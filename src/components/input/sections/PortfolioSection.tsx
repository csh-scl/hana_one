import { Briefcase, ExternalLink } from 'lucide-react';

interface Props {
  data: typeof import('@/data/mockUser').mockUser;
}

export default function PortfolioSection({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 mb-4">
        <Briefcase className="w-4 h-4 text-hana-500" />
        포트폴리오
      </h3>

      <div className="p-3.5 rounded-lg border border-slate-100">
        <div className="flex items-center gap-1.5 mb-3">
          <ExternalLink className="w-3.5 h-3.5 text-hana-500" />
          <span className="text-[13px] font-medium text-slate-800">{data.portfolio.url}</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-2.5 rounded-lg bg-slate-50">
            <div className="text-lg font-bold text-hana-600">{data.portfolio.projects}</div>
            <div className="text-[10px] text-slate-400">프로젝트</div>
          </div>
          <div className="text-center p-2.5 rounded-lg bg-slate-50">
            <div className="text-lg font-bold text-blue-600">{data.portfolio.blogPosts}</div>
            <div className="text-[10px] text-slate-400">블로그 글</div>
          </div>
          <div className="text-center p-2.5 rounded-lg bg-slate-50">
            <div className="text-lg font-bold text-purple-600">{data.portfolio.views.toLocaleString()}</div>
            <div className="text-[10px] text-slate-400">조회수</div>
          </div>
        </div>
      </div>
    </div>
  );
}
