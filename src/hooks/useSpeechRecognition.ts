"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { MicState } from "@/types";

interface SpeechRecognitionResult {
  transcript: string;
  micState: MicState;
  startRecording: () => void;
  stopRecording: () => void;
  resetTranscript: () => void;
  isSupported: boolean;
  error: string | null;
}

/**
 * Hook that wraps the browser's Web Speech API.
 *
 * I tried a few different libraries first but they all added
 * unnecessary complexity. The native API is good enough for this.
 */
export function useSpeechRecognition(): SpeechRecognitionResult {
  const [transcript, setTranscript] = useState("");
  const [micState, setMicState] = useState<MicState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(false);

  // Using a ref so we don't trigger re-renders on every recognition event
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Web Speech API — available in Chrome/Edge; not in Firefox or Safari
    // Using `any` here because TypeScript's DOM lib doesn't include webkitSpeechRecognition
    const SpeechRecognitionAPI =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setIsSupported(false);
      return;
    }

    setIsSupported(true);

    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event: any) => {
      let fullTranscript = "";
      for (let i = 0; i < event.results.length; i++) {
        fullTranscript += event.results[i][0].transcript;
      }
      setTranscript(fullTranscript);
    };

    recognition.onerror = (event: any) => {
      // "no-speech" fires when the mic picks up silence — not a real error
      if (event.error === "no-speech") return;
      setError(`Mic error: ${event.error}. Please check browser permissions.`);
      setMicState("idle");
    };

    recognition.onend = () => {
      // Only set to idle if we're not already in processing state
      setMicState((prev) => (prev === "recording" ? "processing" : prev));
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, []);

  const startRecording = useCallback(() => {
    if (!recognitionRef.current || micState !== "idle") return;
    setError(null);
    setTranscript("");
    setMicState("recording");
    recognitionRef.current.start();
  }, [micState]);

  const stopRecording = useCallback(() => {
    if (!recognitionRef.current || micState !== "recording") return;
    setMicState("processing");
    recognitionRef.current.stop();
  }, [micState]);

  const resetTranscript = useCallback(() => {
    setTranscript("");
    setMicState("idle");
    setError(null);
  }, []);

  return {
    transcript,
    micState,
    startRecording,
    stopRecording,
    resetTranscript,
    isSupported,
    error,
  };
}
