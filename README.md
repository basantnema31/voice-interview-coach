# 🎙️ Voice Interview Coach

> Practice interview answers by speaking out loud. Get honest, structured AI coaching — instantly.

Built with OpenAI Codex during the **GfG × OpenAI Build with Codex** live session.

🔗 **Live Demo:** [https://voice-interview-coach-seven.vercel.app/](https://voice-interview-coach-seven.vercel.app/)

---

## Why I Built This

I've bombed interviews not because I didn't know the answer — but because I couldn't *say* it right. Too many filler words. Rambling. Not using structure. Generic advice online didn't help much.

So I built something that actually listens to me speak and tells me exactly what went wrong — with a scored, improved version of what I should have said.

---

## What It Does

1. **Pick a question** — from Software Engineering, Product Management, Data Science, or General behavioral questions (20+ questions in the bank)
2. **Tap the mic and speak** — the app transcribes your answer in real time using the browser's built-in Web Speech API
3. **Get AI coaching** — GPT-4o scores your answer 0–10 and gives you:
   - What worked (strengths)
   - What didn't (specific weaknesses)
   - Filler words you used and how many times
   - A rewritten version of your answer
   - A one-line tip to do better next time
4. **Track your session** — a mini score history shows your progress across questions

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS |
| Voice Input | Web Speech API (browser-native) |
| AI Coaching | OpenAI GPT-4o |
| Deployment | Vercel |
| Testing | Jest + ts-jest |

---

## Getting Started

### Prerequisites
- Node.js 18+
- An OpenAI API key with GPT-4o access

### Setup

```bash
git clone https://github.com/basantnema31/voice-interview-coach
cd voice-interview-coach
npm install
cp .env.example .env.local
# Add your OpenAI API key to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in Chrome or Edge (Web Speech API required).

### Running Tests

```bash
npm test
```

---

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── coach/route.ts       # POST: GPT-4o coaching endpoint
│   │   └── questions/route.ts   # GET: random question by role
│   ├── page.tsx                 # Main app page
│   └── layout.tsx
├── components/
│   ├── MicButton.tsx            # Voice recording button (3 states)
│   ├── FeedbackPanel.tsx        # AI coaching results display
│   ├── QuestionCard.tsx         # Question + role selector
│   └── ScoreHistory.tsx         # Session-wide score tracker
├── hooks/
│   └── useSpeechRecognition.ts  # Web Speech API hook
├── lib/
│   ├── questions.ts             # Question bank + helpers
│   ├── prompts.ts               # GPT-4o prompt templates
│   └── scoring.ts               # Filler detection, score labels
└── types/
    └── index.ts                 # Shared TypeScript types
tests/
├── scoring.test.ts
└── questions.test.ts
docs/
└── PLAN.md                      # Architecture plan
```

---

## How I Built This With Codex

| Task | How Codex Helped |
|------|-----------------|
| Architecture planning | Generated the full system design and data flow from a one-line goal |
| Project scaffolding | Created folder structure, type definitions, and API shapes |
| `useSpeechRecognition` hook | Wrote the Web Speech API wrapper with full error handling |
| GPT-4o prompt engineering | Designed the system prompt and JSON schema for structured output |
| API routes | Implemented Next.js handlers with validation and error handling |
| React components | Built all UI components with Tailwind styling |
| Test suite | Wrote unit tests for all pure functions in `lib/` |
| Debugging | Fixed a state sync issue between mic stop and API call |

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | ✅ Yes | Your OpenAI API key |
| `NEXT_PUBLIC_APP_NAME` | No | Display name override |

---

## License

MIT © Basant Nema
