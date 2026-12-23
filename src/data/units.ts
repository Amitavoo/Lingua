import type { LanguageCode, Unit } from "@/types/learning";

export const units: Unit[] = [
  {
    id: "es-unit-1",
    languageCode: "es",
    order: 1,
    title: "Everyday Greetings",
    description: "Say hello, introduce yourself, and ask how someone is doing.",
    lessonIds: ["es-lesson-1", "es-lesson-2"],
  },
  {
    id: "fr-unit-1",
    languageCode: "fr",
    order: 1,
    title: "First Conversations",
    description: "Greet people politely and order at a café.",
    lessonIds: ["fr-lesson-1", "fr-lesson-2"],
  },
  {
    id: "ja-unit-1",
    languageCode: "ja",
    order: 1,
    title: "Polite Basics",
    description: "Use essential greetings and polite expressions.",
    lessonIds: ["ja-lesson-1"],
  },
];

export function getUnitsByLanguage(languageCode: LanguageCode): Unit[] {
  return units
    .filter((unit) => unit.languageCode === languageCode)
    .sort((a, b) => a.order - b.order);
}
