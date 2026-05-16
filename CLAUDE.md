# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Client-side habit tracker — React + TypeScript + Tailwind CSS + Day.js + React Router v6. All data persists in `localStorage`. No backend, no auth.

## Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Type-check without emitting
npx tsc --noEmit

# Lint
npm run lint
```

## Architecture

### State
All habits state lives in a single custom hook `src/hooks/useHabits.ts`. It initialises from `localStorage` on mount and writes back on every mutation. Components never touch `localStorage` directly — they call `addHabit`, `updateHabit`, `deleteHabit`, or `toggleDay` from this hook.

### Data model
```ts
// src/types.ts
type Habit = {
  id: string;           // crypto.randomUUID()
  name: string;
  icon: string;         // emoji
  createdAt: string;    // "YYYY-MM-DD"
  completions: string[]; // sorted "YYYY-MM-DD" strings
};
```
Stored as `JSON.stringify(Habit[])` under the key `"habit-tracker-habits"`. Raw read/write is isolated in `src/utils/storage.ts`.

### Utilities
- `src/utils/streakUtils.ts` — `currentStreak(completions)` and `longestStreak(completions)`. Walk `completions[]` using Day.js; no side-effects.
- `src/utils/heatmapUtils.ts` — `generateCells(year)` returns 365 `{ date, isCompleted, isFuture }` objects for the full-year heatmap; `miniCells()` returns the last 28 days for dashboard cards.

### Routing
React Router v6. Two routes:
- `/` → `Dashboard` (habit card list + AddHabitModal)
- `/habit/:id` → `HabitDetail` (full-year heatmap + stats + EditHabitModal)

### Heatmap colour scale
Defined as CSS custom properties (`--heat-0`, `--heat-1`, `--heat-today`). Level 0 = no data / future, Level 1 = completed, today gets a ring highlight. Binary in v1.

### Date library
Day.js only. Import `dayjs` plus `dayjs/plugin/isSameOrBefore` where needed. Do not use `date-fns`, `moment`, or native `Date` arithmetic for business logic.

## Deployment

After building, push to GitHub remote: `git@github.com:sounmirza883/Habit-Tracker.git`
