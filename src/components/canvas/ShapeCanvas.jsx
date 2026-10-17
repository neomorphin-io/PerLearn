import React, { useMemo, useState, useRef } from 'react';
import DigitalRuler from './DigitalRuler';
import { sounds } from '../../audio/soundEffects';
import { Grid, Eye, Compass, Move, RotateCw, ZoomIn, Scissors } from 'lucide-react';

/**
 * ShapeCanvas - Ultra-interactive Mathigon Polypad styled geometric canvas
 * Includes direct vertex dragging, grid switchers, protractor tool, angle markers, and unit squares
 */
export default function ShapeCanvas({
  shapeId = 'persegi',
  shapeConfig,
  params,
  setParams,
  unfoldProgress = 0,
  isUnfolding = false,
  highlightSegment = null,
}) {
  // Canvas settings
  const [gridMode, setGridMode] = useState('square'); // 'square' | 'dots' | 'blank'
  const [showAngles, setShowAngles] = useState(true);
  const [showUnitSquares, setShowUnitSquares] = useState(false);
  const [showProtractor, setShowProtractor] = useState(false);
  const [protractorPos, setProtractorPos] = useState({ x: 280, y: 110, angle: 0 });

  // Direct Dragging Interaction State
  const [activeDragHandle, setActiveDragHandle] = useState(null);
  const dragStartRef = useRef({ mouseX: 0, mouseY: 0, startParams: {} });
  const svgRef = useRef(null);

  const segments = useMemo(() => {
    return shapeConfig ? shapeConfig.getSegments(params) : [];
  }, [shapeConfig, params]);

  const totalPerimeter = useMemo(() => {
    return shapeConfig ? shapeConfig.calculatePerimeter(params) : 0;
  }, [shapeConfig, params]);

  // Canvas dimensions
  const viewBoxWidth = 860;
  const viewBoxHeight = 390;
  const shapeCenterY = 125;
  const shapeCenterX = viewBoxWidth / 2;
  const rulerY = 300;
  const rulerStartX = 55;

  // Scale pixels per cm
  const scale = useMemo(() => {
    const maxDimension = Math.max(totalPerimeter, 16);
    const availableWidth = viewBoxWidth - rulerStartX - 90;
    const computed = availableWidth / maxDimension;
    return Math.min(25, Math.max(12, computed));
  }, [totalPerimeter, viewBoxWidth, rulerStartX]);

  // Compute 2D polygon vertices
  const shapeVertices = useMemo(() => {
    if (!shapeConfig) return [];

    switch (shapeId) {
      case 'persegi': {
        const s = Number(params.sisi) * scale;
        const half = s / 2;
        return [
          { x: shapeCenterX - half, y: shapeCenterY - half, id: 'top-left' },
          { x: shapeCenterX + half, y: shapeCenterY - half, id: 'top-right' },
          { x: shapeCenterX + half, y: shapeCenterY + half, id: 'bottom-right' },
          { x: shapeCenterX - half, y: shapeCenterY + half, id: 'bottom-left' },
        ];
      }

      case 'persegi_panjang': {
        const p = Number(params.panjang) * scale;
        const l = Number(params.lebar) * scale;
        const halfW = p / 2;
        const halfH = l / 2;
        return [
          { x: shapeCenterX - halfW, y: shapeCenterY - halfH, id: 'top-left' },
          { x: shapeCenterX + halfW, y: shapeCenterY - halfH, id: 'top-right' },
          { x: shapeCenterX + halfW, y: shapeCenterY + halfH, id: 'bottom-right' },
          { x: shapeCenterX - halfW, y: shapeCenterY + halfH, id: 'bottom-left' },
        ];
      }

      case 'segitiga': {
        const a = Number(params.sisiA) * scale;
        const b = Number(params.sisiB) * scale;
        const c = Number(params.sisiC) * scale;

        const s = (a + b + c) / 2;
        const area = Math.sqrt(Math.max(1, s * (s - a) * (s - b) * (s - c)));
        const height = (2 * area) / a;
        const xProj = (a * a + c * c - b * b) / (2 * a);

        const baseY = shapeCenterY + height / 2;
        const apexY = shapeCenterY - height / 2;
        const leftX = shapeCenterX - a / 2;

        return [
          { x: leftX, y: baseY, id: 'bottom-left' },
          { x: leftX + a, y: baseY, id: 'bottom-right' },
          { x: leftX + Math.max(0, Math.min(a, xProj)), y: apexY, id: 'apex' },
        ];
      }

      case 'trapesium': {
        const topW = Number(params.atas) * scale;
        const botW = Number(params.bawah) * scale;
        const h = 4.5 * scale;
        const halfTop = topW / 2;
        const halfBot = botW / 2;

        return [
          { x: shapeCenterX - halfTop, y: shapeCenterY - h / 2, id: 'top-left' },
          { x: shapeCenterX + halfTop, y: shapeCenterY - h / 2, id: 'top-right' },
          { x: shapeCenterX + halfBot, y: shapeCenterY + h / 2, id: 'bottom-right' },
          { x: shapeCenterX - halfBot, y: shapeCenterY + h / 2, id: 'bottom-left' },
        ];
      }

      case 'belah_ketupat': {
        const s = Number(params.sisi) * scale;
        const halfW = s * 0.85;
        const halfH = s * 0.65;
        return [
          { x: shapeCenterX, y: shapeCenterY - halfH, id: 'top' },
          { x: shapeCenterX + halfW, y: shapeCenterY, id: 'right' },
          { x: shapeCenterX, y: shapeCenterY + halfH, id: 'bottom' },
          { x: shapeCenterX - halfW, y: shapeCenterY, id: 'left' },
        ];
      }

      case 'layang_layang': {
        const a = Number(params.sisiPendek) * scale;
        const b = Number(params.sisiPanjang) * scale;
        const topH = a * 0.7;
        const botH = b * 0.9;
        const halfW = Math.min(a, b) * 0.75;
        return [
          { x: shapeCenterX, y: shapeCenterY - topH, id: 'top' },
          { x: shapeCenterX + halfW, y: shapeCenterY, id: 'right' },
          { x: shapeCenterX, y: shapeCenterY + botH, id: 'bottom' },
          { x: shapeCenterX - halfW, y: shapeCenterY, id: 'left' },
        ];
      }

      default:
        return [];
    }
  }, [shapeId, shapeConfig, params, scale, shapeCenterX, shapeCenterY]);

  // Unfolding Segments Coordinates
  const segmentCoordinates = useMemo(() => {
    if (shapeId === 'lingkaran' || !shapeVertices || shapeVertices.length < 3) return [];

    let cumLength = 0;
    const flatY = rulerY - 14;

    return segments.map((seg, idx) => {
      const vStart = shapeVertices[idx];
      const vEnd = shapeVertices[(idx + 1) % shapeVertices.length];

      const flatStartX = rulerStartX + cumLength * scale;
      cumLength += seg.length;
      const flatEndX = rulerStartX + cumLength * scale;

      const t = unfoldProgress;
      const arcLift = Math.sin(t * Math.PI) * 22;

      const currentStartX = (1 - t) * vStart.x + t * flatStartX;
      const currentStartY = (1 - t) * vStart.y + t * flatY - arcLift;

      const currentEndX = (1 - t) * vEnd.x + t * flatEndX;
      const currentEndY = (1 - t) * vEnd.y + t * flatY - arcLift;

      const midX = (currentStartX + currentEndX) / 2;
      const midY = (currentStartY + currentEndY) / 2;

      return {
        ...seg,
        origStart: vStart,
        origEnd: vEnd,
        flatStart: { x: flatStartX, y: flatY },
        flatEnd: { x: flatEndX, y: flatY },
        currentStart: { x: currentStartX, y: currentStartY },
        currentEnd: { x: currentEndX, y: currentEndY },
        mid: { x: midX, y: midY },
      };
    });
  }, [shapeId, shapeVertices, segments, scale, rulerStartX, rulerY, unfoldProgress]);

  // Circle special radius
  const circleRadiusPx = useMemo(() => {
    if (shapeId !== 'lingkaran') return 0;
    const r = Number(params.jariJari) || 5;
    return r * scale;
  }, [shapeId, params, scale]);

  // Interactive Drag & Resize Handling
  const handlePointerDown = (handleKey, e) => {
    if (unfoldProgress > 0.05) return; // Only allow drag when folded
    e.stopPropagation();
    setActiveDragHandle(handleKey);
    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      startParams: { ...params },
    };
    sounds.playClick();
  };

  const handlePointerMove = (e) => {
    if (!activeDragHandle || !setParams) return;
    const deltaX = (e.clientX - dragStartRef.current.mouseX) / scale;
    const deltaY = (e.clientY - dragStartRef.current.mouseY) / scale;
    const limits = shapeConfig.paramLimits;

    if (shapeId === 'persegi') {
      const initial = dragStartRef.current.startParams.sisi;
      const newSisi = Math.round(Math.max(limits.sisi.min, Math.min(limits.sisi.max, initial + deltaX)));
      if (newSisi !== params.sisi) {
        setParams((p) => ({ ...p, sisi: newSisi }));
      }
    } else if (shapeId === 'persegi_panjang') {
      if (activeDragHandle === 'corner-right' || activeDragHandle === 'edge-p') {
        const initial = dragStartRef.current.startParams.panjang;
        const newP = Math.round(Math.max(limits.panjang.min, Math.min(limits.panjang.max, initial + deltaX)));
        setParams((p) => ({ ...p, panjang: newP }));
      }
      if (activeDragHandle === 'corner-bottom' || activeDragHandle === 'edge-l') {
        const initial = dragStartRef.current.startParams.lebar;
        const newL = Math.round(Math.max(limits.lebar.min, Math.min(limits.lebar.max, initial + deltaY)));
        setParams((p) => ({ ...p, lebar: newL }));
      }
    } else if (shapeId === 'segitiga') {
      if (activeDragHandle === 'apex') {
        const initial = dragStartRef.current.startParams.sisiB;
        const newB = Math.round(Math.max(limits.sisiB.min, Math.min(limits.sisiB.max, initial - deltaY)));
        setParams((p) => ({ ...p, sisiB: newB, sisiC: newB }));
      } else if (activeDragHandle === 'base') {
        const initial = dragStartRef.current.startParams.sisiA;
        const newA = Math.round(Math.max(limits.sisiA.min, Math.min(limits.sisiA.max, initial + deltaX)));
        setParams((p) => ({ ...p, sisiA: newA }));
      }
    } else if (shapeId === 'lingkaran') {
      const initial = dragStartRef.current.startParams.jariJari;
      const newR = parseFloat(Math.max(limits.jariJari.min, Math.min(limits.jariJari.max, initial + deltaX)).toFixed(1));
      setParams((p) => ({ ...p, jariJari: newR }));
    }
  };

  const handlePointerUp = () => {
    if (activeDragHandle) {
      setActiveDragHandle(null);
      sounds.playPop();
    }
  };

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* 1. Polypad-style Canvas Floating Toolbelt */}
      <div className="flex flex-wrap items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700 gap-2 select-none">
        {/* Left: Shape Title & Interactive Drag Hint */}
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
          <span className="font-extrabold text-slate-900 text-sm">
            {shapeConfig ? shapeConfig.name : ''}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[11px] font-bold border border-blue-200">
            <Move className="w-3 h-3" /> Geser titik sudut untuk mengubah ukuran!
          </span>
        </div>

        {/* Right: Polypad Math Tools */}
        <div className="flex items-center gap-2">
          {/* Grid Mode Selector */}
          <div className="flex items-center bg-white rounded-lg border border-slate-200 p-0.5">
            <button
              type="button"
              onClick={() => { setGridMode('square'); sounds.playClick(); }}
              className={`px-2 py-1 rounded text-[11px] font-bold transition-all ${
                gridMode === 'square' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Grid Kotak (1 cm)"
            >
              Kotak
            </button>
            <button
              type="button"
              onClick={() => { setGridMode('dots'); sounds.playClick(); }}
              className={`px-2 py-1 rounded text-[11px] font-bold transition-all ${
                gridMode === 'dots' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Grid Titik"
            >
              Titik
            </button>
            <button
              type="button"
              onClick={() => { setGridMode('blank'); sounds.playClick(); }}
              className={`px-2 py-1 rounded text-[11px] font-bold transition-all ${
                gridMode === 'blank' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Polos"
            >
              Polos
            </button>
          </div>

          {/* Unit Squares Toggle (Area vs Perimeter) */}
          <button
            type="button"
            onClick={() => { setShowUnitSquares(!showUnitSquares); sounds.playPop(); }}
            className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 transition-all ${
              showUnitSquares
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
            title="Tampilkan petak satuan 1cm x 1cm"
          >
            <span>Kisi Satuan</span>
          </button>

          {/* Protractor Tool Toggle */}
          <button
            type="button"
            onClick={() => { setShowProtractor(!showProtractor); sounds.playPop(); }}
            className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 transition-all ${
              showProtractor
                ? 'bg-purple-50 border-purple-300 text-purple-900'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
            title="Alat Busur Derajat Pengukur Sudut"
          >
            <Compass className="w-3.5 h-3.5 text-purple-600" />
            <span>Busur Derajat</span>
          </button>
        </div>
      </div>

      {/* 2. SVG Canvas Container */}
      <div
        className={`w-full relative flex items-center justify-center p-2 sm:p-4 transition-colors ${
          gridMode === 'square'
            ? 'polypad-grid-square'
            : gridMode === 'dots'
            ? 'polypad-grid-dots'
            : 'polypad-grid-blank'
        }`}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
          className="w-full h-auto max-h-[440px] select-none"
        >
          <defs>
            {/* Soft shadow for geometric segments */}
            <filter id="polyShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#0f172a" floodOpacity="0.12" />
            </filter>
            {/* Pattern for unit squares */}
            <pattern id="unitSquarePattern" width={scale} height={scale} patternUnits="userSpaceOnUse">
              <rect width={scale} height={scale} fill="#eff6ff" stroke="#93c5fd" strokeWidth="1" strokeDasharray="2 2" />
            </pattern>
          </defs>

          {/* 1. Ghost/Faint Original Polygon when unfolding */}
          {unfoldProgress > 0.05 && shapeId !== 'lingkaran' && shapeVertices.length > 0 && (
            <polygon
              points={shapeVertices.map((v) => `${v.x},${v.y}`).join(' ')}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeDasharray="5 5"
              opacity={0.5}
            />
          )}

          {/* 2. Shape Interior with Unit Squares / Translucent Fill */}
          {unfoldProgress < 0.95 && shapeId !== 'lingkaran' && shapeVertices.length > 0 && (
            <polygon
              points={shapeVertices.map((v) => `${v.x},${v.y}`).join(' ')}
              fill={showUnitSquares ? 'url(#unitSquarePattern)' : '#f0f9ff'}
              opacity={Math.max(0, 1 - unfoldProgress * 1.4)}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
          )}

          {/* 3. Scissor Cut Icon when unfolding */}
          {unfoldProgress > 0 && unfoldProgress < 0.9 && shapeVertices.length > 0 && (
            <g transform={`translate(${shapeVertices[0].x - 14}, ${shapeVertices[0].y - 30})`}>
              <circle cx="14" cy="14" r="14" fill="#ef4444" className="animate-pulse shadow" />
              <text x="14" y="19" textAnchor="middle" fontSize="14" fill="#ffffff">✂️</text>
            </g>
          )}

          {/* 4. Polygon Edges & Segments */}
          {shapeId !== 'lingkaran' &&
            segmentCoordinates.map((seg, idx) => {
              const isHighlighted = highlightSegment === seg.id || highlightSegment === null;

              return (
                <g key={`poly-seg-${idx}`} opacity={isHighlighted ? 1 : 0.35}>
                  {/* Motion connection dash */}
                  {unfoldProgress > 0.08 && unfoldProgress < 0.95 && (
                    <line
                      x1={seg.origStart.x}
                      y1={seg.origStart.y}
                      x2={seg.currentStart.x}
                      y2={seg.currentStart.y}
                      stroke={seg.color}
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      opacity="0.4"
                    />
                  )}

                  {/* Geometric Side Line */}
                  <line
                    x1={seg.currentStart.x}
                    y1={seg.currentStart.y}
                    x2={seg.currentEnd.x}
                    y2={seg.currentEnd.y}
                    stroke={seg.color}
                    strokeWidth={unfoldProgress > 0.85 ? '9' : '7'}
                    strokeLinecap="round"
                    filter="url(#polyShadow)"
                  />

                  {/* Corner Vertex Dots */}
                  <circle
                    cx={seg.currentStart.x}
                    cy={seg.currentStart.y}
                    r={unfoldProgress > 0.85 ? '4.5' : '6'}
                    fill="#ffffff"
                    stroke={seg.color}
                    strokeWidth="3"
                  />
                  <circle
                    cx={seg.currentEnd.x}
                    cy={seg.currentEnd.y}
                    r={unfoldProgress > 0.85 ? '4.5' : '6'}
                    fill="#ffffff"
                    stroke={seg.color}
                    strokeWidth="3"
                  />

                  {/* Dimension Tag */}
                  {unfoldProgress < 0.6 && (
                    <g transform={`translate(${seg.mid.x}, ${seg.mid.y})`}>
                      <rect
                        x="-24"
                        y="-12"
                        width="48"
                        height="22"
                        rx="6"
                        fill="#ffffff"
                        stroke={seg.color}
                        strokeWidth="2"
                        filter="url(#polyShadow)"
                      />
                      <text
                        x="0"
                        y="3"
                        textAnchor="middle"
                        fill="#0f172a"
                        fontSize="11"
                        fontWeight="800"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {seg.length} cm
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

          {/* 5. Direct Vertex Drag Handles (When not unfolding) */}
          {unfoldProgress === 0 && (
            <g className="drag-handles-group">
              {shapeId === 'persegi' && shapeVertices.length > 1 && (
                <g
                  transform={`translate(${shapeVertices[1].x}, ${shapeVertices[1].y})`}
                  onPointerDown={(e) => handlePointerDown('corner-right', e)}
                  className="cursor-ew-resize group"
                >
                  <circle cx="0" cy="0" r="12" fill="#1a73e8" fillOpacity="0.2" className="animate-ping" />
                  <circle cx="0" cy="0" r="9" fill="#1a73e8" stroke="#ffffff" strokeWidth="2.5" />
                  <title>Geser untuk mengubah panjang sisi persegi</title>
                </g>
              )}

              {shapeId === 'persegi_panjang' && shapeVertices.length > 2 && (
                <>
                  {/* Right edge handle for Panjang */}
                  <g
                    transform={`translate(${shapeVertices[1].x}, ${(shapeVertices[1].y + shapeVertices[2].y) / 2})`}
                    onPointerDown={(e) => handlePointerDown('corner-right', e)}
                    className="cursor-ew-resize"
                  >
                    <rect x="-6" y="-12" width="12" height="24" rx="4" fill="#1a73e8" stroke="#ffffff" strokeWidth="2" />
                    <title>Geser ke kiri/kanan untuk ubah Panjang (p)</title>
                  </g>
                  {/* Bottom edge handle for Lebar */}
                  <g
                    transform={`translate(${(shapeVertices[2].x + shapeVertices[3].x) / 2}, ${shapeVertices[2].y})`}
                    onPointerDown={(e) => handlePointerDown('corner-bottom', e)}
                    className="cursor-ns-resize"
                  >
                    <rect x="-12" y="-6" width="24" height="12" rx="4" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                    <title>Geser ke atas/bawah untuk ubah Lebar (l)</title>
                  </g>
                </>
              )}

              {shapeId === 'segitiga' && shapeVertices.length > 2 && (
                <>
                  {/* Apex handle */}
                  <g
                    transform={`translate(${shapeVertices[2].x}, ${shapeVertices[2].y})`}
                    onPointerDown={(e) => handlePointerDown('apex', e)}
                    className="cursor-ns-resize"
                  >
                    <circle cx="0" cy="0" r="9" fill="#f43f5e" stroke="#ffffff" strokeWidth="2.5" />
                    <title>Geser tinggi puncak segitiga</title>
                  </g>
                  {/* Base right handle */}
                  <g
                    transform={`translate(${shapeVertices[1].x}, ${shapeVertices[1].y})`}
                    onPointerDown={(e) => handlePointerDown('base', e)}
                    className="cursor-ew-resize"
                  >
                    <circle cx="0" cy="0" r="9" fill="#1a73e8" stroke="#ffffff" strokeWidth="2.5" />
                    <title>Geser panjang alas segitiga</title>
                  </g>
                </>
              )}

              {shapeId === 'lingkaran' && (
                <g
                  transform={`translate(${shapeCenterX + circleRadiusPx}, ${shapeCenterY})`}
                  onPointerDown={(e) => handlePointerDown('radius', e)}
                  className="cursor-ew-resize"
                >
                  <circle cx="0" cy="0" r="12" fill="#f59e0b" fillOpacity="0.25" className="animate-ping" />
                  <circle cx="0" cy="0" r="9" fill="#f59e0b" stroke="#ffffff" strokeWidth="2.5" />
                  <title>Geser untuk memperbesar/memperkecil jari-jari (r)</title>
                </g>
              )}
            </g>
          )}

          {/* 6. Circle Special Rendering */}
          {shapeId === 'lingkaran' && (
            <g>
              {unfoldProgress < 0.6 && (
                <g>
                  <circle cx={shapeCenterX} cy={shapeCenterY} r="4" fill="#f59e0b" />
                  <line
                    x1={shapeCenterX}
                    y1={shapeCenterY}
                    x2={shapeCenterX + circleRadiusPx}
                    y2={shapeCenterY}
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />
                  <rect
                    x={shapeCenterX + circleRadiusPx / 2 - 24}
                    y={shapeCenterY - 20}
                    width="48"
                    height="18"
                    rx="5"
                    fill="#ffffff"
                    stroke="#f59e0b"
                    strokeWidth="1.5"
                    filter="url(#polyShadow)"
                  />
                  <text
                    x={shapeCenterX + circleRadiusPx / 2}
                    y={shapeCenterY - 7}
                    textAnchor="middle"
                    fill="#0f172a"
                    fontSize="10"
                    fontWeight="800"
                  >
                    r = {params.jariJari} cm
                  </text>
                </g>
              )}

              {unfoldProgress > 0.05 && (
                <circle
                  cx={shapeCenterX}
                  cy={shapeCenterY}
                  r={circleRadiusPx}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
              )}

              {unfoldProgress < 0.98 && (
                <path
                  d={`M ${shapeCenterX} ${shapeCenterY - circleRadiusPx}
                      A ${circleRadiusPx} ${circleRadiusPx} 0 ${
                    unfoldProgress > 0.5 ? 0 : 1
                  } 1 ${
                    shapeCenterX +
                    circleRadiusPx *
                      Math.sin((1 - unfoldProgress) * 2 * Math.PI)
                  } ${
                    shapeCenterY -
                    circleRadiusPx *
                      Math.cos((1 - unfoldProgress) * 2 * Math.PI)
                  }`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="7"
                  strokeLinecap="round"
                  filter="url(#polyShadow)"
                />
              )}

              {unfoldProgress > 0.02 && (
                <line
                  x1={rulerStartX}
                  y1={rulerY - 14}
                  x2={rulerStartX + totalPerimeter * scale * unfoldProgress}
                  y2={rulerY - 14}
                  stroke="#f59e0b"
                  strokeWidth="9"
                  strokeLinecap="round"
                  filter="url(#polyShadow)"
                />
              )}
            </g>
          )}

          {/* 7. Interactive Protractor Tool Overlay */}
          {showProtractor && (
            <g
              transform={`translate(${protractorPos.x}, ${protractorPos.y}) rotate(${protractorPos.angle})`}
              className="cursor-move select-none"
              onPointerDown={(e) => {
                e.stopPropagation();
                // simple drag start
              }}
            >
              {/* Semi-circle body */}
              <path
                d="M -110 0 A 110 110 0 0 1 110 0 Z"
                fill="#ffffff"
                fillOpacity="0.85"
                stroke="#8b5cf6"
                strokeWidth="2.5"
                filter="url(#polyShadow)"
              />
              <path
                d="M -45 0 A 45 45 0 0 1 45 0 Z"
                fill="none"
                stroke="#c4b5fd"
                strokeWidth="1.5"
              />
              {/* Center origin */}
              <circle cx="0" cy="0" r="4" fill="#8b5cf6" />
              {/* Degree ticks */}
              {[0, 30, 45, 60, 90, 120, 135, 150, 180].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const x1 = -110 * Math.cos(rad);
                const y1 = -110 * Math.sin(rad);
                const x2 = -94 * Math.cos(rad);
                const y2 = -94 * Math.sin(rad);
                return (
                  <g key={`prot-${deg}`}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#7c3aed" strokeWidth={deg % 45 === 0 ? "2" : "1"} />
                    <text
                      x={-80 * Math.cos(rad)}
                      y={-80 * Math.sin(rad) + 4}
                      fontSize="9"
                      fontWeight="bold"
                      textAnchor="middle"
                      fill="#5b21b6"
                    >
                      {deg}°
                    </text>
                  </g>
                );
              })}
              <text x="0" y="-18" fontSize="10" fontWeight="extrabold" textAnchor="middle" fill="#6d28d9">
                BUSUR DERAJAT
              </text>
            </g>
          )}

          {/* 8. Precision Digital Ruler */}
          <DigitalRuler
            totalLengthCm={totalPerimeter}
            scale={scale}
            startX={rulerStartX}
            y={rulerY}
            segments={segments}
            unfoldProgress={unfoldProgress}
          />
        </svg>
      </div>

      {/* 3. Bottom Information & Educational Callout */}
      <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-600 gap-2 font-medium">
        <div className="flex items-center gap-2">
          <span className="text-base">💡</span>
          <span>
            {unfoldProgress === 0
              ? 'Tarik titik sudut langsung di kanvas, atau klik tombol "Bedah & Bentangkan" di bawah!'
              : unfoldProgress >= 1
              ? 'Terbukti! Panjang garis terbentang pada penggaris tepat sama dengan keliling total bangun.'
              : 'Memotong sudut dan memutar setiap segmen menjadi 1 garis lurus horizontal...'}
          </span>
        </div>
        <div className="font-mono text-blue-700 font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
          Skala: 1 cm = {scale.toFixed(1)} px
        </div>
      </div>
    </div>
  );
}
