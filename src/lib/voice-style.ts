/**
 * The friendly voice. Pure data and helpers (no browser APIs) so they can be tested:
 * a warm, chatty helper persona (contractions and natural phrasing, so text-to-speech sounds like a
 * kind person rather than a machine) and a scorer that picks the most natural English voice a device has.
 */

export type Rng = () => number;

export const GREETINGS = [
  "Hi there, friend! I'm so glad you're here.",
  "Hello, my friend! It's lovely to see you.",
  "Hey, friend! Ready to have some fun together?",
];

export const CHEERS = [
  "Well done, my friend!",
  "Wonderful! You're trying so hard, and it shows.",
  "Ooh, that was lovely. Great job!",
  "Hooray! You did that beautifully.",
  "Super! I'm so proud of you.",
];

export const GENTLE_RETRIES = [
  "Nice try! Let's take a look again, together.",
  "That's okay. Have another go. You can do it!",
  "Good thinking. Let's try one more time.",
  "No worries at all. Mistakes help us learn.",
];

export const THANKS = [
  "Thanks for playing with me!",
  "Thank you for being such a kind friend.",
  "That was so much fun. I loved playing with you!",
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

/** Voices whose names suggest a soft, natural, friendly sound. */
const FRIENDLY = /(female|samantha|ava|allison|karen|moira|tessa|serena|zira|aria|jenny|libby|sonia|natasha|hazel|susan|google uk english female|google us english)/i;
/** Neural / enhanced voices sound far more human than the classic built-in ones, so they win clearly. */
const NATURAL = /(natural|neural|online|enhanced|premium|siri)/i;
/** Old "desktop" and compact voices are the ones that sound robotic. */
const LEGACY = /(\bdesktop\b|compact|espeak)/i;
const HARSH = /(\bmale\b|david|mark|daniel|fred|alex|george|espeak|junior|albert|bad news|zarvox|whisper)/i;

/**
 * Scores a speech voice for a friendly, polite read-aloud. Higher is better; negative means "do not use"
 * (not English). `preferLang` (e.g. "en-GB") nudges voices of that accent to the top.
 */
export function scoreVoice(name: string, lang: string, preferLang?: string): number {
  if (!/^en/i.test(lang)) return -1;
  let score = 1;
  if (/en[-_](GB|AU|US|IE|NZ|ZA|IN)/i.test(lang)) score += 1;
  if (preferLang && lang.replace("_", "-").toLowerCase() === preferLang.toLowerCase()) score += 2;
  if (NATURAL.test(name)) score += 6;
  if (FRIENDLY.test(name)) score += 3;
  if (LEGACY.test(name)) score -= 3;
  if (HARSH.test(name)) score -= 4;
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
