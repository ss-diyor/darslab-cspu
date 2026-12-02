import React, { useMemo, useState } from 'react';
import { useI18n } from '../i18n';
import type { LocalizedText, PedagogicalMethod, ToolEngineType } from '../types/method';
import { MethodIcon } from './MethodIcon';

interface ToolsHubViewProps {
  methods: PedagogicalMethod[];
  onLaunchTool: (method: PedagogicalMethod) => void;
  onSelectMethod: (method: PedagogicalMethod) => void;
  onOpenPrint: (method: PedagogicalMethod) => void;
}

type ToolGroupKey = 'all' | 'organizers' | 'games' | 'thinking';

const GROUP_LABELS: Record<ToolGroupKey, LocalizedText> = {
  all: { uz: 'Barcha vositalar', ru: 'Все инструменты', en: 'All tools' },
  organizers: { uz: 'Grafik organayzerlar', ru: 'Графические органайзеры', en: 'Visual organizers' },
  games: { uz: 'Oʻyin va tasodifiy tanlov', ru: 'Игры и рандомайзеры', en: 'Games and randomizers' },
  thinking: { uz: 'Tahlil, debat va refleksiya', ru: 'Анализ, дебаты и рефлексия', en: 'Thinking and debate' },
};

function getToolGroup(engine: ToolEngineType): Exclude<ToolGroupKey, 'all'> {
  if (
    engine === 'board_bbb' ||
    engine === 'board_cluster' ||
    engine === 'board_fishbone' ||
    engine === 'board_tchart' ||
    engine === 'board_venn'
  ) {
    return 'organizers';
  }
  if (
    engine === 'wheel_spinner' ||
    engine === 'team_builder' ||
    engine === 'matching_cards' ||
    engine === 'bingo_game'
  ) {
    return 'games';
  }
  return 'thinking';
}

export const ToolsHubView: React.FC<ToolsHubViewProps> = ({
  methods,
  onLaunchTool,
  onSelectMethod,
  onOpenPrint,
}) => {
  const { t, pick } = useI18n();
  const [group, setGroup] = useState<ToolGroupKey>('all');

  const visibleMethods = useMemo(() => {
    if (group === 'all') return methods;
    return methods.filter((m) => getToolGroup(m.toolEngine) === group);
  }, [methods, group]);

  return (
    <div className="space-y-7">
      <section className="sheet rounded-3xl p-6 sm:p-9 space-y-5">
        <div className="space-y-2.5 max-w-3xl">
          <span className="inline-block px-3 py-1 rounded-full bg-[#E4F4ED] text-[#146C4D] font-mono-tabular text-[11px] font-bold uppercase tracking-wider">
            {t.app.navTools} · {methods.length}
          </span>
          <h1 className="font-academic text-3xl sm:text-4xl font-bold text-[#181A1F] leading-tight">
            {t.tools.hubTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#4E5563] leading-relaxed">{t.tools.hubLead}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {(['all', 'organizers', 'games', 'thinking'] as ToolGroupKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setGroup(key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                group === key
                  ? 'bg-[#1D3557] text-[#FFFFFF]'
                  : 'bg-[#EFEDE6] text-[#4E5563] hover:text-[#181A1F]'
              }`}
            >
              {pick(GROUP_LABELS[key])}
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleMethods.map((method) => (
          <article
            key={method.id}
            className="anim-pop sheet rounded-2xl p-6 flex flex-col justify-between gap-5 transition-transform hover:-translate-y-1"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div
                  className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shrink-0"
                  style={{ backgroundColor: method.accentColor }}
                >
                  <MethodIcon engine={method.toolEngine} className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-lg bg-[#EFEDE6] text-[#181A1F] font-mono-tabular text-[11px] font-bold">
                    {method.code}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#E7EEF6] text-[#1D3557] text-[11px] font-semibold">
                    {pick(GROUP_LABELS[getToolGroup(method.toolEngine)])}
                  </span>
                </div>
              </div>

              <div>
                <h2 className="font-academic text-xl font-bold text-[#181A1F] leading-snug">
                  {pick(method.title)}
                </h2>
                <p className="text-xs font-semibold text-[#1D3557] mt-1">{pick(method.subtitle)}</p>
              </div>

              <div className="rounded-xl bg-[#F2F0EA] px-3.5 py-2.5 space-y-1">
                <div className="font-mono-tabular text-[10px] font-bold uppercase tracking-wider text-[#767D8A]">
                  {t.detail.sampleHeading}
                </div>
                <div className="text-xs font-medium text-[#181A1F] leading-snug">
                  {pick(method.sampleTopic)}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onLaunchTool(method)}
                className="btn-primary w-full text-xs py-2.5"
              >
                {t.app.launchOnline}
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onSelectMethod(method)}
                  className="btn-secondary text-xs py-2"
                >
                  {t.app.openGuide}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPrint(method)}
                  className="btn-secondary text-xs py-2"
                >
                  {t.app.offlineKit}
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
