import { FillerWordMap } from "@/types";

/**
 * Common filler words to detect in interview answers.
 * This list was tuned based on what actually shows up in nervous speech.
 */
const FILLER_WORDS = [
  "um", "uh", "like", "you know", "basically", "literally",
  "right", "actually", "kind of", "sort of", "i mean",
  "honestly", "obviously", "so", "just",
];

/**
 * Counts filler word occurrences in a transcript.
 * Case-insensitive. Only returns words that appear at least once.
 *
 * @param transcript - The raw speech-to-text transcript
 * @returns Map of filler word → count
 */
export function detectFillerWords(transcript: string): FillerWordMap {
  const lower = transcript.toLowerCase();
  const result: FillerWordMap = {};

  for (const filler of FILLER_WORDS) {
    // word boundary regex to avoid false positives (e.g. "actually" inside "practically")
    const regex = new RegExp(`\\b${filler}\\b`, "gi");
    const matches = lower.match(regex);
    if (matches && matches.length > 0) {
      result[filler] = matches.length;
    }
  }

  return result;
}

/**
 * Calculates approximate words per minute from a transcript and duration.
 *
 * @param transcript - The answer text
 * @param durationSeconds - How long the answer took
 * @returns Words per minute (rounded)
 */
export function calcWordsPerMinute(transcript: string, durationSeconds: number): number {
  if (durationSeconds <= 0) return 0;
  const wordCount = transcript.trim().split(/\s+/).filter(Boolean).length;
  return Math.round((wordCount / durationSeconds) * 60);
}

/**
 * Gives a human-readable label for a score 0–10.
 */
export function scoreLabel(score: number): string {
  if (score >= 9) return "Excellent";
  if (score >= 7) return "Strong";
  if (score >= 5) return "Average";
  if (score >= 3) return "Needs Work";
  return "Weak";
}

/**
 * Returns a Tailwind color class based on score.
 * Used for color-coding score badges in the UI.
 */
export function scoreColor(score: number): string {
  if (score >= 7) return "text-green-400";
  if (score >= 5) return "text-yellow-400";
  return "text-red-400";
}
