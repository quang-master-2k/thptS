export type DifficultyLevel = "co-ban" | "trung-binh" | "van-dung" | "van-dung-cao";

export type ProgressStatus = "not_started" | "reviewing" | "mastered";

export interface TheorySection {
  id: string;
  title: string;
  summary?: string;
  bullets: string[];
  formulas?: {
    label: string;
    latex: string;
    note?: string;
  }[];
}

export interface CheatSheetItem {
  title: string;
  formula: string;
  note?: string;
}

export interface SolutionStep {
  label: string;
  points?: string;
  content: string;
}

export interface WorkedExample {
  prompt: string;
  steps: SolutionStep[];
  conclusion?: string;
}

export interface PracticeExercise {
  id: string;
  prompt: string;
  hint: string;
  answer: string;
  source?: string;
}

export interface ProblemType {
  id?: string;
  topic_slug: string;
  slug: string;
  code: string;
  group_name: string;
  title: string;
  sub_score: string;
  difficulty: DifficultyLevel;
  exam_years: string[];
  keywords: string[];
  recognition_signs: string;
  method_steps: string[];
  traps: string[];
  example: WorkedExample;
  practice_exercises: PracticeExercise[];
  quiz_prompt: string;
  quiz_formula_hint: string;
  is_vip: boolean;
  sort_order: number;
}

export interface Topic {
  id?: string;
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  score_weight: number;
  time_allocation?: string;
  exam_structure: string;
  theory_sections: TheorySection[];
  cheat_sheet_items: CheatSheetItem[];
  sort_order: number;
  is_published: boolean;
}

export interface AppSettings {
  id: number;
  site_name: string;
  site_tagline: string;
  free_mode_enabled: boolean;
  vip_banner_text: string;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: "user" | "admin";
  plan: "free" | "vip";
  target_score: number;
  created_at?: string;
}

export interface UserProgressItem {
  problem_type_slug: string;
  status: ProgressStatus;
  note?: string;
  updated_at?: string;
}
