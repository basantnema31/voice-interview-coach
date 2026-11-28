// Shared TypeScript types for the Voice Interview Coach app

/**
 * Supported job roles for question filtering.
 * I kept this small for the first version — easy to extend later.
 */
export type Role = "Software Engineer" | "Product Manager" | "Data Scientist" | "General";

/** A single interview question */
export interface Question {
  id: string;
  text: string;
  role: Role;
  /** rough difficulty: 1 easy → 3 hard */
  difficulty: 1 | 2 | 3;
  hint?: string;
}

/** Filler word counts detected in the transcript */
export type FillerWordMap = Record<string, number>;

/** The structured coaching response from GPT-4o */
export interface CoachingResult {
  score: number; // 0–10
  strengths: string[];
  weaknesses: string[];
  fillerWords: FillerWordMap;
  improvedAnswer: string;
  tip: string;
}

/** What we send to /api/coach */
export interface CoachRequest {
  question: string;
  transcript: string;
  role: Role;
}

/** One entry in the session's score history */
export interface HistoryEntry {
  questionSnippet: string;
  score: number;
  timestamp: number;
}

/** States for the mic recording button */
export type MicState = "idle" | "recording" | "processing";
