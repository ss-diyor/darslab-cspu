import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import type { PedagogicalMethod } from '../types/method';
import { playSuccessChime, playTickSound } from '../lib/sound';

interface WheelSpinnerToolProps {
  method: PedagogicalMethod;
}

const SLICE_COLORS = ['#E8453C', '#2E5BFF', '#17A673', '#D98D0B', '#7C4DFF', '#0E9AA7', '#1D3557', '#C94A76'];

export const WheelSpinnerTool: React.FC<WheelSpinnerToolProps> = ({ method }) => {
  const { t, pickList } = useI18n();
  const sampleText = pickList(method.sampleItems).join('\n');

  const [rawText, setRawText] = useState(sampleText);
  const [removeAfter, setRemoveAfter] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const spinTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setRawText(sampleText);
    setWinner(null);
  }, [method.id, sampleText]);

  useEffect(() => {
    return () => {
      if (spinTimerRef.current) window.clearTimeout(spinTimerRef.current);
    };
  }, []);

  const items = useMemo(
    () =>
      rawText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    [rawText]
  );

  const handleSpin = () => {
    if (spinning || items.length < 2) return;
    setSpinning(true);
    setWinner(null);

    const winnerIdx = Math.floor(Math.random() * items.length);
    const sliceDeg = 360 / items.length;
    const centerOfWinner = winnerIdx * sliceDeg + sliceDeg / 2;
    // Pointer sits at top (-90deg / 0deg top reference). Rotate wheel so winner lands at top (360 - center).
    const fullSpins = 5 + Math.floor(Math.random() * 3);
    const currentMod = ((rotation % 360) + 360) % 360;
    const targetMod = (360 - centerOfWinner + 360) % 360;
    const delta = fullSpins * 360 + ((targetMod - currentMod + 360) % 360);
    setRotation((prev) => prev + delta);

    // Subtle tick pulses during deceleration
    [120, 260, 440, 680, 980, 1360, 1840, 2400, 3050].forEach((ms, i) => {
      window.setTimeout(() => playTickSound(540 + (i % 3) * 85), ms);
    });

    spinTimerRef.current = window.setTimeout(() => {
      const chosen = items[winnerIdx];
      setWinner(chosen);
      setSpinning(false);
      playSuccessChime();
      if (removeAfter) {
        const remaining = items.filter((_, i) => i !== winnerIdx);
        setRawText(remaining.join('\n'));
      }
    }, 3700);
  };

  const count = items.length;
  const cx = 180;
  const cy = 180;
  const radius = 162;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Animated SVG Wheel Stage */}
      <div className="lg:col-span-7 rounded-3xl bg-[#EFEDE6] p-6 sm:p-8 flex flex-col items-center gap-6">
        <div className="relative w-full max-w-[360px] aspect-square flex items-center justify-center">
          {/* Top Pointer Marker */}
          <svg
            viewBox="0 0 36 32"
            className="w-9 h-8 absolute -top-2 left-1/2 -translate-x-1/2 z-20"
            aria-hidden="true"
          >
            <polygon points="18,30 3,4 33,4" fill="#181A1F" />
            <circle cx="18" cy="9" r="3.5" fill="#FFFFFF" />
          </svg>

          <svg
            viewBox="0 0 360 360"
            className="w-full h-full drop-shadow-md"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: spinning ? 'transform 3.6s cubic-bezier(0.12, 0.86, 0.16, 1)' : 'none',
            }}
          >
            <circle cx={cx} cy={cy} r={radius + 8} fill="#FFFFFF" />
            {count >= 2 ? (
              items.map((label, idx) => {
                const startDeg = (idx * 360) / count - 90;
                const endDeg = ((idx + 1) * 360) / count - 90;
                const startRad = (startDeg * Math.PI) / 180;
                const endRad = (endDeg * Math.PI) / 180;
                const x1 = cx + radius * Math.cos(startRad);
                const y1 = cy + radius * Math.sin(startRad);
                const x2 = cx + radius * Math.cos(endRad);
                const y2 = cy + radius * Math.sin(endRad);
                const largeArc = endDeg - startDeg > 180 ? 1 : 0;
                const d = `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
                const midDeg = (startDeg + endDeg) / 2;
                const shortLabel = label.length > 18 ? `${label.slice(0, 17)}...` : label;

                return (
                  <g key={`${label}-${idx}`}>
                    <path d={d} fill={SLICE_COLORS[idx % SLICE_COLORS.length]} />
                    <g transform={`translate(${cx} ${cy}) rotate(${midDeg})`}>
                      <text
                        x={radius * 0.62}
                        y="4"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize={count > 10 ? '10' : '11.5'}
                        fontWeight="700"
                      >
                        {shortLabel}
                      </text>
                    </g>
                  </g>
                );
              })
            ) : (
              <circle cx={cx} cy={cy} r={radius} fill="#1D3557" />
            )}
            <circle cx={cx} cy={cy} r="28" fill="#FFFFFF" />
            <circle cx={cx} cy={cy} r="18" fill="#1D3557" />
          </svg>
        </div>

        <button
          type="button"
          disabled={spinning || items.length < 2}
          onClick={handleSpin}
          className="btn-primary text-base py-3.5 px-8 rounded-2xl"
        >
          {spinning ? t.tools.wheelSpinning : t.tools.wheelSpin}
        </button>

        {winner && (
          <div className="anim-pop w-full rounded-2xl bg-[#1D3557] text-[#FFFFFF] p-5 text-center space-y-1">
            <div className="font-mono-tabular text-[11px] uppercase tracking-widest text-white/75">
              {t.tools.wheelWinner}
            </div>
            <div className="font-academic text-2xl sm:text-3xl font-bold">{winner}</div>
          </div>
        )}
      </div>

      {/* Right: Editable Items Editor */}
      <div className="lg:col-span-5 rounded-3xl bg-[#EFEDE6] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <label className="font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A]">
            {t.tools.wheelItemsLabel} ({items.length})
          </label>
          <button
            type="button"
            onClick={() => {
              setRawText(sampleText);
              setWinner(null);
            }}
            className="btn-ghost text-xs py-1 px-2"
          >
            {t.app.reset}
          </button>
        </div>

        <textarea
          rows={11}
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          className="field-input bg-[#FFFFFF] font-mono-tabular text-xs leading-relaxed resize-y"
        />

        {items.length < 2 && (
          <div className="rounded-xl bg-[#FBE9E8] text-[#9F2722] px-3.5 py-2.5 text-xs font-semibold">
            {t.tools.wheelEmpty}
          </div>
        )}

        <label className="flex items-center gap-3 rounded-xl bg-[#FFFFFF] px-4 py-3 text-xs font-semibold text-[#181A1F] cursor-pointer">
          <input
            type="checkbox"
            checked={removeAfter}
            onChange={(e) => setRemoveAfter(e.target.checked)}
            className="w-4 h-4 accent-[#1D3557]"
          />
          <span>{t.tools.wheelRemoveAfter}</span>
        </label>
      </div>
    </div>
  );
};
