"use client";

import { CoachingResult } from "@/types";
import { scoreLabel, scoreColor } from "@/lib/scoring";

interface FeedbackPanelProps {
  result: CoachingResult;
  onTryAgain: () => void;
}

/**
 * Displays the structured coaching feedback from GPT-4o.
 * Designed to be readable at a glance — most important info first.
 */
export function FeedbackPanel({ result, onTryAgain }: FeedbackPanelProps) {
  const { score, strengths, weaknesses, fillerWords, improvedAnswer, tip } = result;
  const fillerEntries = Object.entries(fillerWords);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* Score Badge */}
      <div className="flex items-center justify-between bg-gray-800 rounded-xl p-5 border border-gray-700">
        <div>
          <p className="text-gray-400 text-sm font-medium uppercase tracking-wide">Your Score</p>
          <p className={`text-5xl font-bold mt-1 ${scoreColor(score)}`}>
            {score}<span className="text-2xl text-gray-500">/10</span>
          </p>
          <p className={`text-sm font-medium mt-1 ${scoreColor(score)}`}>{scoreLabel(score)}</p>
        </div>
        <div className="text-right">
          <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">Quick Tip</p>
          <p className="text-sm text-gray-200 italic max-w-xs">"{tip}"</p>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-gray-800 rounded-xl p-4 border border-green-900/40">
          <h3 className="text-green-400 font-semibold text-sm mb-3 flex items-center gap-2">
            <span>✅</span> What Worked
          </h3>
          <ul className="space-y-2">
            {strengths.map((s, i) => (
              <li key={i} className="text-gray-300 text-sm flex gap-2">
                <span className="text-green-500 mt-0.5 shrink-0">•</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gray-800 rounded-xl p-4 border border-red-900/40">
          <h3 className="text-red-400 font-semibold text-sm mb-3 flex items-center gap-2">
            <span>⚠️</span> Needs Improvement
          </h3>
          <ul className="space-y-2">
            {weaknesses.map((w, i) => (
              <li key={i} className="text-gray-300 text-sm flex gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">•</span>
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Filler Words */}
      {fillerEntries.length > 0 && (
        <div className="bg-gray-800 rounded-xl p-4 border border-yellow-900/40">
          <h3 className="text-yellow-400 font-semibold text-sm mb-3">
            🗣️ Filler Words Detected
          </h3>
          <div className="flex flex-wrap gap-2">
            {fillerEntries.map(([word, count]) => (
              <span
                key={word}
                className="px-3 py-1 rounded-full bg-yellow-900/30 border border-yellow-700/40 text-yellow-300 text-sm"
              >
                "{word}" ×{count}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Improved Answer */}
      <div className="bg-gray-800 rounded-xl p-4 border border-indigo-900/40">
        <h3 className="text-indigo-400 font-semibold text-sm mb-3">
          ✨ How You Could Have Said It
        </h3>
        <p className="text-gray-300 text-sm leading-relaxed italic">
          "{improvedAnswer}"
        </p>
      </div>

      {/* Try Again */}
      <button
        onClick={onTryAgain}
        className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
      >
        Try Again →
      </button>
    </div>
  );
}
