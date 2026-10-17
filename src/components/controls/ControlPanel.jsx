import React from 'react';
import {
  Scissors,
  RotateCcw,
  Sliders,
  Sparkles,
  Maximize2,
  ChevronRight,
} from 'lucide-react';
import { sounds } from '../../audio/soundEffects';

/**
 * ControlPanel - Mathigon Polypad clean control hub for dimensions, shape switcher, and unfold actions
 */
export default function ControlPanel({
  shapesList,
  activeShapeId,
  setActiveShapeId,
  shapeConfig,
  params,
  setParams,
  unfoldProgress,
  setUnfoldProgress,
  isUnfolding,
  setIsUnfolding,
}) {
  if (!shapeConfig) return null;

  const handleParamChange = (paramKey, value) => {
    sounds.playClick();
    setParams((prev) => ({
      ...prev,
      [paramKey]: Number(value),
    }));
  };

  const handleToggleUnfold = () => {
    sounds.playSwoosh();
    if (unfoldProgress >= 1) {
      setIsUnfolding(false);
      setUnfoldProgress(0);
    } else {
      setIsUnfolding(true);
    }
  };

  const handleApplyPreset = (presetParams) => {
    sounds.playPop();
    setParams((prev) => ({
      ...prev,
      ...presetParams,
    }));
  };

  return (
    <div className="poly-card p-5 space-y-5 bg-white border border-slate-200 shadow-sm">
      {/* 1. Shape Selection Tabs - Polypad Manipulatives Bar */}
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2.5">
          Pilih Bangun Datar Manipulatif:
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
          {shapesList.map((shape) => {
            const isActive = shape.id === activeShapeId;
            return (
              <button
                key={shape.id}
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setActiveShapeId(shape.id);
                  setParams(shape.defaultParams);
                  setUnfoldProgress(0);
                  setIsUnfolding(false);
                }}
                className={`py-2 px-2.5 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 border ${
                  isActive
                    ? 'bg-blue-600 text-white border-blue-700 shadow-sm'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                <span className="text-lg">
                  {shape.id === 'persegi' && '🟦'}
                  {shape.id === 'persegi_panjang' && '▭'}
                  {shape.id === 'segitiga' && '🔺'}
                  {shape.id === 'lingkaran' && '🟡'}
                  {shape.id === 'trapesium' && '⏢'}
                  {shape.id === 'belah_ketupat' && '🔷'}
                  {shape.id === 'layang_layang' && '🪁'}
                </span>
                <span className="truncate w-full text-center">{shape.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. FITUR UNGGULAN: BEDAH & BENTANGKAN ACTION BANNER */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50/80 to-indigo-50/60 border border-blue-200/80">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-blue-600 text-white">
                Inovasi Interaktif
              </span>
              <h4 className="text-sm font-extrabold text-slate-900">
                Bedah & Bentangkan ke Garis Lurus
              </h4>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Urai batas tepi bangun 2D menjadi 1 garis lurus di atas penggaris digital.
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleUnfold}
            className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 uppercase tracking-wide transition-all shadow-sm ${
              unfoldProgress >= 1
                ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-700/20'
                : 'btn-poly-primary'
            }`}
          >
            {unfoldProgress >= 1 ? (
              <>
                <RotateCcw className="w-4 h-4" />
                <span>Lipat Kembali</span>
              </>
            ) : (
              <>
                <Scissors className="w-4 h-4" />
                <span>Bedah & Bentangkan!</span>
              </>
            )}
          </button>
        </div>

        {/* Scrubbing Slider */}
        <div className="mt-3 pt-3 border-t border-blue-100">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Kemajuan Pembentangan:</span>
            <span className="font-mono text-blue-600 font-bold">
              {Math.round(unfoldProgress * 100)}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={unfoldProgress}
            onChange={(e) => {
              setIsUnfolding(false);
              setUnfoldProgress(parseFloat(e.target.value));
            }}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-[10px] font-medium text-slate-400 mt-0.5">
            <span>0% (Bangun Tertutup)</span>
            <span>50% (Proses Terurai)</span>
            <span>100% (Garis Lurus)</span>
          </div>
        </div>
      </div>

      {/* 3. Dimension Sliders */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
              Ubah Ukuran Dimensi:
            </span>
          </div>

          {/* Quick Presets */}
          {shapeConfig.presets && shapeConfig.presets.length > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-slate-400 hidden sm:inline">Contoh:</span>
              {shapeConfig.presets.map((preset, pIdx) => (
                <button
                  key={pIdx}
                  type="button"
                  onClick={() => handleApplyPreset(preset.params)}
                  className="px-2 py-0.5 rounded-md text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-all"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dynamic Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {Object.entries(shapeConfig.paramLimits).map(([key, limit]) => {
            const currentValue = params[key] !== undefined ? params[key] : limit.min;

            return (
              <div
                key={key}
                className="p-3 bg-slate-50 rounded-xl border border-slate-200"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-800">
                    {limit.label}
                  </label>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      min={limit.min}
                      max={limit.max}
                      step={limit.step}
                      value={currentValue}
                      onChange={(e) => handleParamChange(key, e.target.value)}
                      className="w-14 px-1.5 py-0.5 text-right text-xs font-bold text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <span className="text-xs font-semibold text-slate-500">
                      {limit.unit}
                    </span>
                  </div>
                </div>

                <input
                  type="range"
                  min={limit.min}
                  max={limit.max}
                  step={limit.step}
                  value={currentValue}
                  onChange={(e) => handleParamChange(key, e.target.value)}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-medium mt-1">
                  <span>{limit.min} {limit.unit}</span>
                  <span>{limit.max} {limit.unit}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
