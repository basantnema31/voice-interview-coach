import { NextRequest, NextResponse } from "next/server";
import { getRandomQuestion, getAvailableRoles } from "@/lib/questions";
import { Role } from "@/types";

/**
 * GET /api/questions?role=Software+Engineer
 *
 * Returns a random question for the given role.
 * Falls back to General if no role param is provided.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const role = (searchParams.get("role") as Role) ?? "General";

  const question = getRandomQuestion(role);

  return NextResponse.json({
    question,
    availableRoles: getAvailableRoles(),
  });
}
