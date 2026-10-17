import React, { useState } from 'react';
import { sounds } from '../../audio/soundEffects';
import {
  Volume2,
  VolumeX,
  Compass,
  Trophy,
  BookOpen,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

/**
 * Navbar - Mathigon Polypad styled clean white top navigation bar
 */
export default function Navbar({
  activeTab,
  setActiveTab,
  userCoins,
  userXp,
}) {
  const [isAudioOn, setIsAudioOn] = useState(sounds.enabled);

  const handleToggleAudio = () => {
    const newState = sounds.toggle();
    setIsAudioOn(newState);
    if (newState) {
      sounds.playCoin();
    }
  };

  const navItems = [
    { id: 'explorer', label: 'Kanvas Manipulatif', icon: Compass },
    { id: 'quiz', label: 'Tantangan & Kuis', icon: Trophy },
    { id: 'encyclopedia', label: 'Ensiklopedia Rumus', icon: BookOpen },
    { id: 'teacher', label: 'Panduan Guru', icon: GraduationCap },
  ];

  const userLevel = Math.floor(userXp / 100) + 1;

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200/90 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Brand (Polypad Geometric Icon) */}
          <div
            onClick={() => {
              sounds.playPop();
              setActiveTab('explorer');
            }}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-xs group-hover:bg-blue-700 transition-colors">
              <svg viewBox="0 0 100 100" className="w-6 h-6">
                <rect x="10" y="10" width="80" height="80" rx="16" fill="#1a73e8" />
                <polygon points="25,75 50,25 75,75" fill="#facc15" />
                <circle cx="50" cy="58" r="8" fill="#ffffff" />
              </svg>
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-extrabold tracking-tight text-slate-900">
                  Peri<span className="text-blue-600">Learn</span>
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded font-bold bg-blue-50 text-blue-700 border border-blue-200">
                  Polypad Edu
                </span>
              </div>
              <p className="text-[10px] font-medium text-slate-400 hidden sm:block -mt-0.5">
                Manipulatif Keliling Bangun Datar
              </p>
            </div>
          </div>

          {/* Navigation Tabs (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/80">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setActiveTab(item.id);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-white text-blue-600 shadow-xs border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action & Stats */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Coins Counter */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
              <span>🪙</span>
              <span>{userCoins} Koin</span>
            </div>

            {/* Level Counter */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 border border-purple-200 text-purple-900 text-xs font-bold">
              <span>⭐</span>
              <span>Level {userLevel}</span>
            </div>

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={handleToggleAudio}
              className={`p-1.5 sm:px-2.5 sm:py-1 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                isAudioOn
                  ? 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
                  : 'bg-slate-100 text-slate-400 border-slate-200 hover:bg-slate-200'
              }`}
              title={isAudioOn ? 'Matikan Suara' : 'Nyalakan Suara'}
            >
              {isAudioOn ? (
                <Volume2 className="w-3.5 h-3.5 text-blue-600" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-slate-400" />
              )}
              <span className="hidden sm:inline">
                {isAudioOn ? 'Audio ON' : 'MUTE'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Tabs */}
        <div className="md:hidden flex items-center justify-between pb-2 pt-1 gap-1 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setActiveTab(item.id);
                }}
                className={`flex-1 py-1 px-2 rounded-lg text-[11px] font-bold text-center truncate ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 bg-slate-100 hover:bg-slate-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
