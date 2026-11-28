"use client";

import { useState, useEffect, useCallback } from "react";
import { CoachingResult, HistoryEntry, Question, Role } from "@/types";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { MicButton } from "@/components/MicButton";
import { FeedbackPanel } from "@/components/FeedbackPanel";
import { QuestionCard } from "@/components/QuestionCard";
import { ScoreHistory } from "@/components/ScoreHistory";

const DEFAULT_ROLES: Role[] = ["General", "Software Engineer", "Product Manager", "Data Scientist"];

export default function Home() {
  const [question, setQuestion] = useState<Question | null>(null);
  const [currentRole, setCurrentRole] = useState<Role>("Software Engineer");
  const [result, setResult] = useState<CoachingResult | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [questionLoading, setQuestionLoading] = useState(false);

  const {
    transcript,
    micState,
    startRecording,
    stopRecording,
    resetTranscript,
    isSupported,
    error: micError,
  } = useSpeechRecognition();

  const loadQuestion = useCallback(async (role: Role = currentRole) => {
    setQuestionLoading(true);
    setFetchError(null);
    try {
      const res = await fetch(`/api/questions?role=${encodeURIComponent(role)}`);
      if (!res.ok) throw new Error("Failed to fetch question");
      const data = await res.json();
      setQuestion(data.question);
      setResult(null);
      resetTranscript();
    } catch {
      setFetchError("Couldn't load a question. Check your connection.");
    } finally {
      setQuestionLoading(false);
    }
  }, [currentRole, resetTranscript]);

  useEffect(() => {
    loadQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (micState === "processing" && transcript && question) {
      (async () => {
        setFetchError(null);
        try {
          const res = await fetch("/api/coach", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              question: question.text,
              transcript,
              role: currentRole,
            }),
          });

          if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error || "Coaching request failed");
          }

          const coaching: CoachingResult = await res.json();
          setResult(coaching);

          setHistory((prev) => [
            ...prev,
            {
              questionSnippet: question.text.slice(0, 40) + "…",
              score: coaching.score,
              timestamp: Date.now(),
            },
          ]);
        } catch (err: any) {
          setFetchError(err.message ?? "Something went wrong. Please try again.");
          resetTranscript();
        }
      })();
    }
  }, [micState, transcript, question, currentRole, resetTranscript]);

  const handleRoleChange = (role: Role) => {
    setCurrentRole(role);
    loadQuestion(role);
  };

  const handleTryAgain = () => {
    setResult(null);
    resetTranscript();
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white px-4 py-10">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">
            🎙️ Voice Interview Coach
          </h1>
          <p className="text-gray-400 text-sm">
            Speak your answer. Get honest AI feedback. Actually get better.
          </p>
        </div>

        {question && !result && (
          <QuestionCard
            question={question}
            onNext={() => loadQuestion()}
            onRoleChange={handleRoleChange}
            currentRole={currentRole}
            availableRoles={DEFAULT_ROLES}
            isLoading={questionLoading}
          />
        )}

        {!result && transcript && (
          <div className="w-full max-w-2xl mx-auto bg-gray-800/50 border border-gray-700 rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">Live transcript</p>
            <p className="text-gray-200 text-sm leading-relaxed">{transcript}</p>
          </div>
        )}

        {!result && (
          <div className="flex justify-center py-2">
            <MicButton
              micState={micState}
              onStart={startRecording}
              onStop={stopRecording}
              isSupported={isSupported}
            />
          </div>
        )}

        {(micError || fetchError) && (
          <div className="bg-red-900/30 border border-red-700/40 rounded-xl p-4 text-red-300 text-sm">
            {micError || fetchError}
          </div>
        )}

        {result && (
          <>
            <FeedbackPanel result={result} onTryAgain={handleTryAgain} />
            <button
              onClick={() => loadQuestion()}
              className="w-full py-3 rounded-xl bg-gray-700 hover:bg-gray-600 text-white font-semibold transition-colors"
            >
              Next Question →
            </button>
          </>
        )}

        <ScoreHistory history={history} />

        <p className="text-center text-gray-600 text-xs">
          Built with OpenAI Codex · GfG × OpenAI Build with Codex
        </p>
      </div>
    </main>
  );
}
