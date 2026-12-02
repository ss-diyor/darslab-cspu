# Contributing to DarsLab Open

Thank you for helping grow an open-source library of active learning methods and classroom games for teachers and students.

## How to Contribute a New Method (3 Steps)

1. Open **DarsLab Open** and navigate to the **Contribute (`Metod qoʻshish`)** studio tab.
2. Fill out the method title, pedagogical goal, summary, lesson phase, format, duration, offline materials, and step-by-step scenario, then click **Download JSON (GitHub PR)**.
3. Fork this repository, save the exported JSON under `data/community/` (or add the typed object to `src/data/`), and open a Pull Request.

## PedagogicalMethod JSON Schema

Every method must conform to `src/types/method.ts`:

```json
{
  "id": "community-snowball-discussion",
  "code": "C-01",
  "accentColor": "#1D3557",
  "toolEngine": "board_cluster",
  "title": {
    "uz": "Qor toʻpi metodi",
    "ru": "Метод «Снежный ком»",
    "en": "Snowball Discussion"
  },
  "subtitle": {
    "uz": "Bosqichma-bosqich guruhlarni kengaytirish",
    "ru": "Поэтапное укрупнение групп",
    "en": "Progressive group synthesis"
  },
  "summary": { "uz": "...", "ru": "...", "en": "..." },
  "goal": { "uz": "...", "ru": "...", "en": "..." },
  "bloomLevel": { "uz": "Tahlil va Sintez", "ru": "Анализ и Синтез", "en": "Analyze and Synthesize" },
  "phases": ["practice"],
  "format": "hybrid",
  "durationMin": 15,
  "durationMax": 20,
  "groupSizes": ["pair", "small_group", "whole_class"],
  "levels": ["school", "lyceum", "university"],
  "tags": { "uz": ["guruh"], "ru": ["группы"], "en": ["groups"] },
  "offlineMaterials": { "uz": ["A4 qogʻoz"], "ru": ["Бумага A4"], "en": ["A4 sheets"] },
  "steps": [
    {
      "title": { "uz": "1-qadam", "ru": "Шаг 1", "en": "Step 1" },
      "detail": { "uz": "...", "ru": "...", "en": "..." },
      "minutes": 5
    }
  ],
  "teacherTips": { "uz": ["..."], "ru": ["..."], "en": ["..."] },
  "assessmentCriteria": { "uz": ["..."], "ru": ["..."], "en": ["..."] },
  "sampleTopic": { "uz": "...", "ru": "...", "en": "..." },
  "sampleItems": { "uz": ["..."], "ru": ["..."], "en": ["..."] },
  "author": "Your Name",
  "license": "MIT"
}
```

## Available `toolEngine` Identifiers

- `board_bbb`
- `board_cluster`
- `board_fishbone`
- `board_tchart`
- `board_venn`
- `wheel_spinner`
- `team_builder`
- `six_hats`
- `cinquain`
- `matching_cards`
- `bingo_game`
- `debate_blitz`

## Quality Guidelines

- Keep descriptions concise, practical, and classroom-tested.
- Provide UZ, RU, and EN translations whenever possible (Uzbek or English alone is also accepted and community maintainers can help translate).
- Ensure `npm run build` completes with zero TypeScript errors before submitting a Pull Request.
- By contributing, you agree that your submission is licensed under the MIT License.
