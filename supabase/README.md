# Supabase backend (FocusPod)

This project uses Supabase for:
- Postgres database (session logs, moods, preferences)
- Auth (email / OAuth in the future)
- Edge Functions (serverless) to call OpenAI/Spotify securely

1. Create a Supabase project at app.supabase.com
2. Add your URL and anon key to a new `.env.local` file in the project root:

VITE_SUPABASE_URL="https://YOUR-PROJECT.supabase.co"
VITE_SUPABASE_ANON_KEY="YOUR_ANON_KEY"

3. Tables to create:

```sql
create table session_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  mood text,
  task text,
  start_time timestamptz default now(),
  end_time timestamptz,
  playlist_hint text
);
```

4. Edge Function idea (`/functions/generateSession`):
- input: { mood, task }
- calls OpenAI API with mood+task prompt
- returns script + playlistHint

Front-end calls this instead of calling OpenAI directly (keeps keys safe).
