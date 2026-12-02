import React, { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import type { PedagogicalMethod } from '../types/method';
import { playSuccessChime } from '../lib/sound';

interface TeamBuilderToolProps {
  method: PedagogicalMethod;
}

const TEAM_COLORS = ['#2E5BFF', '#17A673', '#E8453C', '#D98D0B', '#7C4DFF', '#0E9AA7', '#1D3557', '#C94A76'];

interface TeamGroup {
  index: number;
  members: Array<{ name: string; role?: string }>;
}

export const TeamBuilderTool: React.FC<TeamBuilderToolProps> = ({ method }) => {
  const { t, pickList } = useI18n();
  const sampleNames = pickList(method.sampleItems).join('\n');

  const [rawNames, setRawNames] = useState(sampleNames);
  const [teamCount, setTeamCount] = useState(4);
  const [assignRoles, setAssignRoles] = useState(true);
  const [groups, setGroups] = useState<TeamGroup[]>([]);

  const generateTeams = (namesText: string, count: number, withRoles: boolean, chime: boolean) => {
    const clean = namesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const shuffled = [...clean];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const safeCount = Math.max(2, Math.min(8, count));
    const buckets: TeamGroup[] = Array.from({ length: safeCount }, (_, i) => ({
      index: i + 1,
      members: [],
    }));
    shuffled.forEach((name, idx) => {
      const bucket = buckets[idx % safeCount];
      const role = withRoles ? t.tools.teamRoles[bucket.members.length % t.tools.teamRoles.length] : undefined;
      bucket.members.push({ name, role });
    });
    setGroups(buckets);
    if (chime) playSuccessChime();
  };

  useEffect(() => {
    setRawNames(sampleNames);
    generateTeams(sampleNames, 4, true, false);
  }, [method.id, sampleNames]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-4 rounded-3xl bg-[#EFEDE6] p-5 sm:p-6 space-y-4">
        <div>
          <label className="block font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A] mb-1.5">
            {t.tools.teamNamesLabel}
          </label>
          <textarea
            rows={10}
            value={rawNames}
            onChange={(e) => setRawNames(e.target.value)}
            className="field-input bg-[#FFFFFF] font-mono-tabular text-xs leading-relaxed resize-y"
          />
        </div>

        <div>
          <label className="block font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-[#767D8A] mb-1.5">
            {t.tools.teamCountLabel}: <strong className="text-[#181A1F]">{teamCount}</strong>
          </label>
          <div className="grid grid-cols-7 gap-1.5">
            {[2, 3, 4, 5, 6, 7, 8].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setTeamCount(n)}
                className={`py-2 rounded-lg font-mono-tabular text-xs font-bold cursor-pointer ${
                  teamCount === n
                    ? 'bg-[#1D3557] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#4E5563] hover:text-[#181A1F]'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center gap-3 rounded-xl bg-[#FFFFFF] px-4 py-3 text-xs font-semibold text-[#181A1F] cursor-pointer">
          <input
            type="checkbox"
            checked={assignRoles}
            onChange={(e) => setAssignRoles(e.target.checked)}
            className="w-4 h-4 accent-[#1D3557]"
          />
          <span>{t.tools.teamAssignRoles}</span>
        </label>

        <button
          type="button"
          onClick={() => generateTeams(rawNames, teamCount, assignRoles, true)}
          className="btn-primary w-full py-3"
        >
          {t.tools.teamGenerate}
        </button>
      </div>

      <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {groups.map((grp, idx) => (
          <div key={grp.index} className="anim-pop rounded-2xl bg-[#EFEDE6] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span
                className="px-3 py-1 rounded-lg text-xs font-bold text-white"
                style={{ backgroundColor: TEAM_COLORS[idx % TEAM_COLORS.length] }}
              >
                {t.tools.teamGroupPrefix} #{grp.index}
              </span>
              <span className="font-mono-tabular text-xs font-bold text-[#767D8A]">
                {grp.members.length}
              </span>
            </div>

            <div className="space-y-2">
              {grp.members.map((m, mIdx) => (
                <div
                  key={`${m.name}-${mIdx}`}
                  className="rounded-xl bg-[#FFFFFF] px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <span className="text-sm font-bold text-[#181A1F]">{m.name}</span>
                  {m.role && (
                    <span className="px-2 py-0.5 rounded-md bg-[#E7EEF6] text-[#1D3557] text-[11px] font-semibold">
                      {m.role}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
