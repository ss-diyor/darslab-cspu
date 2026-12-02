import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { playTimerBell } from '../lib/sound';

interface ClassroomTimerProps {
  defaultSeconds?: number;
  compact?: boolean;
}

export const ClassroomTimer: React.FC<ClassroomTimerProps> = ({
  defaultSeconds = 180,
  compact = false,
}) => {
  const { t } = useI18n();
  const [totalSec, setTotalSec] = useState(defaultSeconds);
  const [remaining, setRemaining] = useState(defaultSeconds);
  const [running, setRunning] = useState(false);
  const finishedRef = useRef(false);

  useEffect(() => {
    if (!running) return;
    const tid = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (!finishedRef.current) {
            finishedRef.current = true;
            playTimerBell();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(tid);
  }, [running]);

  const selectPreset = (sec: number) => {
    finishedRef.current = false;
    setRunning(false);
    setTotalSec(sec);
    setRemaining(sec);
  };

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const pct = totalSec > 0 ? Math.max(0, Math.min(100, (remaining / totalSec) * 100)) : 0;
  const isLow = remaining > 0 && remaining <= 15;
  const isDone = remaining === 0;

  return (
    <div
      className={`rounded-2xl bg-[#EFEDE6] ${compact ? 'px-4 py-3' : 'p-4 sm:p-5'} space-y-3`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A]">
            {t.timer.heading}
          </span>
          <span
            className={`font-mono-tabular font-bold ${compact ? 'text-xl' : 'text-2xl sm:text-3xl'} ${
              isDone
                ? 'text-[#9F2722]'
                : isLow
                  ? 'text-[#8A5B08]'
                  : 'text-[#181A1F]'
            }`}
          >
            {isDone ? t.timer.done : formatted}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { sec: 60, label: t.timer.preset1 },
            { sec: 180, label: t.timer.preset3 },
            { sec: 300, label: t.timer.preset5 },
            { sec: 600, label: t.timer.preset10 },
          ].map((p) => (
            <button
              key={p.sec}
              type="button"
              onClick={() => selectPreset(p.sec)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono-tabular font-semibold cursor-pointer transition-colors ${
                totalSec === p.sec
                  ? 'bg-[#1D3557] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#4E5563] hover:text-[#181A1F]'
              }`}
            >
              {p.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              if (remaining === 0) {
                finishedRef.current = false;
                setRemaining(totalSec);
                setRunning(true);
              } else {
                setRunning((r) => !r);
              }
            }}
            className="btn-primary text-xs py-1.5 px-3 rounded-lg"
          >
            {running ? t.timer.pause : t.timer.start}
          </button>

          <button
            type="button"
            onClick={() => selectPreset(totalSec)}
            className="btn-ghost text-xs py-1.5 px-2.5"
          >
            {t.timer.reset}
          </button>
        </div>
      </div>

      <div className="h-2 rounded-full bg-[#FFFFFF] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${pct}%`,
            backgroundColor: isDone ? '#E8453C' : isLow ? '#D98D0B' : 'var(--accent)',
          }}
        />
      </div>
    </div>
  );
};
