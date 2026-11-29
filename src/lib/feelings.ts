/**
 * src/lib/feelings.ts
 *
 * Feelings and Social Understanding module — P2 Developmental Learning.
 *
 * Age-appropriate content for children aged 4–7 covering:
 *   - Naming feelings (emotional vocabulary)
 *   - Recognising feelings in others (faces, situations)
 *   - Simple coping strategies
 *   - Social scenarios (taking turns, asking for help, disagreements)
 *
 * Design rules:
 *   - No diagnostic or therapeutic claims
 *   - All scenarios are everyday situations (school, home, playground)
 *   - Multiple valid responses are accepted where appropriate
 *   - Calm, validating tone — no shaming
 *   - Content is suitable for 4-7 year olds
 */

export interface FeelingsCard {
  id: string;
  emoji: string;
  feeling: string;
  /** A simple description in child-friendly language */
  description: string;
  /** When you might feel this way */
  examples: string[];
  /** A simple coping strategy or acknowledgement */
  copingTip: string;
  /** What this might look like on a face (for recognition) */
  faceClue: string;
}

export interface SocialScenario {
  id: string;
  title: string;
  situation: string;
  emoji: string;
  question: string;
  choices: { text: string; response: string; isKind: boolean }[];
}

export const FEELINGS_CARDS: FeelingsCard[] = [
  {
    id: "happy",
    emoji: "😊",
    feeling: "Happy",
    description: "Happy is that warm, good feeling when something nice happens.",
    examples: ["Playing with a friend", "Getting a hug", "Eating your favourite food", "Finishing something difficult"],
    copingTip: "When you feel happy, share it! Tell someone, smile, or do a happy dance.",
    faceClue: "Smiling mouth, bright eyes, sometimes rosy cheeks.",
  },
  {
    id: "sad",
    emoji: "😢",
    feeling: "Sad",
    description: "Sad is a low, heavy feeling, sometimes with tears.",
    examples: ["Missing someone", "Losing a toy", "Being left out", "Something ending"],
    copingTip: "It is okay to cry. Talk to someone you trust, have a hug, or draw a picture of how you feel.",
    faceClue: "Turned-down mouth, watery eyes, eyebrows pointing up in the middle.",
  },
  {
    id: "angry",
    emoji: "😠",
    feeling: "Angry",
    description: "Angry is a hot, tight feeling, like a fire inside.",
    examples: ["Someone taking your things", "Being told no", "Something going wrong", "Being treated unfairly"],
    copingTip: "Take 3 deep breaths: breathe in for 4, hold for 2, out for 4. Walk away for a moment if you need to.",
    faceClue: "Eyebrows pulling down in the middle, tight jaw, red face.",
  },
  {
    id: "scared",
    emoji: "😨",
    feeling: "Scared",
    description: "Scared is a shaky, worried feeling when something seems dangerous or uncertain.",
    examples: ["A loud noise", "Trying something new", "The dark", "Being separated from a grown-up"],
    copingTip: "Hold a grown-up's hand. Say 'I feel scared about...' and they can help. Brave feelings come after scared feelings.",
    faceClue: "Wide eyes, raised eyebrows, open mouth, looking away.",
  },
  {
    id: "excited",
    emoji: "🤩",
    feeling: "Excited",
    description: "Excited is a bubbly, bouncy feeling when something great is about to happen.",
    examples: ["A birthday party", "Going somewhere special", "A new toy", "Seeing a friend you missed"],
    copingTip: "Enjoy the feeling! Count down with a grown-up if the waiting is hard.",
    faceClue: "Big smile, wide eyes, eyebrows up.",
  },
  {
    id: "surprised",
    emoji: "😮",
    feeling: "Surprised",
    description: "Surprised is when something happens that you did not expect.",
    examples: ["A sudden noise", "An unexpected gift", "Something different happening"],
    copingTip: "Take a breath and give yourself a moment. Surprises can be good or tricky — both are okay.",
    faceClue: "Very wide eyes, mouth in a big O shape.",
  },
  {
    id: "proud",
    emoji: "😤",
    feeling: "Proud",
    description: "Proud is a tall, warm feeling when you do something well.",
    examples: ["Learning something new", "Helping someone", "Finishing a hard task"],
    copingTip: "Tell someone what you did! Feeling proud of yourself is important.",
    faceClue: "Chin a little higher, big smile, standing tall.",
  },
  {
    id: "lonely",
    emoji: "🥺",
    feeling: "Lonely",
    description: "Lonely is a quiet, empty feeling when you want company or a friend.",
    examples: ["Playing alone when you want friends", "Starting at a new place", "Being left out of a game"],
    copingTip: "Tell a grown-up. You can invite someone to play, or join in a group activity.",
    faceClue: "Sad eyes, looking down or away, not smiling.",
  },
  {
    id: "calm",
    emoji: "😌",
    feeling: "Calm",
    description: "Calm is a quiet, still feeling — not excited, not worried, just peaceful.",
    examples: ["After a rest", "Sitting quietly with a book", "Listening to soft music"],
    copingTip: "Calm is a superpower. You can practise it: close your eyes, breathe slowly, imagine a peaceful place.",
    faceClue: "Relaxed face, gentle smile or no expression, slow blinking.",
  },
  {
    id: "frustrated",
    emoji: "😤",
    feeling: "Frustrated",
    description: "Frustrated is that tight, stuck feeling when something is hard or not going the way you want.",
    examples: ["Something not working", "Making a mistake", "Not being understood"],
    copingTip: "Stop, breathe, step back. Ask for help. Say 'I am finding this hard' — that is brave.",
    faceClue: "Frowning, tense jaw, arms crossed, sometimes sighing.",
  },
  {
    id: "worried",
    emoji: "😟",
    feeling: "Worried",
    description: "Worried is a fidgety feeling in your tummy when you keep thinking about something that might go wrong.",
    examples: ["Before a test", "On the first day at a new class", "When a grown-up is late"],
    copingTip: "Tell someone what you are worried about. Take slow breaths and think of one small thing you can do.",
    faceClue: "Eyebrows pulled together, a small frown, biting a lip.",
  },
  {
    id: "jealous",
    emoji: "😒",
    feeling: "Jealous",
    description: "Jealous is a prickly feeling when someone else has something you wish you had.",
    examples: ["A friend gets a new toy", "A sibling gets lots of attention", "Someone wins a prize"],
    copingTip: "It is okay to feel it. Say 'I wish I had one too', then think of something good that you have.",
    faceClue: "Eyes looking sideways, mouth pressed flat, arms folded.",
  },
  {
    id: "embarrassed",
    emoji: "😳",
    feeling: "Embarrassed",
    description: "Embarrassed is a hot, shy feeling in your face when you wish everyone was not looking at you.",
    examples: ["Tripping in front of people", "Saying the wrong word", "Being sung to on your birthday"],
    copingTip: "Everyone feels this sometimes. Take a breath, smile if you can, and remember it will pass quickly.",
    faceClue: "Red cheeks, looking down, a shy smile, hiding the face.",
  },
  {
    id: "grateful",
    emoji: "🥰",
    feeling: "Grateful",
    description: "Grateful is a warm, glowing feeling when someone does something kind for you, or you notice something good.",
    examples: ["A friend shares their snack", "Someone helps you tie your shoes", "A sunny day at the park"],
    copingTip: "Say thank you! You can also think of three good things from your day before you go to sleep.",
    faceClue: "A soft smile, relaxed eyes, a hand on the heart.",
  },
  {
    id: "disappointed",
    emoji: "😞",
    feeling: "Disappointed",
    description: "Disappointed is a droopy feeling when something you hoped for does not happen.",
    examples: ["A trip is cancelled", "You do not win a game", "It rains on picnic day"],
    copingTip: "It is okay to feel let down. Talk about it, then think of another fun thing you could do instead.",
    faceClue: "Mouth turned down, shoulders drooping, eyes looking down.",
  },
];

export const SOCIAL_SCENARIOS: SocialScenario[] = [
  {
    id: "taking-turns",
    title: "Taking Turns",
    emoji: "🎡",
    situation: "You and your friend both want to go on the swing at the same time. There is only one swing.",
    question: "What is the kindest thing to do?",
    choices: [
      { text: "Push your friend off so you can have a turn", response: "That would hurt your friend and might end the friendship. Their feelings matter too.", isKind: false },
      { text: "Take turns — you go first then swap", response: "Great choice! Taking turns means everyone gets a go and stays friends.", isKind: true },
      { text: "Walk away and never use the swing", response: "You can be kind and still join in! Try asking to share.", isKind: false },
      { text: "Ask a grown-up to help you take turns fairly", response: "That is a great idea! Asking for help is always brave and smart.", isKind: true },
    ],
  },
  {
    id: "asking-for-help",
    title: "Asking for Help",
    emoji: "🤝",
    situation: "You are working on a puzzle. You have been trying for a long time and you feel really stuck.",
    question: "What is a good thing to do?",
    choices: [
      { text: "Throw the puzzle away", response: "That might feel satisfying for a second, but you would miss the chance to finish it!", isKind: false },
      { text: "Ask a grown-up to help you", response: "Brilliant! Asking for help shows you are smart and brave. Everyone needs help sometimes.", isKind: true },
      { text: "Keep trying alone even if you feel like crying", response: "Trying is great, but if you are really stuck, asking for help is always okay.", isKind: false },
      { text: "Take a short break, then try again", response: "A break can really help! Come back fresh. You can still ask for help if you need it.", isKind: true },
    ],
  },
  {
    id: "disagreement",
    title: "A Disagreement",
    emoji: "💬",
    situation: "You and your friend want to play different games. You want to play outside but your friend wants to draw.",
    question: "What is a kind way to solve this?",
    choices: [
      { text: "Do what your friend wants and feel unhappy", response: "It is okay to share your feelings! Both of you matter.", isKind: false },
      { text: "Insist on your game and ignore your friend's idea", response: "That might make your friend feel unheard. Try to compromise.", isKind: false },
      { text: "Play outside first, then draw together", response: "That is great teamwork! Both of you get what you want.", isKind: true },
      { text: "Try a new game you both like", response: "Finding something new to enjoy together is wonderful!", isKind: true },
    ],
  },
  {
    id: "someone-is-sad",
    title: "A Friend Feels Sad",
    emoji: "🫂",
    situation: "You see your friend sitting alone at break time. They look sad and are not playing.",
    question: "What could you do?",
    choices: [
      { text: "Walk past and keep playing", response: "Your friend might really need someone right now. Small acts of kindness are powerful.", isKind: false },
      { text: "Go over and ask 'Are you okay?'", response: "Wonderful! Just asking shows you care. That can make a big difference.", isKind: true },
      { text: "Tell everyone else your friend is sad", response: "That might make your friend embarrassed. It is kinder to speak to them directly.", isKind: false },
      { text: "Sit with them quietly, even without talking", response: "Sometimes just being there is enough. That is real friendship.", isKind: true },
    ],
  },
  {
    id: "new-friend",
    title: "Meeting a New Friend",
    emoji: "👋",
    situation: "A new child has joined your class. They are standing by the door, looking a bit nervous.",
    question: "What is a friendly thing to do?",
    choices: [
      { text: "Say hello and tell them your name", response: "Lovely! A friendly hello can make someone feel welcome straight away.", isKind: true },
      { text: "Ignore them because you do not know them", response: "Starting somewhere new is hard. A smile or hello would help them feel less nervous.", isKind: false },
      { text: "Ask them to play with you at break", response: "That is kind and brave! Inviting someone in helps them make friends.", isKind: true },
      { text: "Laugh at how they look nervous", response: "That would hurt their feelings. Everyone feels nervous at something new.", isKind: false },
    ],
  },
  {
    id: "someone-takes-your-toy",
    title: "Someone Took My Toy",
    emoji: "🧸",
    situation: "You were playing with a toy car. Another child picked it up and walked away with it.",
    question: "What is a good way to handle this?",
    choices: [
      { text: "Grab it back and shout", response: "You are upset, and that is okay. But shouting and grabbing can lead to a fight. Try using words instead.", isKind: false },
      { text: "Say calmly, 'I was using that. Can I have it back, please?'", response: "Great job using calm words! This often works, and it keeps everyone feeling safe.", isKind: true },
      { text: "Ask a grown-up to help if they will not share", response: "Good thinking! Asking a grown-up to help is a smart, safe choice.", isKind: true },
      { text: "Break one of their toys", response: "That would make things worse and hurt someone. Using words is much better.", isKind: false },
    ],
  },
  {
    id: "feeling-left-out",
    title: "Feeling Left Out",
    emoji: "🚪",
    situation: "Some children are playing a game at break. You would like to join in, but nobody has asked you.",
    question: "What could you try?",
    choices: [
      { text: "Ask, 'Can I play too?'", response: "Brave and clever! Asking is often all it takes to be included.", isKind: true },
      { text: "Stand far away and feel sad all break", response: "That feeling is real, and it is okay to feel sad. But you can take a small step and ask, or tell a grown-up.", isKind: false },
      { text: "Find another friend or start your own game", response: "Great idea! You can make your own fun, and other children may join you.", isKind: true },
      { text: "Say mean things about the game", response: "That would not help you feel better, and it might hurt others. Asking kindly works better.", isKind: false },
    ],
  },
  {
    id: "sharing-a-snack",
    title: "Sharing a Snack",
    emoji: "🍪",
    situation: "You have a packet of biscuits at lunch. Your friend has forgotten their snack and looks hungry.",
    question: "What is a kind choice?",
    choices: [
      { text: "Share a biscuit with your friend", response: "That is so kind! Sharing makes both of you feel good.", isKind: true },
      { text: "Eat them all quickly so there are none to share", response: "Your friend is hungry, and it feels better to share. A kind choice makes more friends.", isKind: false },
      { text: "Tell a grown-up your friend needs a snack", response: "Thoughtful! A grown-up can help make sure your friend has something to eat.", isKind: true },
      { text: "Hide your snack and pretend you have none", response: "Being honest is better. Sharing, even a little, shows you care.", isKind: false },
    ],
  },
  {
    id: "telling-the-truth",
    title: "Telling the Truth",
    emoji: "🗣️",
    situation: "You drew on the table with a felt pen by accident. Your teacher asks, 'Does anyone know who did this?'",
    question: "What is the best thing to do?",
    choices: [
      { text: "Say 'It was me. I am sorry.'", response: "That takes courage, and it is the best choice. Telling the truth helps everyone trust you.", isKind: true },
      { text: "Say it was someone else", response: "That would get another child in trouble. Telling the truth is always better.", isKind: false },
      { text: "Stay quiet and hope no one notices", response: "It might feel easier, but the worry can stay with you. Telling the truth feels lighter.", isKind: false },
      { text: "Tell the teacher and offer to help clean it", response: "Wonderful! Saying sorry and helping to fix a mistake shows you are responsible.", isKind: true },
    ],
  },
  {
    id: "making-a-mistake",
    title: "Making a Mistake",
    emoji: "🙈",
    situation: "You accidentally knocked over your classmate's water bottle and it spilled everywhere.",
    question: "What is the right thing to do?",
    choices: [
      { text: "Walk away quickly before anyone notices", response: "Mistakes happen to everyone. Walking away makes things worse.", isKind: false },
      { text: "Say sorry and help clean it up", response: "That is exactly right! A sincere sorry and helping to fix things shows good character.", isKind: true },
      { text: "Blame someone else", response: "That is not honest. Being brave enough to own a mistake is much better.", isKind: false },
      { text: "Say sorry and tell a grown-up so they can help", response: "Great! Saying sorry and getting help to fix things is the kind and honest thing to do.", isKind: true },
    ],
  },
];
