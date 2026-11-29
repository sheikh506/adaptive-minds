/**
 * src/lib/decodable-readers.ts
 *
 * Decodable readers for P2 — Reading & Story Time.
 *
 * Each reader is a very short book (4-6 pages) built from a controlled set of
 * grapheme-phoneme correspondences that a child must have mastered before the
 * book is appropriate for them to read INDEPENDENTLY.
 *
 * Design rules:
 *   - Every word in a decodable reader can be decoded using only the listed
 *     grapheme patterns plus a small set of pre-taught high-frequency words.
 *   - High-frequency / sight words that cannot yet be decoded are explicitly listed
 *     so a teacher or parent can pre-teach them.
 *   - Each reader is labelled with the prerequisite skill IDs from skill-curriculum.ts
 *     so the skill engine can surface the right book at the right time.
 *   - Comprehension support includes: vocabulary-in-context, sequencing,
 *     prediction, retelling prompts — at developmentally appropriate levels.
 *   - None of these books replace the original STORIES — they exist alongside them.
 */

export interface DecodablePage {
  /** The text on this page — uses only decodable + sight words. */
  text: string;
  /** A simple scene description for the illustration (emoji). */
  scene: string;
}

export interface ComprehensionActivity {
  type: "retell" | "sequence" | "predict" | "vocab" | "question";
  prompt: string;
  /** For type "question": one correct answer and distractors. */
  options?: string[];
  answer?: string;
  /** Plain-language explanation of why this answer is right. */
  why?: string;
  /** For type "sequence": the correct order of events. */
  events?: string[];
  /** For type "vocab": the word and its kid-friendly definition. */
  word?: string;
  definition?: string;
}

export interface DecodableReader {
  id: string;
  title: string;
  emoji: string;
  /** Tailwind gradient for the cover card */
  cover: string;
  /** Which phonics skills a child must have mastered (from skill-curriculum.ts IDs) */
  prerequisiteSkills: string[];
  /** The grapheme patterns practised in this book */
  patternsUsed: string[];
  /** Sight words used that cannot be decoded from the listed patterns */
  sightWords: string[];
  /** Approximate reading level label */
  readingLevel: "Step 1" | "Step 2" | "Step 3" | "Step 4";
  pages: DecodablePage[];
  comprehension: ComprehensionActivity[];
}

export const DECODABLE_READERS: DecodableReader[] = [

  // ── STEP 1: CVC words only, short vowels a and i ──────────────────────────

  {
    id: "dr-the-big-cat",
    title: "The Big Cat",
    emoji: "🐱",
    cover: "from-orange-400 to-amber-500",
    prerequisiteSkills: ["ph-cvc-blending", "ph-letter-sounds-vowels-short"],
    patternsUsed: ["CVC words with short /a/ and short /i/"],
    sightWords: ["the", "a", "is", "it"],
    readingLevel: "Step 1",
    pages: [
      { scene: "🐱🌳", text: "The cat sat." },
      { scene: "🐱🎩", text: "The cat sat on a mat." },
      { scene: "🐱🐭", text: "The cat can tap it." },
      { scene: "🐱😴", text: "The big cat is fat." },
      { scene: "🐱💤", text: "The fat cat naps." },
      { scene: "🐱🌅", text: "The cat is a big cat." },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "Where did the cat sit?",
        options: ["On a mat", "In a hat", "On a bin", "In a pit"],
        answer: "On a mat",
        why: "The story says 'The cat sat on a mat.'",
      },
      {
        type: "retell",
        prompt: "Tell the story of the cat in your own words. What happened first? What happened next? What happened at the end?",
      },
      {
        type: "vocab",
        prompt: "What does this word mean?",
        word: "fat",
        definition: "'Fat' means big and round. In this story it just means the cat is big — not a mean word!",
      },
    ],
  },

  {
    id: "dr-pip-and-the-pin",
    title: "Pip and the Pin",
    emoji: "📌",
    cover: "from-sky-400 to-blue-500",
    prerequisiteSkills: ["ph-cvc-blending", "ph-letter-sounds-vowels-short"],
    patternsUsed: ["CVC words with short /i/", "CVC words with short /a/"],
    sightWords: ["the", "a", "is", "has"],
    readingLevel: "Step 1",
    pages: [
      { scene: "👦📌", text: "Pip has a pin." },
      { scene: "👦🎨", text: "Pip can fix it. Pip can tip it." },
      { scene: "👦🖼️", text: "Pip pins it on." },
      { scene: "👦😊", text: "Pip is a big kid." },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "What does Pip have?",
        options: ["A pin", "A pan", "A pig", "A pit"],
        answer: "A pin",
        why: "The first page says 'Pip has a pin.'",
      },
      {
        type: "sequence",
        prompt: "Put these events in order:",
        events: ["Pip pins it on.", "Pip has a pin.", "Pip can fix it."],
      },
    ],
  },

  // ── STEP 2: CVC all vowels + digraphs sh, ch, th ─────────────────────────

  {
    id: "dr-the-fish-and-the-ship",
    title: "The Fish and the Ship",
    emoji: "🐟",
    cover: "from-cyan-400 to-teal-500",
    prerequisiteSkills: ["ph-cvc-blending", "ph-digraphs"],
    patternsUsed: ["sh digraph", "CVC words with short vowels"],
    sightWords: ["the", "a", "and", "is", "into", "they"],
    readingLevel: "Step 2",
    pages: [
      { scene: "🐟🌊", text: "A fish swam in the shallows." },
      { scene: "🚢🌊", text: "A big ship came into the sea." },
      { scene: "🐟😮🚢", text: "The fish shot past the ship." },
      { scene: "🐟🐚", text: "It hid in a shell." },
      { scene: "🚢🌅", text: "The ship went past. The fish was safe." },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "Where did the fish hide?",
        options: ["In a shell", "On the ship", "In the sand", "Under a net"],
        answer: "In a shell",
        why: "The story says 'It hid in a shell.'",
      },
      {
        type: "predict",
        prompt: "Before you read: the fish sees a big ship coming. What do you think it will do?",
      },
      {
        type: "vocab",
        prompt: "What does this word mean?",
        word: "shallows",
        definition: "The shallows is the part of the sea near the shore where the water is not very deep.",
      },
    ],
  },

  {
    id: "dr-chad-chips",
    title: "Chad and the Chips",
    emoji: "🍟",
    cover: "from-yellow-400 to-orange-400",
    prerequisiteSkills: ["ph-cvc-blending", "ph-digraphs"],
    patternsUsed: ["ch digraph", "sh digraph", "th digraph"],
    sightWords: ["the", "a", "and", "his", "they", "he"],
    readingLevel: "Step 2",
    pages: [
      { scene: "👦🍟", text: "Chad had chips and a chop." },
      { scene: "👦😊", text: "He chomped them up. Chomp! Chomp!" },
      { scene: "👦🙊", text: "Chad shared chips with his friend." },
      { scene: "👫👍", text: "They cheered. Sharing is the best!" },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "What did Chad do with his chips?",
        options: ["He shared them", "He hid them", "He dropped them", "He threw them"],
        answer: "He shared them",
        why: "The story says 'Chad shared chips with his friend.'",
      },
      {
        type: "retell",
        prompt: "Tell someone at home what happened in this story. Try to use the words: chips, shared, cheered.",
      },
    ],
  },

  // ── STEP 3: CVC + digraphs + initial blends ───────────────────────────────

  {
    id: "dr-a-frog-on-a-log",
    title: "A Frog on a Log",
    emoji: "🐸",
    cover: "from-green-400 to-emerald-500",
    prerequisiteSkills: ["ph-initial-blends", "ph-digraphs"],
    patternsUsed: ["fr blend", "gl blend", "tr blend", "CVC + digraph review"],
    sightWords: ["a", "the", "on", "and", "was", "it", "by"],
    readingLevel: "Step 3",
    pages: [
      { scene: "🐸🪵🌿", text: "A frog sat on a log by a pond." },
      { scene: "🐸🪰", text: "It grabbed a fly. Snap!" },
      { scene: "🐸😊🌿", text: "The frog grinned and stretched its legs." },
      { scene: "🐸🌊", text: "It sprang off the log and into the water." },
      { scene: "🐸💦", text: "Splash! The frog swam to the other side." },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "Where was the frog sitting?",
        options: ["On a log", "In a tree", "On a rock", "In the grass"],
        answer: "On a log",
        why: "The story says 'A frog sat on a log by a pond.'",
      },
      {
        type: "sequence",
        prompt: "Number these events in the order they happened:",
        events: [
          "The frog sprang into the water.",
          "The frog sat on a log.",
          "The frog grabbed a fly.",
          "The frog grinned and stretched.",
        ],
      },
      {
        type: "vocab",
        prompt: "What does this word mean?",
        word: "sprang",
        definition: "'Sprang' is the past tense of 'spring'. It means to jump suddenly with great force.",
      },
    ],
  },

  // ── STEP 4: Silent e + vowel teams ────────────────────────────────────────

  {
    id: "dr-jake-makes-a-cake",
    title: "Jake Makes a Cake",
    emoji: "🎂",
    cover: "from-pink-400 to-fuchsia-500",
    prerequisiteSkills: ["ph-long-vowels-silent-e", "ph-initial-blends"],
    patternsUsed: ["VCe long /a/ (cake, make, bake, name)", "VCe long /i/ (like, mine)"],
    sightWords: ["the", "a", "and", "he", "his", "for", "with"],
    readingLevel: "Step 4",
    pages: [
      { scene: "👦🥚🍰", text: "Jake likes to bake." },
      { scene: "👦🥣", text: "He makes a cake for his mum." },
      { scene: "👦🎨🍰", text: "He pipes her name in pink icing." },
      { scene: "👩🎂", text: "Mum smiles. 'This is mine!' she says." },
      { scene: "👨‍👩‍👦🎂🕯️", text: "They all have a slice. It is a great cake." },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "Who does Jake make the cake for?",
        options: ["His mum", "His dad", "His friend", "His teacher"],
        answer: "His mum",
        why: "The story says 'He makes a cake for his mum.'",
      },
      {
        type: "predict",
        prompt: "Before you read page 3: Jake has baked the cake. What do you think he will do next?",
      },
      {
        type: "vocab",
        prompt: "What does this word mean?",
        word: "icing",
        definition: "Icing is the sweet, smooth coating on a cake, often white or coloured. You can write on it!",
      },
      {
        type: "retell",
        prompt: "Retell this story to a family member. Can you remember why Jake baked the cake and what he wrote on it?",
      },
    ],
  },

  // ── MORE STEP 1: CVC with short a, i, o ───────────────────────────────────

  {
    id: "dr-the-red-hen",
    title: "The Red Hen",
    emoji: "🐔",
    cover: "from-red-400 to-orange-500",
    prerequisiteSkills: ["ph-cvc-blending", "ph-letter-sounds-vowels-short"],
    patternsUsed: ["CVC words with short /e/", "CVC words with short /a/"],
    sightWords: ["the", "a", "is", "has", "to"],
    readingLevel: "Step 1",
    pages: [
      { scene: "🐔🏠", text: "The red hen has a pen." },
      { scene: "🐔🥚", text: "The hen sat on a nest. Ten eggs are in it." },
      { scene: "🐣🐣", text: "Peck, peck, peck! The eggs crack." },
      { scene: "🐔🐥", text: "Ten red chicks! The hen is glad." },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "How many eggs were in the nest?",
        options: ["Ten", "Six", "Two", "Nine"],
        answer: "Ten",
        why: "The story says 'Ten eggs are in it.'",
      },
      {
        type: "predict",
        prompt: "Before you read page 3: the eggs are in the nest. What do you think will happen to them?",
      },
      {
        type: "vocab",
        prompt: "What does this word mean?",
        word: "peck",
        definition: "To peck is to tap or hit something with a beak, like a bird does.",
      },
    ],
  },

  {
    id: "dr-tom-and-the-dog",
    title: "Tom and the Dog",
    emoji: "🐕",
    cover: "from-amber-400 to-yellow-500",
    prerequisiteSkills: ["ph-cvc-blending", "ph-letter-sounds-vowels-short"],
    patternsUsed: ["CVC words with short /o/", "CVC words with short /u/"],
    sightWords: ["the", "a", "is", "and", "to"],
    readingLevel: "Step 1",
    pages: [
      { scene: "👦🐕", text: "Tom has a dog. The dog is Rex." },
      { scene: "🐕🦴", text: "Rex dug a hole. Rex got a bun." },
      { scene: "👦🏃🐕", text: "Tom and Rex run and hop." },
      { scene: "🐕😴", text: "Rex is hot. Rex naps on a rug." },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "What is the dog's name?",
        options: ["Rex", "Tom", "Max", "Bud"],
        answer: "Rex",
        why: "The story says 'The dog is Rex.'",
      },
      {
        type: "sequence",
        prompt: "Put these events in order:",
        events: ["Rex naps on a rug.", "Tom and Rex run and hop.", "Rex dug a hole."],
      },
    ],
  },

  // ── MORE STEP 2: digraphs ─────────────────────────────────────────────────

  {
    id: "dr-the-thin-moth",
    title: "The Thin Moth",
    emoji: "🦋",
    cover: "from-violet-400 to-purple-500",
    prerequisiteSkills: ["ph-cvc-blending", "ph-digraphs"],
    patternsUsed: ["th digraph", "sh digraph", "CVC words with short vowels"],
    sightWords: ["the", "a", "and", "was", "of", "to"],
    readingLevel: "Step 2",
    pages: [
      { scene: "🦋🌙", text: "A thin moth sat on a branch." },
      { scene: "🦋🕯️", text: "The moth saw a bright light. It went to the light." },
      { scene: "🦋😮", text: "The moth was shocked. The light was hot!" },
      { scene: "🦋🌳", text: "The moth fled to the moon. It had a soft rest." },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "Why did the moth flee from the light?",
        options: ["The light was hot", "The light was off", "It was sleepy", "It was cold"],
        answer: "The light was hot",
        why: "The story says 'The moth was shocked. The light was hot!'",
      },
      {
        type: "vocab",
        prompt: "What does this word mean?",
        word: "thin",
        definition: "Thin means not wide or thick. A thin moth is slim and light.",
      },
    ],
  },

  {
    id: "dr-chip-the-chimp",
    title: "Chip the Chimp",
    emoji: "🐵",
    cover: "from-orange-400 to-red-500",
    prerequisiteSkills: ["ph-cvc-blending", "ph-digraphs"],
    patternsUsed: ["ch digraph", "sh digraph", "th digraph"],
    sightWords: ["the", "a", "and", "he", "his", "with"],
    readingLevel: "Step 2",
    pages: [
      { scene: "🐵🌴", text: "Chip the chimp sat in a big tree." },
      { scene: "🐵🍌", text: "He had a fat bunch of fresh fruit." },
      { scene: "🐵🐒", text: "A shy chimp sat with him. Chip shared a bunch." },
      { scene: "🐵🐒😊", text: "The chimps munch and chat. Chip is glad!" },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "What did Chip do with his fruit?",
        options: ["He shared it", "He hid it", "He lost it", "He threw it"],
        answer: "He shared it",
        why: "The story says 'Chip shared a bunch.'",
      },
      {
        type: "retell",
        prompt: "Tell someone what happened to Chip. Try to use the words: shy, shared, chat.",
      },
    ],
  },

  // ── MORE STEP 3: blends ───────────────────────────────────────────────────

  {
    id: "dr-the-black-crab",
    title: "The Black Crab",
    emoji: "🦀",
    cover: "from-slate-500 to-sky-600",
    prerequisiteSkills: ["ph-initial-blends", "ph-digraphs"],
    patternsUsed: ["cr blend", "bl blend", "st blend", "sl blend"],
    sightWords: ["the", "a", "on", "and", "was", "it", "by"],
    readingLevel: "Step 3",
    pages: [
      { scene: "🦀🏖️", text: "A black crab sat on the sand by a clam." },
      { scene: "🦀🌊", text: "A big wave came. The crab slid on the wet sand." },
      { scene: "🦀🪨", text: "It crept past a stick and a stone." },
      { scene: "🦀🐚", text: "It spotted a snug shell. The crab slipped in and slept." },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "Where did the crab sleep?",
        options: ["In a shell", "Under a stone", "In a net", "On a stick"],
        answer: "In a shell",
        why: "The story says 'The crab slipped in and slept' after it spotted a snug shell.",
      },
      {
        type: "sequence",
        prompt: "Number these events in the order they happened:",
        events: ["The crab slept in a shell.", "A big wave came.", "The crab sat on the sand.", "The crab crept past a stone."],
      },
      {
        type: "vocab",
        prompt: "What does this word mean?",
        word: "snug",
        definition: "Snug means small, warm and cosy, a place where you fit just right.",
      },
    ],
  },

  {
    id: "dr-flip-the-flag",
    title: "Flip and the Flag",
    emoji: "🚩",
    cover: "from-red-500 to-pink-500",
    prerequisiteSkills: ["ph-initial-blends", "ph-digraphs"],
    patternsUsed: ["fl blend", "gr blend", "dr blend", "sp blend"],
    sightWords: ["the", "a", "on", "and", "was", "of", "to"],
    readingLevel: "Step 3",
    pages: [
      { scene: "🧒🚩", text: "Flip had a flag. It was bright red." },
      { scene: "🧒💨🚩", text: "A fresh wind blew. The flag began to flap." },
      { scene: "🧒🏃🚩", text: "Flip grabbed the flag and ran up the hill." },
      { scene: "🧒⛰️🚩", text: "At the top, Flip stuck the flag in the grass. Hip, hip, hooray!" },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "Where did Flip put the flag?",
        options: ["At the top of the hill", "In a box", "In the pond", "On a tree"],
        answer: "At the top of the hill",
        why: "The story says 'At the top, Flip stuck the flag in the grass.'",
      },
      {
        type: "predict",
        prompt: "Before you read page 4: Flip ran up the hill with the flag. What do you think Flip will do?",
      },
    ],
  },

  // ── MORE STEP 4: silent e and vowel teams ─────────────────────────────────

  {
    id: "dr-the-kite-in-the-sky",
    title: "The Kite in the Sky",
    emoji: "🪁",
    cover: "from-sky-400 to-blue-500",
    prerequisiteSkills: ["ph-long-vowels-silent-e", "ph-initial-blends"],
    patternsUsed: ["VCe long /i/ (kite, like, time)", "VCe long /o/ (home, hope)", "VCe long /a/ (take, make)"],
    sightWords: ["the", "a", "and", "he", "his", "to", "up"],
    readingLevel: "Step 4",
    pages: [
      { scene: "👦🪁", text: "Mike has a kite. It is a nice kite." },
      { scene: "👦🏞️🪁", text: "He takes it to the hill. The wind is fine." },
      { scene: "🪁☁️", text: "Up, up, up the kite goes. It rides high in the sky." },
      { scene: "👦🏠🪁", text: "At home time, Mike hugs his kite. He hopes to fly it again." },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "Where does Mike take the kite?",
        options: ["To the hill", "To the shop", "To the pond", "To bed"],
        answer: "To the hill",
        why: "The story says 'He takes it to the hill.'",
      },
      {
        type: "vocab",
        prompt: "What does this word mean?",
        word: "hopes",
        definition: "To hope means to wish for something good to happen. Mike hopes he can fly his kite again.",
      },
      {
        type: "retell",
        prompt: "Tell a family member the story of Mike and his kite. What did he do first, next and last?",
      },
    ],
  },

  {
    id: "dr-rain-on-the-train",
    title: "Rain on the Train",
    emoji: "🚂",
    cover: "from-indigo-400 to-slate-600",
    prerequisiteSkills: ["ph-vowel-teams", "ph-long-vowels-silent-e"],
    patternsUsed: ["ai vowel team (rain, train, wait)", "ee vowel team (see, green, feet)", "ea vowel team (read, seat)"],
    sightWords: ["the", "a", "and", "was", "we", "on", "to", "they"],
    readingLevel: "Step 4",
    pages: [
      { scene: "🚂🌧️", text: "Rain fell on the train. Drip, drip, drip!" },
      { scene: "👧👦🚂", text: "Jean and Dean sat on a green seat. They read a book." },
      { scene: "🚂🌈", text: "The rain stopped. The sun came out. We can see a rainbow!" },
      { scene: "👧👦🌈", text: "They wait for the train to stop. What a great day!" },
    ],
    comprehension: [
      {
        type: "question",
        prompt: "What did Jean and Dean do on the train?",
        options: ["They read a book", "They played a game", "They slept", "They ate lunch"],
        answer: "They read a book",
        why: "The story says 'They read a book.'",
      },
      {
        type: "sequence",
        prompt: "Put these events in order:",
        events: ["They see a rainbow.", "Rain fell on the train.", "Jean and Dean read a book."],
      },
      {
        type: "vocab",
        prompt: "What does this word mean?",
        word: "rainbow",
        definition: "A rainbow is an arc of many colours in the sky. It shows up when the sun shines through rain.",
      },
    ],
  },
];

/**
 * Returns decodable readers appropriate for a child's current skill states.
 * A reader is appropriate when ALL its prerequisiteSkills are MASTERED or REVIEW.
 */
export function readersForSkillStates(
  skillStates: Map<string, string /* SkillStage */>,
  readers: DecodableReader[] = DECODABLE_READERS
): DecodableReader[] {
  return readers.filter((reader) =>
    reader.prerequisiteSkills.every((skillId) => {
      const stage = skillStates.get(skillId);
      return stage === "MASTERED" || stage === "REVIEW";
    })
  );
}

/**
 * Returns all readers regardless of skill state — for browsing or teacher use.
 */
export function allReaders(): DecodableReader[] {
  return DECODABLE_READERS;
}
