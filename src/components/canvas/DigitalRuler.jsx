import React from 'react';

/**
 * DigitalRuler - Precision SVG ruler with cm ticks, mm ticks, and color-coded segment indicators
 * Styled in Mathigon Polypad clean educational aesthetic
 */
export default function DigitalRuler({
  totalLengthCm = 24,
  scale = 20, // pixels per cm
  startX = 50,
  y = 300,
  segments = [],
  unfoldProgress = 0,
}) {
  // Determine ruler width to cover total perimeter + buffer
  const totalPerimeter = segments.reduce((sum, s) => sum + s.length, 0);
  const maxRulerCm = Math.max(Math.ceil(totalPerimeter) + 3, 20);
  const rulerWidthPx = maxRulerCm * scale;
  const rulerHeight = 52;

  // Generate tick marks
  const ticks = [];
  for (let cm = 0; cm <= maxRulerCm; cm++) {
    const xPos = startX + cm * scale;
    // Major tick (cm)
    ticks.push({
      type: 'cm',
      cm,
      x: xPos,
      height: 20,
      isMajor: cm % 5 === 0,
    });

    // Minor ticks (half cm & mm)
    if (cm < maxRulerCm) {
      // 0.5 cm
      ticks.push({
        type: 'half',
        x: xPos + 0.5 * scale,
        height: 12,
      });
      // mm ticks if scale is large enough
      if (scale >= 14) {
        for (let mm = 1; mm < 10; mm++) {
          if (mm !== 5) {
            ticks.push({
              type: 'mm',
              x: xPos + (mm / 10) * scale,
              height: 7,
            });
          }
        }
      }
    }
  }

  // Cumulative segment spans for projection brackets
  let cumulative = 0;
  const projectedSegments = segments.map((seg) => {
    const start = cumulative;
    cumulative += seg.length;
    return {
      ...seg,
      startCm: start,
      endCm: cumulative,
      startPx: startX + start * scale,
      endPx: startX + cumulative * scale,
      widthPx: seg.length * scale,
    };
  });

  return (
    <g className="digital-ruler-group select-none">
      {/* Ruler Body - Clean Polypad White Acrylic Style */}
      <rect
        x={startX - 15}
        y={y}
        width={rulerWidthPx + 30}
        height={rulerHeight}
        rx={8}
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.5"
        className="filter drop-shadow-sm"
      />
      {/* Ruler Top Accent Edge */}
      <rect
        x={startX - 15}
        y={y}
        width={rulerWidthPx + 30}
        height={4}
        rx={2}
        fill="#1a73e8"
      />

      {/* Tick Marks and Labels */}
      {ticks.map((tick, idx) => {
        if (tick.type === 'cm') {
          return (
            <g key={`tick-cm-${idx}`}>
              <line
                x1={tick.x}
                y1={y + 4}
                x2={tick.x}
                y2={y + 4 + tick.height}
                stroke="#0f172a"
                strokeWidth={tick.isMajor ? 2 : 1.2}
                strokeLinecap="round"
              />
              <text
                x={tick.x}
                y={y + 40}
                textAnchor="middle"
                fontSize={tick.isMajor ? "13" : "11"}
                fontWeight={tick.isMajor ? "800" : "600"}
                fill={tick.isMajor ? "#0f172a" : "#475569"}
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {tick.cm}
              </text>
            </g>
          );
        } else if (tick.type === 'half') {
          return (
            <line
              key={`tick-half-${idx}`}
              x1={tick.x}
              y1={y + 4}
              x2={tick.x}
              y2={y + 4 + tick.height}
              stroke="#64748b"
              strokeWidth="1"
              strokeLinecap="round"
            />
          );
        } else {
          return (
            <line
              key={`tick-mm-${idx}`}
              x1={tick.x}
              y1={y + 4}
              x2={tick.x}
              y2={y + 4 + tick.height}
              stroke="#cbd5e1"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
          );
        }
      })}

      {/* Unit Indicator */}
      <text
        x={startX - 6}
        y={y + 20}
        textAnchor="end"
        fontSize="11"
        fontWeight="800"
        fill="#1a73e8"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        cm
      </text>

      {/* Color-Coded Projected Span Overlays when Unfolded */}
      {unfoldProgress > 0.05 && (
        <g opacity={Math.min(1, unfoldProgress * 1.5)}>
          {projectedSegments.map((seg, sIdx) => {
            const width = seg.widthPx * unfoldProgress;
            if (width <= 0) return null;
            return (
              <g key={`proj-seg-${sIdx}`}>
                {/* Glow bar above ruler tick */}
                <rect
                  x={seg.startPx}
                  y={y - 10}
                  width={width}
                  height={6}
                  rx={3}
                  fill={seg.color}
                />

                {/* Segment Label Badge when substantially unfolded */}
                {unfoldProgress > 0.4 && seg.widthPx > 32 && (
                  <g>
                    <rect
                      x={seg.startPx + seg.widthPx / 2 - 26}
                      y={y - 34}
                      width={52}
                      height={20}
                      rx={6}
                      fill={seg.color}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                      className="drop-shadow-sm"
                    />
                    <text
                      x={seg.startPx + seg.widthPx / 2}
                      y={y - 20}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="10"
                      fontWeight="bold"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {seg.length} cm
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Total Perimeter Finish Flag at the End */}
          {unfoldProgress > 0.85 && (
            <g transform={`translate(${startX + totalPerimeter * scale}, ${y - 38})`}>
              {/* Flag pole */}
              <line x1={0} y1={0} x2={0} y2={38} stroke="#1a73e8" strokeWidth="2.5" strokeLinecap="round" />
              {/* Flag banner */}
              <polygon points="0,0 44,9 0,18" fill="#1a73e8" />
              <text x={14} y={12} fill="#ffffff" fontSize="9" fontWeight="bold">TOTAL</text>
              {/* Total text badge */}
              <rect x={-32} y={-24} width={64} height={20} rx={6} fill="#0f172a" stroke="#ffffff" strokeWidth="1.5" className="drop-shadow" />
              <text x={0} y={-10} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">
                {totalPerimeter} cm
              </text>
            </g>
          )}
        </g>
      )}
    </g>
  );
}
