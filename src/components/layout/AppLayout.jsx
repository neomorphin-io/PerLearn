import React, { useState } from 'react';
import TravelogueHeader from '../landing/TravelogueHeader';
import TravelogueHome from '../landing/TravelogueHome';
import InteractiveModule from '../explorer/InteractiveModule';
import QuizModule from '../quiz/QuizModule';
import EncyclopediaModule from '../encyclopedia/EncyclopediaModule';
import TeacherModule from '../teacher/TeacherModule';
import { sounds } from '../../audio/soundEffects';
import { ArrowLeft, Compass, Sparkles } from 'lucide-react';

/**
 * AppLayout - Hosts The Travelogue Editorial Landing (Page 1) and Canvas / Learning Pages (Page 2+)
 */
export default function AppLayout() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'explorer' | 'quiz' | 'encyclopedia' | 'teacher'
  const [activeShapeId, setActiveShapeId] = useState('persegi');

  const [userCoins, setUserCoins] = useState(150);
  const [userXp, setUserXp] = useState(250);

  // Jump directly to Canvas with selected shape
  const handleOpenCanvas = (shapeId) => {
    if (shapeId) setActiveShapeId(shapeId);
    setActiveTab('explorer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#ebebe6] text-slate-900 font-sans selection:bg-amber-200 selection:text-slate-900">
      {/* 1. Iconic Banner & Navigation (From Image 1) */}
      <TravelogueHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userCoins={userCoins}
        userXp={userXp}
      />

      {/* 2. Main Page Content */}
      <main className="flex-1 w-full">
        {/* PAGE 1: Editorial Landing Banner & Featured Lab (Exact Match to Image 2) */}
        {activeTab === 'home' && (
          <TravelogueHome
            onOpenCanvas={() => handleOpenCanvas()}
            onSelectShape={(shapeId) => handleOpenCanvas(shapeId)}
            setActiveTab={setActiveTab}
          />
        )}

        {/* PAGE 2: The Interactive Manipulatives Canvas ("baru di page berikutnya canvasnya") */}
        {activeTab === 'explorer' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {/* Quick Breadcrumb Bar with Return Button */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-300">
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setActiveTab('home');
                }}
                className="inline-flex items-center gap-1.5 font-hand text-base sm:text-lg font-bold text-slate-800 hover:text-blue-600 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>← Kembali ke Halaman Utama (The Travelogue)</span>
              </button>

              <div className="flex items-center gap-2">
                <span className="font-poster text-xl text-slate-900 uppercase">
                  HALAMAN KANVAS MANIPULATIF
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              </div>
            </div>

            {/* The Full Interactive Canvas & Unfold Engine */}
            <InteractiveModule
              activeShapeId={activeShapeId}
              setActiveShapeId={setActiveShapeId}
              userCoins={userCoins}
              setUserCoins={setUserCoins}
            />
          </div>
        )}

        {/* PAGE 3: Tantangan & Kuis */}
        {activeTab === 'quiz' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-300">
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setActiveTab('home');
                }}
                className="inline-flex items-center gap-1.5 font-hand text-base font-bold text-slate-700 hover:text-blue-600 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>← Kembali ke Beranda</span>
              </button>
              <span className="font-poster text-xl text-slate-900 uppercase">
                MODUL KUIS & EVALUASI
              </span>
            </div>

            <QuizModule
              userCoins={userCoins}
              setUserCoins={setUserCoins}
              userXp={userXp}
              setUserXp={setUserXp}
            />
          </div>
        )}

        {/* PAGE 4: Ensiklopedia Rumus */}
        {activeTab === 'encyclopedia' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-300">
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setActiveTab('home');
                }}
                className="inline-flex items-center gap-1.5 font-hand text-base font-bold text-slate-700 hover:text-blue-600 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>← Kembali ke Beranda</span>
              </button>
              <span className="font-poster text-xl text-slate-900 uppercase">
                ENSIKLOPEDIA 7 BANGUN DATAR
              </span>
            </div>

            <EncyclopediaModule
              onSelectShapeForExplorer={(shapeId) => handleOpenCanvas(shapeId)}
            />
          </div>
        )}

        {/* PAGE 5: Panduan Guru */}
        {activeTab === 'teacher' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-300">
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setActiveTab('home');
                }}
                className="inline-flex items-center gap-1.5 font-hand text-base font-bold text-slate-700 hover:text-blue-600 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>← Kembali ke Beranda</span>
              </button>
              <span className="font-poster text-xl text-slate-900 uppercase">
                PANDUAN PENGAJARAN KELAS
              </span>
            </div>

            <TeacherModule
              onSwitchToExplorer={() => handleOpenCanvas()}
            />
          </div>
        )}
      </main>

      {/* 3. Footer */}
      <footer className="mt-auto border-t-2 border-slate-900 bg-[#e4e4df] py-8 text-xs text-slate-600">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-poster text-2xl text-slate-950 font-black">
              THE PERILEARN TRAVELOGUE
            </span>
            <span className="text-slate-400">|</span>
            <span className="font-medium">Media Edukasi Keliling Bangun Datar</span>
          </div>

          <div className="flex items-center gap-3 font-hand text-sm text-slate-700">
            <span>Dirancang dengan cinta untuk Pembelajaran Matematika Interaktif</span>
            <span className="text-slate-400">•</span>
            <span className="font-bold text-slate-900">2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
