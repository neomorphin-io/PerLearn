import React, { useState } from 'react';
import { sounds } from '../../audio/soundEffects';
import { Sparkles, MessageCircle, ChevronRight, User } from 'lucide-react';

/**
 * BlookCompanion - Cute educational math assistant in Polypad clean style
 */
export default function BlookCompanion({
  blooks,
  selectedBlookId,
  setSelectedBlookId,
  dialogueState = 'idle',
  coins = 100,
}) {
  const [showSelector, setShowSelector] = useState(false);
  const activeBlook = blooks.find((b) => b.id === selectedBlookId) || blooks[0];

  const speechText =
    activeBlook.dialogues[dialogueState] || activeBlook.dialogues.idle;

  return (
    <div className="relative">
      {/* Companion Card - Clean White Polypad Style */}
      <div className="poly-card p-3.5 sm:p-4 flex items-center gap-3 sm:gap-4 bg-white border border-slate-200 shadow-xs">
        {/* Mascot Avatar */}
        <button
          type="button"
          onClick={() => {
            sounds.playPop();
            setShowSelector(!showSelector);
          }}
          className="group relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 transform hover:scale-105 active:scale-95 transition-all"
          title="Klik untuk memilih teman belajar!"
        >
          <div className="w-full h-full animate-bounce-gentle">
            {activeBlook.renderFace()}
          </div>
          <span className="absolute -bottom-1 -right-1 px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-blue-600 text-white shadow-xs">
            Ganti
          </span>
        </button>

        {/* Mascot Speech Bubble */}
        <div className="flex-1 relative">
          <div className="relative p-2.5 sm:p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800">
            {/* Pointer triangle */}
            <div className="absolute -left-2 top-3 w-0 h-0 border-t-6 border-t-transparent border-b-6 border-b-transparent border-r-6 border-r-slate-200" />
            <div className="flex items-center gap-1.5 text-blue-600 font-extrabold text-[11px] mb-0.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{activeBlook.name} • {activeBlook.title}</span>
            </div>
            <p className="leading-relaxed font-medium">"{speechText}"</p>
          </div>
        </div>
      </div>

      {/* Mascot Selection Modal */}
      {showSelector && (
        <div className="mt-2 p-3 bg-white rounded-xl border border-slate-200 shadow-lg z-20 relative">
          <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-700">
              Pilih Maskot Pendamping:
            </span>
            <button
              type="button"
              onClick={() => setShowSelector(false)}
              className="text-xs font-bold text-slate-400 hover:text-slate-700"
            >
              Tutup ✕
            </button>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {blooks.map((b) => {
              const isSelected = b.id === activeBlook.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setSelectedBlookId(b.id);
                    setShowSelector(false);
                  }}
                  className={`p-1.5 rounded-lg flex flex-col items-center gap-1 transition-all ${
                    isSelected
                      ? 'bg-blue-50 ring-2 ring-blue-600'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="w-10 h-10">{b.renderFace()}</div>
                  <span className="text-[10px] font-semibold text-slate-700 truncate max-w-full">
                    {b.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
