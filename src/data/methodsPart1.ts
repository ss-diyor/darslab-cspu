import type { PedagogicalMethod } from '../types/method';

export const METHODS_PART_1: PedagogicalMethod[] = [
  {
    id: 'bbb-chart',
    code: 'M-01',
    accentColor: '#2E5BFF',
    toolEngine: 'board_bbb',
    title: {
      uz: '«B-B-B» jadvali',
      ru: 'Таблица «З-Х-У»',
      en: 'K-W-L Chart',
    },
    subtitle: {
      uz: 'Bilaman · Bilishni xohlayman · Bilib oldim',
      ru: 'Знаю · Хочу узнать · Узнал',
      en: 'Know · Want to Learn · Learned',
    },
    summary: {
      uz: 'Dars boshida mavjud bilimlarni faollashtirib, dars oxirida oʻrganilgan natijalarni tizimlashtiruvchi uch ustunli klassik metod.',
      ru: 'Классический трёхколоночный приём для активации исходных знаний в начале занятия и рефлексии итогов в конце.',
      en: 'Classic three-column organizer that activates prior knowledge at the start of class and synthesizes takeaways at the close.',
    },
    goal: {
      uz: 'Talabalarda mavzuga qiziqish uygʻotish, savol qoʻyish koʻnikmasini rivojlantirish va oʻz bilimini mustaqil tahlil qilish.',
      ru: 'Сформировать учебный интерес, навык постановки вопросов и осознанную рефлексию усвоенного материала.',
      en: 'Activate prior schema, build inquiry questioning skills, and guide structured self-reflection on learning outcomes.',
    },
    bloomLevel: {
      uz: 'Tushunish · Tahlil · Baholash',
      ru: 'Понимание · Анализ · Оценка',
      en: 'Understand · Analyze · Evaluate',
    },
    phases: ['warmup', 'explain', 'reflect'],
    format: 'hybrid',
    durationMin: 10,
    durationMax: 20,
    groupSizes: ['individual', 'small_group', 'whole_class'],
    levels: ['school', 'lyceum', 'university'],
    tags: {
      uz: ['Refleksiya', 'Jadval', 'Yangi mavzu', 'Tanqidiy fikrlash'],
      ru: ['Рефлексия', 'Таблица', 'Новая тема', 'Критическое мышление'],
      en: ['Reflection', 'Organizer', 'New Topic', 'Critical Thinking'],
    },
    offlineMaterials: {
      uz: ['A4 B-B-B ishchi varagʻi', 'Ruchka yoki rangli stikerlar', 'Doska va marker'],
      ru: ['Рабочий лист A4 «З-Х-У»', 'Ручка или стикеры', 'Доска и маркер'],
      en: ['A4 K-W-L printable worksheet', 'Pens or sticky notes', 'Whiteboard and markers'],
    },
    steps: [
      {
        title: { uz: 'Mavzuni eʼlon qilish', ru: 'Объявление темы', en: 'Introduce the Topic' },
        detail: {
          uz: 'Oʻqituvchi mavzuni eʼlon qiladi va jadvalning 3 ustunini tushuntiradi.',
          ru: 'Преподаватель объявляет тему и объясняет назначение трёх колонок.',
          en: 'Introduce the lesson topic and briefly explain the three columns.',
        },
        minutes: 2,
      },
      {
        title: { uz: '«Bilaman» va «Bilishni xohlayman» ustunlari', ru: 'Колонки «Знаю» и «Хочу узнать»', en: 'Fill Know & Want Columns' },
        detail: {
          uz: 'Talabalar dars boshida mavzu boʻyicha bilgan faktlari va qiziqtirgan savollarini yozadi.',
          ru: 'Студенты фиксируют известные факты и формулируют интересующие вопросы.',
          en: 'Students record existing facts and questions they want answered during the lesson.',
        },
        minutes: 5,
      },
      {
        title: { uz: 'Asosiy maʼruza yoki matn bilan ishlash', ru: 'Изучение нового материала', en: 'Explore Lesson Content' },
        detail: {
          uz: 'Yangi mavzu tushuntiriladi; talabalar oʻz savollariga javoblarni belgilab boradi.',
          ru: 'Изучается материал; обучающиеся отмечают ответы на поставленные вопросы.',
          en: 'Deliver instruction or reading while students track answers to their inquiry questions.',
        },
        minutes: 8,
      },
      {
        title: { uz: '«Bilib oldim» ustuni va umumlashtirish', ru: 'Колонка «Узнал» и итоги', en: 'Synthesize Learned Column' },
        detail: {
          uz: 'Dars yakunida uchinchi ustun toʻldiriladi va javobsiz qolgan savollar keyingi darsga oʻtkaziladi.',
          ru: 'В конце заполняется третья колонка; оставшиеся вопросы переносятся на самостоятельную работу.',
          en: 'Complete column three together and capture open questions for follow-up study.',
        },
        minutes: 5,
      },
    ],
    teacherTips: {
      uz: [
        'Birinchi ustunda xato fikr aytilsa ham tanqid qilmang — dars oxirida talaba oʻzi tuzatadi.',
        'Katta auditoriyada juftlikda 2 daqiqa muhokama qildirib, soʻng proyektorga kiriting.',
      ],
      ru: [
        'Не исправляйте ошибочные гипотезы в первой колонке сразу — дайте студентам скорректировать их в конце.',
        'В большой аудитории организуйте 2-минутное обсуждение в парах перед заполнением общей доски.',
      ],
      en: [
        'Avoid correcting misconceptions immediately in column one — let students self-correct in column three.',
        'In large lectures, run a 2-minute pair share before collecting ideas onto the projector board.',
      ],
    },
    assessmentCriteria: {
      uz: ['Mavzuga mos kamida 2 ta aniq savol qoʻyilgani', 'Yakuniy ustunda asosiy atamalar toʻgʻri izohlangani'],
      ru: ['Сформулировано не менее 2 содержательных вопросов', 'В третьей колонке точно отражены ключевые понятия'],
      en: ['At least 2 focused inquiry questions formulated', 'Key lesson concepts accurately synthesized in column three'],
    },
    sampleTopic: {
      uz: 'Sunʼiy intellekt va taʼlim texnologiyalari',
      ru: 'Искусственный интеллект в образовании',
      en: 'Artificial Intelligence in Education',
    },
    sampleItems: {
      uz: [
        'B|Matn va tasvir yaratuvchi neyrotarmoqlar mavjud',
        'B|Avtomatik tarjima va test tekshirishda qoʻllaniladi',
        'W|Dars jarayonida adolatli baholashni qanday taʼminlash mumkin?',
        'W|Maʼlumotlar xavfsizligi qanday himoyalanadi?',
        'L|Moslashuvchan mashqlar har bir talabaning tezligiga moslashadi',
      ],
      ru: [
        'B|Существуют нейросети для генерации текста и изображений',
        'B|Применяется для автоматического перевода и проверки тестов',
        'W|Как обеспечить объективность оценивания на занятии?',
        'W|Как защитить персональные данные студентов?',
        'L|Адаптивные тренажёры подстраиваются под темп каждого ученика',
      ],
      en: [
        'B|Generative models can synthesize text and diagrams',
        'B|Used for instant translation and formative feedback',
        'W|How do we maintain academic integrity in assessments?',
        'W|How is student privacy safeguarded?',
        'L|Adaptive practice adjusts difficulty to each learner pace',
      ],
    },
    author: 'DarsLab Open Community',
    license: 'MIT',
  },
  {
    id: 'concept-cluster',
    code: 'M-02',
    accentColor: '#17A673',
    toolEngine: 'board_cluster',
    title: {
      uz: '«Klaster» (Tarmoqlar) metodi',
      ru: 'Метод «Кластер»',
      en: 'Concept Cluster Map',
    },
    subtitle: {
      uz: 'Assotsiativ tarmoqlash va tushunchalar xaritasi',
      ru: 'Ассоциативное ветвление и карта понятий',
      en: 'Associative branching and visual concept webbing',
    },
    summary: {
      uz: 'Markaziy tushuncha atrofida oʻzaro bogʻliq gʻoyalar, faktlar va tarmoqlarni tezkor vizual sxemaga jamlash usuli.',
      ru: 'Графический приём систематизации знаний вокруг ключевого понятия в виде связанных смысловых ветвей.',
      en: 'Visual brainstorming technique organizing related concepts, attributes, and sub-ideas radiating from a central core.',
    },
    goal: {
      uz: 'Erkin va tizimli fikrlashni uygʻotish, mavzulararo bogʻliqliklarni koʻrish va xotirada mustahkamlash.',
      ru: 'Развить системное и ассоциативное мышление, выявить связи между терминами и закрепить структуру темы.',
      en: 'Stimulate associative thinking, reveal structural links across subtopics, and reinforce long-term recall.',
    },
    bloomLevel: {
      uz: 'Eslash · Tushunish · Tizimlashtirish',
      ru: 'Запоминание · Понимание · Систематизация',
      en: 'Remember · Understand · Organize',
    },
    phases: ['warmup', 'practice', 'reflect'],
    format: 'hybrid',
    durationMin: 7,
    durationMax: 15,
    groupSizes: ['individual', 'pair', 'small_group', 'whole_class'],
    levels: ['school', 'lyceum', 'university'],
    tags: {
      uz: ['Klaster', 'Aqliy hujum', 'Vizual sxema', 'Tizimlashtirish'],
      ru: ['Кластер', 'Мозговой штурм', 'Визуальная схема', 'Систематизация'],
      en: ['Cluster', 'Brainstorming', 'Mind Map', 'Synthesis'],
    },
    offlineMaterials: {
      uz: ['A4 klaster andozasi yoki vatman', 'Rangli markerlar', 'Vaqt hisoblagich'],
      ru: ['Бланк кластера A4 или ватман', 'Цветные маркеры', 'Таймер'],
      en: ['A4 cluster worksheet or poster paper', 'Colored markers', 'Timer'],
    },
    steps: [
      {
        title: { uz: 'Markaziy soʻzni yozish', ru: 'Запись центрального понятия', en: 'Set the Core Concept' },
        detail: {
          uz: 'Varoq yoki ekran markaziga asosiy tushuncha yoziladi.',
          ru: 'В центре листа или экрана записывается ключевое понятие темы.',
          en: 'Write the main lesson term or phenomenon in the center node.',
        },
        minutes: 1,
      },
      {
        title: { uz: 'Birinchi darajali tarmoqlar', ru: 'Ветви первого уровня', en: 'Branch Out Primary Ideas' },
        detail: {
          uz: 'Talabalar 3–5 daqiqa davomida markaziy soʻz bilan bogʻliq asosiy yoʻnalishlarni toʻxtamasdan yozadi.',
          ru: 'В течение 3–5 минут участники непрерывно добавляют ключевые ассоциации и категории.',
          en: 'For 3–5 minutes, students rapidly generate linked sub-concepts without self-censoring.',
        },
        minutes: 5,
      },
      {
        title: { uz: 'Guruhlash va taqdimot', ru: 'Группировка и защита', en: 'Group & Present' },
        detail: {
          uz: 'Oʻxshash tarmoqlar tartibga keltiriladi va har bir guruh oʻz klasterini 1 daqiqada izohlaydi.',
          ru: 'Связанные узлы структурируются, затем группы представляют свои схемы за 1 минуту.',
          en: 'Refine duplicate branches and invite groups to explain key connections in 1 minute.',
        },
        minutes: 6,
      },
    ],
    teacherTips: {
      uz: [
        'Birinchi bosqichda gʻoyalar soniga urgʻu bering, tahrir va saralashni ikkinchi bosqichda qiling.',
        'Mavzu oxirida dastlabki klasterga yangi rangda qoʻshimcha kiritish oʻsishni yaqqol koʻrsatadi.',
      ],
      ru: [
        'На первом этапе поощряйте количество идей, а отбор оставьте на второй этап.',
        'Дополнение исходного кластера другим цветом в конце урока наглядно показывает прогресс.',
      ],
      en: [
        'Encourage quantity first and prune or categorize in the second pass.',
        'Revisit the cluster at lesson end in a second color to make learning growth visible.',
      ],
    },
    assessmentCriteria: {
      uz: ['Kamida 6 ta mantiqiy bogʻliq tarmoq yaratilgani', 'Tushunchalar oʻrtasidagi aloqa asoslab berilgani'],
      ru: ['Построено не менее 6 логически связанных узлов', 'Обоснованы связи между ветвями'],
      en: ['At least 6 logically connected branches created', 'Clear rationale given for links between nodes'],
    },
    sampleTopic: {
      uz: 'Raqamli pedagogika',
      ru: 'Цифровая педагогика',
      en: 'Digital Pedagogy',
    },
    sampleItems: {
      uz: ['Interaktiv testlar', 'Geymifikatsiya', 'Ochiq taʼlim resurslari', 'Tezkor qayta aloqa', 'Masofaviy hamkorlik', 'Maʼlumotlar tahlili'],
      ru: ['Интерактивные тесты', 'Геймификация', 'Открытые ресурсы', 'Быстрая обратная связь', 'Совместная работа', 'Аналитика обучения'],
      en: ['Interactive Quizzes', 'Gamification', 'Open Educational Resources', 'Instant Feedback', 'Peer Collaboration', 'Learning Analytics'],
    },
    author: 'DarsLab Open Community',
    license: 'MIT',
  },
  {
    id: 'fishbone-diagram',
    code: 'M-03',
    accentColor: '#E8453C',
    toolEngine: 'board_fishbone',
    title: {
      uz: '«Baliq skeleti» (Fishbone)',
      ru: 'Диаграмма «Фишбоун» (Рыбий скелет)',
      en: 'Fishbone (Ishikawa) Diagram',
    },
    subtitle: {
      uz: 'Sabab – dalil – xulosa tahlil modeli',
      ru: 'Анализ «Причина – Факт – Вывод»',
      en: 'Cause, Evidence & Conclusion Root-Cause Analysis',
    },
    summary: {
      uz: 'Murakkab muammoning asosiy sabablarini (yuqori suyaklar), ularni tasdiqlovchi faktlarni (pastki suyaklar) va umumiy yechimni (dum) tahlil qilish.',
      ru: 'Инструмент структурного анализа проблемы: голова — проблема, верхние кости — причины, нижние — факты, хвост — вывод.',
      en: 'Structured problem-analysis model separating root causes (upper ribs), supporting facts (lower ribs), and synthesized solution (tail).',
    },
    goal: {
      uz: 'Sabab-oqibat aloqalarini aniqlash, dalillarga tayangan xulosa chiqarish va jamoaviy tahlil madaniyatini oshirish.',
      ru: 'Научить выявлять причинно-следственные связи и формулировать аргументированные выводы на основе фактов.',
      en: 'Develop cause-and-effect reasoning, evidence-backed analysis, and structured group problem solving.',
    },
    bloomLevel: {
      uz: 'Tahlil · Baholash · Yaratish',
      ru: 'Анализ · Оценка · Синтез',
      en: 'Analyze · Evaluate · Synthesize',
    },
    phases: ['explain', 'practice', 'assess'],
    format: 'hybrid',
    durationMin: 15,
    durationMax: 25,
    groupSizes: ['small_group', 'whole_class'],
    levels: ['school', 'lyceum', 'university'],
    tags: {
      uz: ['Tahlil', 'Sabab-oqibat', 'Muammoli taʼlim', 'Ishikawa'],
      ru: ['Анализ', 'Причина-следствие', 'Проблемное обучение', 'Исикава'],
      en: ['Root Cause', 'Problem Solving', 'Analysis', 'Ishikawa'],
    },
    offlineMaterials: {
      uz: ['A4 Baliq skeleti ishchi varagʻi', 'Matn yoki keys bayoni', 'Qalam va marker'],
      ru: ['Бланк Фишбоун A4', 'Текст кейса или задачи', 'Ручки и маркеры'],
      en: ['A4 Fishbone template sheet', 'Case study prompt', 'Pens and markers'],
    },
    steps: [
      {
        title: { uz: 'Muammoni «Bosh» qismiga yozish', ru: 'Формулировка проблемы в «Голове»', en: 'Define Problem at Head' },
        detail: {
          uz: 'Barcha guruhlar uchun bitta aniq savol yoki muammo «Bosh» qismiga joylashtiriladi.',
          ru: 'Центральный проблемный вопрос записывается в «голове» скелета.',
          en: 'Write the focal classroom issue or research question in the Fishbone head.',
        },
        minutes: 3,
      },
      {
        title: { uz: 'Sabab va dalillarni toʻldirish', ru: 'Заполнение причин и фактов', en: 'Map Causes & Evidence' },
        detail: {
          uz: 'Yuqori qovurgʻalarga sabablar, pastki qovurgʻalarga esa har bir sababni tasdiqlovchi faktlar yoziladi.',
          ru: 'Сверху фиксируются причины проблемы, снизу — конкретные факты и доказательства.',
          en: 'Populate upper ribs with root causes and pair each with concrete facts on the lower ribs.',
        },
        minutes: 10,
      },
      {
        title: { uz: '«Dum» qismida yechim chiqarish', ru: 'Вывод и решение в «Хвосте»', en: 'Synthesize Tail Conclusion' },
        detail: {
          uz: 'Guruhlar barcha dalillarni umumlashtirib, bitta loʻnda xulosa va amaliy yechim taqdim etadi.',
          ru: 'Группы обобщают анализ и формулируют итоговое решение в «хвосте» схемы.',
          en: 'Distill all evidence into one concise, actionable conclusion in the tail.',
        },
        minutes: 7,
      },
    ],
    teacherTips: {
      uz: [
        'Har bir yuqori sabab ostida albatta kamida bitta aniq fakt boʻlishini talab qiling — umumiy gaplardan qoching.',
      ],
      ru: [
        'Требуйте, чтобы каждая причина сверху подкреплялась конкретным фактом снизу, а не общими фразами.',
      ],
      en: [
        'Require every upper cause to be anchored by at least one concrete observation or citation below it.',
      ],
    },
    assessmentCriteria: {
      uz: ['Sabab va faktlar mantiqan bir-biriga mosligi', 'Yakuniy xulosa dalillarga tayanganligi'],
      ru: ['Соответствие фактов заявленным причинам', 'Аргументированность итогового вывода'],
      en: ['Direct alignment between causes and evidence', 'Actionable, evidence-backed final conclusion'],
    },
    sampleTopic: {
      uz: 'Talabalarning darsdagi faolligi nima uchun pasayadi?',
      ru: 'Почему снижается вовлечённость студентов на лекции?',
      en: 'Why does student engagement drop during long lectures?',
    },
    sampleItems: {
      uz: [
        'Monolog formati|45 daqiqa toʻxtovsiz nazariya tinglash diqqatni charchatadi',
        'Qayta aloqa yoʻqligi|Talaba tushungan-tushunmaganini darhol bila olmaydi',
        'Amaliy misollar kamligi|Nazariya real hayotiy vaziyatga bogʻlanmay qoladi',
        'Vaqtni boʻlmaslik|Har 12 daqiqada mini-faollik oʻtkazilmaydi',
        'XULOSA|Har 10–15 daqiqada 2 daqiqalik interaktiv blits va amaliy keys qoʻshish faollikni keskin oshiradi.',
      ],
      ru: [
        'Формат монолога|Непрерывное слушание 45 минут быстро утомляет внимание',
        'Нет обратной связи|Студент не понимает, правильно ли усвоил материал',
        'Мало практики|Теория не привязана к реальным задачам',
        'Нет смены ритма|Отсутствуют мини-активности каждые 12–15 минут',
        'XULOSA|Внедрение 2-минутных интерактивных пауз и кейсов каждые 15 минут резко повышает вовлечённость.',
      ],
      en: [
        'Pure monologue|Continuous 45-minute lecturing triggers attention fatigue',
        'Zero feedback loop|Learners cannot check comprehension in real time',
        'Abstract examples|Theory feels disconnected from real practice',
        'Static pacing|No micro-activities scheduled every 12–15 minutes',
        'XULOSA|Adding 2-minute interactive checks and applied mini-cases every 15 minutes sustains engagement.',
      ],
    },
    author: 'DarsLab Open Community',
    license: 'MIT',
  },
  {
    id: 't-chart',
    code: 'M-04',
    accentColor: '#D98D0B',
    toolEngine: 'board_tchart',
    title: {
      uz: '«T-Jadval» (Taqqoslash) metodi',
      ru: 'Метод «Т-Таблица»',
      en: 'T-Chart Comparison',
    },
    subtitle: {
      uz: 'Ijobiy va salbiy tomonlarni qiyosiy tahlil qilish',
      ru: 'Сравнение двух позиций, плюсов и минусов',
      en: 'Side-by-side pros, cons, and binary comparison',
    },
    summary: {
      uz: 'Biror tushuncha, qaror yoki texnologiyaning ikki qarama-qarshi jihatini (Ha/Yoʻq, Afzallik/Kamchilik, Nazariya/Amaliyot) taqqoslash uchun eng tezkor vosita.',
      ru: 'Быстрый графический способ сопоставить две стороны явления: плюсы и минусы, «за» и «против», факт и мнение.',
      en: 'Fast two-column framework for contrasting two perspectives such as pros vs. cons, fact vs. opinion, or theory vs. practice.',
    },
    goal: {
      uz: 'Bir tomonlama fikrlashdan qochib, hodisani ikki nuqtai nazardan xolis baholash koʻnikmasini shakllantirish.',
      ru: 'Развить объективность суждений и умение видеть сильные и слабые стороны любого решения.',
      en: 'Build balanced critical judgment by examining both strengths and trade-offs of a concept or decision.',
    },
    bloomLevel: {
      uz: 'Taqqoslash · Tahlil · Baholash',
      ru: 'Сравнение · Анализ · Оценка',
      en: 'Compare · Analyze · Evaluate',
    },
    phases: ['practice', 'assess', 'reflect'],
    format: 'hybrid',
    durationMin: 8,
    durationMax: 15,
    groupSizes: ['individual', 'pair', 'small_group', 'whole_class'],
    levels: ['school', 'lyceum', 'university'],
    tags: {
      uz: ['Taqqoslash', 'Tanqidiy fikrlash', 'Bahs', 'Qaror qabul qilish'],
      ru: ['Сравнение', 'Критическое мышление', 'Дискуссия', 'Выбор'],
      en: ['Comparison', 'Pros and Cons', 'Critical Thinking', 'Evaluation'],
    },
    offlineMaterials: {
      uz: ['A4 T-jadval varagʻi', 'Qalam yoki marker'],
      ru: ['Лист A4 с Т-таблицей', 'Ручка или маркер'],
      en: ['A4 T-Chart handout', 'Pen or marker'],
    },
    steps: [
      {
        title: { uz: 'Ikki ustun nomini belgilash', ru: 'Задать названия колонок', en: 'Name Both Columns' },
        detail: {
          uz: 'Masalan: «Afzalliklar / Cheklovlar» yoki «Fakt / Shaxsiy fikr».',
          ru: 'Например: «Преимущества / Ограничения» или «Факт / Мнение».',
          en: 'Choose clear contrast labels such as Advantages / Trade-offs or Fact / Opinion.',
        },
        minutes: 2,
      },
      {
        title: { uz: 'Dalillarni yigʻish', ru: 'Сбор аргументов', en: 'Populate Both Sides' },
        detail: {
          uz: 'Talabalar har bir ustunga teng miqdorda aniq dalil yozishga harakat qiladi.',
          ru: 'Участники стремятся подобрать равное число аргументов для обеих сторон.',
          en: 'Encourage balanced entries on both columns before taking a personal stance.',
        },
        minutes: 7,
      },
      {
        title: { uz: 'Xulosa va ovoz berish', ru: 'Вывод и позиция', en: 'Synthesize Stance' },
        detail: {
          uz: 'Eng kuchli 2 ta dalil ajratib koʻrsatiladi va umumiy xulosa qabul qilinadi.',
          ru: 'Выделяются 2 самых весомых довода с каждой стороны и подводится итог.',
          en: 'Highlight the strongest point on each side and formulate a nuanced takeaway.',
        },
        minutes: 4,
      },
    ],
    teacherTips: {
      uz: [
        'Talabalarni oʻzi qoʻshilmaydigan ustunni ham toʻldirishga undang — bu empatiya va chuqur tahlilni kuchaytiradi.',
      ],
      ru: [
        'Попросите студентов сначала заполнить ту колонку, с которой они лично не согласны — это усиливает анализ.',
      ],
      en: [
        'Have students fill the opposing column first to sharpen analytical objectivity.',
      ],
    },
    assessmentCriteria: {
      uz: ['Har ikki ustunda kamida 3 tadan asosli fikr borligi', 'Dalillar takrorlanmaganligi'],
      ru: ['Не менее 3 обоснованных пунктов в каждой колонке', 'Отсутствие повторов'],
      en: ['At least 3 distinct points in each column', 'Reasoning goes beyond surface opinions'],
    },
    sampleTopic: {
      uz: 'Onlayn va anʼanaviy imtihon shakllari',
      ru: 'Онлайн-экзамен против традиционного формата',
      en: 'Online Assessment vs. Paper-Based Exams',
    },
    sampleItems: {
      uz: [
        'A|Natijalar soniya ichida avtomatik hisoblanadi',
        'A|Qogʻoz sarfi tejaladi va savollarni aralashtirish oson',
        'A|Qiyin savollar boʻyicha darhol statistika chiqadi',
        'B|Barqaror internet va zaryadlangan qurilma talab etiladi',
        'B|Koʻchirishni oldini olish uchun qoʻshimcha nazorat kerak',
      ],
      ru: [
        'A|Мгновенный автоматический подсчёт результатов',
        'A|Экономия бумаги и простое перемешивание вариантов',
        'A|Сразу доступна аналитика самых сложных вопросов',
        'B|Требуется стабильный интернет и заряженные устройства',
        'B|Нужен дополнительный контроль академической честности',
      ],
      en: [
        'A|Instant automated grading and score feedback',
        'A|Zero paper printing and effortless question shuffling',
        'A|Immediate item-difficulty analytics for instructors',
        'B|Depends on reliable Wi-Fi and charged student devices',
        'B|Requires active proctoring or OTP integrity controls',
      ],
    },
    author: 'DarsLab Open Community',
    license: 'MIT',
  },
  {
    id: 'venn-diagram',
    code: 'M-05',
    accentColor: '#7C4DFF',
    toolEngine: 'board_venn',
    title: {
      uz: '«Venn diagrammasi»',
      ru: 'Диаграмма Венна',
      en: 'Venn Diagram Matrix',
    },
    subtitle: {
      uz: 'Ikki hodisaning farqli va umumiy jihatlari',
      ru: 'Различия и общие свойства двух понятий',
      en: 'Unique traits vs. shared intersection of two concepts',
    },
    summary: {
      uz: 'Ikki tushuncha, nazariya yoki davrning faqat biriga xos xususiyatlarini chetki doiralarga, umumiy jihatlarini esa kesishma markaziga joylashtirish.',
      ru: 'Визуальное сопоставление двух объектов: уникальные черты размещаются по краям, общие — в области пересечения.',
      en: 'Classic overlapping visual organizer mapping distinct attributes on outer rings and commonalities in the central intersection.',
    },
    goal: {
      uz: 'Chuqur qiyosiy tahlil qilish, tushunchalarni aniq farqlash va umumiy qonuniyatlarni topish.',
      ru: 'Сформировать навык глубокого сопоставления, разграничения терминов и поиска общих закономерностей.',
      en: 'Strengthen comparative reasoning, conceptual precision, and pattern recognition across topics.',
    },
    bloomLevel: {
      uz: 'Tushunish · Tahlil',
      ru: 'Понимание · Анализ',
      en: 'Understand · Analyze',
    },
    phases: ['explain', 'practice', 'assess'],
    format: 'hybrid',
    durationMin: 10,
    durationMax: 18,
    groupSizes: ['individual', 'pair', 'small_group', 'whole_class'],
    levels: ['school', 'lyceum', 'university'],
    tags: {
      uz: ['Venn', 'Qiyoslash', 'Grafik organayzer', 'Tahlil'],
      ru: ['Венн', 'Сравнение', 'Графический органайзер', 'Анализ'],
      en: ['Venn', 'Compare', 'Visual Organizer', 'Analysis'],
    },
    offlineMaterials: {
      uz: ['A4 Venn diagrammasi varagʻi', 'Ikki xil rangdagi qalam'],
      ru: ['Бланк диаграммы Венна A4', 'Ручки двух цветов'],
      en: ['A4 Venn worksheet', 'Two colored pens'],
    },
    steps: [
      {
        title: { uz: 'A va B obyektlarini belgilash', ru: 'Выбор понятий A и B', en: 'Label Concept A & B' },
        detail: {
          uz: 'Taqqoslanayotgan ikki atama yoki hodisa chap va oʻng doiralarga yoziladi.',
          ru: 'Два сравниваемых понятия подписываются над левым и правым кругами.',
          en: 'Assign the two terms, theories, or eras to circles A and B.',
        },
        minutes: 2,
      },
      {
        title: { uz: 'Farqli va umumiy jihatlarni ajratish', ru: 'Заполнение различий и пересечения', en: 'Populate Unique & Shared Zones' },
        detail: {
          uz: 'Talabalar avval faqat A va faqat B ga xos xususiyatlarni, soʻng oʻrtadagi umumiylikni topadi.',
          ru: 'Сначала заполняются отличия A и B, затем общие признаки в центре.',
          en: 'Fill outer differences first, then discover overlapping properties in the center.',
        },
        minutes: 8,
      },
      {
        title: { uz: 'Oʻzaro tekshirish', ru: 'Взаимопроверка', en: 'Peer Review' },
        detail: {
          uz: 'Juftliklar varaqlarini almashtirib, bir-birining kesishmasiga 1 tadan yangi fikr qoʻshadi.',
          ru: 'Пары обмениваются листами и дополняют центральную часть одной новой идеей.',
          en: 'Pairs swap sheets and contribute one additional insight to the intersection.',
        },
        minutes: 5,
      },
    ],
    teacherTips: {
      uz: [
        'Umumiy qism (markaz) eng qiyin, ammo eng qimmatli qism — unga kamida 3 ta aniq mezon kiritilishini soʻrang.',
      ],
      ru: [
        'Центральная область пересечения самая ценная — попросите найти минимум 3 нетривиальных сходства.',
      ],
      en: [
        'The center intersection builds the deepest transfer — ask for at least 3 non-obvious shared traits.',
      ],
    },
    assessmentCriteria: {
      uz: ['A va B xususiyatlari chalkashtirilmaganligi', 'Kesishmada aniq umumiy belgi koʻrsatilganligi'],
      ru: ['Корректное распределение признаков по зонам', 'Точно выделены общие критерии'],
      en: ['Accurate placement of unique traits', 'Meaningful shared principles captured in the overlap'],
    },
    sampleTopic: {
      uz: 'Sinxron dars vs Asinxron taʼlim',
      ru: 'Синхронное vs Асинхронное обучение',
      en: 'Synchronous vs. Asynchronous Learning',
    },
    sampleItems: {
      uz: [
        'L|Barcha talabalar bir vaqtda ulanadi',
        'L|Jonli savol-javob va darhol muhokama',
        'M|Aniq oʻquv maqsadi va baholash mezoni',
        'M|Raqamli resurslar va topshiriqlar',
        'R|Har kim oʻziga qulay vaqtda oʻrganadi',
        'R|Video va matnlarni qayta koʻrish imkoniyati',
      ],
      ru: [
        'L|Все участники подключаются одновременно',
        'L|Живая дискуссия и моментальные ответы',
        'M|Чёткая учебная цель и критерии оценки',
        'M|Использование цифровых материалов',
        'R|Гибкий индивидуальный график обучения',
        'R|Возможность пересматривать лекции в своём темпе',
      ],
      en: [
        'L|Everyone meets live at the same scheduled time',
        'L|Real-time discussion and spontaneous Q&A',
        'M|Shared learning outcomes and clear rubrics',
        'M|Structured digital resources and tasks',
        'R|Self-paced study on any schedule',
        'R|Ability to replay lessons and review deeply',
      ],
    },
    author: 'DarsLab Open Community',
    license: 'MIT',
  },
  {
    id: 'spin-wheel',
    code: 'M-06',
    accentColor: '#0E9AA7',
    toolEngine: 'wheel_spinner',
    title: {
      uz: '«Omad gʻildiragi» (Tasodifiy tanlov)',
      ru: '«Колесо выбора» (Случайный выбор)',
      en: 'Classroom Spin Wheel',
    },
    subtitle: {
      uz: 'Adolatli tasodifiy savol, vazifa yoki talaba tanlash',
      ru: 'Справедливый случайный выбор вопроса, задания или спикера',
      en: 'Fair random selection of students, prompts, or bonus tasks',
    },
    summary: {
      uz: 'Darsda «kim javob beradi?» yoki «qaysi savol tushadi?» jarayonini qiziqarli oʻyinga aylantiruvchi, tovushli jonli aylanuvchi baraban.',
      ru: 'Интерактивное колесо со звуком, превращающее выбор отвечающего или блиц-вопроса в честную и увлекательную игру.',
      en: 'Animated wheel with tactile sound effects that turns cold-calling, topic draws, or review prompts into fair classroom energy.',
    },
    goal: {
      uz: 'Barcha talabalarning teng ishtirokini taʼminlash, darsdagi diqqatni saqlash va hayajonli muhit yaratish.',
      ru: 'Обеспечить равное участие всех студентов, поддерживать внимание и снизить стресс при опросе.',
      en: 'Promote equitable participation, sustain whole-class focus, and make formative questioning engaging.',
    },
    bloomLevel: {
      uz: 'Eslash · Qoʻllash · Faol ishtirok',
      ru: 'Запоминание · Применение · Вовлечённость',
      en: 'Remember · Apply · Engagement',
    },
    phases: ['warmup', 'practice', 'assess'],
    format: 'hybrid',
    durationMin: 5,
    durationMax: 15,
    groupSizes: ['whole_class', 'small_group'],
    levels: ['school', 'lyceum', 'university'],
    tags: {
      uz: ['Oʻyin', 'Tasodifiy tanlov', 'Muz yorish', 'Proyektor'],
      ru: ['Игра', 'Случайный выбор', 'Разминка', 'Проектор'],
      en: ['Game', 'Random Picker', 'Warm-up', 'Projector'],
    },
    offlineMaterials: {
      uz: ['Kesilgan qogʻoz kartochkalar (qurʼa qutisi)', 'A4 vazifalar roʻyxati'],
      ru: ['Карточки с вопросами для жеребьёвки', 'Список заданий A4'],
      en: ['Cut paper prompt slips for a draw box', 'A4 prompt checklist'],
    },
    steps: [
      {
        title: { uz: 'Roʻyxatni kiritish', ru: 'Заполнение секторов', en: 'Load Wheel Entries' },
        detail: {
          uz: 'Talabalar ismlari, savollar yoki mavzu boʻlimlari kiritiladi.',
          ru: 'Вводятся имена студентов, темы блиц-выступлений или вопросы.',
          en: 'Enter student names, review questions, or mini-challenge prompts.',
        },
        minutes: 1,
      },
      {
        title: { uz: 'Gʻildirakni aylantirish', ru: 'Запуск колеса', en: 'Spin & Engage' },
        detail: {
          uz: 'Har bir raundda «Aylantirish» bosiladi; xohishga koʻra tanlangan band roʻyxatdan avtomatik oʻchiriladi.',
          ru: 'Запускается вращение; при включённой опции выпавший сектор исключается из следующего раунда.',
          en: 'Spin for each round; enable auto-remove so every learner or prompt gets a fair turn.',
        },
        minutes: 8,
      },
      {
        title: { uz: 'Tezkor fikr va ragʻbat', ru: 'Короткий ответ и обратная связь', en: 'Quick Feedback' },
        detail: {
          uz: 'Tanlangan ishtirokchi 30–60 soniyada javob beradi va guruh qisqa izoh qoʻshadi.',
          ru: 'Выбранный участник отвечает за 30–60 секунд, группа дополняет ответ.',
          en: 'Give 30–60 seconds to respond, optionally allowing one peer lifeline.',
        },
        minutes: 4,
      },
    ],
    teacherTips: {
      uz: [
        '«Doʻst yordami» qoidasini qoʻshing: agar talaba ikkilansa, bitta kursdoshidan yordam soʻray olsin.',
      ],
      ru: [
        'Добавьте правило «Помощь друга»: при затруднении студент может обратиться к одному одногруппнику.',
      ],
      en: [
        'Include a "Phone a Classmate" lifeline to keep participation low-anxiety and supportive.',
      ],
    },
    assessmentCriteria: {
      uz: ['Javobning aniqligi va qisqa asoslanishi', 'Auditoriya eʼtiborining saqlanishi'],
      ru: ['Точность и краткость ответа', 'Активность всей группы'],
      en: ['Clarity and accuracy of quick response', 'Inclusive classroom participation'],
    },
    sampleTopic: {
      uz: 'Tezkor refleksiya va savollar gʻildiragi',
      ru: 'Колесо быстрых вопросов и рефлексии',
      en: 'Quick Review & Reflection Wheel',
    },
    sampleItems: {
      uz: [
        'Bugungi eng muhim tushuncha',
        '1 ta hayotiy misol keltiring',
        'Eng qiyin tuyulgan joy',
        '3 ta kalit soʻz ayting',
        'Mavzu boʻyicha 1 savol tuzing',
        '1 jumlada xulosa qiling',
        'Kursdoshingiz fikrini toʻldiring',
        'Keyingi darsga taklif',
      ],
      ru: [
        'Главное понятие урока',
        'Приведите 1 жизненный пример',
        'Самый сложный момент темы',
        'Назовите 3 ключевых слова',
        'Придумайте 1 вопрос по теме',
        'Итог в одном предложении',
        'Дополните ответ одногруппника',
        'Идея для следующего занятия',
      ],
      en: [
        'Most important concept today',
        'Share 1 real-world example',
        'Trickiest part of the topic',
        'Name 3 key terms',
        'Create 1 quiz question',
        'Summarize in one sentence',
        'Build on a peer idea',
        'Question for next class',
      ],
    },
    author: 'DarsLab Open Community',
    license: 'MIT',
  },
];
