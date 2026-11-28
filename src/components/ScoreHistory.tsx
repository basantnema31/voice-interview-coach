"use client";

import { HistoryEntry } from "@/types";
import { scoreColor, scoreLabel } from "@/lib/scoring";

interface ScoreHistoryProps {
  history: HistoryEntry[];
}

/**
 * Shows a mini session history — scores so far with a simple bar visualization.
 * Intentionally lightweight. No chart library needed for a bar like this.
 */
export function ScoreHistory({ history }: ScoreHistoryProps) {
  if (history.length === 0) return null;

  const avg = Math.round(history.reduce((sum, e) => sum + e.score, 0) / history.length);

  return (
    <div className="w-full max-w-2xl mx-auto bg-gray-800 rounded-xl p-5 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-300">Session Progress</h3>
        <div className="text-right">
          <span className="text-xs text-gray-400">Session avg: </span>
          <span className={`text-sm font-bold ${scoreColor(avg)}`}>{avg}/10</span>
        </div>
      </div>

      <div className="space-y-3">
        {history.map((entry, i) => (
          <div key={entry.timestamp} className="space-y-1">
            <div className="flex justify-between items-center text-xs text-gray-400">
              <span className="truncate max-w-[70%]">
                Q{i + 1}: {entry.questionSnippet}
              </span>
              <span className={`font-bold ${scoreColor(entry.score)}`}>
                {entry.score}/10
              </span>
            </div>
            {/* Score bar */}
            <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  entry.score >= 7
                    ? "bg-green-500"
                    : entry.score >= 5
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
                style={{ width: `${entry.score * 10}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
