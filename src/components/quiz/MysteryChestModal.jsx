import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { sounds } from '../../audio/soundEffects';
import { Sparkles, Trophy, Gift, ArrowRight } from 'lucide-react';

/**
 * MysteryChestModal - Mathigon Polypad clean styled reward celebration modal
 */
export default function MysteryChestModal({
  isOpen,
  onClose,
  coinsAwarded = 50,
  xpAwarded = 100,
  levelCompleted = 1,
}) {
  const [isOpened, setIsOpened] = useState(false);

  if (!isOpen) return null;

  const handleOpenChest = () => {
    sounds.playFanfare();
    sounds.playCoin();
    setIsOpened(true);

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#1a73e8', '#f59e0b', '#10b981', '#ec4899', '#8b5cf6'],
      });
    } catch (e) {
      console.warn(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-md bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-xl">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>Tantangan Level {levelCompleted} Selesai!</span>
          </div>

          <h2 className="text-xl font-extrabold text-slate-900 mb-1">
            Peti Hadiah Eksplorasi!
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Kerja hebat! Ketuk peti di bawah untuk mengklaim koin dan pengalaman belajarmu.
          </p>

          {/* Interactive Chest Graphic */}
          <div className="my-5 flex justify-center">
            {!isOpened ? (
              <button
                type="button"
                onClick={handleOpenChest}
                className="group transform hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <svg width="130" height="110" viewBox="0 0 140 120" className="animate-bounce-gentle">
                  <rect x="20" y="45" width="100" height="65" rx="12" fill="#854d0e" stroke="#451a03" strokeWidth="3" />
                  <rect x="20" y="45" width="100" height="15" fill="#a16207" />
                  <rect x="35" y="45" width="12" height="65" fill="#facc15" stroke="#713f12" strokeWidth="1.5" />
                  <rect x="93" y="45" width="12" height="65" fill="#facc15" stroke="#713f12" strokeWidth="1.5" />
                  <path d="M15 48 Q70 15 125 48 L125 55 L15 55 Z" fill="#a16207" stroke="#451a03" strokeWidth="3" />
                  <circle cx="70" cy="62" r="10" fill="#fbbf24" stroke="#78350f" strokeWidth="2" />
                  <circle cx="70" cy="60" r="2.5" fill="#451a03" />
                </svg>
                <div className="mt-2 text-xs font-bold text-blue-600">
                  👉 Ketuk Peti Untuk Membuka!
                </div>
              </button>
            ) : (
              <div className="animate-in zoom-in-75 duration-200">
                <div className="relative flex flex-col items-center">
                  <div className="text-5xl mb-2 animate-bounce">🎁</div>
                  <div className="flex items-center gap-2.5 mt-2">
                    <div className="px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center gap-1.5">
                      <span className="text-lg">🪙</span>
                      <span className="text-sm font-extrabold text-amber-900">
                        +{coinsAwarded} Koin
                      </span>
                    </div>
                    <div className="px-3.5 py-1.5 rounded-xl bg-purple-50 border border-purple-200 flex items-center gap-1.5">
                      <span className="text-lg">⭐</span>
                      <span className="text-sm font-extrabold text-purple-900">
                        +{xpAwarded} EXP
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {isOpened && (
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                setIsOpened(false);
                onClose();
              }}
              className="w-full mt-3 py-2.5 px-5 rounded-xl font-bold text-xs text-white btn-poly-primary uppercase tracking-wide flex items-center justify-center gap-1.5"
            >
              <span>Klaim & Lanjutkan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
