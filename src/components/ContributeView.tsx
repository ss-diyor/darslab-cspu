import React, { useMemo, useState } from 'react';
import { useI18n } from '../i18n';
import type {
  LessonPhase,
  LocalizedText,
  MethodFormat,
  PedagogicalMethod,
  ToolEngineType,
} from '../types/method';

interface ContributeViewProps {
  communityCount: number;
  onSaveMethod: (method: PedagogicalMethod) => void;
  onLaunchMethod: (method: PedagogicalMethod) => void;
}

const PHASE_OPTIONS: LessonPhase[] = ['warmup', 'explain', 'practice', 'assess', 'reflect'];
const FORMAT_OPTIONS: MethodFormat[] = ['hybrid', 'online', 'offline'];

const ENGINE_OPTIONS: Array<{ value: ToolEngineType; label: LocalizedText; color: string }> = [
  { value: 'board_bbb', label: { uz: 'B-B-B / 3 ustunli doska', ru: 'З-Х-У / Доска из 3 колонок', en: 'K-W-L / 3-column board' }, color: '#1D3557' },
  { value: 'board_cluster', label: { uz: 'Klaster / Tarmoq xaritasi', ru: 'Кластер / Карта связей', en: 'Cluster / Mind Map' }, color: '#2E5BFF' },
  { value: 'board_fishbone', label: { uz: 'Baliq skeleti (Sabab-natija)', ru: 'Фишбоун (Причина-следствие)', en: 'Fishbone diagram' }, color: '#17A673' },
  { value: 'board_tchart', label: { uz: 'T-Jadval (Ikki tomonlama)', ru: 'Т-Таблица (Две стороны)', en: 'T-Chart comparison' }, color: '#D98D0B' },
  { value: 'board_venn', label: { uz: 'Venn diagrammasi', ru: 'Диаграмма Венна', en: 'Venn diagram' }, color: '#6E44FF' },
  { value: 'wheel_spinner', label: { uz: 'Omad gʻildiragi (Tasodifiy)', ru: 'Колесо удачи (Случайный выбор)', en: 'Spin wheel randomizer' }, color: '#E8453C' },
  { value: 'team_builder', label: { uz: 'Guruh va rol taqsimlovchi', ru: 'Генератор групп и ролей', en: 'Team and role builder' }, color: '#0E7C7B' },
  { value: 'six_hats', label: { uz: '6 fikrlash qalpogʻi', ru: '6 шляп мышления', en: 'Six Thinking Hats' }, color: '#334155' },
  { value: 'cinquain', label: { uz: 'Sinkveyn konstruktori', ru: 'Конструктор синквейна', en: 'Cinquain builder' }, color: '#9D4EDD' },
  { value: 'matching_cards', label: { uz: 'Juftini top va Flashcard', ru: 'Найди пару и флэш-карты', en: 'Matching and Flashcards' }, color: '#2563EB' },
  { value: 'bingo_game', label: { uz: 'Atamalar BINGO oʻyini', ru: 'Терминологическое БИНГО', en: 'Terminology BINGO' }, color: '#15803D' },
  { value: 'debate_blitz', label: { uz: 'Debat taymeri va Ha/Yoʻq blitsi', ru: 'Таймер дебатов и Да/Нет блиц', en: 'Debate timer and True/False blitz' }, color: '#B91C1C' },
];

function slugify(input: string): string {
  const clean = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return clean.slice(0, 36) || `method-${Date.now().toString().slice(-4)}`;
}

function defaultSampleItems(engine: ToolEngineType): string[] {
  if (engine === 'matching_cards' || engine === 'bingo_game') {
    return [
      'Algoritm = Muammoni yechish qadamlar ketma-ketligi',
      'Gipoteza = Tekshiriladigan ilmiy faraz',
      'Tahlil = Obʼektni qismlarga ajratib oʻrganish',
      'Sintez = Qismlarni yaxlit tizimga birlashtirish',
      'Refleksiya = Oʻz faoliyatini ongli baholash',
      'Kontseptsiya = Asosiy ilmiy gʻoya',
      'Dalil = Fikrni tasdiqlovchi aniq fakt',
      'Xulosa = Tahlildan kelib chiquvchi yakuniy qaror',
      'Mezon = Baholash uchun aniq oʻlchov',
    ];
  }
  if (engine === 'debate_blitz') {
    return [
      'Guruhli taʼlimda rollar aniq boʻlsa natija oshadi | HA | Masʼuliyat teng taqsimlanadi.',
      'Refleksiya faqat dars boshida oʻtkaziladi | YOQ | Refleksiya odatda dars yakunida oʻtkaziladi.',
    ];
  }
  if (engine === 'six_hats') {
    return [
      'Oq qalpoq: Faktlar va raqamlar',
      'Qizil qalpoq: Hissiyot va intuitsiya',
      'Qora qalpoq: Xavflar va cheklovlar',
      'Sariq qalpoq: Afzalliklar va foyda',
      'Yashil qalpoq: Yangi gʻoyalar va yechimlar',
      'Koʻk qalpoq: Jarayonni boshqarish va xulosa',
    ];
  }
  return ['1-element', '2-element', '3-element', '4-element', '5-element', '6-element'];
}

export const ContributeView: React.FC<ContributeViewProps> = ({
  communityCount,
  onSaveMethod,
  onLaunchMethod,
}) => {
  const { t, pick } = useI18n();
  const [titleUz, setTitleUz] = useState('');
  const [titleRu, setTitleRu] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [goal, setGoal] = useState('');
  const [summary, setSummary] = useState('');
  const [author, setAuthor] = useState('');
  const [phase, setPhase] = useState<LessonPhase>('practice');
  const [format, setFormat] = useState<MethodFormat>('hybrid');
  const [toolEngine, setToolEngine] = useState<ToolEngineType>('board_cluster');
  const [duration, setDuration] = useState(15);
  const [materials, setMaterials] = useState('A4 qogʻoz, markerlar, doska');
  const [sampleTopic, setSampleTopic] = useState('');
  const [stepsText, setStepsText] = useState(
    'Mavzu va qoidalarni tushuntirish\nKichik guruhlarda topshiriqni bajarish\nNatijalarni taqdimot qilish va umumlashtirish'
  );
  const [errorMsg, setErrorMsg] = useState('');
  const [savedMethod, setSavedMethod] = useState<PedagogicalMethod | null>(null);
  const [copied, setCopied] = useState(false);

  const builtMethod = useMemo<PedagogicalMethod>(() => {
    const uzTitle = titleUz.trim() || 'Yangi metodik usul';
    const ruTitle = titleRu.trim() || uzTitle;
    const enTitle = titleEn.trim() || uzTitle;
    const summaryVal = summary.trim() || 'Hamjamiyat tomonidan qoʻshilgan ochiq taʼlimiy usul.';
    const goalVal = goal.trim() || 'Talabalarda mustaqil tahlil va faol ishtirokni rivojlantirish.';
    const authorVal = author.trim() || 'Community Contributor';
    const topicVal = sampleTopic.trim() || uzTitle;
    const engineMeta = ENGINE_OPTIONS.find((e) => e.value === toolEngine) ?? ENGINE_OPTIONS[0];

    const stepLines = stepsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const safeSteps = stepLines.length > 0 ? stepLines : ['Kirish', 'Asosiy qism', 'Xulosa'];
    const totalMin = Math.max(5, Math.min(90, Number(duration) || 15));
    const perStep = Math.max(2, Math.round(totalMin / safeSteps.length));

    const matList = materials
      .split(',')
      .map((m) => m.trim())
      .filter(Boolean);
    const safeMats = matList.length > 0 ? matList : ['A4 qogʻoz', 'Ruchka / marker'];
    const samples = defaultSampleItems(toolEngine);

    return {
      id: `community-${slugify(enTitle || uzTitle)}`,
      code: `C-${String(communityCount + 1).padStart(2, '0')}`,
      accentColor: engineMeta.color,
      toolEngine,
      title: { uz: uzTitle, ru: ruTitle, en: enTitle },
      subtitle: engineMeta.label,
      summary: { uz: summaryVal, ru: summaryVal, en: summaryVal },
      goal: { uz: goalVal, ru: goalVal, en: goalVal },
      bloomLevel: {
        uz: 'Qoʻllash va Tahlil',
        ru: 'Применение и Анализ',
        en: 'Apply and Analyze',
      },
      phases: [phase],
      format,
      durationMin: totalMin,
      durationMax: totalMin + 5,
      groupSizes: ['small_group', 'whole_class'],
      levels: ['school', 'lyceum', 'university'],
      tags: {
        uz: ['hamjamiyat', 'interaktiv', t.phases[phase]],
        ru: ['сообщество', 'интерактив'],
        en: ['community', 'interactive'],
      },
      offlineMaterials: { uz: safeMats, ru: safeMats, en: safeMats },
      steps: safeSteps.map((line, idx) => ({
        title: {
          uz: `${idx + 1}-qadam`,
          ru: `Шаг ${idx + 1}`,
          en: `Step ${idx + 1}`,
        },
        detail: { uz: line, ru: line, en: line },
        minutes: perStep,
      })),
      teacherTips: {
        uz: ['Vaqtni taymer orqali aniq boshqaring va har bir guruhga qisqa fikr bildirish imkonini bering.'],
        ru: ['Контролируйте время таймером и дайте слово каждой группе.'],
        en: ['Manage time strictly with the timer and let every group share briefly.'],
      },
      assessmentCriteria: {
        uz: ['Mavzuga mos asoslangan fikr bildirish', 'Jamoaviy faollik va vaqtga rioya qilish'],
        ru: ['Аргументированный ответ по теме', 'Командная активность и соблюдение регламента'],
        en: ['Evidence-backed reasoning on topic', 'Team participation and time discipline'],
      },
      sampleTopic: { uz: topicVal, ru: topicVal, en: topicVal },
      sampleItems: { uz: samples, ru: samples, en: samples },
      author: authorVal,
      license: 'MIT',
    };
  }, [
    titleUz,
    titleRu,
    titleEn,
    goal,
    summary,
    author,
    phase,
    format,
    toolEngine,
    duration,
    materials,
    sampleTopic,
    stepsText,
    communityCount,
    t.phases,
  ]);

  const jsonString = useMemo(() => JSON.stringify(builtMethod, null, 2), [builtMethod]);

  const validate = (): boolean => {
    const validSteps = stepsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    if (!titleUz.trim() || !goal.trim() || !summary.trim() || !author.trim() || validSteps.length < 2) {
      setErrorMsg(t.contribute.validationErr);
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleSaveLocal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const saved: PedagogicalMethod = { ...builtMethod, isCommunityLocal: true };
    onSaveMethod(saved);
    setSavedMethod(saved);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${builtMethod.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard fallback skipped
    }
  };

  return (
    <div className="space-y-6">
      <section className="sheet rounded-3xl p-6 sm:p-9 space-y-3">
        <span className="inline-block px-3 py-1 rounded-full bg-[#E7EEF6] text-[#1D3557] font-mono-tabular text-[11px] font-bold uppercase tracking-wider">
          Open-Source Studio · MIT JSON
        </span>
        <h1 className="font-academic text-3xl sm:text-4xl font-bold text-[#181A1F] leading-tight">
          {t.contribute.heading}
        </h1>
        <p className="text-sm sm:text-base text-[#4E5563] leading-relaxed max-w-3xl">
          {t.contribute.lead}
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Builder */}
        <form onSubmit={handleSaveLocal} className="lg:col-span-7 sheet rounded-3xl p-6 sm:p-8 space-y-5">
          {errorMsg && (
            <div className="rounded-xl bg-[#FBE9E8] text-[#9F2722] px-4 py-3 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          {savedMethod && (
            <div className="rounded-xl bg-[#E4F4ED] text-[#146C4D] p-4 space-y-3">
              <div className="text-xs sm:text-sm font-semibold">{t.contribute.savedNotice}</div>
              <button
                type="button"
                onClick={() => onLaunchMethod(savedMethod)}
                className="btn-primary text-xs py-2 px-4"
              >
                {t.app.launchOnline}
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#4E5563] block">
                {t.contribute.fieldTitleUz}
              </label>
              <input
                type="text"
                value={titleUz}
                onChange={(e) => setTitleUz(e.target.value)}
                placeholder="Masalan: Qor toʻpi metodi"
                className="field-input text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#4E5563] block">
                {t.contribute.fieldTitleRu}
              </label>
              <input
                type="text"
                value={titleRu}
                onChange={(e) => setTitleRu(e.target.value)}
                placeholder="Метод «Снежный ком»"
                className="field-input text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#4E5563] block">
                {t.contribute.fieldTitleEn}
              </label>
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="Snowball Discussion"
                className="field-input text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#4E5563] block">
                {t.contribute.fieldAuthor}
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Ism-familiya / Taʼlim muassasasi"
                className="field-input text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#4E5563] block">
                {t.contribute.fieldSampleTopic}
              </label>
              <input
                type="text"
                value={sampleTopic}
                onChange={(e) => setSampleTopic(e.target.value)}
                placeholder="Masalan: Sunʼiy intellekt etikasi"
                className="field-input text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#4E5563] block">
              {t.contribute.fieldSummary}
            </label>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="field-input text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#4E5563] block">
              {t.contribute.fieldGoal}
            </label>
            <textarea
              rows={2}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="field-input text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#4E5563] block">
                {t.contribute.fieldPhase}
              </label>
              <select
                value={phase}
                onChange={(e) => setPhase(e.target.value as LessonPhase)}
                className="field-input text-xs cursor-pointer"
              >
                {PHASE_OPTIONS.map((p) => (
                  <option key={p} value={p}>
                    {t.phases[p]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#4E5563] block">
                {t.contribute.fieldFormat}
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as MethodFormat)}
                className="field-input text-xs cursor-pointer"
              >
                {FORMAT_OPTIONS.map((f) => (
                  <option key={f} value={f}>
                    {t.formats[f]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
              <label className="text-xs font-semibold text-[#4E5563] block">
                {t.contribute.fieldDuration}
              </label>
              <input
                type="number"
                min={5}
                max={90}
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="field-input text-xs font-mono-tabular"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
              <label className="text-xs font-semibold text-[#4E5563] block">
                {t.contribute.fieldTool}
              </label>
              <select
                value={toolEngine}
                onChange={(e) => setToolEngine(e.target.value as ToolEngineType)}
                className="field-input text-xs cursor-pointer"
              >
                {ENGINE_OPTIONS.map((eng) => (
                  <option key={eng.value} value={eng.value}>
                    {pick(eng.label)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#4E5563] block">
              {t.contribute.fieldMaterials}
            </label>
            <input
              type="text"
              value={materials}
              onChange={(e) => setMaterials(e.target.value)}
              className="field-input text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#4E5563] block">
              {t.contribute.fieldSteps}
            </label>
            <textarea
              rows={5}
              value={stepsText}
              onChange={(e) => setStepsText(e.target.value)}
              className="field-input text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button type="submit" className="btn-primary text-xs sm:text-sm py-2.5 px-5">
              {t.contribute.saveLocalBtn}
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="btn-secondary text-xs sm:text-sm py-2.5 px-4"
            >
              {t.contribute.downloadJsonBtn}
            </button>
            <button
              type="button"
              onClick={handleCopyJson}
              className="btn-ghost text-xs sm:text-sm py-2.5 px-3.5"
            >
              {copied ? t.app.copied : t.contribute.copyJsonBtn}
            </button>
          </div>
        </form>

        {/* Live Open-Source JSON & PR Guide */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="sheet rounded-2xl p-6 space-y-3">
            <h2 className="font-academic text-xl font-bold text-[#181A1F]">
              {t.contribute.prGuideHeading}
            </h2>
            <div className="space-y-2.5 text-sm text-[#4E5563]">
              <div className="rounded-xl bg-[#F2F0EA] p-3.5">{t.contribute.prStep1}</div>
              <div className="rounded-xl bg-[#F2F0EA] p-3.5">{t.contribute.prStep2}</div>
              <div className="rounded-xl bg-[#F2F0EA] p-3.5">{t.contribute.prStep3}</div>
            </div>
          </div>

          <div className="sheet rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#1D3557]">
                {t.contribute.jsonPreviewHeading}
              </h2>
              <span className="font-mono-tabular text-[11px] text-[#767D8A]">
                {builtMethod.id}.json
              </span>
            </div>
            <pre className="rounded-xl bg-[#F2F0EA] p-4 text-[11px] leading-relaxed text-[#181A1F] overflow-x-auto max-h-[420px] font-mono-tabular">
              {jsonString}
            </pre>
          </div>
        </aside>
      </div>
    </div>
  );
};
