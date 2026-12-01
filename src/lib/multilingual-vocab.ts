/**
 * Multilingual & ESL Immersion Vocabulary Studio.
 * Supports bilingual dual-language learners with Spanish, French, Mandarin, Arabic, and English.
 * Features slow-phoneme decoding, visual flashcards, and classroom survival phrases.
 */

export type SupportedLanguage = "en" | "es" | "fr" | "zh" | "ar";

export interface TranslationData {
  word: string;
  phonetics?: string;
  pinyin?: string;
  transliteration?: string;
}

export interface MultilingualVocabItem {
  id: string;
  english: string;
  phonemes: string[];
  emoji: string;
  category: "School" | "Home" | "Food" | "Play" | "Animals" | "Body" | "Feelings" | "Colors";
  translations: {
    es: TranslationData;
    fr: TranslationData;
    zh: TranslationData;
    ar: TranslationData;
  };
  sampleSentence: {
    en: string;
    es: string;
    fr: string;
    zh: string;
    ar: string;
  };
}

export interface SurvivalPhrase {
  id: string;
  emoji: string;
  en: string;
  es: string;
  fr: string;
  zh: string;
  ar: string;
  context: string;
}

export const LANGUAGE_OPTIONS: { id: SupportedLanguage; label: string; flag: string; nativeName: string }[] = [
  { id: "es", label: "Spanish", flag: "🇪🇸", nativeName: "Español" },
  { id: "fr", label: "French", flag: "🇫🇷", nativeName: "Français" },
  { id: "zh", label: "Mandarin", flag: "🇨🇳", nativeName: "中文" },
  { id: "ar", label: "Arabic", flag: "🇸🇦", nativeName: "العربية" },
];

export const MULTILINGUAL_VOCAB: MultilingualVocabItem[] = [
  {
    id: "book",
    english: "book",
    phonemes: ["b", "oo", "k"],
    emoji: "📖",
    category: "School",
    translations: {
      es: { word: "libro", phonetics: "lee-bro" },
      fr: { word: "livre", phonetics: "leev-ruh" },
      zh: { word: "书", pinyin: "shū" },
      ar: { word: "كتاب", transliteration: "kitāb" },
    },
    sampleSentence: {
      en: "I open my story book.",
      es: "Abro mi libro de cuentos.",
      fr: "J'ouvre mon livre d'histoires.",
      zh: "我打开我的故事书。",
      ar: "أفتح كتاب قصتي.",
    },
  },
  {
    id: "pencil",
    english: "pencil",
    phonemes: ["p", "e", "n", "s", "i", "l"],
    emoji: "✏️",
    category: "School",
    translations: {
      es: { word: "lápiz", phonetics: "lah-pees" },
      fr: { word: "crayon", phonetics: "cray-on" },
      zh: { word: "铅笔", pinyin: "qiān bǐ" },
      ar: { word: "قلم رصاص", transliteration: "qalam rasās" },
    },
    sampleSentence: {
      en: "I draw with a sharp pencil.",
      es: "Dibujo con un lápiz afilado.",
      fr: "Je dessine avec un crayon pointu.",
      zh: "我用削好的铅笔画画。",
      ar: "أرسم بقلم رصاص حاد.",
    },
  },
  {
    id: "teacher",
    english: "teacher",
    phonemes: ["t", "ee", "ch", "er"],
    emoji: "🧑‍🏫",
    category: "School",
    translations: {
      es: { word: "profesor", phonetics: "pro-fe-sor" },
      fr: { word: "enseignant", phonetics: "on-sayn-yahn" },
      zh: { word: "老师", pinyin: "lǎo shī" },
      ar: { word: "معلم", transliteration: "mu'allim" },
    },
    sampleSentence: {
      en: "My teacher helps me learn.",
      es: "Mi profesor me ayuda a aprender.",
      fr: "Mon enseignant m'aide à apprendre.",
      zh: "我的老师帮助我学习。",
      ar: "معلمي يساعدني على التعلم.",
    },
  },
  {
    id: "water",
    english: "water",
    phonemes: ["w", "aw", "t", "er"],
    emoji: "💧",
    category: "Home",
    translations: {
      es: { word: "agua", phonetics: "ah-gwah" },
      fr: { word: "eau", phonetics: "oh" },
      zh: { word: "水", pinyin: "shuǐ" },
      ar: { word: "ماء", transliteration: "mā'" },
    },
    sampleSentence: {
      en: "I drink cold water.",
      es: "Bebo agua fría.",
      fr: "Je bois de l'eau fraîche.",
      zh: "我喝凉爽的水。",
      ar: "أشرب ماء باردًا.",
    },
  },
  {
    id: "apple",
    english: "apple",
    phonemes: ["a", "p", "l"],
    emoji: "🍎",
    category: "Food",
    translations: {
      es: { word: "manzana", phonetics: "mahn-sah-nah" },
      fr: { word: "pomme", phonetics: "pohm" },
      zh: { word: "苹果", pinyin: "píng guǒ" },
      ar: { word: "تفاحة", transliteration: "tuffāḥah" },
    },
    sampleSentence: {
      en: "A red apple is sweet and crunchy.",
      es: "Una manzana roja es dulce y crujiente.",
      fr: "Une pomme rouge est sucrée et croquante.",
      zh: "红苹果又甜又脆。",
      ar: "التفاحة الحمراء حلوة ومقرمشة.",
    },
  },
  {
    id: "friend",
    english: "friend",
    phonemes: ["f", "r", "e", "n", "d"],
    emoji: "🤝",
    category: "Feelings",
    translations: {
      es: { word: "amigo", phonetics: "ah-mee-goh" },
      fr: { word: "ami", phonetics: "ah-mee" },
      zh: { word: "朋友", pinyin: "péng yǒu" },
      ar: { word: "صديق", transliteration: "sadīq" },
    },
    sampleSentence: {
      en: "I share my toys with my friend.",
      es: "Comparto mis juguetes con mi amigo.",
      fr: "Je partage mes jouets avec mon ami.",
      zh: "我和我的朋友分享玩具。",
      ar: "أشارك ألعابي مع صديقي.",
    },
  },
  {
    id: "happy",
    english: "happy",
    phonemes: ["h", "a", "p", "ee"],
    emoji: "😊",
    category: "Feelings",
    translations: {
      es: { word: "feliz", phonetics: "feh-lees" },
      fr: { word: "heureux", phonetics: "uh-ruh" },
      zh: { word: "开心", pinyin: "kāi xīn" },
      ar: { word: "سعيد", transliteration: "sa'īd" },
    },
    sampleSentence: {
      en: "We are happy playing together.",
      es: "Estamos felices jugando juntos.",
      fr: "Nous sommes heureux de jouer ensemble.",
      zh: "我们一起玩得很开心。",
      ar: "نحن سعداء باللعب معًا.",
    },
  },
  {
    id: "sun",
    english: "sun",
    phonemes: ["s", "u", "n"],
    emoji: "☀️",
    category: "Colors",
    translations: {
      es: { word: "sol", phonetics: "sohl" },
      fr: { word: "soleil", phonetics: "soh-lay" },
      zh: { word: "太阳", pinyin: "tài yáng" },
      ar: { word: "شمس", transliteration: "shams" },
    },
    sampleSentence: {
      en: "The warm sun shines brightly.",
      es: "El sol cálido brilla intensamente.",
      fr: "Le soleil chaud brille fort.",
      zh: "温暖的太阳明亮照耀。",
      ar: "الشمس الدافئة تشرق بنورها.",
    },
  },
];

export const SURVIVAL_PHRASES: SurvivalPhrase[] = [
  {
    id: "bathroom",
    emoji: "🚻",
    en: "May I go to the bathroom, please?",
    es: "¿Puedo ir al baño, por favor?",
    fr: "Puis-je aller aux toilettes, s'il vous plaît ?",
    zh: "请问我可以去洗手间吗？",
    ar: "هل يمكنني الذهاب إلى دورة المياه من فضلك؟",
    context: "Ask your teacher politely when you need to use the washroom.",
  },
  {
    id: "help",
    emoji: "🙋",
    en: "I need help, please.",
    es: "Necesito ayuda, por favor.",
    fr: "J'ai besoin d'aide, s'il vous plaît.",
    zh: "请帮帮我。",
    ar: "أحتاج إلى مساعدة من فضلك.",
    context: "Raise your hand and say this whenever you feel stuck on a task.",
  },
  {
    id: "water_drink",
    emoji: "💧",
    en: "Can I drink some water?",
    es: "¿Puedo tomar agua?",
    fr: "Puis-je boire de l'eau ?",
    zh: "我可以喝点水吗？",
    ar: "هل يمكنني شرب بعض الماء؟",
    context: "Use this to ask for a water break during class or play.",
  },
  {
    id: "play_together",
    emoji: "🤝",
    en: "Can we play together?",
    es: "¿Podemos jugar juntos?",
    fr: "Pouvons-nous jouer ensemble ?",
    zh: "我们可以一起玩吗？",
    ar: "هل يمكننا اللعب معًا؟",
    context: "A friendly and kind phrase to invite a classmate to join your game.",
  },
  {
    id: "repeat",
    emoji: "👂",
    en: "Could you please say that again?",
    es: "¿Podrías repetirlo, por favor?",
    fr: "Pourriez-vous répéter, s'il vous plaît ?",
    zh: "你可以再说一遍吗？",
    ar: "هل يمكنك قول ذلك مرة أخرى من فضلك؟",
    context: "Use this if someone speaks too quickly or you want to hear instructions again.",
  },
];
