import { Question } from "@/types";

/**
 * Interview question bank.
 * Mix of behavioral, technical, and role-specific questions.
 * Keeping it at ~30 for now — enough variety for a session.
 */
export const QUESTIONS: Question[] = [
  // --- General / Behavioral ---
  {
    id: "g1",
    text: "Tell me about yourself.",
    role: "General",
    difficulty: 1,
    hint: "Use the Present → Past → Future structure. Keep it under 2 minutes.",
  },
  {
    id: "g2",
    text: "What's your biggest professional weakness, and what are you doing about it?",
    role: "General",
    difficulty: 2,
    hint: "Be honest but show self-awareness and active improvement.",
  },
  {
    id: "g3",
    text: "Tell me about a time you failed and what you learned from it.",
    role: "General",
    difficulty: 2,
    hint: "Use STAR: Situation, Task, Action, Result. Don't skip the learning.",
  },
  {
    id: "g4",
    text: "Why do you want to work here?",
    role: "General",
    difficulty: 1,
    hint: "Be specific about the company — research beforehand.",
  },
  {
    id: "g5",
    text: "Where do you see yourself in 5 years?",
    role: "General",
    difficulty: 1,
    hint: "Show ambition but keep it realistic and relevant to the role.",
  },
  {
    id: "g6",
    text: "Describe a time you had to work with a difficult colleague.",
    role: "General",
    difficulty: 2,
    hint: "Focus on what YOU did, not on blaming them.",
  },

  // --- Software Engineer ---
  {
    id: "swe1",
    text: "Walk me through how you would design a URL shortener like bit.ly.",
    role: "Software Engineer",
    difficulty: 3,
    hint: "Cover: data model, hashing strategy, scalability, edge cases.",
  },
  {
    id: "swe2",
    text: "What's the difference between SQL and NoSQL databases? When would you use each?",
    role: "Software Engineer",
    difficulty: 2,
    hint: "Think about schema flexibility, scale, and consistency needs.",
  },
  {
    id: "swe3",
    text: "Tell me about a technically challenging project you shipped.",
    role: "Software Engineer",
    difficulty: 2,
    hint: "Explain the problem clearly before jumping into the solution.",
  },
  {
    id: "swe4",
    text: "How do you approach debugging a production issue under pressure?",
    role: "Software Engineer",
    difficulty: 2,
    hint: "Show a calm, systematic approach: logs → reproduce → isolate → fix → verify.",
  },
  {
    id: "swe5",
    text: "Explain REST vs GraphQL and when you'd pick one over the other.",
    role: "Software Engineer",
    difficulty: 2,
  },
  {
    id: "swe6",
    text: "How do you ensure code quality in your team?",
    role: "Software Engineer",
    difficulty: 2,
    hint: "Think: code reviews, testing strategy, linting, documentation.",
  },

  // --- Product Manager ---
  {
    id: "pm1",
    text: "How would you prioritize features when you have more requests than capacity?",
    role: "Product Manager",
    difficulty: 2,
    hint: "Mention frameworks: RICE, MoSCoW, impact vs effort matrix.",
  },
  {
    id: "pm2",
    text: "Design a product to help remote teams collaborate better.",
    role: "Product Manager",
    difficulty: 3,
    hint: "Define the user, the pain point, and your top 3 features with rationale.",
  },
  {
    id: "pm3",
    text: "Tell me about a product you admire and what you'd improve.",
    role: "Product Manager",
    difficulty: 1,
  },
  {
    id: "pm4",
    text: "How do you decide when a product is ready to launch?",
    role: "Product Manager",
    difficulty: 2,
    hint: "Talk about success metrics, risk tolerance, and launch criteria.",
  },

  // --- Data Scientist ---
  {
    id: "ds1",
    text: "Walk me through how you would approach a new prediction problem.",
    role: "Data Scientist",
    difficulty: 2,
    hint: "Cover: understanding the problem, data exploration, feature engineering, model selection, evaluation.",
  },
  {
    id: "ds2",
    text: "Explain overfitting and how you would prevent it.",
    role: "Data Scientist",
    difficulty: 2,
  },
  {
    id: "ds3",
    text: "Tell me about a time your analysis led to a real business decision.",
    role: "Data Scientist",
    difficulty: 2,
    hint: "Quantify the impact wherever possible.",
  },
  {
    id: "ds4",
    text: "How would you explain a complex machine learning model to a non-technical stakeholder?",
    role: "Data Scientist",
    difficulty: 2,
  },
];

/**
 * Returns a random question, optionally filtered by role.
 * Falls back to General if the role has fewer than 2 questions.
 */
export function getRandomQuestion(role: Question["role"] = "General"): Question {
  const pool = QUESTIONS.filter((q) => q.role === role || q.role === "General");
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Returns all available roles (deduplicated).
 */
export function getAvailableRoles(): Question["role"][] {
  return [...new Set(QUESTIONS.map((q) => q.role))];
}
