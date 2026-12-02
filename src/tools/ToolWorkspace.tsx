import React, { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import type { PedagogicalMethod } from '../types/method';
import { ClassroomTimer } from '../components/ClassroomTimer';
import { MethodIcon } from '../components/MethodIcon';
import { BoardOrganizerTool } from './BoardOrganizerTool';
import { WheelSpinnerTool } from './WheelSpinnerTool';
import { TeamBuilderTool } from './TeamBuilderTool';
import { ThinkingHatsCinquainTool } from './ThinkingHatsCinquainTool';
import { MemoryBingoTool } from './MemoryBingoTool';
import { DebateBlitzTool } from './DebateBlitzTool';

interface ToolWorkspaceProps {
  method: PedagogicalMethod;
  onBack: () => void;
  onOpenPrint: (customTopic: string, customTerms?: Array<{ term: string; def: string }>) => void;
}

export const ToolWorkspace: React.FC<ToolWorkspaceProps> = ({
  method,
  onBack,
  onOpenPrint,
}) => {
  const { t, pick } = useI18n();
  const [topic, setTopic] = useState(() => pick(method.sampleTopic));
  const [customTerms, setCustomTerms] = useState<Array<{ term: string; def: string }> | undefined>(
    undefined
  );
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setTopic(pick(method.sampleTopic));
    setCustomTerms(undefined);
  }, [method.id, pick, method.sampleTopic]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const isBoard =
    method.toolEngine === 'board_bbb' ||
    method.toolEngine === 'board_cluster' ||
    method.toolEngine === 'board_fishbone' ||
    method.toolEngine === 'board_tchart' ||
    method.toolEngine === 'board_venn';

  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div className="sheet rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <button type="button" onClick={onBack} className="btn-secondary text-xs py-2 px-3 shrink-0">
            {t.app.back}
          </button>
          <div
            className="w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0"
            style={{ backgroundColor: method.accentColor }}
          >
            <MethodIcon engine={method.toolEngine} className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="font-academic text-lg sm:text-xl font-bold text-[#181A1F] truncate">
              {pick(method.title)}
            </h1>
            <div className="text-xs text-[#767D8A] truncate">{pick(method.subtitle)}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenPrint(topic, customTerms)}
            className="btn-secondary text-xs py-2 px-3.5"
          >
            {t.app.printA4}
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="btn-primary text-xs py-2 px-3.5"
          >
            {isFullscreen ? t.app.exitFullscreen : t.app.fullscreen}
          </button>
        </div>
      </div>

      {/* Shared Classroom Countdown Timer */}
      <ClassroomTimer defaultSeconds={Math.min(600, method.durationMin * 60)} compact />

      {/* Active Interactive Engine Stage */}
      <section className="sheet rounded-3xl p-5 sm:p-8">
        {isBoard && (
          <BoardOrganizerTool method={method} topic={topic} onTopicChange={setTopic} />
        )}
        {method.toolEngine === 'wheel_spinner' && <WheelSpinnerTool method={method} />}
        {method.toolEngine === 'team_builder' && <TeamBuilderTool method={method} />}
        {(method.toolEngine === 'six_hats' || method.toolEngine === 'cinquain') && (
          <ThinkingHatsCinquainTool method={method} topic={topic} onTopicChange={setTopic} />
        )}
        {(method.toolEngine === 'matching_cards' || method.toolEngine === 'bingo_game') && (
          <MemoryBingoTool
            method={method}
            onTermsChange={setCustomTerms}
            onPrintSheets={() => onOpenPrint(topic, customTerms)}
          />
        )}
        {method.toolEngine === 'debate_blitz' && (
          <DebateBlitzTool method={method} topic={topic} onTopicChange={setTopic} />
        )}
      </section>
    </div>
  );
};
