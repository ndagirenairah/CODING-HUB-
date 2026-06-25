export type Language = "python" | "javascript";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface ThinkingQuestion {
  q: string;
  options: string[];
  correctIndex: number;
}

export interface DecomposeStep {
  step: string;
  hint: string;
}

export interface PredictionChallenge {
  /** unique id, used by Prediction Arena too */
  id: string;
  title: string;
  language: Language;
  code: string;
  /** accepted predicted outputs (normalized comparison) */
  answers: string[];
  explanation: string;
}

export interface Mission {
  id: string;
  title: string;
  worldId: string;
  difficulty: Difficulty;
  xp: number;
  coins: number;
  concepts: string[];

  /** 1. Real-world problem */
  scenario: string;
  scenarioEmoji: string;

  /** 2. Thinking stage */
  thinking: ThinkingQuestion[];

  /** 3. Decomposition */
  decomposition: DecomposeStep[];

  /** 4. Prediction (embedded) */
  prediction: PredictionChallenge;

  /** 5. Coding */
  starter: Record<Language, string>;
  /** canonical expected console output (normalized compare) */
  expectedOutput: string;
  /** extra accepted outputs (normalized compare) */
  accept?: string[];
  /** progressive Socratic hints for the mentor (never the raw answer) */
  hints: string[];

  /** reference solution (revealed only after solving, in reflection) */
  solution: Record<Language, string>;

  /** 7. Reflection */
  reflection: {
    why: string;
    transfer: string[];
  };
}

export interface World {
  id: string;
  name: string;
  tagline: string;
  emoji: string;
  gradient: string; // tailwind gradient classes
  accent: string; // hex
  concepts: string[];
  unlockXp: number;
}

export interface DebugChallenge {
  id: string;
  title: string;
  world: string;
  emoji: string;
  difficulty: Difficulty;
  language: Language;
  /** buggy code */
  buggy: string;
  /** expected correct output */
  expectedOutput: string;
  /** what the mentor should nudge toward (not the literal fix) */
  clues: string[];
  xp: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  emoji: string;
  /** evaluated against the player profile */
  check: (p: PlayerProfile) => boolean;
}

export interface PlayerProfile {
  name: string;
  avatar: string; // emoji
  track: Language;
  xp: number;
  coins: number;
  streak: number;
  lastActive: string; // ISO date (yyyy-mm-dd)
  completedMissions: string[];
  /** missionId -> which steps were completed */
  stepProgress: Record<string, string[]>;
  attempts: Record<string, number>; // missionId -> failed attempts
  badges: string[];
  predictionsSolved: number;
  bugsFixed: number;
  createdAt: string;
}
