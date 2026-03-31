export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url: string;
  plan: 'free' | 'pro' | 'teams';
  created_at: string;
}

export type ChallengeType = 'Build It' | 'Debug It' | 'Optimize It' | 'Code Review' | 'Live Coding' | 'Coding' | 'Theory';
export type ChallengeDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface Challenge {
  id: string;
  title: string;
  type: ChallengeType;
  difficulty: ChallengeDifficulty;
  tags: string[];
  brief: string;
  starter_code: Record<string, string>;
  solution_code: Record<string, string>;
  hints: string[];
}

export interface Submission {
  id: string;
  user_id: string;
  challenge_id: string;
  code: Record<string, string>;
  score: number;
  feedback_json: Record<string, string>;
  passed: boolean;
  time_taken_sec: number;
  created_at: string;
}

export type Skill = 'css' | 'react' | 'a11y' | 'perf' | 'typescript';

export interface SkillScore {
  user_id: string;
  skill: Skill;
  score: number;
  updated_at: string;
}

export interface SimulationSession {
  id: string;
  user_id: string;
  duration_min: number;
  challenges: string[]; // array of challenge IDs
  total_score: number;
  completed_at: string;
}
