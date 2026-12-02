import React, { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import type { Locale, PedagogicalMethod } from '../types/method';
import { playTickSound } from '../lib/sound';

interface ThinkingHatsCinquainToolProps {
  method: PedagogicalMethod;
  topic: string;
  onTopicChange: (next: string) => void;
}

interface HatMeta {
  id: string;
  bg: string;
  ink: string;
  name: Record<Locale, string>;
  focus: Record<Locale, string>;
  prompt: Record<Locale, string>;
}

const SIX_HATS: HatMeta[] = [
  {
    id: 'white',
    bg: '#E5E2D9',
    ink: '#181A1F',
    name: { uz: 'Oq qalpoq', ru: 'Белая шляпа', en: 'White Hat' },
    focus: { uz: 'Faqat faktlar va raqamlar', ru: 'Только факты и данные', en: 'Pure facts & data' },
    prompt: {
      uz: 'Bizda qanday aniq faktlar bor? Qaysi maʼlumotlar yetishmayapti?',
      ru: 'Какие точные факты нам известны? Каких данных не хватает?',
      en: 'What verified facts do we know? What information is missing?',
    },
  },
  {
    id: 'red',
    bg: '#E8453C',
    ink: '#FFFFFF',
    name: { uz: 'Qizil qalpoq', ru: 'Красная шляпа', en: 'Red Hat' },
    focus: { uz: 'Tuygʻu va intuisiya', ru: 'Эмоции и интуиция', en: 'Emotions & intuition' },
    prompt: {
      uz: 'Bu gʻoya sizda qanday ilk taassurot, hayajon yoki xavotir uygʻotdi?',
      ru: 'Какие первые чувства, симпатию или тревогу вызывает эта идея?',
      en: 'What immediate gut reaction, excitement, or concern do you feel?',
    },
  },
  {
    id: 'black',
    bg: '#181A1F',
    ink: '#FFFFFF',
    name: { uz: 'Qora qalpoq', ru: 'Чёрная шляпа', en: 'Black Hat' },
    focus: { uz: 'Xavf va ehtiyotkorlik', ru: 'Риски и ограничения', en: 'Risks & caution' },
    prompt: {
      uz: 'Qayerda xato yuz berishi mumkin? Qanday toʻsiq va zaif nuqtalar bor?',
      ru: 'Где возможны сбои? Какие риски и слабые места необходимо учесть?',
      en: 'Where could this fail? What constraints or risks must we guard against?',
    },
  },
  {
    id: 'yellow',
    bg: '#F5B21B',
    ink: '#181A1F',
    name: { uz: 'Sariq qalpoq', ru: 'Жёлтая шляпа', en: 'Yellow Hat' },
    focus: { uz: 'Foyda va optimizm', ru: 'Преимущества и выгода', en: 'Value & optimism' },
    prompt: {
      uz: 'Bu yechimning eng katta ijobiy natijalari va qiymati nimada?',
      ru: 'В чём главная ценность и наилучший сценарий этого решения?',
      en: 'What are the strongest benefits and best-case outcomes?',
    },
  },
  {
    id: 'green',
    bg: '#17A673',
    ink: '#FFFFFF',
    name: { uz: 'Yashil qalpoq', ru: 'Зелёная шляпа', en: 'Green Hat' },
    focus: { uz: 'Kreativlik va yangi gʻoya', ru: 'Креатив и альтернативы', en: 'Creativity & options' },
    prompt: {
      uz: 'Buni umuman boshqacha, noodatiy usulda qanday hal qilish mumkin?',
      ru: 'Какие нестандартные альтернативы и новые подходы мы можем придумать?',
      en: 'What bold alternatives or unexpected creative twists could work?',
    },
  },
  {
    id: 'blue',
    bg: '#2E5BFF',
    ink: '#FFFFFF',
    name: { uz: 'Koʻk qalpoq', ru: 'Синяя шляпа', en: 'Blue Hat' },
    focus: { uz: 'Boshqaruv va xulosa', ru: 'Управление и итог', en: 'Process & summary' },
    prompt: {
      uz: 'Barcha fikrlarni birlashtirganda qanday asosiy qarorga keldik?',
      ru: 'Какое итоговое решение и план действий вытекают из всех позиций?',
      en: 'Bringing every hat together, what is our clear decision and next step?',
    },
  },
];

export const ThinkingHatsCinquainTool: React.FC<ThinkingHatsCinquainToolProps> = ({
  method,
  topic,
  onTopicChange,
}) => {
  const { locale, t, pickList } = useI18n();
  const sampleItems = pickList(method.sampleItems);

  // Six Hats state
  const [activeHatIdx, setActiveHatIdx] = useState(0);
  const [hatNotes, setHatNotes] = useState<Record<string, string>>({});

  // Cinquain state
  const [lines, setLines] = useState<[string, string, string, string, string]>([
    '',
    '',
    '',
    '',
    '',
  ]);
  const [copiedCinq, setCopiedCinq] = useState(false);

  useEffect(() => {
    if (method.toolEngine === 'cinquain') {
      setLines([
        sampleItems[0] ?? '',
        sampleItems[1] ?? '',
        sampleItems[2] ?? '',
        sampleItems[3] ?? '',
        sampleItems[4] ?? '',
      ]);
    }
  }, [method.id, method.toolEngine, sampleItems.join('||')]);

  if (method.toolEngine === 'six_hats') {
    const activeHat = SIX_HATS[activeHatIdx];
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex-1 min-w-[240px]">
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

          <button
            type="button"
            onClick={() => {
              const next = Math.floor(Math.random() * SIX_HATS.length);
              setActiveHatIdx(next);
              playTickSound(680);
            }}
            className="btn-primary py-3 px-5"
          >
            {t.tools.hatsRandom}
          </button>
        </div>

        <div className="text-xs font-semibold text-[#4E5563]">{t.tools.hatsTitle}</div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {SIX_HATS.map((hat, idx) => {
            const selected = idx === activeHatIdx;
            return (
              <button
                key={hat.id}
                type="button"
                onClick={() => {
                  setActiveHatIdx(idx);
                  playTickSound(560 + idx * 40);
                }}
                className="rounded-2xl p-4 text-left cursor-pointer transition-transform active:scale-95"
                style={{
                  backgroundColor: hat.bg,
                  color: hat.ink,
                  transform: selected ? 'translateY(-4px)' : undefined,
                  boxShadow: selected ? '0 12px 24px rgba(24,26,31,0.22)' : undefined,
                }}
              >
                <div className="font-academic text-base font-bold leading-tight">
                  {hat.name[locale]}
                </div>
                <div className="text-[11px] opacity-85 mt-1 leading-snug">{hat.focus[locale]}</div>
              </button>
            );
          })}
        </div>

        <div className="anim-pop rounded-3xl bg-[#EFEDE6] p-6 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className="px-4 py-1.5 rounded-xl text-sm font-bold"
              style={{ backgroundColor: activeHat.bg, color: activeHat.ink }}
            >
              {activeHat.name[locale]} · {activeHat.focus[locale]}
            </span>
          </div>
          <p className="font-academic text-xl sm:text-2xl font-bold text-[#181A1F] leading-snug">
            {activeHat.prompt[locale]}
          </p>
          <textarea
            rows={4}
            value={hatNotes[activeHat.id] ?? ''}
            onChange={(e) =>
              setHatNotes((prev) => ({ ...prev, [activeHat.id]: e.target.value }))
            }
            placeholder={t.tools.hatsNotePlaceholder}
            className="field-input bg-[#FFFFFF] text-sm leading-relaxed"
          />
        </div>
      </div>
    );
  }

  // CINQUAIN BUILDER
  const wordCount = (s: string) =>
    s
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

  const lineConfigs = [
    { label: t.tools.cinqLine1, target: 1 },
    { label: t.tools.cinqLine2, target: 2 },
    { label: t.tools.cinqLine3, target: 3 },
    { label: t.tools.cinqLine4, target: 4 },
    { label: t.tools.cinqLine5, target: 1 },
  ];

  const handleCopyCinq = () => {
    const out = lines.filter(Boolean).join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      void navigator.clipboard.writeText(out).catch(() => {});
    }
    setCopiedCinq(true);
    window.setTimeout(() => setCopiedCinq(false), 1600);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-6 space-y-3.5">
        {lineConfigs.map((cfg, idx) => {
          const wc = wordCount(lines[idx]);
          return (
            <div key={cfg.label} className="rounded-2xl bg-[#EFEDE6] p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-bold text-[#181A1F]">{cfg.label}</label>
                <span
                  className={`font-mono-tabular text-[11px] font-bold px-2 py-0.5 rounded-md ${
                    wc === cfg.target
                      ? 'bg-[#E4F4ED] text-[#146C4D]'
                      : 'bg-[#FFFFFF] text-[#767D8A]'
                  }`}
                >
                  {wc} / {cfg.target} {t.tools.cinqWords}
                </span>
              </div>
              <input
                type="text"
                value={lines[idx]}
                onChange={(e) => {
                  const val = e.target.value;
                  setLines((prev) => {
                    const copy = [...prev] as [string, string, string, string, string];
                    copy[idx] = val;
                    return copy;
                  });
                }}
                className="field-input bg-[#FFFFFF] text-sm font-medium"
              />
            </div>
          );
        })}
      </div>

      <div className="lg:col-span-6 rounded-3xl bg-[#1D3557] text-[#FFFFFF] p-7 sm:p-10 space-y-6 text-center">
        <div className="font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-white/70">
          {t.tools.cinqPreview} · 1-2-3-4-1
        </div>

        <div className="space-y-4 py-2">
          <div className="font-academic text-3xl sm:text-4xl font-bold">{lines[0] || '...'}</div>
          <div className="font-academic text-xl sm:text-2xl italic text-white/90">
            {lines[1] || '...'}
          </div>
          <div className="text-base sm:text-lg font-semibold text-white/90">
            {lines[2] || '...'}
          </div>
          <div className="rounded-2xl bg-white/15 px-5 py-3.5 font-academic text-lg sm:text-xl font-semibold">
            {lines[3] || '...'}
          </div>
          <div className="font-mono-tabular text-sm uppercase tracking-widest font-bold text-[#F5B21B]">
            {lines[4] || '...'}
          </div>
        </div>

        <div className="flex justify-center gap-2">
          <button
            type="button"
            onClick={handleCopyCinq}
            className="px-5 py-2.5 rounded-xl bg-[#FFFFFF] text-[#181A1F] text-xs font-bold cursor-pointer"
          >
            {copiedCinq ? t.app.copied : t.app.copy}
          </button>
          <button
            type="button"
            onClick={() => setLines(['', '', '', '', ''])}
            className="px-4 py-2.5 rounded-xl bg-white/15 text-[#FFFFFF] text-xs font-bold cursor-pointer"
          >
            {t.app.clear}
          </button>
        </div>
      </div>
    </div>
  );
};
