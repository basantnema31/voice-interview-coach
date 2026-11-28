"use client";

import { Question, Role } from "@/types";

interface QuestionCardProps {
  question: Question;
  onNext: () => void;
  onRoleChange: (role: Role) => void;
  currentRole: Role;
  availableRoles: Role[];
  isLoading: boolean;
}

/**
 * Shows the current interview question + role selector.
 * The "Next question" button is wired up to fetch a fresh one from /api/questions.
 */
export function QuestionCard({
  question,
  onNext,
  onRoleChange,
  currentRole,
  availableRoles,
  isLoading,
}: QuestionCardProps) {
  const difficultyLabel = ["", "Easy", "Medium", "Hard"][question.difficulty];
  const difficultyColor = ["", "text-green-400", "text-yellow-400", "text-red-400"][question.difficulty];

  return (
    <div className="w-full max-w-2xl mx-auto bg-gray-800 rounded-xl p-6 border border-gray-700 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-900/50 text-indigo-300 border border-indigo-700/40">
            {question.role}
          </span>
          <span className={`text-xs font-medium ${difficultyColor}`}>
            {difficultyLabel}
          </span>
        </div>

        {/* Role Selector */}
        <select
          value={currentRole}
          onChange={(e) => onRoleChange(e.target.value as Role)}
          className="text-xs bg-gray-700 border border-gray-600 rounded-lg px-2 py-1 text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {availableRoles.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      {/* Question Text */}
      <p className="text-lg font-semibold text-white leading-snug">
        {question.text}
      </p>

      {/* Hint */}
      {question.hint && (
        <div className="bg-gray-700/50 rounded-lg px-4 py-2 border-l-2 border-indigo-500">
          <p className="text-xs text-gray-400">
            <span className="font-medium text-indigo-400">Hint: </span>
            {question.hint}
          </p>
        </div>
      )}

      {/* Next button */}
      <button
        onClick={onNext}
        disabled={isLoading}
        className="text-sm text-gray-400 hover:text-gray-200 transition-colors disabled:opacity-50 flex items-center gap-1"
      >
        {isLoading ? "Loading..." : "Skip → next question"}
      </button>
    </div>
  );
}
