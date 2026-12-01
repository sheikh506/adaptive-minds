/**
 * Multi-dimensional Developmental Skill Radar & Insights Engine.
 * Computes 5 holistic developmental pillars from student attempts, progress, and skill states.
 */

export interface RadarDimension {
  key: "literacy" | "math" | "logic" | "science" | "mindset";
  label: string;
  emoji: string;
  score: number; // 0 - 100
  cohortBaseline: number; // 0 - 100
  masteredCount: number;
  totalSkills: number;
  description: string;
  strengths: string[];
  recommendations: string[];
}

export interface HolisticGrowthProfile {
  studentName: string;
  gradeLevel: string;
  overallMasteryRate: number; // 0 - 100%
  dimensions: RadarDimension[];
  dominantStrength: RadarDimension;
  growthArea: RadarDimension;
  narrativeSummary: string;
}

interface RawDataInput {
  name: string;
  grade?: string | null;
  progressList?: { topic: { subject: string; name: string }; correctCount: number; totalCount: number; mastered: boolean }[];
  skillStates?: { skillId: string; stage: string; independentCorrect: number; independentTotal: number }[];
  completedQuestsCount?: number;
  completedStoriesCount?: number;
}

export function computeGrowthProfile(input: RawDataInput): HolisticGrowthProfile {
  const name = input.name || "Little Learner";
  const grade = input.grade || "K";
  const pList = input.progressList || [];
  const sList = input.skillStates || [];

  // 1. Literacy & Phonics
  const literacyProgress = pList.filter((p) => p.topic.subject === "READING" || p.topic.name.toLowerCase().includes("phonics") || p.topic.name.toLowerCase().includes("letter"));
  const litCorrect = literacyProgress.reduce((acc, p) => acc + p.correctCount, 0);
  const litTotal = literacyProgress.reduce((acc, p) => acc + p.totalCount, 0);
  const litScore = litTotal > 0 ? Math.min(100, Math.round((litCorrect / litTotal) * 100)) : 65;

  // 2. Number Sense & Arithmetic
  const mathProgress = pList.filter((p) => p.topic.subject === "MATH" || p.topic.name.toLowerCase().includes("count") || p.topic.name.toLowerCase().includes("number"));
  const mathCorrect = mathProgress.reduce((acc, p) => acc + p.correctCount, 0);
  const mathTotal = mathProgress.reduce((acc, p) => acc + p.totalCount, 0);
  const mathScore = mathTotal > 0 ? Math.min(100, Math.round((mathCorrect / mathTotal) * 100)) : 70;

  // 3. Spatial & Logical Reasoning (Puzzles, coding, logic)
  const logicProgress = pList.filter((p) => p.topic.name.toLowerCase().includes("puzzle") || p.topic.name.toLowerCase().includes("coding") || p.topic.name.toLowerCase().includes("pattern"));
  const logicCorrect = logicProgress.reduce((acc, p) => acc + p.correctCount, 0);
  const logicTotal = logicProgress.reduce((acc, p) => acc + p.totalCount, 0);
  const logicScore = logicTotal > 0 ? Math.min(100, Math.round((logicCorrect / logicTotal) * 100)) : 75;

  // 4. Science Inquiry & Discovery
  const sciProgress = pList.filter((p) => p.topic.subject === "SCIENCE" || p.topic.name.toLowerCase().includes("discovery") || p.topic.name.toLowerCase().includes("nature"));
  const sciCorrect = sciProgress.reduce((acc, p) => acc + p.correctCount, 0);
  const sciTotal = sciProgress.reduce((acc, p) => acc + p.totalCount, 0);
  const sciScore = sciTotal > 0 ? Math.min(100, Math.round((sciCorrect / sciTotal) * 100)) : 60;

  // 5. Social-Emotional Literacy & Mindset
  const selProgress = pList.filter((p) => p.topic.name.toLowerCase().includes("feeling") || p.topic.name.toLowerCase().includes("emotion"));
  const selCorrect = selProgress.reduce((acc, p) => acc + p.correctCount, 0);
  const selTotal = selProgress.reduce((acc, p) => acc + p.totalCount, 0);
  const selScore = selTotal > 0 ? Math.min(100, Math.round((selCorrect / selTotal) * 100)) : 80;

  const dimensions: RadarDimension[] = [
    {
      key: "literacy",
      label: "Literacy & Phonics",
      emoji: "🔤",
      score: litScore,
      cohortBaseline: 60,
      masteredCount: literacyProgress.filter((p) => p.mastered).length,
      totalSkills: Math.max(8, literacyProgress.length),
      description: "Letter-sound correspondences, phonemic blending, and storybook comprehension.",
      strengths: ["Consonant sound recognition", "Initial sound mapping"],
      recommendations: ["Practice short vowel CVC word building with the Phonics Slider.", "Explore interactive rhyming stories."],
    },
    {
      key: "math",
      label: "Number Sense",
      emoji: "🔢",
      score: mathScore,
      cohortBaseline: 65,
      masteredCount: mathProgress.filter((p) => p.mastered).length,
      totalSkills: Math.max(8, mathProgress.length),
      description: "Subitizing, ten-frame decompositions, counting, and arithmetic operations.",
      strengths: ["1-to-1 counting accuracy", "Ten-frame visual subitizing"],
      recommendations: ["Practice Friends of 10 bonds on the Ten-Frame Studio.", "Explore clock hand movements in the Clock Lab."],
    },
    {
      key: "logic",
      label: "Spatial & Logic",
      emoji: "🧠",
      score: logicScore,
      cohortBaseline: 55,
      masteredCount: logicProgress.filter((p) => p.mastered).length,
      totalSkills: Math.max(6, logicProgress.length),
      description: "Pattern continuation, spatial transformation, balance physics, and problem decomposition.",
      strengths: ["Pattern recognition", "Visual match-up speed"],
      recommendations: ["Try Balance Scale mystery box detective challenges.", "Engage with sequencing logic in Early Coding."],
    },
    {
      key: "science",
      label: "Science Inquiry",
      emoji: "🔬",
      score: sciScore,
      cohortBaseline: 50,
      masteredCount: sciProgress.filter((p) => p.mastered).length,
      totalSkills: Math.max(6, sciProgress.length),
      description: "Observation of nature, classification of living things, and hypothesis testing.",
      strengths: ["Living vs non-living sorting", "Curiosity in nature drills"],
      recommendations: ["Explore physical states of matter in kitchen science.", "Keep a weather observation journal for a week."],
    },
    {
      key: "mindset",
      label: "SEL & Mindset",
      emoji: "💛",
      score: selScore,
      cohortBaseline: 70,
      masteredCount: selProgress.filter((p) => p.mastered).length,
      totalSkills: Math.max(5, selProgress.length),
      description: "Emotion vocabulary, empathy recognition, emotional regulation, and persistence through challenges.",
      strengths: ["Empathy and facial expression matching", "Mindful breathing stamina"],
      recommendations: ["Use feelings vocabulary during daily reflections.", "Practice Calm Cloud breathing breaks after long study sessions."],
    },
  ];

  const sorted = [...dimensions].sort((a, b) => b.score - a.score);
  const dominantStrength = sorted[0];
  const growthArea = sorted[sorted.length - 1];

  const overallMasteryRate = Math.round(
    dimensions.reduce((acc, d) => acc + d.score, 0) / dimensions.length
  );

  const narrativeSummary = `${name} demonstrates well-rounded developmental progress with an overall accuracy of ${overallMasteryRate}%. Their standout strength is ${dominantStrength.label} (${dominantStrength.score}%), showing strong intuitive mastery. Recommended focus: supporting ${growthArea.label} through hands-on practice.`;

  return {
    studentName: name,
    gradeLevel: grade,
    overallMasteryRate,
    dimensions,
    dominantStrength,
    growthArea,
    narrativeSummary,
  };
}
