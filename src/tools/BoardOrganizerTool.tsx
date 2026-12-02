import React, { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import type { PedagogicalMethod } from '../types/method';

interface BoardOrganizerToolProps {
  method: PedagogicalMethod;
  topic: string;
  onTopicChange: (next: string) => void;
}

interface FishRib {
  cause: string;
  fact: string;
}

const BRANCH_COLORS = ['#2E5BFF', '#17A673', '#E8453C', '#D98D0B', '#7C4DFF', '#0E9AA7'];

export const BoardOrganizerTool: React.FC<BoardOrganizerToolProps> = ({
  method,
  topic,
  onTopicChange,
}) => {
  const { t, pickList } = useI18n();
  const sampleItems = pickList(method.sampleItems);

  // Multi-column notes for BBB (3), T-Chart (2), Venn (3)
  const [cols, setCols] = useState<string[][]>([[], [], []]);
  const [inputs, setInputs] = useState<string[]>(['', '', '']);
  const [vennA, setVennA] = useState(t.tools.vennLabelA);
  const [vennB, setVennB] = useState(t.tools.vennLabelB);

  // Cluster nodes
  const [branches, setBranches] = useState<string[]>([]);
  const [branchDraft, setBranchDraft] = useState('');

  // Fishbone ribs + tail
  const [ribs, setRibs] = useState<FishRib[]>([]);
  const [tail, setTail] = useState('');

  useEffect(() => {
    if (method.toolEngine === 'board_bbb') {
      const c0: string[] = [];
      const c1: string[] = [];
      const c2: string[] = [];
      sampleItems.forEach((raw) => {
        const [k, ...rest] = raw.split('|');
        const txt = rest.join('|').trim() || raw;
        if (k === 'W') c1.push(txt);
        else if (k === 'L') c2.push(txt);
        else c0.push(txt);
      });
      setCols([c0, c1, c2]);
    } else if (method.toolEngine === 'board_tchart') {
      const c0: string[] = [];
      const c1: string[] = [];
      sampleItems.forEach((raw) => {
        const [k, ...rest] = raw.split('|');
        const txt = rest.join('|').trim() || raw;
        if (k === 'B') c1.push(txt);
        else c0.push(txt);
      });
      setCols([c0, c1, []]);
    } else if (method.toolEngine === 'board_venn') {
      const c0: string[] = [];
      const c1: string[] = [];
      const c2: string[] = [];
      sampleItems.forEach((raw) => {
        const [k, ...rest] = raw.split('|');
        const txt = rest.join('|').trim() || raw;
        if (k === 'M') c1.push(txt);
        else if (k === 'R') c2.push(txt);
        else c0.push(txt);
      });
      setCols([c0, c1, c2]);
      const parts = topic.split(/vs\.?/i);
      if (parts.length >= 2) {
        setVennA(parts[0].trim());
        setVennB(parts[1].trim());
      } else {
        setVennA(t.tools.vennLabelA);
        setVennB(t.tools.vennLabelB);
      }
    } else if (method.toolEngine === 'board_cluster') {
      setBranches(sampleItems.slice(0, 8));
    } else if (method.toolEngine === 'board_fishbone') {
      const parsedRibs: FishRib[] = [];
      let parsedTail = '';
      sampleItems.forEach((raw) => {
        const [k, ...rest] = raw.split('|');
        const val = rest.join('|').trim();
        if (k === 'XULOSA') parsedTail = val;
        else parsedRibs.push({ cause: k.trim(), fact: val });
      });
      while (parsedRibs.length < 4) parsedRibs.push({ cause: '', fact: '' });
      setRibs(parsedRibs.slice(0, 4));
      setTail(parsedTail);
    }
    setInputs(['', '', '']);
    setBranchDraft('');
  }, [method.id, method.toolEngine, sampleItems.join('||')]);

  const addColCard = (colIdx: number) => {
    const val = inputs[colIdx].trim();
    if (!val) return;
    setCols((prev) => prev.map((c, i) => (i === colIdx ? [...c, val] : c)));
    setInputs((prev) => prev.map((v, i) => (i === colIdx ? '' : v)));
  };

  const removeColCard = (colIdx: number, cardIdx: number) => {
    setCols((prev) =>
      prev.map((c, i) => (i === colIdx ? c.filter((_, j) => j !== cardIdx) : c))
    );
  };

  // 1. CLUSTER ENGINE
  if (method.toolEngine === 'board_cluster') {
    const count = Math.max(1, branches.length);
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6">
            <label className="block font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A] mb-1.5">
              {t.tools.clusterCenter}
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => onTopicChange(e.target.value)}
              className="field-input font-semibold"
            />
          </div>
          <div className="md:col-span-6">
            <label className="block font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A] mb-1.5">
              {t.tools.clusterAddBranch}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={branchDraft}
                onChange={(e) => setBranchDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && branchDraft.trim()) {
                    e.preventDefault();
                    setBranches((p) => [...p, branchDraft.trim()]);
                    setBranchDraft('');
                  }
                }}
                placeholder={t.tools.addCardPlaceholder}
                className="field-input"
              />
              <button
                type="button"
                onClick={() => {
                  if (!branchDraft.trim()) return;
                  setBranches((p) => [...p, branchDraft.trim()]);
                  setBranchDraft('');
                }}
                className="btn-primary shrink-0"
              >
                {t.app.add}
              </button>
            </div>
          </div>
        </div>

        {/* Visual Radial SVG Map */}
        <div className="rounded-3xl bg-[#EFEDE6] p-4 sm:p-6">
          <svg viewBox="0 0 800 430" className="w-full h-auto" role="img" aria-label={topic}>
            {branches.map((b, idx) => {
              const angle = (idx / count) * Math.PI * 2 - Math.PI / 2;
              const nx = 400 + Math.cos(angle) * 260;
              const ny = 215 + Math.sin(angle) * 145;
              const col = BRANCH_COLORS[idx % BRANCH_COLORS.length];
              return (
                <g key={`${b}-${idx}`}>
                  <line x1="400" y1="215" x2={nx} y2={ny} stroke={col} strokeWidth="3.5" opacity="0.65" />
                  <rect x={nx - 92} y={ny - 26} width="184" height="52" rx="14" fill={col} />
                  <text
                    x={nx}
                    y={ny + 5}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="13.5"
                    fontWeight="700"
                  >
                    {b.length > 22 ? `${b.slice(0, 21)}...` : b}
                  </text>
                </g>
              );
            })}
            <rect x="290" y="172" width="220" height="86" rx="22" fill="#1D3557" />
            <text
              x="400"
              y="220"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="16"
              fontWeight="700"
            >
              {topic.length > 24 ? `${topic.slice(0, 23)}...` : topic}
            </text>
          </svg>
        </div>

        <div className="flex flex-wrap gap-2">
          {branches.map((b, idx) => (
            <span
              key={`${b}-${idx}`}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold text-white"
              style={{ backgroundColor: BRANCH_COLORS[idx % BRANCH_COLORS.length] }}
            >
              <span>{b}</span>
              <button
                type="button"
                aria-label={t.app.delete}
                onClick={() => setBranches((prev) => prev.filter((_, i) => i !== idx))}
                className="w-4 h-4 rounded-full bg-black/20 text-white text-[10px] flex items-center justify-center cursor-pointer"
              >
                x
              </button>
            </span>
          ))}
        </div>
      </div>
    );
  }

  // 2. FISHBONE ENGINE
  if (method.toolEngine === 'board_fishbone') {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A] mb-1.5">
              {t.tools.fishHead}
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => onTopicChange(e.target.value)}
              className="field-input font-semibold"
            />
          </div>
          <div>
            <label className="block font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A] mb-1.5">
              {t.tools.fishTail}
            </label>
            <input
              type="text"
              value={tail}
              onChange={(e) => setTail(e.target.value)}
              className="field-input font-semibold"
            />
          </div>
        </div>

        {/* Visual Fishbone Diagram */}
        <div className="rounded-3xl bg-[#EFEDE6] p-4 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {ribs.map((rib, idx) => (
              <div key={`cause-${idx}`} className="rounded-2xl bg-[#FFFFFF] p-4 space-y-2">
                <div className="font-mono-tabular text-[11px] font-bold uppercase text-[#E8453C]">
                  {t.tools.fishCause} #{idx + 1}
                </div>
                <input
                  type="text"
                  value={rib.cause}
                  onChange={(e) =>
                    setRibs((prev) =>
                      prev.map((r, i) => (i === idx ? { ...r, cause: e.target.value } : r))
                    )
                  }
                  placeholder={t.tools.fishCause}
                  className="field-input text-xs font-bold py-2"
                />
              </div>
            ))}
          </div>

          {/* Central Spine */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-4 rounded-2xl bg-[#146C4D] text-[#FFFFFF] p-4">
              <div className="font-mono-tabular text-[10px] uppercase tracking-widest opacity-80">
                {t.tools.fishTail}
              </div>
              <div className="text-sm font-bold mt-1">{tail || '...'}</div>
            </div>
            <div className="hidden md:block md:col-span-4 h-2.5 rounded-full bg-[#1D3557]" />
            <div className="md:col-span-4 rounded-2xl bg-[#1D3557] text-[#FFFFFF] p-4">
              <div className="font-mono-tabular text-[10px] uppercase tracking-widest opacity-80">
                {t.tools.fishHead}
              </div>
              <div className="font-academic text-base font-bold mt-1">{topic}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {ribs.map((rib, idx) => (
              <div key={`fact-${idx}`} className="rounded-2xl bg-[#FFFFFF] p-4 space-y-2">
                <div className="font-mono-tabular text-[11px] font-bold uppercase text-[#2E5BFF]">
                  {t.tools.fishFact} #{idx + 1}
                </div>
                <textarea
                  rows={2}
                  value={rib.fact}
                  onChange={(e) =>
                    setRibs((prev) =>
                      prev.map((r, i) => (i === idx ? { ...r, fact: e.target.value } : r))
                    )
                  }
                  placeholder={t.tools.fishFact}
                  className="field-input text-xs py-2 resize-none"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 3. MULTI-COLUMN BOARDS (BBB / T-CHART / VENN)
  const isTwoCol = method.toolEngine === 'board_tchart';
  const colDefs =
    method.toolEngine === 'board_bbb'
      ? [
          { title: t.tools.bbbCol1, color: '#2E5BFF' },
          { title: t.tools.bbbCol2, color: '#D98D0B' },
          { title: t.tools.bbbCol3, color: '#17A673' },
        ]
      : method.toolEngine === 'board_tchart'
        ? [
            { title: t.tools.tChartCol1, color: '#17A673' },
            { title: t.tools.tChartCol2, color: '#E8453C' },
          ]
        : [
            { title: vennA, color: '#2E5BFF' },
            { title: t.tools.vennBoth, color: '#7C4DFF' },
            { title: vennB, color: '#17A673' },
          ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className={method.toolEngine === 'board_venn' ? 'md:col-span-6' : 'md:col-span-12'}>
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
        {method.toolEngine === 'board_venn' && (
          <>
            <div className="md:col-span-3">
              <label className="block font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A] mb-1.5">
                {t.tools.vennLabelA}
              </label>
              <input
                type="text"
                value={vennA}
                onChange={(e) => setVennA(e.target.value)}
                className="field-input text-sm font-semibold"
              />
            </div>
            <div className="md:col-span-3">
              <label className="block font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A] mb-1.5">
                {t.tools.vennLabelB}
              </label>
              <input
                type="text"
                value={vennB}
                onChange={(e) => setVennB(e.target.value)}
                className="field-input text-sm font-semibold"
              />
            </div>
          </>
        )}
      </div>

      <div className={`grid grid-cols-1 ${isTwoCol ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-4`}>
        {colDefs.map((col, colIdx) => (
          <div key={colIdx} className="rounded-2xl bg-[#EFEDE6] p-4 flex flex-col justify-between gap-4 min-h-[320px]">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="px-3 py-1.5 rounded-lg text-xs font-bold text-white"
                  style={{ backgroundColor: col.color }}
                >
                  {col.title}
                </span>
                <span className="font-mono-tabular text-xs font-bold text-[#767D8A]">
                  {cols[colIdx].length}
                </span>
              </div>

              <div className="space-y-2">
                {cols[colIdx].map((card, cIdx) => (
                  <div
                    key={`${card}-${cIdx}`}
                    className="anim-pop rounded-xl bg-[#FFFFFF] px-3.5 py-3 flex items-start justify-between gap-2 text-sm text-[#181A1F] leading-snug"
                  >
                    <span>{card}</span>
                    <button
                      type="button"
                      aria-label={t.app.delete}
                      onClick={() => removeColCard(colIdx, cIdx)}
                      className="text-xs font-mono-tabular text-[#767D8A] hover:text-[#9F2722] px-1 cursor-pointer shrink-0"
                    >
                      x
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={inputs[colIdx]}
                onChange={(e) =>
                  setInputs((prev) => prev.map((v, i) => (i === colIdx ? e.target.value : v)))
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addColCard(colIdx);
                  }
                }}
                placeholder={t.tools.addCardPlaceholder}
                className="field-input bg-[#FFFFFF] text-xs py-2.5"
              />
              <button
                type="button"
                onClick={() => addColCard(colIdx)}
                className="btn-primary text-xs px-3 py-2 shrink-0"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
