import React, { useState, useEffect, useRef } from 'react';
import { SHAPES_LIST, SHAPES_CONFIG } from '../../data/shapesData';
import { BLOOKS } from '../../data/blooksData';
import ShapeCanvas from '../canvas/ShapeCanvas';
import ControlPanel from '../controls/ControlPanel';
import FormulaBreakdown from '../controls/FormulaBreakdown';
import BlookCompanion from '../canvas/BlookCompanion';
import { Sparkles, Layers, ArrowRight, Play, CheckCircle } from 'lucide-react';
import { sounds } from '../../audio/soundEffects';

/**
 * InteractiveModule - Main Polypad-styled learning hub with hero banner and manipulatives
 */
export default function InteractiveModule({
  activeShapeId,
  setActiveShapeId,
  userCoins,
  setUserCoins,
}) {
  const currentShapeConfig = SHAPES_CONFIG[activeShapeId] || SHAPES_CONFIG.persegi;

  const [params, setParams] = useState(currentShapeConfig.defaultParams);
  const [unfoldProgress, setUnfoldProgress] = useState(0);
  const [isUnfolding, setIsUnfolding] = useState(false);
  const [highlightSegment, setHighlightSegment] = useState(null);
  const [selectedBlookId, setSelectedBlookId] = useState(BLOOKS[0].id);
  const [dialogueState, setDialogueState] = useState('idle');

  useEffect(() => {
    setParams(currentShapeConfig.defaultParams);
    setUnfoldProgress(0);
    setIsUnfolding(false);
    setDialogueState('idle');
  }, [activeShapeId]);

  const animFrameRef = useRef(null);

  useEffect(() => {
    if (!isUnfolding) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    setDialogueState('unfold');
    let lastTime = performance.now();
    const duration = 1600;

    const step = (now) => {
      const delta = now - lastTime;
      lastTime = now;

      setUnfoldProgress((prev) => {
        const nextVal = prev + delta / duration;
        if (nextVal >= 1) {
          setIsUnfolding(false);
          return 1;
        }
        return nextVal;
      });

      animFrameRef.current = requestAnimationFrame(step);
    };

    animFrameRef.current = requestAnimationFrame(step);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isUnfolding]);

  return (
    <div className="space-y-6">
      {/* 1. Polypad-style Hero Banner (Inspired by the uploaded screenshot) */}
      <div className="text-center max-w-3xl mx-auto pt-2 pb-4 select-none">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
          Selamat Datang di <span className="text-blue-600">PeriLearn</span>!
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
          Platform manipulatif digital interaktif untuk{' '}
          <span className="font-bold text-rose-500">geometri bangun datar</span>,{' '}
          <span className="font-bold text-blue-600">pembuktian keliling garis lurus</span>,{' '}
          <span className="font-bold text-emerald-600">pengukuran skala presisi</span>, dan{' '}
          <span className="font-bold text-amber-500">pemecahan masalah kontekstual</span>.
        </p>

        {/* Warm Peach Pill Banner (From the screenshot) */}
        <div className="mt-3.5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full poly-peach-banner text-xs font-bold shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-amber-700" />
          <span>✨ Manipulatif Virtual Interaktif • Drag & Resize Langsung di Kanvas • Akurat 60 FPS</span>
        </div>
      </div>

      {/* 2. Mascot Companion Assistant */}
      <BlookCompanion
        blooks={BLOOKS}
        selectedBlookId={selectedBlookId}
        setSelectedBlookId={setSelectedBlookId}
        dialogueState={dialogueState}
        coins={userCoins}
      />

      {/* 3. Main Interactive SVG Visualizer Canvas */}
      <ShapeCanvas
        shapeId={activeShapeId}
        shapeConfig={currentShapeConfig}
        params={params}
        setParams={setParams}
        unfoldProgress={unfoldProgress}
        isUnfolding={isUnfolding}
        highlightSegment={highlightSegment}
      />

      {/* 4. Controls & Synchronized Formula Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ControlPanel
          shapesList={SHAPES_LIST}
          activeShapeId={activeShapeId}
          setActiveShapeId={setActiveShapeId}
          shapeConfig={currentShapeConfig}
          params={params}
          setParams={setParams}
          unfoldProgress={unfoldProgress}
          setUnfoldProgress={setUnfoldProgress}
          isUnfolding={isUnfolding}
          setIsUnfolding={setIsUnfolding}
        />

        <FormulaBreakdown
          shapeConfig={currentShapeConfig}
          params={params}
          highlightSegment={highlightSegment}
          setHighlightSegment={setHighlightSegment}
          unfoldProgress={unfoldProgress}
        />
      </div>

      {/* 5. "Semua Alat dan Bangun Datar di Satu Tempat" (Card Grid from the screenshot) */}
      <div className="pt-6 border-t border-slate-200">
        <div className="text-center mb-5">
          <h2 className="text-xl font-extrabold text-slate-900">
            Koleksi Manipulatif Bangun Datar
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Klik salah satu ubin bangun di bawah untuk langsung memuatnya ke kanvas interaktif
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {SHAPES_LIST.map((shape) => {
            const isCurrent = shape.id === activeShapeId;
            return (
              <button
                key={shape.id}
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setActiveShapeId(shape.id);
                  window.scrollTo({ top: 120, behavior: 'smooth' });
                }}
                className={`p-3.5 rounded-xl text-left bg-white border transition-all flex flex-col justify-between ${
                  isCurrent
                    ? 'border-blue-600 ring-2 ring-blue-100 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">
                      {shape.id === 'persegi' && '🟦'}
                      {shape.id === 'persegi_panjang' && '▭'}
                      {shape.id === 'segitiga' && '🔺'}
                      {shape.id === 'lingkaran' && '🟡'}
                      {shape.id === 'trapesium' && '⏢'}
                      {shape.id === 'belah_ketupat' && '🔷'}
                      {shape.id === 'layang_layang' && '🪁'}
                    </span>
                    {isCurrent && (
                      <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                        Aktif
                      </span>
                    )}
                  </div>
                  <h3 className="text-xs font-extrabold text-slate-900">{shape.name}</h3>
                  <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5 font-normal">
                    {shape.description}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-blue-600">
                  <span>Eksplorasi</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
