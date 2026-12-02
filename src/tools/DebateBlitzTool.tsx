import React, { useEffect, useMemo, useState } from 'react';
import { useI18n } from '../i18n';
import type { PedagogicalMethod } from '../types/method';
import { playSuccessChime, playTickSound, playTimerBell } from '../lib/sound';

interface DebateBlitzToolProps {
  method: PedagogicalMethod;
  topic: string;
  onTopicChange: (next: string) => void;
}

interface BlitzStatement {
  text: string;
  answer: boolean;
  note: string;
}

function parseBlitz(raw: string): BlitzStatement[] {
  return raw
    .split('\n')
    .map((line) => {
      const [txt, ans, ...rest] = line.split('|');
      const cleanAns = (ans ?? '').trim().toUpperCase();
      return {
        text: (txt ?? '').trim(),
        answer: cleanAns === 'HA' || cleanAns === 'YES' || cleanAns === 'TRUE' || cleanAns === 'ДА',
        note: rest.join('|').trim(),
      };
    })
    .filter((s) => s.text.length > 0);
}

export const DebateBlitzTool: React.FC<DebateBlitzToolProps> = ({
  method,
  topic,
  onTopicChange,
}) => {
  const { t, pickList } = useI18n();
  const sampleText = pickList(method.sampleItems).join('\n');

  const [mode, setMode] = useState<'debate' | 'blitz'>('debate');

  // Debate state
  const [stageSec, setStageSec] = useState(120);
  const [remSec, setRemSec] = useState(120);
  const [timerOn, setTimerOn] = useState(false);
  const [argsA, setArgsA] = useState<string[]>([]);
  const [argsB, setArgsB] = useState<string[]>([]);
  const [draftA, setDraftA] = useState('');
  const [draftB, setDraftB] = useState('');
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);

  // Blitz state
  const [rawBlitz, setRawBlitz] = useState(sampleText);
  const statements = useMemo(() => parseBlitz(rawBlitz), [rawBlitz]);
  const [blitzIdx, setBlitzIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setRawBlitz(sampleText);
    setBlitzIdx(0);
    setRevealed(false);
  }, [method.id, sampleText]);

  useEffect(() => {
    if (!timerOn) return;
    const tid = window.setInterval(() => {
      setRemSec((prev) => {
        if (prev <= 1) {
          setTimerOn(false);
          playTimerBell();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(tid);
  }, [timerOn]);

  const setStage = (sec: number) => {
    setTimerOn(false);
    setStageSec(sec);
    setRemSec(sec);
  };

  const formattedClock = `${String(Math.floor(remSec / 60)).padStart(2, '0')}:${String(remSec % 60).padStart(2, '0')}`;
  const currentStmt = statements[blitzIdx % Math.max(1, statements.length)];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex bg-[#EFEDE6] p-1 rounded-xl gap-1">
          <button
            type="button"
            onClick={() => setMode('debate')}
            className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
              mode === 'debate' ? 'bg-[#FFFFFF] text-[#181A1F]' : 'text-[#4E5563]'
            }`}
          >
            {t.tools.debateModeDebate}
          </button>
          <button
            type="button"
            onClick={() => setMode('blitz')}
            className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
              mode === 'blitz' ? 'bg-[#FFFFFF] text-[#181A1F]' : 'text-[#4E5563]'
            }`}
          >
            {t.tools.debateModeBlitz}
          </button>
        </div>

        {/* Live Dual Team Scoreboard */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-xl bg-[#E4F4ED] px-3 py-1.5 text-xs font-bold text-[#146C4D]">
            <span>{t.tools.debateSideA}</span>
            <span className="font-mono-tabular text-base">{scoreA}</span>
            <button
              type="button"
              onClick={() => {
                setScoreA((s) => s + 1);
                playTickSound(720);
              }}
              className="w-6 h-6 rounded-md bg-[#17A673] text-white cursor-pointer"
            >
              +
            </button>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl bg-[#FBE9E8] px-3 py-1.5 text-xs font-bold text-[#9F2722]">
            <span>{t.tools.debateSideB}</span>
            <span className="font-mono-tabular text-base">{scoreB}</span>
            <button
              type="button"
              onClick={() => {
                setScoreB((s) => s + 1);
                playTickSound(540);
              }}
              className="w-6 h-6 rounded-md bg-[#E8453C] text-white cursor-pointer"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {mode === 'debate' ? (
        <div className="space-y-5">
          <div>
            <label className="block font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A] mb-1.5">
              {t.tools.topicLabel}
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => onTopicChange(e.target.value)}
              className="field-input font-semibold"
            />
          </div>

          <div className="rounded-3xl bg-[#1D3557] text-[#FFFFFF] p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="font-mono-tabular text-4xl sm:text-5xl font-bold">{formattedClock}</div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setStage(120)}
                className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  stageSec === 120 ? 'bg-[#FFFFFF] text-[#181A1F]' : 'bg-white/15 text-white'
                }`}
              >
                {t.tools.debateStageOpening}
              </button>
              <button
                type="button"
                onClick={() => setStage(120)}
                className="px-3 py-2 rounded-xl bg-white/15 text-white text-xs font-bold cursor-pointer"
              >
                {t.tools.debateStageRebuttal}
              </button>
              <button
                type="button"
                onClick={() => setStage(60)}
                className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  stageSec === 60 ? 'bg-[#FFFFFF] text-[#181A1F]' : 'bg-white/15 text-white'
                }`}
              >
                {t.tools.debateStageClosing}
              </button>
              <button
                type="button"
                onClick={() => setTimerOn((v) => !v)}
                className="px-4 py-2 rounded-xl bg-[#F5B21B] text-[#181A1F] text-xs font-bold cursor-pointer"
              >
                {timerOn ? t.timer.pause : t.timer.start}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#EFEDE6] p-5 space-y-3">
              <span className="inline-block px-3 py-1 rounded-lg bg-[#17A673] text-white text-xs font-bold">
                {t.tools.debateSideA}
              </span>
              <div className="space-y-2 min-h-[120px]">
                {argsA.map((a, i) => (
                  <div key={i} className="rounded-xl bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#181A1F]">
                    {a}
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={draftA}
                  onChange={(e) => setDraftA(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && draftA.trim()) {
                      e.preventDefault();
                      setArgsA((p) => [...p, draftA.trim()]);
                      setDraftA('');
                    }
                  }}
                  placeholder={t.tools.debateAddArg}
                  className="field-input bg-[#FFFFFF] text-xs py-2.5"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!draftA.trim()) return;
                    setArgsA((p) => [...p, draftA.trim()]);
                    setDraftA('');
                  }}
                  className="btn-primary text-xs px-3"
                >
                  +
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#EFEDE6] p-5 space-y-3">
              <span className="inline-block px-3 py-1 rounded-lg bg-[#E8453C] text-white text-xs font-bold">
                {t.tools.debateSideB}
              </span>
              <div className="space-y-2 min-h-[120px]">
                {argsB.map((b, i) => (
                  <div key={i} className="rounded-xl bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#181A1F]">
                    {b}
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={draftB}
                  onChange={(e) => setDraftB(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && draftB.trim()) {
                      e.preventDefault();
                      setArgsB((p) => [...p, draftB.trim()]);
                      setDraftB('');
                    }
                  }}
                  placeholder={t.tools.debateAddArg}
                  className="field-input bg-[#FFFFFF] text-xs py-2.5"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!draftB.trim()) return;
                    setArgsB((p) => [...p, draftB.trim()]);
                    setDraftB('');
                  }}
                  className="btn-primary text-xs px-3"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {currentStmt && (
            <div className="rounded-3xl bg-[#EFEDE6] p-6 sm:p-8 space-y-5 text-center">
              <div className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#767D8A]">
                {(blitzIdx % statements.length) + 1} / {statements.length}
              </div>

              <h3 className="font-academic text-2xl sm:text-3xl font-bold text-[#181A1F] leading-snug max-w-3xl mx-auto">
                {currentStmt.text}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
                <div
                  className="rounded-2xl py-5 px-6 font-bold text-lg text-white transition-opacity"
                  style={{
                    backgroundColor: '#17A673',
                    opacity: revealed && !currentStmt.answer ? 0.28 : 1,
                  }}
                >
                  {t.tools.blitzTrue}
                </div>
                <div
                  className="rounded-2xl py-5 px-6 font-bold text-lg text-white transition-opacity"
                  style={{
                    backgroundColor: '#E8453C',
                    opacity: revealed && currentStmt.answer ? 0.28 : 1,
                  }}
                >
                  {t.tools.blitzFalse}
                </div>
              </div>

              {revealed && currentStmt.note && (
                <div className="anim-pop max-w-2xl mx-auto rounded-2xl bg-[#FFFFFF] p-4 text-sm text-[#181A1F] leading-relaxed">
                  {currentStmt.note}
                </div>
              )}

              <div className="flex justify-center gap-3 pt-1">
                {!revealed ? (
                  <button
                    type="button"
                    onClick={() => {
                      setRevealed(true);
                      playSuccessChime();
                    }}
                    className="btn-primary px-6 py-3"
                  >
                    {t.tools.blitzReveal}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setBlitzIdx((i) => (i + 1) % statements.length);
                      setRevealed(false);
                    }}
                    className="btn-primary px-6 py-3"
                  >
                    {t.tools.blitzNext}
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="rounded-2xl bg-[#EFEDE6] p-5 space-y-2">
            <label className="block font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A]">
              {t.tools.blitzItemsLabel}
            </label>
            <textarea
              rows={5}
              value={rawBlitz}
              onChange={(e) => setRawBlitz(e.target.value)}
              className="field-input bg-[#FFFFFF] font-mono-tabular text-xs leading-relaxed"
            />
          </div>
        </div>
      )}
    </div>
  );
};
