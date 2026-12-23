import type { LanguageCode, Lesson } from "@/types/learning";

export const lessons: Lesson[] = [
  {
    id: "es-lesson-1",
    unitId: "es-unit-1",
    languageCode: "es",
    order: 1,
    title: "Saying Hello",
    subtitle: "Basic greetings & polite words",
    xpReward: 20,
    estimatedMinutes: 4,
    goals: [
      "Greet someone in the morning or afternoon",
      "Say please and thank you naturally",
    ],
    vocabulary: [
      {
        id: "es-v1",
        word: "Hola",
        translation: "Hello",
        pronunciation: "OH-lah",
        example: "¡Hola! ¿Cómo estás?",
      },
      {
        id: "es-v2",
        word: "Gracias",
        translation: "Thank you",
        pronunciation: "GRAH-syahs",
        example: "Muchas gracias por tu ayuda.",
      },
      {
        id: "es-v3",
        word: "Buenos días",
        translation: "Good morning",
        pronunciation: "BWEH-nohs DEE-ahs",
        example: "Buenos días, profesor.",
      },
    ],
    phrases: [
      {
        id: "es-p1",
        phrase: "¿Cómo estás?",
        translation: "How are you?",
        pronunciation: "KOH-moh ehs-TAHS",
        context: "Friendly greeting with someone you know",
      },
      {
        id: "es-p2",
        phrase: "Estoy bien, gracias.",
        translation: "I am fine, thank you.",
        pronunciation: "ehs-TOY byehn, GRAH-syahs",
        context: "Polite response when asked how you are",
      },
    ],
    activities: [
      {
        id: "es-a1",
        type: "vocabulary",
        title: "Match the greeting",
        prompt: "How do you say 'Hello' in Spanish?",
        options: ["Hola", "Gracias", "Adiós"],
        correctOption: "Hola",
      },
      {
        id: "es-a2",
        type: "listen_repeat",
        title: "Speak aloud",
        prompt: "Repeat the greeting clearly:",
        targetText: "¡Hola! ¿Cómo estás?",
        translation: "Hello! How are you?",
      },
      {
        id: "es-a3",
        type: "ai_teacher",
        title: "AI Audio Practice",
        prompt: "Greet your AI Spanish tutor and answer how you feel today.",
        targetText: "Hola, estoy bien, gracias.",
      },
    ],
    aiTeacherPrompt: {
      persona: "Sofia, a friendly Spanish tutor from Madrid",
      systemPrompt:
        "Speak slowly and warmly in beginner Spanish. Greet the student, ask how they are, gently correct pronunciation, and keep responses under 2 short sentences.",
      openingLine: "¡Hola! Soy Sofía. ¿Cómo estás hoy?",
      focusTopics: ["Hola", "Buenos días", "¿Cómo estás?", "Gracias"],
    },
  },
  {
    id: "es-lesson-2",
    unitId: "es-unit-1",
    languageCode: "es",
    order: 2,
    title: "Introducing Yourself",
    subtitle: "Share your name & say nice to meet you",
    xpReward: 25,
    estimatedMinutes: 5,
    goals: [
      "Introduce yourself with your name",
      "Respond with 'Mucho gusto'",
    ],
    vocabulary: [
      {
        id: "es-v4",
        word: "Me llamo",
        translation: "My name is",
        pronunciation: "meh YAH-moh",
        example: "Me llamo Alex.",
      },
      {
        id: "es-v5",
        word: "Mucho gusto",
        translation: "Nice to meet you",
        pronunciation: "MOO-choh GOOS-toh",
        example: "¡Mucho gusto en conocerte!",
      },
    ],
    phrases: [
      {
        id: "es-p3",
        phrase: "¿Cómo te llamas?",
        translation: "What is your name?",
        pronunciation: "KOH-moh teh YAH-mahs",
        context: "Asking someone's name casually",
      },
    ],
    activities: [
      {
        id: "es-a4",
        type: "phrase",
        title: "Choose the response",
        prompt: "Someone says '¿Cómo te llamas?'. How do you reply?",
        options: ["Me llamo Alex.", "Buenos días.", "Muchas gracias."],
        correctOption: "Me llamo Alex.",
      },
      {
        id: "es-a5",
        type: "ai_teacher",
        title: "AI Audio Practice",
        prompt: "Tell your AI tutor your name and say nice to meet you.",
        targetText: "Me llamo..., mucho gusto.",
      },
    ],
    aiTeacherPrompt: {
      persona: "Sofia, a friendly Spanish tutor from Madrid",
      systemPrompt:
        "Guide a beginner student through introducing themselves in Spanish. Ask their name, praise their effort, and reply with 'Mucho gusto'.",
      openingLine: "¡Hola! ¿Cómo te llamas?",
      focusTopics: ["Me llamo", "¿Cómo te llamas?", "Mucho gusto"],
    },
  },
  {
    id: "fr-lesson-1",
    unitId: "fr-unit-1",
    languageCode: "fr",
    order: 1,
    title: "Polite Greetings",
    subtitle: "Bonjour, merci & au revoir",
    xpReward: 20,
    estimatedMinutes: 4,
    goals: [
      "Use Bonjour and Merci politely",
      "Say goodbye naturally with Au revoir",
    ],
    vocabulary: [
      {
        id: "fr-v1",
        word: "Bonjour",
        translation: "Hello / Good day",
        pronunciation: "bohn-ZHOOR",
        example: "Bonjour ! Comment allez-vous ?",
      },
      {
        id: "fr-v2",
        word: "Merci",
        translation: "Thank you",
        pronunciation: "mehr-SEE",
        example: "Merci beaucoup !",
      },
      {
        id: "fr-v3",
        word: "Au revoir",
        translation: "Goodbye",
        pronunciation: "oh ruh-VWAHR",
        example: "Au revoir, à bientôt !",
      },
    ],
    phrases: [
      {
        id: "fr-p1",
        phrase: "Ça va bien, merci.",
        translation: "I'm doing well, thank you.",
        pronunciation: "sah vah byehn, mehr-SEE",
        context: "Everyday reply to 'Ça va ?'",
      },
    ],
    activities: [
      {
        id: "fr-a1",
        type: "vocabulary",
        title: "Pick the French word",
        prompt: "Which word means 'Thank you'?",
        options: ["Bonjour", "Merci", "Au revoir"],
        correctOption: "Merci",
      },
      {
        id: "fr-a2",
        type: "ai_teacher",
        title: "AI Audio Practice",
        prompt: "Say hello to your French tutor and ask how they are.",
        targetText: "Bonjour ! Ça va ?",
      },
    ],
    aiTeacherPrompt: {
      persona: "Lucas, a patient French tutor from Lyon",
      systemPrompt:
        "Speak clearly in simple beginner French. Practice greetings and polite expressions, encouraging the student to speak out loud.",
      openingLine: "Bonjour ! Je m'appelle Lucas. Ça va ?",
      focusTopics: ["Bonjour", "Merci", "Ça va bien", "Au revoir"],
    },
  },
  {
    id: "fr-lesson-2",
    unitId: "fr-unit-1",
    languageCode: "fr",
    order: 2,
    title: "At the Café",
    subtitle: "Order coffee & croissants",
    xpReward: 25,
    estimatedMinutes: 5,
    goals: [
      "Order a drink politely using 'Je voudrais'",
      "Add 's'il vous plaît' at the end of a request",
    ],
    vocabulary: [
      {
        id: "fr-v4",
        word: "Un café",
        translation: "A coffee",
        pronunciation: "uhn kah-FAY",
        example: "Un café, s'il vous plaît.",
      },
      {
        id: "fr-v5",
        word: "S'il vous plaît",
        translation: "Please",
        pronunciation: "seel voo PLEH",
        example: "Un croissant, s'il vous plaît.",
      },
    ],
    phrases: [
      {
        id: "fr-p2",
        phrase: "Je voudrais un café, s'il vous plaît.",
        translation: "I would like a coffee, please.",
        pronunciation: "zhuh voo-DREH uhn kah-FAY, seel voo PLEH",
        context: "Polite way to order at a café",
      },
    ],
    activities: [
      {
        id: "fr-a3",
        type: "listen_repeat",
        title: "Order at the counter",
        prompt: "Repeat this café order:",
        targetText: "Je voudrais un café, s'il vous plaît.",
        translation: "I would like a coffee, please.",
      },
    ],
    aiTeacherPrompt: {
      persona: "Lucas, a French café barista",
      systemPrompt:
        "Roleplay as a friendly Paris café barista. Ask the student what they would like to order and respond warmly.",
      openingLine: "Bonjour ! Qu'est-ce que vous voulez aujourd'hui ?",
      focusTopics: ["Je voudrais", "Un café", "S'il vous plaît", "Merci"],
    },
  },
  {
    id: "ja-lesson-1",
    unitId: "ja-unit-1",
    languageCode: "ja",
    order: 1,
    title: "Essential Greetings",
    subtitle: "Konnichiwa & Arigatou gozaimasu",
    xpReward: 20,
    estimatedMinutes: 4,
    goals: [
      "Say hello politely during the day",
      "Thank someone with 'Arigatou gozaimasu'",
    ],
    vocabulary: [
      {
        id: "ja-v1",
        word: "こんにちは",
        translation: "Hello",
        pronunciation: "kon-nee-chee-wah",
        example: "こんにちは、元気ですか？",
      },
      {
        id: "ja-v2",
        word: "ありがとうございます",
        translation: "Thank you (polite)",
        pronunciation: "ah-ree-gah-toh goh-zah-ee-mahs",
        example: "ありがとうございます。",
      },
    ],
    phrases: [
      {
        id: "ja-p1",
        phrase: "はじめまして",
        translation: "Nice to meet you",
        pronunciation: "hah-jee-meh-mahsh-teh",
        context: "Used when meeting someone for the first time",
      },
    ],
    activities: [
      {
        id: "ja-a1",
        type: "vocabulary",
        title: "Match the greeting",
        prompt: "Which expression means 'Thank you (polite)'?",
        options: ["こんにちは", "ありがとうございます", "はじめまして"],
        correctOption: "ありがとうございます",
      },
      {
        id: "ja-a2",
        type: "ai_teacher",
        title: "AI Audio Practice",
        prompt: "Greet your Japanese tutor and say nice to meet you.",
        targetText: "こんにちは。はじめまして。",
      },
    ],
    aiTeacherPrompt: {
      persona: "Hana, a warm Japanese tutor from Tokyo",
      systemPrompt:
        "Speak slowly in polite beginner Japanese. Help the student practice Konnichiwa, Hajimemashite, and Arigatou gozaimasu with gentle encouragement.",
      openingLine: "こんにちは！はなです。はじめまして。",
      focusTopics: ["こんにちは", "はじめまして", "ありがとうございます"],
    },
  },
];

export function getLessonsByUnit(unitId: string): Lesson[] {
  return lessons
    .filter((lesson) => lesson.unitId === unitId)
    .sort((a, b) => a.order - b.order);
}

export function getLessonsByLanguage(languageCode: LanguageCode): Lesson[] {
  return lessons
    .filter((lesson) => lesson.languageCode === languageCode)
    .sort((a, b) => a.order - b.order);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === lessonId);
}
