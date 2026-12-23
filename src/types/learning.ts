export type LanguageCode = "es" | "fr" | "ja";

export type ActivityType =
  | "vocabulary"
  | "phrase"
  | "listen_repeat"
  | "ai_teacher";

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  greeting: string;
  description: string;
}

export interface VocabularyItem {
  id: string;
  word: string;
  translation: string;
  pronunciation: string;
  example: string;
}

export interface PhraseItem {
  id: string;
  phrase: string;
  translation: string;
  pronunciation: string;
  context: string;
}

export interface LessonActivity {
  id: string;
  type: ActivityType;
  title: string;
  prompt: string;
  targetText?: string;
  translation?: string;
  options?: string[];
  correctOption?: string;
}

export interface AITeacherPrompt {
  persona: string;
  systemPrompt: string;
  openingLine: string;
  focusTopics: string[];
}

export interface Lesson {
  id: string;
  unitId: string;
  languageCode: LanguageCode;
  order: number;
  title: string;
  subtitle: string;
  xpReward: number;
  estimatedMinutes: number;
  goals: string[];
  vocabulary: VocabularyItem[];
  phrases: PhraseItem[];
  activities: LessonActivity[];
  aiTeacherPrompt: AITeacherPrompt;
}

export interface Unit {
  id: string;
  languageCode: LanguageCode;
  order: number;
  title: string;
  description: string;
  lessonIds: string[];
}
