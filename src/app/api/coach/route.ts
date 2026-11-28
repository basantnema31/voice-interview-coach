import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { CoachRequest, CoachingResult } from "@/types";
import { COACH_SYSTEM_PROMPT, buildCoachPrompt } from "@/lib/prompts";

/**
 * Lazy helper to instantiate the OpenAI client at runtime
 * so builds do not crash when OPENAI_API_KEY is not yet populated.
 */
function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY || "dummy-key-for-build";
  return new OpenAI({ apiKey });
}

/**
 * POST /api/coach
 *
 * Accepts a question + transcript + role, calls GPT-4o,
 * and returns structured coaching feedback.
 */
export async function POST(req: NextRequest) {
  try {
    const body: CoachRequest = await req.json();
    const { question, transcript, role } = body;

    if (!question || !transcript || !role) {
      return NextResponse.json(
        { error: "Missing required fields: question, transcript, role" },
        { status: 400 }
      );
    }

    if (transcript.trim().length < 10) {
      return NextResponse.json(
        { error: "Answer too short. Try speaking for at least a few seconds." },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is not configured on the server." },
        { status: 500 }
      );
    }

    const openai = getOpenAIClient();
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: COACH_SYSTEM_PROMPT },
        { role: "user", content: buildCoachPrompt(question, transcript, role) },
      ],
      temperature: 0.4,
      max_tokens: 800,
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) throw new Error("Empty response from OpenAI");

    const result: CoachingResult = JSON.parse(raw);

    // Basic sanity check on the response shape
    if (typeof result.score !== "number" || !Array.isArray(result.strengths)) {
      throw new Error("Unexpected response shape from model");
    }

    return NextResponse.json(result);
  } catch (err: any) {
    console.error("[/api/coach] Error:", err.message);

    // Don't leak internal errors to the client
    return NextResponse.json(
      { error: "Failed to get coaching feedback. Please try again." },
      { status: 500 }
    );
  }
}
