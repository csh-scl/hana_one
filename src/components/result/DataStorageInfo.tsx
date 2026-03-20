import { Shield, Lock, Cloud, Link, CheckCircle } from 'lucide-react';
import { mockNFT } from '@/data/mockNFT';

export default function DataStorageInfo() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 h-full">
      <h3 className="text-sm font-semibold text-slate-800 mb-4">데이터 저장 구조</h3>

      <div className="space-y-3 mb-4">
        <div className="p-3.5 rounded-lg bg-blue-50 border border-blue-100">
          <div className="flex items-center gap-2 mb-2.5">
            <Cloud className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-semibold text-blue-800">Off-chain · 원본 데이터</span>
          </div>
          <div className="grid grid-cols-2 gap-1">
            {mockNFT.offChainData.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                <Lock className="w-3 h-3 text-blue-300 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-hana-50 border border-hana-100">
          <div className="flex items-center gap-2 mb-2.5">
            <Link className="w-4 h-4 text-hana-500" />
            <span className="text-xs font-semibold text-hana-800">On-chain · 검증 메타데이터</span>
          </div>
          <div className="text-[11px] text-slate-600">해시값, 토큰 ID, 검증 상태만 기록</div>
        </div>
      </div>

      <div className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-50 border border-emerald-100">
        <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
        <span className="text-[11px] text-emerald-700">원본 데이터는 블록체인에 올라가지 않습니다</span>
      </div>
    </div>
  );
}
