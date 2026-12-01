/**
 * Interactive hands-free Voice Command & Navigation Engine.
 * Enables children to navigate, request hints, read aloud, and interact
 * naturally with their teacher persona using speech recognition.
 */

export type VoiceCommandType =
  | "NAVIGATE"
  | "READ_ALOUD"
  | "REQUEST_HINT"
  | "REPEAT"
  | "NEXT_QUESTION"
  | "MUTE_VOICE"
  | "UNMUTE_VOICE"
  | "SWITCH_PERSONA"
  | "CHEER"
  | "FACT"
  | "GREETING"
  | "UNKNOWN";

export interface VoiceCommand {
  type: VoiceCommandType;
  rawTranscript: string;
  matchedPhrase?: string;
  route?: string;
  label?: string;
  spokenReply: string;
}

export const FUN_LEARNING_FACTS = [
  "Did you know? Honeybees do a special dance called the waggle dance to tell their friends where flowers are!",
  "Fun fact: Octopuses have three hearts and blue blood!",
  "Did you know? Bananas are curved because they grow towards the sun against gravity!",
  "Cool science fact: A group of flamingos is called a flamboyance!",
  "Did you know? Trees in a forest can talk and share nutrients with each other through underground root networks!",
  "Star fact: The sun is so large that about one million Earths could fit inside it!",
];

export const VOICE_COMMAND_EVENT = "am-voice-command";

/**
 * Normalizes speech transcript and identifies voice intent.
 */
export function parseVoiceCommand(raw: string): VoiceCommand {
  const clean = raw
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .trim();

  if (!clean) {
    return {
      type: "UNKNOWN",
      rawTranscript: raw,
      spokenReply: "I didn't quite catch that. Try saying: go to math, read story, or give me a hint!",
    };
  }

  // 1. Navigation Commands
  if (/\b(go\s+to\s+)?(stories|story|storybook|books|reading\s+books)\b/.test(clean)) {
    return {
      type: "NAVIGATE",
      rawTranscript: raw,
      matchedPhrase: "Stories",
      route: "/dashboard/stories",
      label: "Storybooks",
      spokenReply: "Opening the storybook collection! Let's read together.",
    };
  }

  if (/\b(go\s+to\s+)?(math|math\s+lab|clock|scale|ten\s+frame|balance)\b/.test(clean)) {
    return {
      type: "NAVIGATE",
      rawTranscript: raw,
      matchedPhrase: "Math Lab",
      route: "/dashboard/learn/math-lab",
      label: "Math Lab",
      spokenReply: "Let's explore the interactive math lab!",
    };
  }

  if (/\b(go\s+to\s+)?(phonics|phonics\s+studio|blending|letters|sounds|cvc)\b/.test(clean)) {
    return {
      type: "NAVIGATE",
      rawTranscript: raw,
      matchedPhrase: "Phonics Studio",
      route: "/dashboard/learn/phonics-studio",
      label: "Phonics Studio",
      spokenReply: "Opening the phonics blending studio!",
    };
  }

  if (/\b(go\s+to\s+)?(science|discovery|discovery\s+lab|nature|solar|botany|matter)\b/.test(clean)) {
    return {
      type: "NAVIGATE",
      rawTranscript: raw,
      matchedPhrase: "Discovery Lab",
      route: "/dashboard/learn/discovery",
      label: "Discovery Lab",
      spokenReply: "Heading to the STEM and nature discovery laboratory!",
    };
  }

  if (/\b(go\s+to\s+)?(draw|drawing|art|art\s+studio|paint|colour|color)\b/.test(clean)) {
    return {
      type: "NAVIGATE",
      rawTranscript: raw,
      matchedPhrase: "Drawing Studio",
      route: "/dashboard/fun/drawing",
      label: "Drawing Studio",
      spokenReply: "Opening the drawing studio! Let's make some colorful art.",
    };
  }

  if (/\b(go\s+to\s+)?(music|music\s+maker|piano|xylophone|tunes|song)\b/.test(clean)) {
    return {
      type: "NAVIGATE",
      rawTranscript: raw,
      matchedPhrase: "Music Maker",
      route: "/dashboard/fun/music",
      label: "Music Maker",
      spokenReply: "Let's make some wonderful music together!",
    };
  }

  if (/\b(go\s+to\s+)?(puzzles|puzzle\s+playground|games)\b/.test(clean)) {
    return {
      type: "NAVIGATE",
      rawTranscript: raw,
      matchedPhrase: "Puzzle Playground",
      route: "/dashboard/fun/puzzles",
      label: "Puzzle Playground",
      spokenReply: "Opening the puzzle playground! Let's solve some fun puzzles.",
    };
  }

  if (/\b(go\s+to\s+)?(home|dashboard|main\s+menu)\b/.test(clean)) {
    return {
      type: "NAVIGATE",
      rawTranscript: raw,
      matchedPhrase: "Dashboard",
      route: "/dashboard",
      label: "Dashboard",
      spokenReply: "Heading back home to your learning dashboard!",
    };
  }

  if (/\b(go\s+to\s+)?(progress|portfolio|growth|badges|diploma|certificate)\b/.test(clean)) {
    return {
      type: "NAVIGATE",
      rawTranscript: raw,
      matchedPhrase: "Growth Portfolio",
      route: "/dashboard/progress",
      label: "Growth Portfolio",
      spokenReply: "Let's check out your wonderful learning growth and achievements!",
    };
  }

  // 2. Action Commands
  if (/\b(read|read\s+to\s+me|read\s+story|read\s+aloud|narrate|speak)\b/.test(clean)) {
    return {
      type: "READ_ALOUD",
      rawTranscript: raw,
      matchedPhrase: "Read Aloud",
      spokenReply: "Reading out loud for you!",
    };
  }

  if (/\b(hint|give\s+me\s+a\s+hint|help|help\s+me|clue)\b/.test(clean)) {
    return {
      type: "REQUEST_HINT",
      rawTranscript: raw,
      matchedPhrase: "Hint",
      spokenReply: "Here is a gentle clue to help your thinking!",
    };
  }

  if (/\b(repeat|say\s+again|what\s+did\s+you\s+say|once\s+more|one\s+more\s+time)\b/.test(clean)) {
    return {
      type: "REPEAT",
      rawTranscript: raw,
      matchedPhrase: "Repeat",
      spokenReply: "I'll read that again for you.",
    };
  }

  if (/\b(next|next\s+question|skip|advance|continue)\b/.test(clean)) {
    return {
      type: "NEXT_QUESTION",
      rawTranscript: raw,
      matchedPhrase: "Next",
      spokenReply: "Moving to the next challenge!",
    };
  }

  if (/\b(mute|turn\s+voice\s+off|voice\s+off|be\s+quiet|quiet|stop\s+talking)\b/.test(clean)) {
    return {
      type: "MUTE_VOICE",
      rawTranscript: raw,
      matchedPhrase: "Mute Voice",
      spokenReply: "Teacher voice muted. Tap the voice icon whenever you want to hear me again!",
    };
  }

  if (/\b(unmute|turn\s+voice\s+on|voice\s+on|enable\s+voice)\b/.test(clean)) {
    return {
      type: "UNMUTE_VOICE",
      rawTranscript: raw,
      matchedPhrase: "Voice On",
      spokenReply: "Teacher voice is on! I'm right here with you.",
    };
  }

  if (/\b(switch\s+teacher|change\s+teacher|change\s+voice|switch\s+voice|change\s+persona|new\s+teacher)\b/.test(clean)) {
    return {
      type: "SWITCH_PERSONA",
      rawTranscript: raw,
      matchedPhrase: "Switch Teacher",
      spokenReply: "Opening the teacher voice selector! Choose your favorite guide.",
    };
  }

  // 3. Fun & Growth Interactions
  if (/\b(cheer|cheer\s+me\s+up|i\s+did\s+it|good\s+job|celebrate|superstar)\b/.test(clean)) {
    return {
      type: "CHEER",
      rawTranscript: raw,
      matchedPhrase: "Cheer",
      spokenReply: "Superstar effort! Every question you try makes your brain even stronger. You're doing amazing!",
    };
  }

  if (/\b(fact|tell\s+me\s+a\s+fact|science\s+fact|fun\s+fact|tell\s+me\s+something)\b/.test(clean)) {
    const randomFact = FUN_LEARNING_FACTS[Math.floor(Math.random() * FUN_LEARNING_FACTS.length)];
    return {
      type: "FACT",
      rawTranscript: raw,
      matchedPhrase: "Fun Fact",
      spokenReply: randomFact,
    };
  }

  if (/\b(hello|hi|hey|good\s+morning|good\s+afternoon|whats\s+up)\b/.test(clean)) {
    return {
      type: "GREETING",
      rawTranscript: raw,
      matchedPhrase: "Hello",
      spokenReply: "Hello there, friend! I'm so excited to learn and explore with you today!",
    };
  }

  return {
    type: "UNKNOWN",
    rawTranscript: raw,
    spokenReply: `I heard "${raw}". You can say: go to math, read story, next, hint, or tell me a fact!`,
  };
}
