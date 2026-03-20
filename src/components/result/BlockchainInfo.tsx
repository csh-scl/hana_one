import { Hash } from 'lucide-react';
import { mockNFT } from '@/data/mockNFT';

export default function BlockchainInfo() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 h-full">
      <h3 className="text-sm font-semibold text-slate-800 mb-4 flex items-center gap-1.5">
        <Hash className="w-4 h-4 text-hana-500" />
        블록체인 상세
      </h3>

      <div className="space-y-0">
        {mockNFT.onChainData.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
            <span className="text-[11px] text-slate-400">{item.label}</span>
            <span className="text-[11px] font-mono text-slate-700 bg-slate-50 px-2 py-0.5 rounded">{item.value}</span>
          </div>
        ))}
      </div>

      <div className="mt-3 p-2.5 rounded-lg bg-slate-50">
        <p className="text-[10px] text-slate-400 text-center">
          프로토타입 데모 · 실제 블록체인 네트워크 미연결
        </p>
      </div>
    </div>
  );
}
