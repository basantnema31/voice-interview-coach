"use client";

import { MicState } from "@/types";

interface MicButtonProps {
  micState: MicState;
  onStart: () => void;
  onStop: () => void;
  isSupported: boolean;
}

/**
 * Mic recording button with three visual states:
 * - idle: ready to record
 * - recording: animated red pulse
 * - processing: spinner while waiting for AI
 */
export function MicButton({ micState, onStart, onStop, isSupported }: MicButtonProps) {
  if (!isSupported) {
    return (
      <div className="flex flex-col items-center gap-2">
        <div className="w-20 h-20 rounded-full bg-gray-700 flex items-center justify-center">
          <span className="text-3xl">🚫</span>
        </div>
        <p className="text-sm text-gray-400 text-center max-w-xs">
          Your browser doesn&apos;t support the Web Speech API. Try Chrome or Edge.
        </p>
      </div>
    );
  }

  const handleClick = () => {
    if (micState === "idle") onStart();
    else if (micState === "recording") onStop();
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        onClick={handleClick}
        disabled={micState === "processing"}
        aria-label={micState === "recording" ? "Stop recording" : "Start recording"}
        className={`
          relative w-20 h-20 rounded-full flex items-center justify-center
          text-4xl font-bold transition-all duration-200 focus:outline-none
          focus:ring-4 focus:ring-offset-2 focus:ring-offset-gray-900
          disabled:cursor-not-allowed disabled:opacity-60
          ${micState === "idle"
            ? "bg-indigo-600 hover:bg-indigo-500 focus:ring-indigo-400 shadow-lg hover:shadow-indigo-500/30 hover:scale-105"
            : micState === "recording"
            ? "bg-red-600 hover:bg-red-500 focus:ring-red-400 shadow-red-500/40 shadow-lg"
            : "bg-gray-700 focus:ring-gray-400"
          }
        `}
      >
        {/* Pulse ring when recording */}
        {micState === "recording" && (
          <span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-30" />
        )}

        {micState === "idle" && <span>🎤</span>}
        {micState === "recording" && <span>⏹</span>}
        {micState === "processing" && (
          <svg
            className="animate-spin w-8 h-8 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
        )}
      </button>

      <p className="text-sm text-gray-400 font-medium">
        {micState === "idle" && "Tap to start speaking"}
        {micState === "recording" && (
          <span className="text-red-400 animate-pulse">● Recording... tap to stop</span>
        )}
        {micState === "processing" && (
          <span className="text-indigo-400">Analyzing your answer...</span>
        )}
      </p>
    </div>
  );
}
