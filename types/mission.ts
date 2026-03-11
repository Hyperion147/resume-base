// ============================================================
// CodeYatra – Mission Type System
// ============================================================

export type Difficulty = "rookie" | "warrior" | "legend";
export type TagCategory = "html" | "css" | "js";

export interface ValidationRule {
  id: string;
  description: string;
  /** Regex pattern as a string – compiled at runtime */
  pattern: string;
  flags?: string;
  /** Optional: point value for this single rule */
  points?: number;
  /** Human-readable hint shown after 2 failed attempts */
  hint?: string;
}

export interface Reward {
  xp: number;
  badge?: string;
  badgeIcon?: string;
  unlocks?: string; // next mission id
}

export interface CheatSheetCard {
  tag: string;
  category: TagCategory;
  description: string;
  example: string;
  color: string; // tailwind bg class
}

export interface Mission {
  id: string;
  title: string;
  subtitle: string;
  difficulty: Difficulty;
  /** Story narrative shown in MissionPanel */
  story: string;
  storyEmoji: string;
  /** Contextual flavour – Indian theme */
  context: string;
  objectives: string[];
  starterCode: string;
  /** Ordered list of validation rules */
  validationRules: ValidationRule[];
  /** What player earns on success */
  successRewards: Reward;
  /** Tags shown in the cheat sheet drawer */
  cheatSheetTags: CheatSheetCard[];
  nextMissionId?: string;
  /** Estimated minutes */
  estimatedTime: number;
}

export interface ValidationResult {
  passed: boolean;
  passedRules: string[];
  failedRules: string[];
  totalPoints: number;
  earnedPoints: number;
  hints: string[];
}

export interface PlayerProgress {
  currentMissionId: string;
  totalXP: number;
  completedMissions: string[];
  badges: string[];
  attemptCounts: Record<string, number>;
}
