import { Award, CheckCircle } from 'lucide-react';

interface Props {
  data: typeof import('@/data/mockUser').mockUser;
}

export default function CertificateSection({ data }: Props) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 mb-4">
        <Award className="w-4 h-4 text-hana-500" />
        자격증
      </h3>

      <div className="space-y-2">
        {data.certificates.map((cert, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-slate-200 transition-colors">
            <div>
              <h4 className="text-[13px] font-semibold text-slate-800">{cert.name}</h4>
              <p className="text-[11px] text-slate-400">{cert.issuer} · {cert.date}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-[10px] text-emerald-600 font-medium">유효</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
