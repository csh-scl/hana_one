import { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Star } from 'lucide-react';

export default function NFTCardPreview() {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setRotateX((y - 0.5) * -16);
    setRotateY((x - 0.5) * 16);
  };

  return (
    <div
      className="perspective-[1000px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { setRotateX(0); setRotateY(0); }}
    >
      <motion.div
        animate={{ rotateX, rotateY }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        className="relative w-72 h-[380px] animate-float"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-0 rounded-2xl holographic-bg p-[2px] shadow-2xl shadow-hana-500/10">
          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-5">
                <div className="flex items-center gap-1.5">
                  <div className="w-7 h-7 rounded-md bg-hana-500/20 flex items-center justify-center">
                    <Shield className="w-3.5 h-3.5 text-hana-400" />
                  </div>
                  <span className="text-hana-400 text-xs font-bold tracking-wide">SKILL CREDIT</span>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-500">NFT</div>
                  <div className="text-[10px] text-slate-400 font-mono">#0x7A3F</div>
                </div>
              </div>

              <div className="mb-3">
                <div className="text-white text-lg font-bold">김하나</div>
                <div className="text-slate-400 text-xs">서울대학교 컴퓨터공학과</div>
              </div>

              <div className="flex items-baseline gap-1.5 mb-5">
                <span className="text-4xl font-bold text-white tracking-tight">847</span>
                <span className="text-slate-500 text-sm">/1000</span>
              </div>
            </div>

            <div className="space-y-1.5 mb-3">
              {[
                { label: '프로젝트', score: 95, color: 'bg-hana-400' },
                { label: '학점', score: 92, color: 'bg-blue-400' },
                { label: 'GitHub', score: 91, color: 'bg-purple-400' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400 w-12">{item.label}</span>
                  <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.score}%` }}
                      transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
                      className={`h-full rounded-full ${item.color}`}
                    />
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono w-5">{item.score}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-end pt-2 border-t border-slate-700/50">
              <div>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span className="text-amber-400 text-xs font-bold">A+</span>
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">2025.03.19</div>
              </div>
              <div className="w-6 h-6 rounded-full bg-hana-500/20 flex items-center justify-center">
                <Shield className="w-3 h-3 text-hana-400" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
