# docs/PLAN.md

## Voice AI Interview Coach — Architecture Plan
*Generated as part of the GfG × OpenAI Build with Codex session*

---

## Goal
Build a real-time web app where users practice interview answers by speaking aloud.
The app transcribes their answer, sends it to GPT-4o, and returns structured coaching feedback.

## User Flow
1. User lands on the app → sees a randomized interview question
2. User clicks the mic button → speaks their answer
3. Web Speech API transcribes the answer in real time
4. On mic stop → transcript sent to `/api/coach`
5. GPT-4o analyzes and returns: score, strengths, weaknesses, filler words, improved answer
6. Feedback panel animates in with the results
7. User can try again or get a new question

## Architecture

```
Browser
  └── Next.js App (React)
        ├── QuestionCard         ← shows current question
        ├── MicButton            ← records voice via Web Speech API
        ├── FeedbackPanel        ← displays AI coaching results
        └── ScoreHistory         ← session-wide progress chart

Next.js API Routes (server-side)
  ├── POST /api/coach            ← GPT-4o coaching endpoint
  └── GET  /api/questions        ← returns random questions

External
  └── OpenAI API (GPT-4o)       ← AI analysis and coaching
```

## Data Shapes

### POST /api/coach
Request:
```json
{
  "question": "Tell me about yourself",
  "transcript": "Um, so I am a developer, like, I have been coding for 3 years...",
  "role": "Software Engineer"
}
```
Response:
```json
{
  "score": 6,
  "strengths": ["Clear mention of experience", "Relevant background"],
  "weaknesses": ["Too many filler words", "Lacked specific achievements"],
  "fillerWords": { "um": 1, "like": 1 },
  "improvedAnswer": "I'm a software engineer with 3 years of experience...",
  "tip": "Lead with your biggest achievement, then work backwards."
}
```

## Tech Stack
- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS
- **Voice:** Web Speech API (browser-native, no external dependency)
- **AI:** OpenAI GPT-4o via `openai` npm package
- **Testing:** Jest + @testing-library/react
- **Deployment:** Vercel

## Implementation Phases
1. ✅ Project scaffold and AGENTS.md
2. Types and constants
3. Core hooks (useSpeechRecognition)
4. API routes (questions + coach)
5. UI components (MicButton, QuestionCard, FeedbackPanel, ScoreHistory)
6. Main page wiring
7. Unit tests
8. Deploy to Vercel
