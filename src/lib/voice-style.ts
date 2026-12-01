/**
 * The friendly voice & teacher personas. Pure data and helpers (no browser APIs) so they can be tested:
 * warm, human educator personas (natural cadence, empathetic phrasing, growth-mindset feedback)
 * and intelligent voice pickers that eliminate robotic speech.
 */

export type Rng = () => number;

export interface VoicePersona {
  id: string;
  name: string;
  title: string;
  description: string;
  accent: "UK" | "US" | "AU" | "CA";
  voiceId: string;
  tag: string;
  avatar: string;
  previewText: string;
  speechRate?: number;
  speechPitch?: number;
  edgeRate?: string;
  edgePitch?: string;
}

export const VOICE_PERSONAS: VoicePersona[] = [
  {
    id: "jenny",
    name: "Miss Jenny",
    title: "Sunny Elementary Educator",
    description: "Bright, articulate, and cheerful voice — full of high warmth, positive encouragement, and natural conversational cadence.",
    accent: "US",
    voiceId: "en-US-JennyNeural",
    tag: "Sunny & Cheerful",
    avatar: "🌟",
    previewText: "Hi there, little learner! I'm Miss Jenny. Ready for an exciting, fun adventure in learning today?",
    speechRate: 0.92,
    speechPitch: 1.0,
    edgeRate: "-1%",
    edgePitch: "+0Hz",
  },
  {
    id: "ana",
    name: "Miss Ana",
    title: "Playful Learning Buddy",
    description: "Sweet, youthful, and super friendly companion specifically tuned for early learners and phonics play.",
    accent: "US",
    voiceId: "en-US-AnaNeural",
    tag: "Playful & Gentle",
    avatar: "🐥",
    previewText: "Hey buddy! I'm Ana. We're going to have so much fun playing games and discovering new things together!",
    speechRate: 0.92,
    speechPitch: 1.02,
    edgeRate: "-1%",
    edgePitch: "+1Hz",
  },
  {
    id: "sonia",
    name: "Miss Sonia",
    title: "Gentle UK Primary Teacher",
    description: "Warm, calm, and soothing British voice — perfect for gentle read-alouds, phonics blending, and thoughtful problem-solving.",
    accent: "UK",
    voiceId: "en-GB-SoniaNeural",
    tag: "Calm & Reassuring",
    avatar: "👩‍🏫",
    previewText: "Hello there, friend! I'm Miss Sonia. Let's take our time and explore together today.",
    speechRate: 0.89,
    speechPitch: 0.99,
    edgeRate: "-2%",
    edgePitch: "+0Hz",
  },
  {
    id: "ava",
    name: "Miss Ava",
    title: "Melodic Story Guide",
    description: "Soft, expressive, and melodic American guide that makes storybooks and creative discovery captivating.",
    accent: "US",
    voiceId: "en-US-AvaNeural",
    tag: "Melodic & Warm",
    avatar: "🌸",
    previewText: "Hello dear reader! I'm Miss Ava. Let's open our imaginations and step into wonderful stories together.",
    speechRate: 0.90,
    speechPitch: 1.01,
    edgeRate: "-2%",
    edgePitch: "+1Hz",
  },
  {
    id: "maisie",
    name: "Teacher Maisie",
    title: "Youthful UK Storyteller",
    description: "Expressive, playful British voice that brings storybooks, riddles, and phonics alive with whimsical cadence.",
    accent: "UK",
    voiceId: "en-GB-MaisieNeural",
    tag: "Expressive & Lively",
    avatar: "📚",
    previewText: "Welcome back! I'm Teacher Maisie. I love stories, puzzles, and exploring curious ideas with you.",
    speechRate: 0.90,
    speechPitch: 1.02,
    edgeRate: "-2%",
    edgePitch: "+2Hz",
  },
  {
    id: "libby",
    name: "Miss Libby",
    title: "Clear & Articulate Narrator",
    description: "Crisp, classic British read-aloud voice with natural pacing and crystal-clear pronunciation for word blending.",
    accent: "UK",
    voiceId: "en-GB-LibbyNeural",
    tag: "Clear & Articulate",
    avatar: "🎨",
    previewText: "Hello there! I'm Miss Libby. Let's read, practice, and build your wonderful learning skills together.",
    speechRate: 0.89,
    speechPitch: 1.0,
    edgeRate: "-2%",
    edgePitch: "+0Hz",
  },
  {
    id: "aria",
    name: "Teacher Aria",
    title: "Inspiring Growth Coach",
    description: "Engaging, dynamic coach with clear pronunciation, empowering growth-mindset feedback, and upbeat energy.",
    accent: "US",
    voiceId: "en-US-AriaNeural",
    tag: "Inspiring & Clear",
    avatar: "✨",
    previewText: "Awesome effort! I'm Teacher Aria. Every challenge you try makes your brain even stronger.",
    speechRate: 0.91,
    speechPitch: 1.0,
    edgeRate: "-1%",
    edgePitch: "+0Hz",
  },
  {
    id: "emma",
    name: "Teacher Emma",
    title: "Curious STEM Explorer",
    description: "Friendly, curious educator voice ideal for science labs, nature discovery, and hands-on experiments.",
    accent: "US",
    voiceId: "en-US-EmmaNeural",
    tag: "Curious & Engaging",
    avatar: "🔬",
    previewText: "Hey young scientist! I'm Teacher Emma. Let's test our ideas, run experiments, and see what happens!",
    speechRate: 0.91,
    speechPitch: 1.0,
    edgeRate: "-1%",
    edgePitch: "+0Hz",
  },
  {
    id: "natasha",
    name: "Teacher Natasha",
    title: "Friendly Aussie Coach",
    description: "Upbeat, positive Australian educator with a sunny, friendly cadence and warm encouraging vibes.",
    accent: "AU",
    voiceId: "en-AU-NatashaNeural",
    tag: "Upbeat & Friendly",
    avatar: "🐨",
    previewText: "G'day friend! I'm Teacher Natasha. Let's jump in, have heaps of fun, and discover something cool.",
    speechRate: 0.90,
    speechPitch: 1.0,
    edgeRate: "-2%",
    edgePitch: "+0Hz",
  },
  {
    id: "clara",
    name: "Miss Clara",
    title: "Patient Canadian Guide",
    description: "Gentle, balanced Canadian educator with a soothing tone that builds confidence in young readers.",
    accent: "CA",
    voiceId: "en-CA-ClaraNeural",
    tag: "Gentle & Balanced",
    avatar: "🍁",
    previewText: "Hello there! I'm Miss Clara. Take your time, think it through, and we'll learn together step by step.",
    speechRate: 0.90,
    speechPitch: 1.0,
    edgeRate: "-2%",
    edgePitch: "+0Hz",
  },
  {
    id: "ryan",
    name: "Mr. Ryan",
    title: "Supportive UK Educator",
    description: "Patient, kind British male educator with a steady, reassuring tone that helps build confidence.",
    accent: "UK",
    voiceId: "en-GB-RyanNeural",
    tag: "Patient & Kind",
    avatar: "👨‍🏫",
    previewText: "Hello there! I'm Mr. Ryan. Take all the time you need. We learn best when we're curious.",
    speechRate: 0.89,
    speechPitch: 0.98,
    edgeRate: "-2%",
    edgePitch: "-1Hz",
  },
  {
    id: "chris",
    name: "Mr. Chris",
    title: "Encouraging US Tutor",
    description: "Friendly, empathetic American tutor with an approachable and encouraging style.",
    accent: "US",
    voiceId: "en-US-ChristopherNeural",
    tag: "Friendly & Reassuring",
    avatar: "🎈",
    previewText: "Hey there, superstar! I'm Mr. Chris. You're doing great, and I'm right here with you.",
    speechRate: 0.90,
    speechPitch: 0.99,
    edgeRate: "-2%",
    edgePitch: "-1Hz",
  },
  {
    id: "guy",
    name: "Mr. Guy",
    title: "Gentle US Mentor",
    description: "Calm, conversational American male educator with a warm and grounding presence.",
    accent: "US",
    voiceId: "en-US-GuyNeural",
    tag: "Gentle & Warm",
    avatar: "🦉",
    previewText: "Hello learner! I'm Mr. Guy. Let's take a deep breath and solve some interesting puzzles together.",
    speechRate: 0.90,
    speechPitch: 0.98,
    edgeRate: "-2%",
    edgePitch: "-1Hz",
  },
];

export const DEFAULT_PERSONA_ID = "jenny";

export function getVoicePersona(id?: string | null): VoicePersona {
  if (!id) return VOICE_PERSONAS[0];
  const found = VOICE_PERSONAS.find((p) => p.id === id || p.voiceId === id);
  return found ?? VOICE_PERSONAS[0];
}

export const GREETINGS = [
  "Hello there, friend! I'm so glad you're here today.",
  "Welcome back! Let's take our time and have fun together.",
  "Hello, little learner! Ready to explore some puzzles together?",
  "Hi there! Let's do some gentle thinking together today.",
  "Great to see you! What exciting discoveries shall we make today?",
];

export const CHEERS = [
  "Brilliant work! You did that so thoughtfully.",
  "Lovely job! You're really thinking it through.",
  "Wonderful! That was fantastic, well done.",
  "Hooray! You did that beautifully.",
  "Super! I'm so proud of your effort.",
  "Splendid! Look how nicely you worked that out.",
  "Outstanding thinking! Look at your brain growing.",
  "Spot on! You figured that out with great care.",
];

export const GENTLE_RETRIES = [
  "Good try! Take a gentle breath, and let's look at it together.",
  "That's completely okay. Have another go, you can do it!",
  "Good thinking! Let's take a closer look together.",
  "No rush at all. Mistakes help our brains grow.",
  "Almost there! Let's try one more time together.",
  "You're very close! Let's check each part step by step.",
];

export const THANKS = [
  "Thank you for learning and playing with me today!",
  "You worked so wonderfully today. Thank you for being such a kind friend.",
  "That was so much fun! I loved solving these with you.",
  "You did such lovely thinking today. I can't wait to learn together again soon!",
];

/**
 * Tidies text so a speech engine reads it like a person would: no emoji or symbols read out loud,
 * dashes and ellipses become gentle pauses, and stray spacing is removed. Never changes the words.
 */
export function prepareSpeech(text: string): string {
  return text
    .replace(/[\p{Extended_Pictographic}\u200d\ufe0f\u20e3]/gu, " ")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\.{2,}|…/g, ",")
    // Spoken math and measurements
    .replace(/(\d+)\s*kg\b/gi, "$1 kilograms")
    .replace(/(\d+)\s*cm\b/gi, "$1 centimetres")
    .replace(/(\d+)\s*°C\b/gi, "$1 degrees Celsius")
    .replace(/(\d+)\s*°\b/gi, "$1 degrees")
    .replace(/\b1\/2\b/g, "one half")
    .replace(/\b1\/4\b/g, "one quarter")
    .replace(/\b3\/4\b/g, "three quarters")
    .replace(/(\d+)\s*\+\s*(\d+)/g, "$1 plus $2")
    .replace(/(\d+)\s*[-−]\s*(\d+)/g, "$1 minus $2")
    .replace(/(\d+)\s*[×*]\s*(\d+)/g, "$1 times $2")
    .replace(/(\d+)\s*÷\s*(\d+)/g, "$1 divided by $2")
    .replace(/(\d+)\s*=\s*(\d+)/g, "$1 equals $2")
    .replace(/\s*&\s*/g, " and ")
    .replace(/[*_#~`^|<>]/g, " ")
    .replace(/\s+([,.!?;:])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** A tiny random wobble so repeated phrases don't come out in exactly the same monotone every time. */
export function wobble(base: number, amount: number, rng: Rng = Math.random): number {
  return base + (rng() * 2 - 1) * amount;
}

export function pick<T>(items: readonly T[], rng: Rng = Math.random): T {
  return items[Math.floor(rng() * items.length)];
}

/** Top-tier Western teacher voices: soft, articulate, natural educator voices. */
const TEACHER_PREFERRED = /(aria|jenny|ana|sonia|maisie|libby|ryan|chris|guy|emma|ava|clara|natasha|serena|allison|samantha|tessa|karen|moira|kate|zoe|google uk english female|google us english|en-gb-x-rjs#female|en-us-x-sfg#female)/i;
/** Other friendly educator / natural speech indicators. */
const FRIENDLY = /(female|woman|natural|neural|online|enhanced|premium|siri|educator|teacher)/i;
/** Neural / enhanced voices sound far more human than classic built-in SAPI/TTS synthesizers. */
const NATURAL = /(natural|neural|online \(natural\)|enhanced|premium|studio)/i;
/** Old SAPI "desktop" and compact voices sound distinctly robotic (e.g. Microsoft Zira Desktop, Microsoft David Desktop, Hazel). */
const LEGACY = /(\bdesktop\b|compact|espeak|sapi|sample|hazel|zira|david|george|susan)/i;
const HARSH = /(\bmale\b|david|mark|fred|alex|george|espeak|junior|albert|bad news|zarvox|whisper|organ|cellos|bells|bubbles)/i;

/**
 * Scores a speech voice for a friendly, soft Western teacher read-aloud. Higher is better;
 * negative means "do not use" (non-English). `preferLang` (e.g. "en-GB", "en-US") nudges that accent up.
 */
export function scoreVoice(name: string, lang: string, preferLang?: string): number {
  if (!/^en/i.test(lang)) return -1;
  let score = 1;
  // Western English dialects (UK, US, AU, CA, IE, NZ)
  if (/en[-_](GB|US|AU|CA|IE|NZ)/i.test(lang)) score += 2;
  if (preferLang && lang.replace("_", "-").toLowerCase() === preferLang.toLowerCase()) score += 3;
  if (NATURAL.test(name)) score += 10;
  if (TEACHER_PREFERRED.test(name)) score += 8;
  if (FRIENDLY.test(name)) score += 2;
  if (LEGACY.test(name)) score -= 10;
  if (HARSH.test(name)) score -= 8;
  return score;
}

export function bestVoice<T extends { name: string; lang: string }>(
  voices: readonly T[],
  preferLang?: string
): T | undefined {
  let best: T | undefined;
  let bestScore = 0;
  for (const v of voices) {
    const s = scoreVoice(v.name, v.lang, preferLang);
    if (s > bestScore) {
      best = v;
      bestScore = s;
    }
  }
  return best ?? voices.find((v) => /^en/i.test(v.lang));
}
