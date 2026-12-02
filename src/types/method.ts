export type Locale = 'uz' | 'ru' | 'en';

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export interface LocalizedList {
  uz: string[];
  ru: string[];
  en: string[];
}

export type LessonPhase = 'warmup' | 'explain' | 'practice' | 'assess' | 'reflect';
export type MethodFormat = 'hybrid' | 'online' | 'offline';
export type GroupSize = 'individual' | 'pair' | 'small_group' | 'whole_class';
export type EducationLevel = 'school' | 'lyceum' | 'university';

export type ToolEngineType =
  | 'board_bbb'
  | 'board_cluster'
  | 'board_fishbone'
  | 'board_tchart'
  | 'board_venn'
  | 'wheel_spinner'
  | 'team_builder'
  | 'six_hats'
  | 'cinquain'
  | 'matching_cards'
  | 'bingo_game'
  | 'debate_blitz';

export interface MethodStep {
  title: LocalizedText;
  detail: LocalizedText;
  minutes: number;
}

export interface PedagogicalMethod {
  id: string;
  code: string;
  accentColor: string;
  toolEngine: ToolEngineType;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  goal: LocalizedText;
  bloomLevel: LocalizedText;
  phases: LessonPhase[];
  format: MethodFormat;
  durationMin: number;
  durationMax: number;
  groupSizes: GroupSize[];
  levels: EducationLevel[];
  tags: LocalizedList;
  offlineMaterials: LocalizedList;
  steps: MethodStep[];
  teacherTips: LocalizedList;
  assessmentCriteria: LocalizedList;
  sampleTopic: LocalizedText;
  sampleItems: LocalizedList;
  author: string;
  license: string;
  isCommunityLocal?: boolean;
}
