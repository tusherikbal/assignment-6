# FitLog — Workout Library & Daily Training Companion

FitLog is a dark-themed, no-nonsense workout library and daily session planner built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Features
- **Workout Library (3×4 Grid):** Browse 12 core lifts with muscle group badges, sets/reps, duration, estimated calorie burn, and ratings.
- **Sorting:** Sort workouts by Default order, Duration (Short to Long), Calories (High to Low), or Rating (High to Low).
- **Workout Detail View (`/workout/[id]`):** View equipment, difficulty, execution steps, and add lifts to Today's Plan or Saved Workouts.
- **My Plan Workspace (`/my-plan`):**
  - Enforces a 5-workout cap per daily session.
  - Mark lifts as **Done / Undo Done** with live progress and calorie/time summaries.
  - Bookmark workouts for later and move them into Today's Plan anytime.
- **Persistent State:** All plan items, saved workouts, and completion statuses persist in `localStorage`.

## Tech Stack
- Next.js 16 (App Router & Turbopack)
- TypeScript
- Tailwind CSS
- React Context API + `localStorage`

## Getting Started
```bash
npm install
npm run dev