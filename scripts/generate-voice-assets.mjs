import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { EdgeTTS } from "node-edge-tts";

const OUT_DIR = path.join(process.cwd(), "public", "audio", "voice");
const MANIFEST_PATH = path.join(process.cwd(), "src", "lib", "voice-manifest.json");

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

function hashText(text) {
  const clean = text
    .replace(/[\p{Extended_Pictographic}\u200d\ufe0f\u20e3]/gu, " ")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\.{2,}|…/g, ",")
    .replace(/[*_#~`^|<>]/g, " ")
    .replace(/\s+([,.!?;:])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  return crypto.createHash("md5").update(clean).digest("hex").slice(0, 12);
}

const GREETINGS = [
  "Hello there, friend! I'm so glad you're here today.",
  "Welcome back! Let's take our time and have fun together.",
  "Hello, little learner! Ready to explore some puzzles together?",
  "Hi there! Let's do some gentle thinking together today.",
];

const CHEERS = [
  "Brilliant work! You did that so thoughtfully.",
  "Lovely job! You're really thinking it through.",
  "Wonderful! That was fantastic, well done.",
  "Hooray! You did that beautifully.",
  "Super! I'm so proud of your effort.",
  "Splendid! Look how nicely you worked that out.",
];

const GENTLE_RETRIES = [
  "Good try! Take a gentle breath, and let's look at it together.",
  "That's completely okay. Have another go, you can do it!",
  "Good thinking! Let's take a closer look together.",
  "No rush at all. Mistakes help our brains grow.",
  "Almost there! Let's try one more time together.",
];

const THANKS = [
  "Thank you for learning and playing with me today!",
  "You worked so wonderfully today. Thank you for being such a kind friend.",
  "That was so much fun! I loved solving these with you.",
];

const INSTRUCTIONS = [
  "Tap a picture on the left, then tap the word or number that matches it.",
  "Tap a sum on the left, then tap its answer on the right.",
  "Look at both pictures. Tap the 3 things that are different.",
  "Look at both pictures. Tap the 5 things that are different.",
  "Copy the little picture. Pick a colour, then tap a square to paint it.",
  "Copy the picture with four colours. Pick a colour, then tap a square.",
  "Slide the tiles into the empty space to put the numbers in order, 1 to 5.",
  "Slide the tiles into the empty space to put the numbers in order, 1 to 8.",
  "Count the pictures. Then tap the right number.",
  "Count the pictures carefully. Then tap the right number.",
  "Pop the bubbles in order: 1, 2, 3, 4, 5.",
  "Pop the bubbles in counting order. Watch out for the wrong numbers!",
  "Look at the pattern. What comes next?",
  "One of these does not belong. Tap it.",
];

// Generate combined phrases commonly used on first loads and wins
const COMBOS = [];
for (const g of GREETINGS) {
  for (const ins of INSTRUCTIONS) {
    COMBOS.push(`${g} ${ins}`);
  }
}
for (const c of CHEERS) {
  COMBOS.push(`${c} You finished the puzzle. Thank you for playing with me.`);
}

const ALL_PHRASES = [
  ...GREETINGS,
  ...CHEERS,
  ...GENTLE_RETRIES,
  ...THANKS,
  ...INSTRUCTIONS,
  ...COMBOS,
];

async function generateAll() {
  const tts = new EdgeTTS({
    voice: "en-GB-SoniaNeural", // Soft, articulate British female teacher
    lang: "en-GB",
    outputFormat: "audio-24khz-48kbitrate-mono-mp3",
    saveSubtitles: false,
    rate: "-4%",
    pitch: "+0Hz",
  });

  const manifest = {};
  console.log(`Generating audio for ${ALL_PHRASES.length} core teacher phrases...`);

  let count = 0;
  for (const phrase of ALL_PHRASES) {
    const clean = phrase
      .replace(/[\p{Extended_Pictographic}\u200d\ufe0f\u20e3]/gu, " ")
      .replace(/\s*[—–]\s*/g, ", ")
      .replace(/\.{2,}|…/g, ",")
      .replace(/[*_#~`^|<>]/g, " ")
      .replace(/\s+([,.!?;:])/g, "$1")
      .replace(/\s+/g, " ")
      .trim();

    const hash = hashText(clean);
    const fileName = `${hash}.mp3`;
    const filePath = path.join(OUT_DIR, fileName);
    const publicUrl = `/audio/voice/${fileName}`;
    manifest[clean] = publicUrl;

    if (!fs.existsSync(filePath)) {
      try {
        const chunks = [];
        for await (const chunk of tts.streamAudio(clean)) {
          if (Buffer.isBuffer(chunk)) chunks.push(chunk);
        }
        if (chunks.length > 0) {
          fs.writeFileSync(filePath, Buffer.concat(chunks));
          count++;
          process.stdout.write(".");
        }
      } catch (err) {
        console.error(`\nFailed for phrase "${clean}":`, err.message);
      }
    }
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  console.log(`\nDone! Saved ${count} new audio files. Manifest written to ${MANIFEST_PATH}`);
}

generateAll().catch(console.error);
