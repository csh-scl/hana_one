import { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Star } from 'lucide-react';
import { mockNFT } from '@/data/mockNFT';
import { mockUser } from '@/data/mockUser';

export default function NFTCard() {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setRotateX((y - 0.5) * -12);
    setRotateY((x - 0.5) * 12);
  };

  return (
    <div
      className="perspective-[1000px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { setRotateX(0); setRotateY(0); }}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, rotateX, rotateY }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        className="w-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="rounded-2xl holographic-bg p-[2px] shadow-xl">
          <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 flex flex-col justify-between min-h-[320px]">
            <div>
              <div className="flex justify-between items-start mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-hana-500/20 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-hana-400" />
                  </div>
                  <div>
                    <div className="text-hana-400 text-xs font-bold tracking-wide">SKILL CREDIT</div>
                    <div className="text-slate-500 text-[10px]">Verified NFT</div>
                  </div>
                </div>
                <div className="text-right text-[10px]">
                  <div className="text-slate-500">Token ID</div>
                  <div className="text-slate-400 font-mono">{mockNFT.tokenId}</div>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-white text-xl font-bold">{mockUser.name}</div>
                <div className="text-slate-400 text-xs">{mockUser.university} {mockUser.major}</div>
              </div>

              <div className="flex items-baseline gap-1.5 mb-4">
                <span className="text-5xl font-bold text-white tracking-tight">{mockNFT.metadata.score}</span>
                <span className="text-slate-500">/1000</span>
              </div>

              <div className="flex gap-1.5">
                {mockNFT.metadata.topSkills.map((skill) => (
                  <span key={skill} className="px-2 py-0.5 rounded bg-hana-500/20 text-hana-400 text-[10px] font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-end pt-4 border-t border-slate-700/50 mt-4">
              <div>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-amber-400 text-sm font-bold">{mockNFT.metadata.grade}</span>
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">{mockNFT.mintedAtFormatted}</div>
              </div>
              <div className="w-7 h-7 rounded-full bg-hana-500/20 flex items-center justify-center">
                <Shield className="w-3.5 h-3.5 text-hana-400" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
