import type { PedagogicalMethod } from '../types/method';

export const METHODS_PART_2: PedagogicalMethod[] = [
  {
    id: 'team-roles',
    code: 'M-07',
    accentColor: '#1D3557',
    toolEngine: 'team_builder',
    title: {
      uz: '«Tezkor guruhlar va rollar»',
      ru: '«Быстрые команды и роли»',
      en: 'Smart Teams & Rotating Roles',
    },
    subtitle: {
      uz: 'Adolatli guruhlarga boʻlish va aniq vazifa taqsimoti',
      ru: 'Справедливое деление на команды с распределением ролей',
      en: 'Balanced random grouping with clear cooperative roles',
    },
    summary: {
      uz: 'Guruh ishida faqat bir kishi ishlab qolmasligi uchun talabalarni tasodifiy muvozanatli jamoalarga ajratib, har biriga aniq rol (Sardor, Kotib, Spiker, Taymer) biriktiruvchi metod.',
      ru: 'Приём кооперативного обучения: случайное деление на равные команды с автоматическим назначением ролей (Лидер, Секретарь, Спикер, Таймер).',
      en: 'Cooperative learning structure that forms balanced random teams and assigns accountable roles (Leader, Scribe, Speaker, Timekeeper) so everyone participates.',
    },
    goal: {
      uz: 'Jamoaviy masʼuliyatni teng taqsimlash, liderlik va hamkorlik koʻnikmalarini rivojlantirish.',
      ru: 'Обеспечить равную ответственность участников и развить навыки командной работы и презентации.',
      en: 'Eliminate free-riding in group work while practicing leadership, note-taking, and public presentation.',
    },
    bloomLevel: {
      uz: 'Qoʻllash · Hamkorlik · Yaratish',
      ru: 'Применение · Сотрудничество · Создание',
      en: 'Apply · Collaborate · Create',
    },
    phases: ['warmup', 'practice'],
    format: 'hybrid',
    durationMin: 10,
    durationMax: 30,
    groupSizes: ['small_group', 'whole_class'],
    levels: ['school', 'lyceum', 'university'],
    tags: {
      uz: ['Guruh ishi', 'Rollar', 'Hamkorlik', 'Tashkiliy vosita'],
      ru: ['Групповая работа', 'Роли', 'Кооперация', 'Организация'],
      en: ['Group Work', 'Roles', 'Cooperative Learning', 'Management'],
    },
    offlineMaterials: {
      uz: ['A4 rol kartochkalari (kesib tarqatish uchun)', 'Guruh topshiriq varagʻi'],
      ru: ['Карточки ролей A4 для раздачи', 'Лист группового задания'],
      en: ['Printable A4 role badges', 'Group task handout'],
    },
    steps: [
      {
        title: { uz: 'Guruhlarga boʻlish', ru: 'Формирование групп', en: 'Generate Balanced Teams' },
        detail: {
          uz: 'Talabalar roʻyxati kiritilib, kerakli guruhlar soni tanlanadi va rollar avtomatik taqsimlanadi.',
          ru: 'Загружается список студентов, задаётся число команд и распределяются роли.',
          en: 'Paste the class roster, choose number of teams, and assign roles in one click.',
        },
        minutes: 2,
      },
      {
        title: { uz: 'Rollar boʻyicha topshiriq bajarish', ru: 'Работа по ролям', en: 'Execute Task by Role' },
        detail: {
          uz: 'Sardor muhokamani boshqaradi, Kotib asosiy fikrlarni yozadi, Taymer vaqtni kuzatadi.',
          ru: 'Лидер ведёт обсуждение, Секретарь фиксирует идеи, Хронометрист следит за временем.',
          en: 'Leader facilitates, Scribe captures conclusions, Timekeeper tracks milestones.',
        },
        minutes: 12,
      },
      {
        title: { uz: 'Spiker taqdimoti', ru: 'Выступление спикеров', en: 'Speaker Presentations' },
        detail: {
          uz: 'Har bir guruh Spikeri 1–2 daqiqada umumiy natijani auditoriyaga taqdim etadi.',
          ru: 'Спикер каждой команды представляет результат за 1–2 минуты.',
          en: 'Each team Speaker delivers a crisp 1–2 minute summary to the class.',
        },
        minutes: 6,
      },
    ],
    teacherTips: {
      uz: [
        'Har yangi darsda rollarni almashtirib turing — shunda uyatchan talabalar ham Spiker rolini sinab koʻradi.',
      ],
      ru: [
        'Меняйте роли на каждом занятии, чтобы каждый студент попробовал себя в роли спикера и лидера.',
      ],
      en: [
        'Rotate roles every session so quieter students get structured practice as Speaker and Leader.',
      ],
    },
    assessmentCriteria: {
      uz: ['Har bir rol oʻz vazifasini bajargani', 'Belgilangan vaqt ichida aniq xulosa tayyorlangani'],
      ru: ['Чёткое выполнение каждой роли', 'Соблюдение регламента и качество вывода'],
      en: ['Visible fulfillment of each assigned role', 'Clear deliverable completed within time limit'],
    },
    sampleTopic: {
      uz: 'Keys tahlili uchun 4 guruhga taqsimot',
      ru: 'Распределение на 4 команды для разбора кейса',
      en: '4-Team Cooperative Case Study',
    },
    sampleItems: {
      uz: ['Sabrina', 'Shodiyona', 'Xushnud', 'Nodira', 'Vazira', 'Raykhon', 'Munisa', 'Sarvinoz', 'Intizor', 'Zahro', 'Shaxzoda', 'Asaloy', 'Sadoqat', 'Lobar', 'Charos', 'Batirali'],
      ru: ['Сабрина', 'Шодиёна', 'Хушнуд', 'Нодира', 'Вазира', 'Райхон', 'Муниса', 'Сарвиноз', 'Интизор', 'Захро', 'Шахзода', 'Асалой', 'Садокат', 'Лобар', 'Чарос', 'Батирали'],
      en: ['Sabrina', 'Shodiyona', 'Xushnud', 'Nodira', 'Vazira', 'Raykhon', 'Munisa', 'Sarvinoz', 'Intizor', 'Zahro', 'Shaxzoda', 'Asaloy', 'Sadoqat', 'Lobar', 'Charos', 'Batirali'],
    },
    author: 'DarsLab Open Community',
    license: 'MIT',
  },
  {
    id: 'six-thinking-hats',
    code: 'M-08',
    accentColor: '#2E5BFF',
    toolEngine: 'six_hats',
    title: {
      uz: '«Olti fikrlash qalpogʻi»',
      ru: '«Шесть шляп мышления»',
      en: 'Six Thinking Hats',
    },
    subtitle: {
      uz: 'Edvard de Bono parallel fikrlash metodikasi',
      ru: 'Метод параллельного мышления Эдварда де Боно',
      en: 'Edward de Bono parallel perspective framework',
    },
    summary: {
      uz: 'Bitta muammoni 6 xil rangdagi qalpoq nuqtai nazaridan (Faktlar, Tuygʻular, Xavflar, Foydalar, Kreativlik, Xulosa) koʻrib chiqish orqali chuqur munozara oʻtkazish.',
      ru: 'Рассмотрение одной темы с шести разных позиций: Белая (факты), Красная (эмоции), Чёрная (риски), Жёлтая (плюсы), Зелёная (идеи), Синяя (итог).',
      en: 'Analyze a single issue from six distinct perspectives — Facts, Feelings, Risks, Benefits, Creativity, and Process Summary — preventing chaotic debate.',
    },
    goal: {
      uz: 'Koʻp qirrali tanqidiy va ijodiy fikrlashni rivojlantirish, bahsda nizosiz konstruktiv tahlil oʻrgatish.',
      ru: 'Развить многогранное мышление, умение отделять факты от эмоций и находить нестандартные решения.',
      en: 'Cultivate multi-perspective reasoning, separate facts from emotion, and spark creative solutions without conflict.',
    },
    bloomLevel: {
      uz: 'Tahlil · Baholash · Yaratish',
      ru: 'Анализ · Оценка · Создание',
      en: 'Analyze · Evaluate · Create',
    },
    phases: ['practice', 'assess', 'reflect'],
    format: 'hybrid',
    durationMin: 15,
    durationMax: 30,
    groupSizes: ['small_group', 'whole_class'],
    levels: ['lyceum', 'university', 'school'],
    tags: {
      uz: ['De Bono', '6 qalpoq', 'Kreativlik', 'Munozara'],
      ru: ['Де Боно', '6 шляп', 'Креативность', 'Дискуссия'],
      en: ['De Bono', 'Six Hats', 'Creativity', 'Discussion'],
    },
    offlineMaterials: {
      uz: ['6 xil rangli A4 qalpoq kartochkalari', 'Har bir qalpoq uchun savollar varagʻi'],
      ru: ['6 цветных карточек шляп A4', 'Лист направляющих вопросов'],
      en: ['6 printable color-coded hat cards', 'Guiding prompt worksheet'],
    },
    steps: [
      {
        title: { uz: '6 guruhga qalpoq taqsimlash', ru: 'Распределение шляп по группам', en: 'Assign the Six Hats' },
        detail: {
          uz: 'Har bir guruhga bitta rangdagi qalpoq va uning asosiy vazifasi beriladi.',
          ru: 'Каждая группа получает одну шляпу и чёткую инструкцию своей роли.',
          en: 'Assign each team one hat color and review its guiding lens.',
        },
        minutes: 3,
      },
      {
        title: { uz: 'Qalpoq nuqtai nazaridan tahlil', ru: 'Обсуждение в заданной роли', en: 'Perspective Brainstorm' },
        detail: {
          uz: 'Guruhlar 7–8 daqiqa davomida faqat oʻz qalpogʻi doirasida fikr va dalillar tayyorlaydi.',
          ru: 'За 7–8 минут команды готовят аргументы строго в рамках своей шляпы.',
          en: 'Teams spend 7–8 minutes generating points strictly inside their assigned perspective.',
        },
        minutes: 8,
      },
      {
        title: { uz: 'Navbatma-navbat taqdimot va Koʻk qalpoq xulosasi', ru: 'Выступления и итог Синей шляпы', en: 'Present & Blue Hat Synthesis' },
        detail: {
          uz: 'Oq, Qizil, Qora, Sariq va Yashil qalpoqlar soʻzga chiqadi; oxirida Koʻk qalpoq barcha fikrlarni umumlashtiradi.',
          ru: 'По очереди выступают все шляпы; Синяя шляпа подводит структурированный итог.',
          en: 'Each hat presents briefly; the Blue Hat closes with an integrated action summary.',
        },
        minutes: 10,
      },
    ],
    teacherTips: {
      uz: [
        'Qora qalpoqni faqat tanqid emas, «xavflarni oldindan koʻrish» deb taʼriflang — shunda guruh yanada foydali taklif beradi.',
      ],
      ru: [
        'Подавайте Чёрную шляпу не как «критику», а как «оценку рисков» — это делает обсуждение конструктивным.',
      ],
      en: [
        'Frame the Black Hat as prudent risk-spotting rather than negativity so feedback stays constructive.',
      ],
    },
    assessmentCriteria: {
      uz: ['Guruhning oʻz qalpogʻi chegarasidan chiqmaganligi', 'Koʻk qalpoq xulosasida barcha nuqtai nazarlar aks etganligi'],
      ru: ['Точное соблюдение роли своей шляпы', 'Полнота итогового синтеза Синей шляпы'],
      en: ['Fidelity to assigned perspective', 'Balanced synthesis by the Blue Hat'],
    },
    sampleTopic: {
      uz: 'Universitetda barcha imtihonlarni raqamli platformaga oʻtkazish',
      ru: 'Перевод всех экзаменов университета на цифровую платформу',
      en: 'Transitioning All University Exams to Digital Platforms',
    },
    sampleItems: {
      uz: ['Oq qalpoq (Faktlar)', 'Qizil qalpoq (Tuygʻular)', 'Qora qalpoq (Xavflar)', 'Sariq qalpoq (Foydalar)', 'Yashil qalpoq (Gʻoyalar)', 'Koʻk qalpoq (Xulosa)'],
      ru: ['Белая шляпа (Факты)', 'Красная шляпа (Эмоции)', 'Чёрная шляпа (Риски)', 'Жёлтая шляпа (Плюсы)', 'Зелёная шляпа (Идеи)', 'Синяя шляпа (Итог)'],
      en: ['White Hat (Facts)', 'Red Hat (Feelings)', 'Black Hat (Risks)', 'Yellow Hat (Benefits)', 'Green Hat (Creativity)', 'Blue Hat (Summary)'],
    },
    author: 'DarsLab Open Community',
    license: 'MIT',
  },
  {
    id: 'cinquain-builder',
    code: 'M-09',
    accentColor: '#17A673',
    toolEngine: 'cinquain',
    title: {
      uz: '«Sinkveyn» (5 qatorli sintez)',
      ru: '«Синквейн» (5-строчный синтез)',
      en: 'Cinquain 5-Line Synthesis',
    },
    subtitle: {
      uz: 'Qisqa va loʻnda tushuncha xulosasi (1-2-3-4-1)',
      ru: 'Лаконичное обобщение темы по формуле 1-2-3-4-1',
      en: 'Concise 5-line conceptual distillation (1-2-3-4-1)',
    },
    summary: {
      uz: 'Dars oxirida katta mavzuning mohiyatini atigi 5 qatorda (1 ot, 2 sifat, 3 feʼl, 4 soʻzli jumla, 1 sinonim) ifodalashga oʻrgatuvchi refleksiya usuli.',
      ru: 'Приём рефлексии: сжать главную суть целой темы в пять строк по строгой схеме (1 существительное, 2 прилагательных, 3 глагола, фраза из 4 слов, 1 синоним).',
      en: 'High-impact reflection strategy compressing a full lesson concept into five structured lines: 1 noun, 2 adjectives, 3 verbs, 4-word phrase, 1 synonym.',
    },
    goal: {
      uz: 'Axborotni saralash, eng muhim mohiyatni ajratish va soʻz boyligini oshirish.',
      ru: 'Развить навык выделения главного, точного подбора терминов и лаконичного выражения мысли.',
      en: 'Sharpen conceptual distillation, precise vocabulary selection, and reflective summarization.',
    },
    bloomLevel: {
      uz: 'Tushunish · Sintez · Yaratish',
      ru: 'Понимание · Синтез · Творчество',
      en: 'Understand · Synthesize · Create',
    },
    phases: ['reflect', 'assess'],
    format: 'hybrid',
    durationMin: 5,
    durationMax: 10,
    groupSizes: ['individual', 'pair', 'whole_class'],
    levels: ['school', 'lyceum', 'university'],
    tags: {
      uz: ['Sinkveyn', 'Refleksiya', 'Xulosa', 'Ijodiy yozuv'],
      ru: ['Синквейн', 'Рефлексия', 'Обобщение', 'Творчество'],
      en: ['Cinquain', 'Reflection', 'Summary', 'Synthesis'],
    },
    offlineMaterials: {
      uz: ['A4 Sinkveyn shabloni (1 betda 2 ta karta)', 'Ruchka'],
      ru: ['Шаблон синквейна A4 (2 карточки на лист)', 'Ручка'],
      en: ['A4 Cinquain template (2 cards per sheet)', 'Pen'],
    },
    steps: [
      {
        title: { uz: '1-2-3-4-1 formulasini koʻrsatish', ru: 'Объяснение формулы 1-2-3-4-1', en: 'Show the 1-2-3-4-1 Formula' },
        detail: {
          uz: 'Bitta tayyor namuna ekranda koʻrsatiladi va har bir qator qoidasi eslatiladi.',
          ru: 'На экране показывается готовый пример синквейна.',
          en: 'Display one completed example on the projector to model the five lines.',
        },
        minutes: 2,
      },
      {
        title: { uz: 'Mustaqil yoki juftlikda yozish', ru: 'Составление синквейна', en: 'Draft Cinquains' },
        detail: {
          uz: 'Talabalar 3–4 daqiqada mavzu boʻyicha oʻz sinkveynini tuzadi.',
          ru: 'Участники за 3–4 минуты составляют собственный синквейн по теме.',
          en: 'Learners craft their 5-line poem individually or in pairs in 3–4 minutes.',
        },
        minutes: 4,
      },
      {
        title: { uz: 'Eng sara kartalarni oʻqish', ru: 'Чтение лучших карточек', en: 'Showcase Best Cards' },
        detail: {
          uz: '3–4 ta eng aniq sinkveyn ekranda namoyish qilinadi va muhokama qilinadi.',
          ru: '3–4 наиболее точных синквейна зачитываются и обсуждаются в аудитории.',
          en: 'Share 3–4 standout cinquains on the projector to wrap up the lesson.',
        },
        minutes: 3,
      },
    ],
    teacherTips: {
      uz: [
        'Boshlangʻich bosqichda oxirgi qatorni (sinonimni) topishda qiynalgan talabalarga 3 ta kalit soʻz taklif qiling.',
      ],
      ru: [
        'Если студенты затрудняются с 5-й строкой, предложите сформулировать её как «одно слово-ассоциацию».',
      ],
      en: [
        'Prompt learners who get stuck on line five to think of a one-word metaphor for the concept.',
      ],
    },
    assessmentCriteria: {
      uz: ['5 qator tuzilmasi saqlangani', '4-qator mavzu mohiyatini toʻgʻri ochib bergani'],
      ru: ['Соблюдена структура 1-2-3-4-1', '4-я строка точно передаёт суть понятия'],
      en: ['Follows 1-2-3-4-1 structure', 'Line 4 captures authentic conceptual meaning'],
    },
    sampleTopic: {
      uz: 'Algoritm',
      ru: 'Алгоритм',
      en: 'Algorithm',
    },
    sampleItems: {
      uz: ['Algoritm', 'Aniq, izchil', 'Rejalashtiradi, bajaradi, yechadi', 'Murakkab masalaga qadamma-qadam yoʻl', 'Tizim'],
      ru: ['Алгоритм', 'Точный, логичный', 'Упорядочивает, вычисляет, решает', 'Пошаговый путь к решению задачи', 'Система'],
      en: ['Algorithm', 'Precise, logical', 'Structures, computes, solves', 'Stepwise path toward clear solutions', 'Blueprint'],
    },
    author: 'DarsLab Open Community',
    license: 'MIT',
  },
  {
    id: 'term-matching',
    code: 'M-10',
    accentColor: '#7C4DFF',
    toolEngine: 'matching_cards',
    title: {
      uz: '«Juftini top» (Atama va Taʼrif)',
      ru: '«Найди пару» (Термин и Определение)',
      en: 'Term & Definition Matching',
    },
    subtitle: {
      uz: 'Xotira oʻyini va Flashcard takrorlash tizimi',
      ru: 'Игра «Мемори» и карточки для повторения',
      en: 'Memory pair matching and flip flashcards',
    },
    summary: {
      uz: 'Oʻqituvchi oʻz fanidagi atamalar va ularning taʼriflarini kiritadi; platforma ularni ham jonli «Juftini top» oʻyiniga, ham kesib tarqatiladigan A4 kartochkalarga aylantiradi.',
      ru: 'Преподаватель вводит пары «термин = определение», а платформа сразу создаёт игру «Мемори», режим флеш-карточек и печатный лист A4 для вырезания.',
      en: 'Enter any Term = Definition pairs to launch an interactive Memory matching game, a Flashcard deck, and printable A4 cut-out matching cards.',
    },
    goal: {
      uz: 'Yangi terminologiyani oʻyin orqali tez oʻzlashtirish va faol eslab qolish (active recall).',
      ru: 'Быстрое и прочное усвоение терминологии через активное припоминание и игровой формат.',
      en: 'Accelerate vocabulary mastery through active recall and engaging team pattern matching.',
    },
    bloomLevel: {
      uz: 'Eslash · Tushunish',
      ru: 'Запоминание · Понимание',
      en: 'Remember · Understand',
    },
    phases: ['warmup', 'practice', 'assess'],
    format: 'hybrid',
    durationMin: 8,
    durationMax: 15,
    groupSizes: ['individual', 'pair', 'small_group', 'whole_class'],
    levels: ['school', 'lyceum', 'university'],
    tags: {
      uz: ['Atamalar', 'Xotira oʻyini', 'Flashcard', 'Mustahkamlash'],
      ru: ['Термины', 'Мемори', 'Флеш-карточки', 'Закрепление'],
      en: ['Vocabulary', 'Memory Game', 'Flashcards', 'Active Recall'],
    },
    offlineMaterials: {
      uz: ['A4 kesiladigan juft kartochkalar toʻplami', 'Qaychi va konvert'],
      ru: ['Печатные карточки A4 для вырезания', 'Ножницы и конверт'],
      en: ['Printable A4 cut-out matching cards', 'Scissors and envelope'],
    },
    steps: [
      {
        title: { uz: 'Juftliklarni tanlash yoki kiritish', ru: 'Подготовка пар терминов', en: 'Load Term Pairs' },
        detail: {
          uz: '6–8 ta asosiy atama va qisqa taʼrif kiritiladi (yoki tayyor namunadan foydalaniladi).',
          ru: 'Задаётся 6–8 ключевых терминов с краткими определениями.',
          en: 'Enter 6–8 essential course terms with crisp definitions.',
        },
        minutes: 2,
      },
      {
        title: { uz: 'Jamoaviy juft topish', ru: 'Командный поиск пар', en: 'Team Matching Rounds' },
        detail: {
          uz: 'Jamoalar navbat bilan 2 ta karta ochadi; toʻgʻri juftlik topsa qoʻshimcha yurish oladi.',
          ru: 'Команды по очереди открывают по 2 карточки; при совпадении получают дополнительный ход.',
          en: 'Teams take turns flipping 2 cards; a correct match earns a point and bonus turn.',
        },
        minutes: 8,
      },
      {
        title: { uz: 'Flashcard mustahkamlash', ru: 'Повторение по карточкам', en: 'Flashcard Recap' },
        detail: {
          uz: 'Oxirida Flashcard rejimida barcha atamalar 1 daqiqada tezkor qaytariladi.',
          ru: 'В конце все термины за 1 минуту повторяются в режиме флеш-карточек.',
          en: 'Switch to Flashcard mode for a 60-second rapid-fire review.',
        },
        minutes: 2,
      },
    ],
    teacherTips: {
      uz: [
        'Offline darsda atamalar va taʼriflarni 2 xil rangli qogʻozda chiqarsangiz, guruhlar tezroq ishlaydi.',
      ],
      ru: [
        'В офлайн-формате печатайте термины и определения на бумаге разного цвета для удобства групп.',
      ],
      en: [
        'For offline groups, print terms and definitions on two paper colors to speed up sorting.',
      ],
    },
    assessmentCriteria: {
      uz: ['Barcha juftliklarning xatosiz topilishi', 'Talabaning atamani oʻz soʻzi bilan misol keltira olishi'],
      ru: ['Точное сопоставление всех пар', 'Умение привести собственный пример к термину'],
      en: ['Accurate matching of all concept pairs', 'Ability to give an original example per term'],
    },
    sampleTopic: {
      uz: 'Pedagogik baholash atamalari',
      ru: 'Термины педагогического оценивания',
      en: 'Assessment & Pedagogy Terms',
    },
    sampleItems: {
      uz: [
        'Formativ baholash = Dars davomida oʻrganishni yaxshilash uchun beriladigan tezkor qayta aloqa',
        'Summativ baholash = Mavzu yoki semestr yakunidagi umumiy natijani oʻlchash',
        'Rubrika = Ish sifatini aniq darajalar boʻyicha baholaydigan mezonlar jadvali',
        'Refleksiya = Talabaning oʻz oʻrganish jarayonini tahlil qilib xulosa chiqarishi',
        'Geymifikatsiya = Dars motivatsiyasini oshirish uchun oʻyin mexanikalarini qoʻllash',
        'Differensiatsiya = Topshiriqlarni talabalarning bilim darajasiga moslashtirish',
      ],
      ru: [
        'Формативное оценивание = Оперативная обратная связь в ходе урока для улучшения обучения',
        'Суммативное оценивание = Итоговая проверка результатов в конце модуля или семестра',
        'Рубрика = Таблица чётких критериев и уровней качества выполнения работы',
        'Рефлексия = Осознанный анализ студентом собственного прогресса и трудностей',
        'Геймификация = Применение игровых механик для повышения учебной мотивации',
        'Дифференциация = Адаптация заданий под разный темп и уровень подготовки',
      ],
      en: [
        'Formative Assessment = Ongoing low-stakes feedback during learning to guide improvement',
        'Summative Assessment = End-of-unit evaluation measuring overall mastery',
        'Rubric = Explicit criteria matrix defining performance levels',
        'Reflection = Metacognitive review of what was learned and how',
        'Gamification = Applying game mechanics to boost classroom engagement',
        'Differentiation = Tailoring instruction and tasks to diverse learner needs',
      ],
    },
    author: 'DarsLab Open Community',
    license: 'MIT',
  },
  {
    id: 'classroom-bingo',
    code: 'M-11',
    accentColor: '#E8453C',
    toolEngine: 'bingo_game',
    title: {
      uz: '«Atamalar BINGO» oʻyini',
      ru: 'Учебное «БИНГО терминов»',
      en: 'Classroom Vocabulary BINGO',
    },
    subtitle: {
      uz: 'Jonli taʼrif eʼlon qiluvchi + 6 ta har xil A4 BINGO kartasi',
      ru: 'Генератор определений + 6 уникальных печатных бланков A4',
      en: 'Live clue caller + 6 unique randomized A4 student boards',
    },
    summary: {
      uz: 'Oʻqituvchi ekranda taʼrifni oʻqiydi, talabalar esa oʻz kataklaridan toʻgʻri atamani topib belgilaydi. 1 bosishda oflayn sinf uchun 6 ta har xil aralashtirilgan A4 BINGO kartasini chop etadi.',
      ru: 'Преподаватель зачитывает определения, а студенты находят и зачёркивают термины на бланках. В 1 клик печатает 6 разных перемешанных карточек A4.',
      en: 'Teacher draws definitions aloud while learners locate matching terms on unique grids. Generates both a live board and 6 unique printable A4 cards in one click.',
    },
    goal: {
      uz: 'Butun auditoriyani faol tinglashga jalb etish va atamalar bilan taʼriflarni tezkor bogʻlash.',
      ru: 'Вовлечь всю аудиторию в активное слушание и быстрое сопоставление терминов с определениями.',
      en: 'Engage the entire room in active listening and rapid concept-to-definition retrieval.',
    },
    bloomLevel: {
      uz: 'Eslash · Tushunish · Tezkor aniqlash',
      ru: 'Запоминание · Понимание · Распознавание',
      en: 'Remember · Understand · Recognition',
    },
    phases: ['practice', 'assess'],
    format: 'hybrid',
    durationMin: 10,
    durationMax: 20,
    groupSizes: ['whole_class', 'small_group'],
    levels: ['school', 'lyceum', 'university'],
    tags: {
      uz: ['BINGO', 'Oʻyin', 'A4 tarqatma', 'Takrorlash'],
      ru: ['БИНГО', 'Игра', 'Печать A4', 'Повторение'],
      en: ['BINGO', 'Game', 'A4 Handout', 'Review'],
    },
    offlineMaterials: {
      uz: ['A4 chop etilgan 6+ har xil BINGO varaqalari', 'Qalam yoki rangli belgilagichlar'],
      ru: ['Распечатанные бланки БИНГО A4', 'Карандаши или фишки'],
      en: ['Printed unique A4 BINGO cards', 'Pencils or markers'],
    },
    steps: [
      {
        title: { uz: 'BINGO kartalarini tayyorlash', ru: 'Подготовка карточек БИНГО', en: 'Prepare BINGO Grids' },
        detail: {
          uz: 'Oflayn dars uchun 6 ta aralashtirilgan A4 karta chop etiladi yoki ekrandagi oʻyin ochiladi.',
          ru: 'Для офлайн-урока распечатываются уникальные карточки A4 или запускается онлайн-доска.',
          en: 'Print randomized A4 sheets for offline rooms or launch the live grid.',
        },
        minutes: 2,
      },
      {
        title: { uz: 'Taʼriflarni ketma-ket chiqarish', ru: 'Поочерёдный вывод определений', en: 'Draw Clues Aloud' },
        detail: {
          uz: 'Oʻqituvchi atama nomini aytmasdan faqat taʼrifni oʻqiydi; talaba toʻgʻri atamani topib belgilaydi.',
          ru: 'Преподаватель читает только определение, не называя термин; студенты ищут слово в сетке.',
          en: 'Read each drawn definition without naming the term while students mark matching cells.',
        },
        minutes: 10,
      },
      {
        title: { uz: 'BINGO tekshiruvi', ru: 'Проверка БИНГО', en: 'Verify BINGO Line' },
        detail: {
          uz: 'Gorizontal, vertikal yoki diagonal qator toʻldirgan birinchi talaba atamalarni izohlab gʻolib boʻladi.',
          ru: 'Первый студент, собравший линию, зачитывает свои термины и подтверждает их определения.',
          en: 'First student to complete a row, column, or diagonal reads back the terms to verify.',
        },
        minutes: 3,
      },
    ],
    teacherTips: {
      uz: [
        'BINGO eʼlon qilgan talabadan qatordagi har bir atamaga bitta qisqa misol aytishni soʻrang — shunda tasodifiy belgilash boʻlmaydi.',
      ],
      ru: [
        'Попросите победителя кратко пояснить каждый термин в своей линии, чтобы исключить угадывание.',
      ],
      en: [
        'Have the winning student explain one term in their line before awarding the round to prevent guessing.',
      ],
    },
    assessmentCriteria: {
      uz: ['Taʼrif boʻyicha atamani xatosiz topish', 'BINGO qatorini ogʻzaki asoslab berish'],
      ru: ['Безошибочное узнавание терминов по определениям', 'Устное подтверждение линии'],
      en: ['Accurate term recognition from spoken clues', 'Verbal verification of winning line'],
    },
    sampleTopic: {
      uz: 'Informatika va veb-texnologiyalar atamalari',
      ru: 'Термины информатики и веб-технологий',
      en: 'Computer Science & Web Terms',
    },
    sampleItems: {
      uz: [
        'HTML = Veb-sahifaning tuzilishini belgilaydigan belgilash tili',
        'CSS = Sahifa ranglari, shriftlari va joylashuvini bezaydigan uslub tili',
        'API = Ikki dastur oʻrtasida maʼlumot almashish interfeysi',
        'HTTPS = Shifrlangan va xavfsiz veb-aloqa protokoli',
        'DNS = Domen nomini IP-manzilga aylantiruvchi tizim',
        'Git = Kod oʻzgarishlarini kuzatib boruvchi versiya nazorati tizimi',
        'SQL = Maʼlumotlar bazasidan maʼlumot soʻrash va boshqarish tili',
        'PWA = Brauzerdan oʻrnatilib oflayn ishlay oladigan veb-ilova',
        'Open Source = Kodi barcha uchun ochiq va erkin rivojlantiriladigan dastur',
        'Cache = Maʼlumotni tezroq yuklash uchun vaqtincha saqlovchi xotira',
        'Cloud = Internet orqali taqdim etiladigan server va saqlash resurslari',
        'UX = Foydalanuvchining ilovadan foydalanish qulayligi va tajribasi',
      ],
      ru: [
        'HTML = Язык разметки структуры веб-страницы',
        'CSS = Язык стилей для оформления цветов, шрифтов и макета',
        'API = Интерфейс обмена данными между программами',
        'HTTPS = Защищённый протокол передачи веб-данных с шифрованием',
        'DNS = Система преобразования доменных имён в IP-адреса',
        'Git = Система контроля версий для отслеживания изменений кода',
        'SQL = Язык запросов для работы с реляционными базами данных',
        'PWA = Веб-приложение с поддержкой установки и офлайн-работы',
        'Open Source = ПО с открытым исходным кодом для сообщества',
        'Cache = Временное хранилище для ускорения загрузки данных',
        'Cloud = Облачная инфраструктура серверов и хранилищ в сети',
        'UX = Удобство и общий опыт взаимодействия пользователя с интерфейсом',
      ],
      en: [
        'HTML = Markup language defining web page structure',
        'CSS = Stylesheet language controlling layout, colors, and typography',
        'API = Structured interface for software systems to communicate',
        'HTTPS = Encrypted secure protocol for web communication',
        'DNS = Directory translating domain names into IP addresses',
        'Git = Distributed version control system tracking code history',
        'SQL = Standard language for querying relational databases',
        'PWA = Web app installable on devices with offline caching',
        'Open Source = Software with publicly inspectable and shareable source code',
        'Cache = Fast temporary storage layer speeding up repeated loads',
        'Cloud = On-demand remote servers and storage accessed over networks',
        'UX = Overall usability and quality of a user interaction experience',
      ],
    },
    author: 'DarsLab Open Community',
    license: 'MIT',
  },
  {
    id: 'blitz-debate',
    code: 'M-12',
    accentColor: '#D98D0B',
    toolEngine: 'debate_blitz',
    title: {
      uz: '«Blits-Debat va Ha/Yoʻq» arenasi',
      ru: '«Блиц-Дебаты и Да/Нет»',
      en: 'Blitz Debate & True/False Arena',
    },
    subtitle: {
      uz: 'Vaqt chegarali munozara taymeri va tezkor ha/yoʻq oʻyini',
      ru: 'Таймер раундов дебатов и скоростной блиц «Верно / Неверно»',
      en: 'Timed team debate board and rapid True/False verification game',
    },
    summary: {
      uz: 'Ikki jamoa oʻrtasida qatʼiy reglamentli mini-debat (kirish, raddiya, xulosa) hamda auditoriyani uygʻotadigan izohli «Ha / Yoʻq» blits oʻyini.',
      ru: 'Два режима в одном инструменте: структурированные мини-дебаты по таймеру и командный блиц «Верно / Неверно» с разбором ответов.',
      en: 'Dual classroom engine combining structured timed team debates (opening, rebuttal, closing) with a rapid-fire True/False blitz deck.',
    },
    goal: {
      uz: 'Dalillash madaniyati, notiqlik, vaqtga rioya qilish va tezda toʻgʻri xulosa chiqarishni shakllantirish.',
      ru: 'Сформировать культуру аргументации, ораторские навыки, дисциплину времени и проверку фактов.',
      en: 'Build persuasive argumentation, concise public speaking, active listening, and quick misconception checking.',
    },
    bloomLevel: {
      uz: 'Tahlil · Baholash · Dalillash',
      ru: 'Анализ · Оценка · Аргументация',
      en: 'Analyze · Evaluate · Argue',
    },
    phases: ['practice', 'assess'],
    format: 'hybrid',
    durationMin: 15,
    durationMax: 30,
    groupSizes: ['small_group', 'whole_class'],
    levels: ['lyceum', 'university', 'school'],
    tags: {
      uz: ['Debat', 'Ha/Yoʻq', 'Notiqlik', 'Jamoaviy oʻyin'],
      ru: ['Дебаты', 'Да/Нет', 'Ораторское искусство', 'Командная игра'],
      en: ['Debate', 'True/False', 'Public Speaking', 'Team Game'],
    },
    offlineMaterials: {
      uz: ['A4 Debat dalillar jadvali', 'Yashil (HA) va Qizil (YOʻQ) ovoz kartochkalari', 'Sekundomer'],
      ru: ['Бланк аргументов A4', 'Карточки голосования «Да» и «Нет»', 'Секундомер'],
      en: ['A4 Debate argument sheet', 'Green (YES) & Red (NO) response cards', 'Stopwatch'],
    },
    steps: [
      {
        title: { uz: 'Tezisni eʼlon qilish va pozitsiya tanlash', ru: 'Объявление тезиса и сторон', en: 'Announce Motion & Sides' },
        detail: {
          uz: 'Auditoriya «Tasdiqlovchi» va «Inkor qiluvchi» jamoalarga ajratiladi.',
          ru: 'Аудитория делится на команды «Утверждение» и «Оппозиция».',
          en: 'Split the room into Affirmative and Opposition teams around one clear motion.',
        },
        minutes: 3,
      },
      {
        title: { uz: 'Taymerli nutqlar va raddiyalar', ru: 'Раунды выступлений по таймеру', en: 'Timed Speeches & Rebuttals' },
        detail: {
          uz: 'Har bir jamoa 2 daqiqa kirish dalili va 2 daqiqa raddiya bildiradi; kuchli dalillar doskaga yoziladi.',
          ru: 'Команды выступают по 2 минуты (вступление и опровержение); ключевые доводы фиксируются на экране.',
          en: 'Teams alternate 2-minute opening and rebuttal rounds while key arguments are logged live.',
        },
        minutes: 10,
      },
      {
        title: { uz: 'Ha / Yoʻq blits tekshiruvi', ru: 'Итоговый блиц «Да / Нет»', en: 'Closing True/False Blitz' },
        detail: {
          uz: 'Yakunida 4–5 ta tezis orqali asosiy tushunchalar tekshirilib, gʻolib jamoa aniqlanadi.',
          ru: 'В финале 4–5 утверждений закрепляют факты и определяют победителя.',
          en: 'Close with 4–5 rapid True/False statements to lock in verified facts.',
        },
        minutes: 5,
      },
    ],
    teacherTips: {
      uz: [
        '«Shaxsni emas, dalilni tanqid qil» oltin qoidasini debat boshlanishida albatta eʼlon qiling.',
      ],
      ru: [
        'Перед началом дебатов обязательно озвучьте правило: «Критикуем аргумент, а не человека».',
      ],
      en: [
        'Set the golden rule upfront: challenge the argument, never the speaker.',
      ],
    },
    assessmentCriteria: {
      uz: ['Dalilning fakt va misol bilan asoslangani', 'Reglament va hurmat madaniyatiga rioya etilgani'],
      ru: ['Подкрепление доводов фактами', 'Соблюдение регламента и культуры дискуссии'],
      en: ['Claims supported by evidence or examples', 'Respectful adherence to debate timing'],
    },
    sampleTopic: {
      uz: 'Sunʼiy intellekt darsda uy vazifasini bajarishda ruxsat etilishi kerakmi?',
      ru: 'Стоит ли разрешить использование ИИ при выполнении домашних заданий?',
      en: 'Should AI assistants be permitted for university coursework?',
    },
    sampleItems: {
      uz: [
        'Ochiq manbali (MIT) dasturlarni istalgan oʻqituvchi bepul ishlatishi va moslashtirishi mumkin | HA | MIT litsenziyasi erkin foydalanish va oʻzgartirishga ruxsat beradi.',
        'Formativ baholash faqat yakuniy imtihon bahosini qoʻyish uchun ishlatiladi | YOQ | Formativ baholash dars jarayonida oʻrganishni yaxshilash uchun xizmat qiladi.',
        'PWA texnologiyasi yordamida veb-platforma internetsiz ham oflayn ochilishi mumkin | HA | Service Worker asosiy fayllarni qurilma keshida saqlab turadi.',
        'Sinkveyn metodida har bir qatorda aniq 5 tadan soʻz boʻlishi shart | YOQ | Sinkveyn qoidasi 1-2-3-4-1 koʻrinishida boʻladi.',
      ],
      ru: [
        'Программы под лицензией MIT любой преподаватель может использовать и адаптировать бесплатно | HA | Лицензия MIT разрешает свободное использование и модификацию.',
        'Формативное оценивание применяется только для выставления итоговой оценки за семестр | YOQ | Оно нужно для оперативной обратной связи во время обучения.',
        'Технология PWA позволяет веб-платформе работать офлайн без интернета | HA | Service Worker кеширует интерфейс прямо в браузере.',
        'В синквейне в каждой строке обязательно должно быть ровно 5 слов | YOQ | Формула синквейна: 1-2-3-4-1.',
      ],
      en: [
        'MIT-licensed open-source tools can be freely used and adapted by any educator | HA | The MIT license permits free use, modification, and redistribution.',
        'Formative assessment is only used to assign final semester grades | YOQ | Formative assessment provides ongoing feedback to guide active learning.',
        'PWA caching allows a web platform to open offline without classroom Wi-Fi | HA | A Service Worker stores core assets locally on the device.',
        'A cinquain requires exactly five words on every single line | YOQ | A cinquain follows the 1-2-3-4-1 structure across five lines.',
      ],
    },
    author: 'DarsLab Open Community',
    license: 'MIT',
  },
];
