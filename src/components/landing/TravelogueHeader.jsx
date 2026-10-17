import React from 'react';
import { sounds } from '../../audio/soundEffects';
import { Home, Compass, Trophy, BookOpen, GraduationCap, Volume2, VolumeX, ArrowRight } from 'lucide-react';

/**
 * TravelogueHeader - Authentic header from Image 1 with bold condensed poster title,
 * 4-colored perimeter stripe, and editorial navigation strip
 */
export default function TravelogueHeader({
  activeTab,
  setActiveTab,
  userCoins,
  userXp,
}) {
  const isAudioOn = sounds.enabled;

  const handleToggleAudio = () => {
    sounds.toggle();
    if (sounds.enabled) sounds.playCoin();
  };

  const navLinks = [
    { id: 'home', label: 'Home', icon: Home, display: '⌂ Home' },
    { id: 'explorer', label: 'Kanvas Manipulatif', icon: Compass, display: '☞ Kanvas Manipulatif' },
    { id: 'quiz', label: 'Kuis & Tantangan', icon: Trophy, display: '⚂ Kuis & Tantangan' },
    { id: 'encyclopedia', label: 'Ensiklopedia Rumus', icon: BookOpen, display: '📖 Ensiklopedia' },
    { id: 'teacher', label: 'Panduan Guru', icon: GraduationCap, display: '✍ Panduan Guru' },
  ];

  return (
    <header className="w-full bg-[#ebebe6] border-b-2 border-slate-900 select-none">
      {/* 1. Halftone Texture Banner with Giant Poster Headline (Image 1) */}
      <div className="travelogue-halftone w-full py-6 sm:py-9 px-4 sm:px-10 border-b border-slate-300">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div
            onClick={() => {
              sounds.playPop();
              setActiveTab('home');
            }}
            className="cursor-pointer group inline-block"
          >
            <h1 className="font-poster text-6xl sm:text-7xl md:text-8xl tracking-tight text-slate-950 font-black leading-[0.88] uppercase hover:text-slate-800 transition-colors">
              THE PERILEARN
              <br />
              TRAVELOGUE
            </h1>
          </div>

          <div className="flex flex-col sm:items-end gap-1.5 pb-1">
            <span className="font-hand text-lg sm:text-xl text-slate-800 font-bold">
              Petualangan Keliling Bangun Datar • SD & SMP
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 bg-slate-900 text-white rounded">
                EDISI 2026
              </span>
              <span className="text-xs font-bold text-slate-600 bg-white/80 px-2 py-0.5 rounded border border-slate-300">
                🪙 {userCoins} Koin
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Iconic 4-Color Stripe Divider from Image 1 (Represents 4 Perimeter Sides!) */}
      <div className="w-full h-2.5 sm:h-3 flex">
        <div className="flex-1 bg-[#f97316]" title="Sisi A (Oranye)" />
        <div className="flex-1 bg-[#facc15]" title="Sisi B (Kuning)" />
        <div className="flex-1 bg-[#22d3ee]" title="Sisi C (Sian)" />
        <div className="flex-1 bg-[#f43f5e]" title="Sisi D (Pink)" />
      </div>

      {/* 3. Editorial Navigation Bar (Underneath the stripe, as in Image 1) */}
      <div className="bg-[#ebebe6] px-4 sm:px-10 py-2">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Nav Items */}
          <nav className="flex flex-wrap items-center gap-4 sm:gap-8 font-hand text-base sm:text-lg text-slate-900 font-bold">
            {navLinks.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setActiveTab(item.id);
                  }}
                  className={`transition-all hover:text-blue-600 cursor-pointer flex items-center gap-1 ${
                    isActive
                      ? 'text-blue-600 underline decoration-2 underline-offset-4 font-black'
                      : 'text-slate-800'
                  }`}
                >
                  <span>{item.display}</span>
                </button>
              );
            })}
          </nav>

          {/* Sound & Direct Canvas CTA */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleAudio}
              className="text-xs font-bold font-hand text-slate-700 hover:text-black flex items-center gap-1 cursor-pointer"
            >
              {isAudioOn ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Suara: ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                  <span>Suara: OFF</span>
                </>
              )}
            </button>

            {activeTab !== 'explorer' && (
              <button
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setActiveTab('explorer');
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-900 text-white font-poster text-base uppercase tracking-wider hover:bg-slate-800 transition-colors cursor-pointer shadow-xs"
              >
                <span>Buka Kanvas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
