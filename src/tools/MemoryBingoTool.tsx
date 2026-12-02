import React, { useEffect, useMemo, useState } from 'react';
import { useI18n } from '../i18n';
import type { PedagogicalMethod } from '../types/method';
import { playSuccessChime, playTickSound } from '../lib/sound';

interface MemoryBingoToolProps {
  method: PedagogicalMethod;
  onTermsChange?: (pairs: Array<{ term: string; def: string }>) => void;
  onPrintSheets?: () => void;
}

interface PairItem {
  term: string;
  def: string;
}

interface MemoryCard {
  uid: string;
  pairId: number;
  kind: 'term' | 'def';
  text: string;
  matched: boolean;
}

function parsePairs(raw: string): PairItem[] {
  return raw
    .split('\n')
    .map((line) => {
      const idx = line.indexOf('=');
      if (idx < 0) return { term: line.trim(), def: '' };
      return { term: line.slice(0, idx).trim(), def: line.slice(idx + 1).trim() };
    })
    .filter((p) => p.term.length > 0 && p.def.length > 0);
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function hasBingoLine(marked: boolean[], size: number): boolean {
  for (let r = 0; r < size; r++) {
    let ok = true;
    for (let c = 0; c < size; c++) if (!marked[r * size + c]) ok = false;
    if (ok) return true;
  }
  for (let c = 0; c < size; c++) {
    let ok = true;
    for (let r = 0; r < size; r++) if (!marked[r * size + c]) ok = false;
    if (ok) return true;
  }
  let d1 = true;
  let d2 = true;
  for (let i = 0; i < size; i++) {
    if (!marked[i * size + i]) d1 = false;
    if (!marked[i * size + (size - 1 - i)]) d2 = false;
  }
  return d1 || d2;
}

export const MemoryBingoTool: React.FC<MemoryBingoToolProps> = ({
  method,
  onTermsChange,
  onPrintSheets,
}) => {
  const { t, pickList } = useI18n();
  const sampleText = pickList(method.sampleItems).join('\n');

  const [rawText, setRawText] = useState(sampleText);
  const pairs = useMemo(() => parsePairs(rawText), [rawText]);

  // Matching + Flashcards state
  const [matchMode, setMatchMode] = useState<'game' | 'flash'>('game');
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [flashIdx, setFlashIdx] = useState(0);
  const [flashFlipped, setFlashFlipped] = useState(false);

  // BINGO state
  const [bingoSize, setBingoSize] = useState<3 | 4>(3);
  const [bingoBoard, setBingoBoard] = useState<PairItem[]>([]);
  const [bingoMarked, setBingoMarked] = useState<boolean[]>([]);
  const [bingoDeck, setBingoDeck] = useState<PairItem[]>([]);
  const [bingoCalledIdx, setBingoCalledIdx] = useState(-1);
  const [bingoWon, setBingoWon] = useState(false);

  const buildMemory = (list: PairItem[]) => {
    const slice = list.slice(0, 6);
    const deck: MemoryCard[] = [];
    slice.forEach((p, idx) => {
      deck.push({ uid: `t-${idx}`, pairId: idx, kind: 'term', text: p.term, matched: false });
      deck.push({ uid: `d-${idx}`, pairId: idx, kind: 'def', text: p.def, matched: false });
    });
    setCards(shuffle(deck));
    setFlipped([]);
    setMoves(0);
    setFlashIdx(0);
    setFlashFlipped(false);
  };

  const buildBingo = (list: PairItem[], size: 3 | 4) => {
    const needed = size * size;
    const pool = [...list];
    while (pool.length < needed && list.length > 0) {
      pool.push(list[pool.length % list.length]);
    }
    const chosen = shuffle(pool).slice(0, needed);
    setBingoBoard(chosen);
    setBingoMarked(Array(needed).fill(false));
    setBingoDeck(shuffle(chosen));
    setBingoCalledIdx(-1);
    setBingoWon(false);
  };

  useEffect(() => {
    setRawText(sampleText);
  }, [method.id, sampleText]);

  useEffect(() => {
    onTermsChange?.(pairs);
    if (method.toolEngine === 'matching_cards') buildMemory(pairs);
    if (method.toolEngine === 'bingo_game') buildBingo(pairs, bingoSize);
  }, [method.toolEngine, pairs, bingoSize]);

  // 1. MATCHING CARDS & FLASHCARDS
  if (method.toolEngine === 'matching_cards') {
    const matchedPairs = cards.filter((c) => c.matched).length / 2;
    const totalPairs = cards.length / 2;
    const allWon = totalPairs > 0 && matchedPairs === totalPairs;

    const handleCardClick = (idx: number) => {
      if (flipped.length >= 2) return;
      if (cards[idx].matched || flipped.includes(idx)) return;
      playTickSound(620);
      const nextFlip = [...flipped, idx];
      setFlipped(nextFlip);

      if (nextFlip.length === 2) {
        setMoves((m) => m + 1);
        const [a, b] = nextFlip;
        if (cards[a].pairId === cards[b].pairId && cards[a].kind !== cards[b].kind) {
          playSuccessChime();
          setCards((prev) =>
            prev.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c))
          );
          setFlipped([]);
        } else {
          window.setTimeout(() => setFlipped([]), 850);
        }
      }
    };

    const currentFlash = pairs[flashIdx % Math.max(1, pairs.length)];

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex bg-[#EFEDE6] p-1 rounded-xl gap-1">
            <button
              type="button"
              onClick={() => setMatchMode('game')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                matchMode === 'game' ? 'bg-[#FFFFFF] text-[#181A1F]' : 'text-[#4E5563]'
              }`}
            >
              {t.tools.matchModeGame}
            </button>
            <button
              type="button"
              onClick={() => {
                setMatchMode('flash');
                setFlashFlipped(false);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                matchMode === 'flash' ? 'bg-[#FFFFFF] text-[#181A1F]' : 'text-[#4E5563]'
              }`}
            >
              {t.tools.matchModeFlash}
            </button>
          </div>

          {matchMode === 'game' && (
            <div className="flex items-center gap-3 font-mono-tabular text-xs font-bold text-[#4E5563]">
              <span>
                {t.tools.matchFound}: {matchedPairs}/{totalPairs}
              </span>
              <span>
                {t.tools.matchMoves}: {moves}
              </span>
              <button
                type="button"
                onClick={() => buildMemory(pairs)}
                className="btn-secondary text-xs py-1.5 px-3"
              >
                {t.app.reset}
              </button>
            </div>
          )}
        </div>

        {matchMode === 'game' ? (
          <div className="space-y-4">
            {allWon && (
              <div className="anim-pop rounded-2xl bg-[#E4F4ED] text-[#146C4D] p-4 text-center font-bold text-sm">
                {t.tools.matchVictory}
              </div>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {cards.map((card, idx) => {
                const open = card.matched || flipped.includes(idx);
                return (
                  <button
                    key={card.uid}
                    type="button"
                    onClick={() => handleCardClick(idx)}
                    className="rounded-2xl p-4 min-h-[116px] flex flex-col items-center justify-center text-center cursor-pointer transition-all active:scale-95"
                    style={{
                      backgroundColor: card.matched
                        ? '#17A673'
                        : open
                          ? card.kind === 'term'
                            ? '#2E5BFF'
                            : '#1D3557'
                          : 'var(--bg-subtle)',
                      color: open || card.matched ? '#FFFFFF' : 'var(--ink-muted)',
                    }}
                  >
                    {open ? (
                      <span className={card.kind === 'term' ? 'font-academic text-base font-bold' : 'text-xs leading-snug'}>
                        {card.text}
                      </span>
                    ) : (
                      <span className="font-mono-tabular text-xl font-bold">{idx + 1}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          currentFlash && (
            <div className="max-w-xl mx-auto space-y-4">
              <button
                type="button"
                onClick={() => {
                  setFlashFlipped((f) => !f);
                  playTickSound(640);
                }}
                className="w-full rounded-3xl p-8 sm:p-12 min-h-[240px] flex flex-col items-center justify-center text-center gap-3 cursor-pointer transition-colors"
                style={{
                  backgroundColor: flashFlipped ? '#17A673' : '#1D3557',
                  color: '#FFFFFF',
                }}
              >
                <span className="font-mono-tabular text-[11px] uppercase tracking-widest opacity-75">
                  {flashIdx + 1} / {pairs.length}
                </span>
                <span className={flashFlipped ? 'text-lg sm:text-xl leading-relaxed font-medium' : 'font-academic text-3xl sm:text-4xl font-bold'}>
                  {flashFlipped ? currentFlash.def : currentFlash.term}
                </span>
                {!flashFlipped && (
                  <span className="text-xs opacity-75 pt-2">{t.tools.matchFlipHint}</span>
                )}
              </button>

              <div className="flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFlashIdx((i) => (i + 1) % pairs.length);
                    setFlashFlipped(false);
                  }}
                  className="btn-primary px-6 py-2.5"
                >
                  {t.tools.matchNextCard}
                </button>
              </div>
            </div>
          )
        )}

        <div className="rounded-2xl bg-[#EFEDE6] p-4 sm:p-5 space-y-2.5">
          <label className="block font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A]">
            {t.tools.matchPairsLabel}
          </label>
          <textarea
            rows={5}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            className="field-input bg-[#FFFFFF] font-mono-tabular text-xs leading-relaxed"
          />
        </div>
      </div>
    );
  }

  // 2. CLASSROOM BINGO ENGINE
  const currentClue = bingoCalledIdx >= 0 ? bingoDeck[bingoCalledIdx] : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex bg-[#EFEDE6] p-1 rounded-xl gap-1">
            {([3, 4] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setBingoSize(sz)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  bingoSize === sz ? 'bg-[#FFFFFF] text-[#181A1F]' : 'text-[#4E5563]'
                }`}
              >
                {sz === 3 ? t.tools.bingoSize3 : t.tools.bingoSize4}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => buildBingo(pairs, bingoSize)}
              className="btn-secondary text-xs py-2 px-3"
            >
              {t.tools.bingoNewCard}
            </button>
            {onPrintSheets && (
              <button
                type="button"
                onClick={onPrintSheets}
                className="btn-primary text-xs py-2 px-3.5"
              >
                {t.tools.bingoPrintSheets}
              </button>
            )}
          </div>
        </div>

        {/* Projector Clue Caller Banner */}
        <div className="rounded-2xl bg-[#1D3557] text-[#FFFFFF] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-white/75">
              {t.tools.bingoCurrentClue}
            </span>
            <span className="font-mono-tabular text-xs font-bold px-2.5 py-0.5 rounded-md bg-white/15">
              {t.tools.bingoCalledCount}: {Math.max(0, bingoCalledIdx + 1)} / {bingoDeck.length}
            </span>
          </div>

          <div className="font-academic text-lg sm:text-xl font-semibold min-h-[44px] leading-snug">
            {currentClue ? currentClue.def : '...'}
          </div>

          <button
            type="button"
            disabled={bingoCalledIdx + 1 >= bingoDeck.length}
            onClick={() => {
              setBingoCalledIdx((i) => Math.min(bingoDeck.length - 1, i + 1));
              playTickSound(700);
            }}
            className="px-4 py-2 rounded-xl bg-[#FFFFFF] text-[#181A1F] text-xs font-bold cursor-pointer disabled:opacity-40"
          >
            {t.tools.bingoDrawNext}
          </button>
        </div>

        {bingoWon && (
          <div className="anim-pop rounded-2xl bg-[#E4F4ED] text-[#146C4D] p-4 text-center font-bold text-sm">
            {t.tools.bingoWin}
          </div>
        )}

        {/* Interactive Clickable BINGO Grid */}
        <div
          className="grid gap-2.5"
          style={{ gridTemplateColumns: `repeat(${bingoSize}, minmax(0, 1fr))` }}
        >
          {bingoBoard.map((item, idx) => {
            const marked = bingoMarked[idx];
            return (
              <button
                key={`${item.term}-${idx}`}
                type="button"
                onClick={() => {
                  playTickSound(marked ? 440 : 660);
                  setBingoMarked((prev) => {
                    const next = prev.map((v, i) => (i === idx ? !v : v));
                    if (!bingoWon && hasBingoLine(next, bingoSize)) {
                      setBingoWon(true);
                      playSuccessChime();
                    }
                    return next;
                  });
                }}
                className="rounded-2xl p-3 sm:p-4 min-h-[84px] flex items-center justify-center text-center text-xs sm:text-sm font-bold cursor-pointer transition-all active:scale-95"
                style={{
                  backgroundColor: marked ? '#17A673' : 'var(--bg-subtle)',
                  color: marked ? '#FFFFFF' : 'var(--ink-primary)',
                }}
              >
                {item.term}
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-5 rounded-3xl bg-[#EFEDE6] p-5 space-y-3">
        <label className="block font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A]">
          {t.tools.bingoTermsLabel} ({pairs.length})
        </label>
        <textarea
          rows={12}
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          className="field-input bg-[#FFFFFF] font-mono-tabular text-xs leading-relaxed resize-y"
        />
      </div>
    </div>
  );
};
