import React, { useMemo, useState } from 'react';
import { useI18n } from '../i18n';
import type { LessonPhase, MethodFormat, PedagogicalMethod } from '../types/method';
import { MethodIcon } from './MethodIcon';

interface CatalogViewProps {
  methods: PedagogicalMethod[];
  onSelectMethod: (method: PedagogicalMethod) => void;
  onLaunchTool: (method: PedagogicalMethod) => void;
  onOpenPrint: (method: PedagogicalMethod) => void;
}

type DurationFilter = 'all' | 'short' | 'medium' | 'long';

const PHASE_LIST: LessonPhase[] = ['warmup', 'explain', 'practice', 'assess', 'reflect'];
const FORMAT_LIST: MethodFormat[] = ['hybrid', 'online', 'offline'];

export const CatalogView: React.FC<CatalogViewProps> = ({
  methods,
  onSelectMethod,
  onLaunchTool,
  onOpenPrint,
}) => {
  const { t, pick, pickList } = useI18n();
  const [query, setQuery] = useState('');
  const [phaseFilter, setPhaseFilter] = useState<LessonPhase | 'all'>('all');
  const [formatFilter, setFormatFilter] = useState<MethodFormat | 'all'>('all');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return methods.filter((m) => {
      if (phaseFilter !== 'all' && !m.phases.includes(phaseFilter)) return false;
      if (formatFilter !== 'all' && m.format !== formatFilter && m.format !== 'hybrid') return false;
      if (durationFilter === 'short' && m.durationMin > 10) return false;
      if (durationFilter === 'medium' && (m.durationMax < 12 || m.durationMin > 22)) return false;
      if (durationFilter === 'long' && m.durationMax < 25) return false;
      if (q) {
        const hay = [
          pick(m.title),
          pick(m.subtitle),
          pick(m.summary),
          pick(m.goal),
          m.code,
          ...pickList(m.tags),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [methods, query, phaseFilter, formatFilter, durationFilter, pick, pickList]);

  const hasActiveFilters =
    query.trim().length > 0 ||
    phaseFilter !== 'all' ||
    formatFilter !== 'all' ||
    durationFilter !== 'all';

  return (
    <div className="space-y-7">
      {/* Editorial Hero Section */}
      <section className="sheet rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3.5">
            <span className="inline-block px-3 py-1 rounded-full bg-[#E7EEF6] text-[#1D3557] font-mono-tabular text-[11px] font-bold uppercase tracking-wider">
              {t.app.openSourceBadge}
            </span>
            <h1 className="font-academic text-3xl sm:text-5xl font-bold text-[#181A1F] leading-tight">
              {t.hero.title}
            </h1>
            <p className="text-sm sm:text-base text-[#4E5563] leading-relaxed max-w-3xl">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#EFEDE6] p-4">
              <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#1D3557]">
                {methods.length}
              </div>
              <div className="text-xs font-semibold text-[#4E5563] mt-1">{t.hero.statMethods}</div>
            </div>
            <div className="rounded-2xl bg-[#EFEDE6] p-4">
              <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#146C4D]">
                12
              </div>
              <div className="text-xs font-semibold text-[#4E5563] mt-1">{t.hero.statEngines}</div>
            </div>
            <div className="rounded-2xl bg-[#EFEDE6] p-4">
              <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#181A1F]">
                3
              </div>
              <div className="text-xs font-semibold text-[#4E5563] mt-1">
                {t.hero.statLanguages}
              </div>
            </div>
            <div className="rounded-2xl bg-[#E4F4ED] p-4">
              <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#146C4D]">
                0$
              </div>
              <div className="text-xs font-semibold text-[#146C4D] mt-1">{t.hero.statCost}</div>
            </div>
          </div>
        </div>

        {/* Search & Multi-Facet Filter Bar */}
        <div className="space-y-3 pt-2">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.hero.searchPlaceholder}
                className="field-input py-3 px-4 text-sm"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={formatFilter}
                onChange={(e) => setFormatFilter(e.target.value as MethodFormat | 'all')}
                className="field-input py-3 px-3.5 text-sm cursor-pointer"
              >
                <option value="all">{t.hero.allFormats}</option>
                {FORMAT_LIST.map((f) => (
                  <option key={f} value={f}>
                    {t.formats[f]}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value as DurationFilter)}
                className="field-input py-3 px-3.5 text-sm cursor-pointer"
              >
                <option value="all">{t.hero.allDurations}</option>
                <option value="short">{t.hero.durShort}</option>
                <option value="medium">{t.hero.durMedium}</option>
                <option value="long">{t.hero.durLong}</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPhaseFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  phaseFilter === 'all'
                    ? 'bg-[#1D3557] text-[#FFFFFF]'
                    : 'bg-[#EFEDE6] text-[#4E5563] hover:text-[#181A1F]'
                }`}
              >
                {t.hero.allPhases}
              </button>
              {PHASE_LIST.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPhaseFilter(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    phaseFilter === p
                      ? 'bg-[#1D3557] text-[#FFFFFF]'
                      : 'bg-[#EFEDE6] text-[#4E5563] hover:text-[#181A1F]'
                  }`}
                >
                  {t.phases[p]}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs font-mono-tabular text-[#767D8A]">
              <span>{t.hero.resultsCount.replace('{count}', String(filtered.length))}</span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setPhaseFilter('all');
                    setFormatFilter('all');
                    setDurationFilter('all');
                  }}
                  className="btn-ghost text-xs py-1 px-2 text-[#1D3557]"
                >
                  {t.hero.resetFilters}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Methods Grid */}
      {filtered.length === 0 ? (
        <div className="sheet rounded-2xl p-12 text-center space-y-4">
          <p className="text-sm text-[#4E5563]">{t.hero.noMatches}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setPhaseFilter('all');
              setFormatFilter('all');
              setDurationFilter('all');
            }}
            className="btn-secondary text-xs"
          >
            {t.hero.resetFilters}
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((method) => (
            <article
              key={method.id}
              className="anim-pop sheet rounded-2xl p-6 flex flex-col justify-between gap-5 transition-transform hover:-translate-y-1"
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: method.accentColor }}
                  >
                    <MethodIcon engine={method.toolEngine} className="w-6 h-6" />
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    {method.isCommunityLocal && (
                      <span className="px-2 py-0.5 rounded-md bg-[#FBF1D8] text-[#8A5B08] font-mono-tabular text-[10px] font-bold uppercase">
                        {t.detail.communityTag}
                      </span>
                    )}
                    <span className="px-2.5 py-1 rounded-lg bg-[#EFEDE6] text-[#181A1F] font-mono-tabular text-[11px] font-bold">
                      {method.code}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#E4F4ED] text-[#146C4D] font-mono-tabular text-[11px] font-bold">
                      {method.durationMin}–{method.durationMax} {t.app.minutesShort}
                    </span>
                  </div>
                </div>

                <div>
                  <h2 className="font-academic text-xl font-bold text-[#181A1F] leading-snug">
                    {pick(method.title)}
                  </h2>
                  <p className="text-xs font-semibold text-[#1D3557] mt-1">{pick(method.subtitle)}</p>
                  <p className="text-sm text-[#4E5563] leading-relaxed mt-2.5">
                    {pick(method.summary)}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {method.phases.map((ph) => (
                    <span
                      key={ph}
                      className="px-2.5 py-0.5 rounded-md bg-[#F2F0EA] text-[#4E5563] text-[11px] font-semibold"
                    >
                      {t.phases[ph]}
                    </span>
                  ))}
                  <span className="px-2.5 py-0.5 rounded-md bg-[#E7EEF6] text-[#1D3557] text-[11px] font-semibold">
                    {t.formats[method.format]}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onLaunchTool(method)}
                  className="btn-primary text-xs py-2.5 px-3 col-span-2"
                >
                  {t.app.launchOnline}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectMethod(method)}
                  className="btn-secondary text-xs py-2 px-3"
                >
                  {t.app.openGuide}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPrint(method)}
                  className="btn-secondary text-xs py-2 px-3"
                >
                  {t.app.offlineKit}
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
};
