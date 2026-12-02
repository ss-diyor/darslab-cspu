import React, { useMemo } from 'react';
import { useI18n } from '../i18n';
import type { PedagogicalMethod } from '../types/method';

interface OfflinePrintKitProps {
  method: PedagogicalMethod;
  customTopic?: string;
  customTerms?: Array<{ term: string; def: string }>;
  onClose: () => void;
}

function shuffleCopy<T>(arr: T[], seedOffset: number): T[] {
  const copy = [...arr];
  let seed = 1337 + seedOffset * 97;
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function downloadMethodMarkdown(
  method: PedagogicalMethod,
  pick: (x: { uz: string; ru: string; en: string }) => string,
  pickList: (x: { uz: string[]; ru: string[]; en: string[] }) => string[]
): void {
  const lines: string[] = [
    `# ${pick(method.title)} (${method.code})`,
    '',
    `> ${pick(method.subtitle)}`,
    '',
    `- **Duration:** ${method.durationMin}–${method.durationMax} min`,
    `- **Bloom:** ${pick(method.bloomLevel)}`,
    `- **Sample Topic:** ${pick(method.sampleTopic)}`,
    `- **License:** ${method.license} (DarsLab Open)`,
    '',
    '## Pedagogical Goal',
    pick(method.goal),
    '',
    '## Offline Materials',
    ...pickList(method.offlineMaterials).map((m) => `- ${m}`),
    '',
    '## Step-by-Step Classroom Scenario',
    ...method.steps.map(
      (s, idx) => `${idx + 1}. **${pick(s.title)} (${s.minutes} min):** ${pick(s.detail)}`
    ),
    '',
    '## Practical Teacher Tips',
    ...pickList(method.teacherTips).map((tip) => `- ${tip}`),
    '',
    '## Assessment Criteria',
    ...pickList(method.assessmentCriteria).map((c) => `- ${c}`),
    '',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `darslab-${method.id}.md`;
  a.click();
  URL.revokeObjectURL(url);
}

export const OfflinePrintKit: React.FC<OfflinePrintKitProps> = ({
  method,
  customTopic,
  customTerms,
  onClose,
}) => {
  const { t, pick, pickList } = useI18n();
  const topicText = customTopic?.trim() || pick(method.sampleTopic);
  const rawItems = pickList(method.sampleItems);

  const parsedPairs = useMemo(() => {
    if (customTerms && customTerms.length > 0) return customTerms;
    return rawItems
      .map((line) => {
        const parts = line.split('=');
        return {
          term: (parts[0] ?? '').trim(),
          def: (parts.slice(1).join('=') || '').trim(),
        };
      })
      .filter((x) => x.term.length > 0);
  }, [customTerms, rawItems]);

  const bingoSheets = useMemo(() => {
    if (method.toolEngine !== 'bingo_game') return [];
    const pool = parsedPairs.map((p) => p.term);
    while (pool.length < 9) pool.push(`#${pool.length + 1}`);
    return Array.from({ length: 6 }, (_, sheetIdx) => shuffleCopy(pool, sheetIdx + 1).slice(0, 9));
  }, [method.toolEngine, parsedPairs]);

  return (
    <div className="space-y-5">
      {/* Screen-only Action Bar */}
      <div className="no-print sheet rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#1D3557]">
            {t.print.sheetHeader}
          </div>
          <div className="font-academic text-lg sm:text-xl font-bold text-[#181A1F] mt-0.5">
            {pick(method.title)}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => downloadMethodMarkdown(method, pick, pickList)}
            className="btn-secondary text-xs py-2 px-3.5"
          >
            {t.app.downloadMd}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-primary text-xs py-2 px-4"
          >
            {t.print.printNow}
          </button>
          <button type="button" onClick={onClose} className="btn-ghost text-xs py-2 px-3">
            {t.print.closePreview}
          </button>
        </div>
      </div>

      {/* PAGE 1: ONE-PAGE TEACHER GUIDE (A4 CLEAN) */}
      <article className="print-sheet sheet rounded-2xl p-7 sm:p-10 space-y-6 bg-[#FFFFFF] text-[#181A1F]">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 bg-[#F6F5F0] rounded-xl p-5">
          <div>
            <div className="font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#1D3557]">
              {t.print.teacherSheetTitle}
            </div>
            <h1 className="font-academic text-3xl font-bold text-[#181A1F] mt-1">
              {pick(method.title)}
            </h1>
            <p className="text-sm text-[#4E5563] mt-1">{pick(method.subtitle)}</p>
          </div>
          <div className="font-mono-tabular text-xs text-right space-y-1 text-[#4E5563]">
            <div className="font-bold text-[#181A1F]">{method.code} · DarsLab Open</div>
            <div>
              {method.durationMin}–{method.durationMax} {t.app.minutesShort}
            </div>
            <div>{pick(method.bloomLevel)}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#F6F5F0] p-4 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#1D3557]">
              {t.detail.goalHeading}
            </div>
            <p className="text-sm text-[#181A1F] leading-relaxed">{pick(method.goal)}</p>
          </div>
          <div className="rounded-xl bg-[#F6F5F0] p-4 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#1D3557]">
              {t.detail.materialsHeading}
            </div>
            <ul className="text-sm text-[#181A1F] space-y-1 list-disc pl-5">
              {pickList(method.offlineMaterials).map((mat) => (
                <li key={mat}>{mat}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="font-academic text-xl font-bold text-[#181A1F]">
            {t.detail.stepsHeading}
          </h2>
          <div className="space-y-2.5">
            {method.steps.map((s, idx) => (
              <div
                key={idx}
                className="print-avoid-break rounded-xl bg-[#F6F5F0] p-4 flex items-start gap-3.5"
              >
                <span className="w-7 h-7 rounded-lg bg-[#1D3557] text-[#FFFFFF] font-mono-tabular text-xs font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-sm text-[#181A1F]">{pick(s.title)}</span>
                    <span className="font-mono-tabular text-xs text-[#4E5563]">
                      {s.minutes} {t.app.minutesShort}
                    </span>
                  </div>
                  <p className="text-sm text-[#4E5563] mt-1 leading-relaxed">{pick(s.detail)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#F6F5F0] p-4 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#1D3557]">
              {t.detail.tipsHeading}
            </div>
            <ul className="text-sm text-[#181A1F] space-y-1 list-disc pl-5">
              {pickList(method.teacherTips).map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-[#F6F5F0] p-4 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#1D3557]">
              {t.detail.assessHeading}
            </div>
            <ul className="text-sm text-[#181A1F] space-y-1 list-disc pl-5">
              {pickList(method.assessmentCriteria).map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {/* PAGE 2+: PRINTABLE STUDENT / GROUP A4 WORKSHEET */}
      <article className="print-sheet print-break-before sheet rounded-2xl p-7 sm:p-10 space-y-6 bg-[#FFFFFF] text-[#181A1F]">
        <div className="space-y-2 pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#1D3557]">
            <span>{t.print.studentSheetTitle}</span>
            <span>{method.code} · DarsLab Open</span>
          </div>
          <div className="text-xs font-mono-tabular text-[#4E5563] pt-1">
            {t.print.studentNameLine}
          </div>
          <div className="rounded-xl bg-[#F6F5F0] px-4 py-3 text-sm font-semibold text-[#181A1F]">
            <span className="text-[#767D8A] mr-2">{t.print.topicLine}</span>
            {topicText}
          </div>
        </div>

        {/* Method-specific A4 Printable Graphic Template */}
        {method.toolEngine === 'board_bbb' && (
          <div className="grid grid-cols-3 gap-3">
            {[t.tools.bbbCol1, t.tools.bbbCol2, t.tools.bbbCol3].map((col) => (
              <div key={col} className="rounded-xl bg-[#F6F5F0] p-4 min-h-[420px] space-y-4">
                <div className="font-bold text-xs uppercase tracking-wider text-[#1D3557]">{col}</div>
                {Array.from({ length: 7 }, (_, i) => (
                  <div key={i} className="h-9 rounded bg-[#FFFFFF]" />
                ))}
              </div>
            ))}
          </div>
        )}

        {method.toolEngine === 'board_tchart' && (
          <div className="grid grid-cols-2 gap-4">
            {[t.tools.tChartCol1, t.tools.tChartCol2].map((col) => (
              <div key={col} className="rounded-xl bg-[#F6F5F0] p-5 min-h-[420px] space-y-4">
                <div className="font-bold text-xs uppercase tracking-wider text-[#1D3557]">{col}</div>
                {Array.from({ length: 8 }, (_, i) => (
                  <div key={i} className="h-9 rounded bg-[#FFFFFF]" />
                ))}
              </div>
            ))}
          </div>
        )}

        {method.toolEngine === 'board_cluster' && (
          <div className="rounded-2xl bg-[#F6F5F0] p-4">
            <svg viewBox="0 0 720 440" className="w-full h-auto" aria-hidden="true">
              <line x1="360" y1="220" x2="150" y2="90" stroke="#1D3557" strokeWidth="3" />
              <line x1="360" y1="220" x2="570" y2="90" stroke="#1D3557" strokeWidth="3" />
              <line x1="360" y1="220" x2="115" y2="220" stroke="#1D3557" strokeWidth="3" />
              <line x1="360" y1="220" x2="605" y2="220" stroke="#1D3557" strokeWidth="3" />
              <line x1="360" y1="220" x2="150" y2="350" stroke="#1D3557" strokeWidth="3" />
              <line x1="360" y1="220" x2="570" y2="350" stroke="#1D3557" strokeWidth="3" />
              {[
                [150, 90],
                [570, 90],
                [115, 220],
                [605, 220],
                [150, 350],
                [570, 350],
              ].map(([cx, cy], idx) => (
                <rect
                  key={idx}
                  x={cx - 90}
                  y={cy - 40}
                  width="180"
                  height="80"
                  rx="18"
                  fill="#FFFFFF"
                />
              ))}
              <rect x="255" y="170" width="210" height="100" rx="22" fill="#1D3557" />
              <text
                x="360"
                y="225"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="16"
                fontWeight="700"
              >
                {topicText.slice(0, 24)}
              </text>
            </svg>
          </div>
        )}

        {method.toolEngine === 'board_fishbone' && (
          <div className="rounded-2xl bg-[#F6F5F0] p-4">
            <svg viewBox="0 0 760 400" className="w-full h-auto" aria-hidden="true">
              <line x1="120" y1="200" x2="580" y2="200" stroke="#1D3557" strokeWidth="5" />
              <polygon points="580,145 735,200 580,255" fill="#1D3557" />
              <polygon points="120,200 45,145 45,255" fill="#4E5563" />
              {[200, 320, 440, 535].map((x, idx) => (
                <g key={idx}>
                  <line x1={x} y1="200" x2={x - 55} y2="70" stroke="#1D3557" strokeWidth="3" />
                  <rect x={x - 115} y="24" width="120" height="50" rx="10" fill="#FFFFFF" />
                  <line x1={x} y1="200" x2={x - 55} y2="330" stroke="#1D3557" strokeWidth="3" />
                  <rect x={x - 115} y="326" width="120" height="50" rx="10" fill="#FFFFFF" />
                </g>
              ))}
              <text x="642" y="205" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                {t.tools.fishHead.slice(0, 14)}
              </text>
              <text x="80" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                {t.tools.fishTail.slice(0, 10)}
              </text>
            </svg>
          </div>
        )}

        {method.toolEngine === 'board_venn' && (
          <div className="rounded-2xl bg-[#F6F5F0] p-4">
            <svg viewBox="0 0 720 420" className="w-full h-auto" aria-hidden="true">
              <circle cx="255" cy="215" r="165" fill="#FFFFFF" fillOpacity="0.82" stroke="#2E5BFF" strokeWidth="3" />
              <circle cx="465" cy="215" r="165" fill="#FFFFFF" fillOpacity="0.82" stroke="#17A673" strokeWidth="3" />
              <text x="195" y="78" textAnchor="middle" fill="#1D3557" fontSize="15" fontWeight="700">
                {t.tools.vennLabelA}
              </text>
              <text x="360" y="78" textAnchor="middle" fill="#181A1F" fontSize="14" fontWeight="700">
                {t.tools.vennBoth}
              </text>
              <text x="525" y="78" textAnchor="middle" fill="#146C4D" fontSize="15" fontWeight="700">
                {t.tools.vennLabelB}
              </text>
            </svg>
          </div>
        )}

        {method.toolEngine === 'cinquain' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[1, 2].map((cardNo) => (
              <div key={cardNo} className="rounded-2xl bg-[#F6F5F0] p-5 space-y-3">
                <div className="font-mono-tabular text-xs font-bold text-[#1D3557]">
                  {t.tools.cinqPreview} #{cardNo}
                </div>
                {[
                  t.tools.cinqLine1,
                  t.tools.cinqLine2,
                  t.tools.cinqLine3,
                  t.tools.cinqLine4,
                  t.tools.cinqLine5,
                ].map((lbl) => (
                  <div key={lbl} className="space-y-1">
                    <div className="text-[11px] font-semibold text-[#4E5563]">{lbl}</div>
                    <div className="h-9 rounded-lg bg-[#FFFFFF]" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {method.toolEngine === 'six_hats' && (
          <div className="grid grid-cols-2 gap-3.5">
            {[
              { name: pickList(method.sampleItems)[0] ?? 'White', color: '#E5E2D9', ink: '#181A1F' },
              { name: pickList(method.sampleItems)[1] ?? 'Red', color: '#E8453C', ink: '#FFFFFF' },
              { name: pickList(method.sampleItems)[2] ?? 'Black', color: '#181A1F', ink: '#FFFFFF' },
              { name: pickList(method.sampleItems)[3] ?? 'Yellow', color: '#F5B21B', ink: '#181A1F' },
              { name: pickList(method.sampleItems)[4] ?? 'Green', color: '#17A673', ink: '#FFFFFF' },
              { name: pickList(method.sampleItems)[5] ?? 'Blue', color: '#2E5BFF', ink: '#FFFFFF' },
            ].map((hat) => (
              <div key={hat.name} className="print-avoid-break rounded-xl bg-[#F6F5F0] p-4 space-y-3">
                <div
                  className="inline-block px-3 py-1 rounded-lg text-xs font-bold"
                  style={{ backgroundColor: hat.color, color: hat.ink }}
                >
                  {hat.name}
                </div>
                <div className="h-20 rounded-lg bg-[#FFFFFF]" />
              </div>
            ))}
          </div>
        )}

        {method.toolEngine === 'team_builder' && (
          <div className="grid grid-cols-2 gap-4">
            {t.tools.teamRoles.map((role, idx) => (
              <div key={role} className="print-avoid-break rounded-xl bg-[#F6F5F0] p-5 space-y-3">
                <div className="font-mono-tabular text-xs font-bold uppercase text-[#1D3557]">
                  0{idx + 1} · {role}
                </div>
                <div className="h-24 rounded-lg bg-[#FFFFFF]" />
              </div>
            ))}
          </div>
        )}

        {method.toolEngine === 'matching_cards' && (
          <div className="grid grid-cols-2 gap-3">
            {parsedPairs.slice(0, 8).map((pair, idx) => (
              <React.Fragment key={idx}>
                <div className="print-avoid-break rounded-xl bg-[#E7EEF6] p-4 font-bold text-sm text-[#1D3557]">
                  {pair.term}
                </div>
                <div className="print-avoid-break rounded-xl bg-[#F6F5F0] p-4 text-xs text-[#181A1F] leading-relaxed">
                  {pair.def || '________________________________'}
                </div>
              </React.Fragment>
            ))}
          </div>
        )}

        {method.toolEngine === 'bingo_game' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {bingoSheets.map((cells, sheetIdx) => (
              <div key={sheetIdx} className="print-avoid-break rounded-2xl bg-[#F6F5F0] p-4 space-y-2.5">
                <div className="flex items-center justify-between font-mono-tabular text-xs font-bold text-[#1D3557]">
                  <span>BINGO #{sheetIdx + 1}</span>
                  <span>DarsLab Open</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {cells.map((term, cIdx) => (
                    <div
                      key={cIdx}
                      className="rounded-lg bg-[#FFFFFF] p-2.5 min-h-[62px] flex items-center justify-center text-center text-xs font-bold text-[#181A1F]"
                    >
                      {term}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {(method.toolEngine === 'wheel_spinner' || method.toolEngine === 'debate_blitz') && (
          <div className="grid grid-cols-2 gap-3">
            {rawItems.slice(0, 8).map((line, idx) => (
              <div key={idx} className="print-avoid-break rounded-xl bg-[#F6F5F0] p-4 space-y-2">
                <div className="font-mono-tabular text-[11px] font-bold text-[#1D3557]">
                  #{idx + 1}
                </div>
                <div className="text-sm font-semibold text-[#181A1F]">{line.split('|')[0].trim()}</div>
                <div className="h-12 rounded-lg bg-[#FFFFFF]" />
              </div>
            ))}
          </div>
        )}

        <div className="font-mono-tabular text-[11px] text-[#767D8A] pt-2">
          {t.print.cutLineHint} · {method.license}
        </div>
      </article>
    </div>
  );
};
