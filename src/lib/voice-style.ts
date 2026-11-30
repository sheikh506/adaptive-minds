/**
 * The friendly voice. Pure data and helpers (no browser APIs) so they can be tested:
 * a warm, chatty helper persona (contractions and natural phrasing, so text-to-speech sounds like a
 * kind person rather than a machine) and a scorer that picks the most natural English voice a device has.
 */

export type Rng = () => number;

export const GREETINGS = [
  "Hello there, friend! I'm so glad you're here today.",
  "Welcome back! Let's take our time and have fun together.",
  "Hello, little learner! Ready to explore some puzzles together?",
  "Hi there! Let's do some gentle thinking together today.",
];

export const CHEERS = [
  "Brilliant work! You did that so thoughtfully.",
  "Lovely job! You're really thinking it through.",
  "Wonderful! That was fantastic, well done.",
  "Hooray! You did that beautifully.",
  "Super! I'm so proud of your effort.",
  "Splendid! Look how nicely you worked that out.",
];

export const GENTLE_RETRIES = [
  "Good try! Take a gentle breath, and let's look at it together.",
  "That's completely okay. Have another go, you can do it!",
  "Good thinking! Let's take a closer look together.",
  "No rush at all. Mistakes help our brains grow.",
  "Almost there! Let's try one more time together.",
];

export const THANKS = [
  "Thank you for learning and playing with me today!",
  "You worked so wonderfully today. Thank you for being such a kind friend.",
  "That was so much fun! I loved solving these with you.",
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

/** Top-tier Western teacher voices: soft, articulate, natural female educator voices. */
const TEACHER_PREFERRED = /(aria|jenny|sonia|maisie|libby|emma|ava|serena|allison|samantha|tessa|karen|moira|kate|zoe|google uk english female|google us english|en-gb-x-rjs#female|en-us-x-sfg#female)/i;
/** Other friendly female / natural speech indicators. */
const FRIENDLY = /(female|woman|natural|neural|online|enhanced|premium|siri)/i;
/** Neural / enhanced voices sound far more human than classic built-in SAPI/TTS synthesizers. */
const NATURAL = /(natural|neural|online \(natural\)|enhanced|premium)/i;
/** Old SAPI "desktop" and compact voices sound distinctly robotic (e.g. Microsoft Zira Desktop, Microsoft David Desktop). */
const LEGACY = /(\bdesktop\b|compact|espeak|sapi|sample)/i;
const HARSH = /(\bmale\b|david|mark|daniel|fred|alex|george|espeak|junior|albert|bad news|zarvox|whisper|organ|cellos|bells|bubbles)/i;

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
  if (NATURAL.test(name)) score += 8;
  if (TEACHER_PREFERRED.test(name)) score += 6;
  if (FRIENDLY.test(name)) score += 2;
  if (LEGACY.test(name)) score -= 6;
  if (HARSH.test(name)) score -= 5;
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
