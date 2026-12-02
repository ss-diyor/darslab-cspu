import React from 'react';
import { useI18n } from '../i18n';
import type { PedagogicalMethod } from '../types/method';
import { MethodIcon } from './MethodIcon';
import { downloadMethodMarkdown } from './OfflinePrintKit';

interface MethodDetailViewProps {
  method: PedagogicalMethod;
  onBack: () => void;
  onLaunchOnline: () => void;
  onOpenOfflinePrint: () => void;
  onDeleteLocal?: () => void;
}

export const MethodDetailView: React.FC<MethodDetailViewProps> = ({
  method,
  onBack,
  onLaunchOnline,
  onOpenOfflinePrint,
  onDeleteLocal,
}) => {
  const { t, pick, pickList } = useI18n();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="btn-secondary text-xs py-2 px-3.5">
          {t.app.back}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => downloadMethodMarkdown(method, pick, pickList)}
            className="btn-secondary text-xs py-2 px-3.5"
          >
            {t.app.downloadMd}
          </button>
          {method.isCommunityLocal && onDeleteLocal && (
            <button
              type="button"
              onClick={onDeleteLocal}
              className="btn-ghost text-xs py-2 px-3 text-[#9F2722]"
            >
              {t.app.delete}
            </button>
          )}
        </div>
      </div>

      {/* Main Pedagogical Dossier Header */}
      <section className="sheet rounded-3xl p-6 sm:p-9 space-y-6">
        <div className="flex flex-wrap items-start gap-5">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shrink-0"
            style={{ backgroundColor: method.accentColor }}
          >
            <MethodIcon engine={method.toolEngine} className="w-8 h-8" />
          </div>

          <div className="flex-1 min-w-[240px] space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tabular text-xs font-bold px-2.5 py-1 rounded-lg bg-[#EFEDE6] text-[#181A1F]">
                {method.code}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#E7EEF6] text-[#1D3557]">
                {t.formats[method.format]}
              </span>
              {method.phases.map((p) => (
                <span
                  key={p}
                  className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#F2F0EA] text-[#4E5563]"
                >
                  {t.phases[p]}
                </span>
              ))}
            </div>

            <h1 className="font-academic text-3xl sm:text-4xl font-bold text-[#181A1F] leading-tight">
              {pick(method.title)}
            </h1>
            <p className="text-sm sm:text-base text-[#4E5563] leading-relaxed">
              {pick(method.summary)}
            </p>
          </div>
        </div>

        {/* Dual Action Cards: Launch Online vs Print Offline A4 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#1D3557] text-[#FFFFFF] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div>
              <div className="font-academic text-xl font-bold">{t.detail.modeOnlineTitle}</div>
              <p className="text-xs sm:text-sm text-white/80 mt-1.5 leading-relaxed">
                {t.detail.modeOnlineDesc}
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={onLaunchOnline}
                className="px-5 py-2.5 rounded-xl bg-[#FFFFFF] text-[#181A1F] text-xs sm:text-sm font-bold cursor-pointer hover:opacity-90 transition-opacity"
              >
                {t.app.launchOnline}
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-[#EFEDE6] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div>
              <div className="font-academic text-xl font-bold text-[#181A1F]">
                {t.detail.modeOfflineTitle}
              </div>
              <p className="text-xs sm:text-sm text-[#4E5563] mt-1.5 leading-relaxed">
                {t.detail.modeOfflineDesc}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenOfflinePrint}
                className="btn-primary text-xs sm:text-sm py-2.5 px-5"
              >
                {t.app.printA4}
              </button>
            </div>
          </div>
        </div>

        {/* Structured Metadata Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="rounded-xl bg-[#F2F0EA] p-4">
            <div className="font-mono-tabular text-[10px] font-bold uppercase tracking-widest text-[#767D8A]">
              {t.detail.durationLabel}
            </div>
            <div className="font-mono-tabular text-sm font-bold text-[#181A1F] mt-1">
              {method.durationMin}–{method.durationMax} {t.app.minutesShort}
            </div>
          </div>
          <div className="rounded-xl bg-[#F2F0EA] p-4">
            <div className="font-mono-tabular text-[10px] font-bold uppercase tracking-widest text-[#767D8A]">
              {t.detail.bloomLabel}
            </div>
            <div className="text-sm font-bold text-[#181A1F] mt-1">{pick(method.bloomLevel)}</div>
          </div>
          <div className="rounded-xl bg-[#F2F0EA] p-4">
            <div className="font-mono-tabular text-[10px] font-bold uppercase tracking-widest text-[#767D8A]">
              {t.detail.groupLabel}
            </div>
            <div className="text-sm font-bold text-[#181A1F] mt-1">
              {method.groupSizes.map((g) => t.groups[g]).join(', ')}
            </div>
          </div>
          <div className="rounded-xl bg-[#F2F0EA] p-4">
            <div className="font-mono-tabular text-[10px] font-bold uppercase tracking-widest text-[#767D8A]">
              {t.detail.levelLabel}
            </div>
            <div className="text-sm font-bold text-[#181A1F] mt-1">
              {method.levels.map((l) => t.levels[l]).join(', ')}
            </div>
          </div>
        </div>
      </section>

      {/* Content Grid: Steps + Goal/Materials/Tips/Assessment */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 sheet rounded-3xl p-6 sm:p-8 space-y-5">
          <h2 className="font-academic text-2xl font-bold text-[#181A1F]">
            {t.detail.stepsHeading}
          </h2>
          <div className="space-y-3.5">
            {method.steps.map((step, idx) => (
              <div key={idx} className="rounded-2xl bg-[#F2F0EA] p-5 flex items-start gap-4">
                <div
                  className="w-9 h-9 rounded-xl text-white font-mono-tabular text-sm font-bold flex items-center justify-center shrink-0"
                  style={{ backgroundColor: method.accentColor }}
                >
                  0{idx + 1}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-academic text-lg font-bold text-[#181A1F]">
                      {pick(step.title)}
                    </h3>
                    <span className="font-mono-tabular text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#FFFFFF] text-[#4E5563]">
                      {step.minutes} {t.app.minutesShort}
                    </span>
                  </div>
                  <p className="text-sm text-[#4E5563] leading-relaxed">{pick(step.detail)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="lg:col-span-5 space-y-5">
          <div className="sheet rounded-2xl p-6 space-y-2.5">
            <h3 className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#1D3557]">
              {t.detail.goalHeading}
            </h3>
            <p className="text-sm text-[#181A1F] leading-relaxed">{pick(method.goal)}</p>
          </div>

          <div className="sheet rounded-2xl p-6 space-y-3">
            <h3 className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#1D3557]">
              {t.detail.materialsHeading}
            </h3>
            <ul className="space-y-2 text-sm text-[#181A1F]">
              {pickList(method.offlineMaterials).map((mat) => (
                <li key={mat} className="rounded-xl bg-[#F2F0EA] px-3.5 py-2.5 font-medium">
                  {mat}
                </li>
              ))}
            </ul>
          </div>

          <div className="sheet rounded-2xl p-6 space-y-3">
            <h3 className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#146C4D]">
              {t.detail.tipsHeading}
            </h3>
            <ul className="space-y-2 text-sm text-[#4E5563] leading-relaxed list-disc pl-5">
              {pickList(method.teacherTips).map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="sheet rounded-2xl p-6 space-y-3">
            <h3 className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#8A5B08]">
              {t.detail.assessHeading}
            </h3>
            <ul className="space-y-2 text-sm text-[#4E5563] leading-relaxed list-disc pl-5">
              {pickList(method.assessmentCriteria).map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#EFEDE6] p-5 flex items-center justify-between gap-3 text-xs font-mono-tabular text-[#4E5563]">
            <span>
              {t.detail.authorLabel}: <strong className="text-[#181A1F]">{method.author}</strong>
            </span>
            <span>
              {t.detail.licenseLabel}: <strong className="text-[#181A1F]">{method.license}</strong>
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
};
