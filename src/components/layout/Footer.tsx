import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto px-8 lg:px-16 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-hana-500 to-hana-700 flex items-center justify-center">
              <Shield className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-700">하나 스킬크레딧</span>
          </div>
          <div className="text-center md:text-right">
            <p className="text-xs text-slate-400 leading-relaxed">
              본 서비스는 하나 디지털 파워 온 공모전 출품용 프로토타입입니다. 실제 금융 상품과는 무관합니다.
            </p>
            <p className="text-xs text-slate-300 mt-1">© 2025 하나 스킬크레딧 프로젝트팀</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
