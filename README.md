# FocusPod (WIP 🚀)

**FocusPod is your AI-powered flow-state companion.**
It builds a personalized focus or calm session for you based on mood, task, and time of day — with music, breathing cues, and micro-goals.

## 🔥 Tech Stack

### Frontend
- React + TypeScript (Vite)
- TailwindCSS
- Framer Motion (soft ambient UI animations)
- Recharts (focus/mood analytics dashboard)
- PWA (offline caching + installable on desktop/mobile)

### Backend
- **Supabase (PostgreSQL + Auth + Edge Functions)** handles:
  - user profiles & mood history
  - session logs
  - secure serverless calls to OpenAI & Spotify

### AI / Personalization
- Generates supportive “session scripts” like:
  > _"You're anxious before a presentation. We'll do 1 minute of breathing, then 25 minutes of quiet prep with ocean sounds. I’ll remind you to drop your shoulders every 5 minutes."_
- Future: TensorFlow.js mini-model to learn which moods map to which soundscapes for THIS specific user.

---

## 🧪 Local Setup

1. Clone / unzip.
2. Install deps:
   ```bash
   npm install
   ```
3. Create `.env.local` in the root with:
   ```bash
   VITE_SUPABASE_URL="https://YOUR-PROJECT.supabase.co"
   VITE_SUPABASE_ANON_KEY="YOUR_ANON_KEY"
   ```
4. Start dev:
   ```bash
   npm run dev
   ```
5. Open http://localhost:5173

---

## ✅ Why this is résumé-worthy

- AI/ML reasoning for personalization (OpenAI + future TensorFlow.js)
- Realtime mood-to-music adaptation (Spotify API planned)
- Beautiful analytics dashboard & motion design
- Modern stack (React+TS, Tailwind, Supabase, PWA)

This already looks like something you could ship to end users, not just a class toy.

---

## Next Steps For You

- Hook up Supabase auth (sign in button).
- Add an Edge Function in Supabase to call OpenAI with `mood` + `task` and return a generated script.
- Replace `generateAIScript()` in `App.tsx` with that fetch call.
