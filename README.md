# Qwork

AI personal trainer app with a goal-based leveling system. Log workouts, level
up your goals (cut / bulk / maintain), and get AI-generated coaching, workout
plans, and meal plans.

## Structure

This is a monorepo containing both the mobile app and the backend server.

```
qwork/
├── qwork-app/        Expo / React Native mobile app (the frontend)
├── qwork-backend/    Bun + TypeScript server (the backend)
└── shared/           TypeScript types shared by both sides
```

### qwork-app (frontend)
The mobile app users install. Built with React Native, run with Expo.
- `app/`         screens
- `components/`  reusable UI pieces (LevelCard, XPBar, etc.)
- `state/`       global state store
- `lib/`         the api() helper and other utilities

### qwork-backend (backend)
The server. Runs with Bun, deployed to Railway.
- `src/routes/`  endpoint handlers   — receives requests (the "controller")
- `src/logic/`   XP, goals, nutrition — the rules (the "model")
- `src/db/`      database queries and schema
- `src/ai/`      Anthropic API calls (the AI coach)
- `server.ts`    entry point

### shared
Types used by both the app and the backend, so a change to a data shape
updates both sides at once.

## Stack
- Frontend: React Native + Expo
- Backend:  Bun + TypeScript, hosted on Railway
- Database: SQLite locally, Supabase (PostgreSQL) in production
- AI:       Anthropic API (Claude Haiku)

## Getting started

Backend:
```
cd qwork-backend
bun install
bun run server.ts
```

Frontend:
```
cd qwork-app
npx create-expo-app@latest .   # first time only, if not already scaffolded
npx expo start
```

## Notes
- Never commit `.env` — it holds the Anthropic API key.
- Commit small and often, with clear messages.
