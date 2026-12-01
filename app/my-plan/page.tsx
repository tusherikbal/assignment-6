"use client";

import Link from "next/link";
import { useFitLog } from "@/context/FitlogContext";

const MAX_PLAN_ITEMS = 5;

export default function MyPlanPage() {
  const {
    todayPlan,
    savedWorkouts,
    removeFromPlan,
    removeFromSaved,
    toggleDone,
    clearPlan,
    addToPlan,
    toggleSave,
    isInPlan,
    isCompleted,
  } = useFitLog();

  const completedCount = todayPlan.filter((workout) => isCompleted(workout.id)).length;
  const totalMinutes = todayPlan.reduce(
    (sum, workout) => sum + (Number(workout.durationMinutes) || 0),
    0
  );
  const totalCalories = todayPlan.reduce(
    (sum, workout) => sum + (Number(workout.calories) || 0),
    0
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 space-y-14">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-neutral-800 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold tracking-widest text-[#ccff00] uppercase">
            TRAINING WORKSPACE
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-5xl">
            MY PLAN
          </h1>
          <p className="mt-2 text-sm text-neutral-400 sm:text-base">
            Track today&apos;s active lifts (up to {MAX_PLAN_ITEMS}), check off completed sets, and revisit saved workouts.
          </p>
        </div>

        <Link
          href="/#library"
          className="inline-flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-xs font-semibold text-neutral-200 transition hover:border-[#ccff00] hover:text-[#ccff00]"
        >
          <span>+ Browse More Lifts</span>
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/70 p-4">
          <p className="text-xs text-neutral-400">Today&apos;s Plan</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#ccff00]">
            {todayPlan.length} / {MAX_PLAN_ITEMS}
          </p>
        </div>

        <div className="rounded-xl border border-neutral-800 bg-neutral-900/70 p-4">
          <p className="text-xs text-neutral-400">Completed</p>
          <p className="mt-1 font-display text-2xl font-bold text-white">
            {completedCount} / {todayPlan.length}
          </p>
        </div>

        <div className="rounded-xl border border-neutral-800 bg-neutral-900/70 p-4">
          <p className="text-xs text-neutral-400">Est. Time</p>
          <p className="mt-1 font-display text-2xl font-bold text-white">
            {totalMinutes} min
          </p>
        </div>

        <div className="rounded-xl border border-neutral-800 bg-neutral-900/70 p-4">
          <p className="text-xs text-neutral-400">Est. Burn</p>
          <p className="mt-1 font-display text-2xl font-bold text-white">
            {totalCalories} kcal
          </p>
        </div>
      </div>

      {/* Section 1: Today's Plan */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-white uppercase sm:text-3xl">
              TODAY&apos;S PLAN
            </h2>
            <p className="text-sm text-neutral-400">
              Cap: {MAX_PLAN_ITEMS} workouts per session.
            </p>
          </div>

          {todayPlan.length > 0 && (
            <button
              type="button"
              onClick={clearPlan}
              className="rounded-lg border border-red-900/60 bg-red-950/30 px-3.5 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-950/60"
            >
              Clear Plan
            </button>
          )}
        </div>

        {todayPlan.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-800 bg-neutral-900/40 p-10 text-center">
            <p className="font-display text-xl font-bold text-neutral-200 uppercase">
              NO WORKOUTS IN TODAY&apos;S PLAN YET
            </p>
            <p className="mt-2 text-sm text-neutral-400">
              Pick up to {MAX_PLAN_ITEMS} exercises from the library to start logging your session.
            </p>
            <Link
              href="/#library"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#ccff00] px-5 py-2.5 text-xs font-extrabold tracking-wide text-black uppercase transition hover:brightness-95"
            >
              Go to Workout Library
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {todayPlan.map((workout) => {
              const done = isCompleted(workout.id);
              return (
                <div
                  key={workout.id}
                  className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition sm:flex-row sm:items-center sm:p-5 ${
                    done
                      ? "border-emerald-800/50 bg-emerald-950/15"
                      : "border-neutral-800 bg-neutral-900/80"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <button
                      type="button"
                      onClick={() => toggleDone(workout.id)}
                      aria-label={done ? "Mark as incomplete" : "Mark as completed"}
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-bold transition ${
                        done
                          ? "border-[#ccff00] bg-[#ccff00] text-black"
                          : "border-neutral-600 bg-neutral-950 text-transparent hover:border-[#ccff00]"
                      }`}
                    >
                      ✓
                    </button>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/workout/${workout.id}`}
                          className={`font-display text-lg font-bold tracking-wide uppercase transition hover:text-[#ccff00] ${
                            done ? "text-neutral-400 line-through" : "text-white"
                          }`}
                        >
                          {workout.name}
                        </Link>
                        {done && (
                          <span className="rounded-full bg-[#ccff00]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#ccff00]">
                            DONE
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-xs text-neutral-400">
                        {workout.sets} sets × {workout.reps} reps • {workout.durationMinutes} min •{" "}
                        <span className="text-[#ccff00]">{workout.calories} kcal</span> •{" "}
                        {workout.equipment}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => toggleDone(workout.id)}
                      className="rounded-lg border border-neutral-700 px-3 py-1.5 text-xs font-medium text-neutral-200 transition hover:border-white hover:text-white"
                    >
                      {done ? "Undo Done" : "Mark Done"}
                    </button>

                    <button
                      type="button"
                      onClick={() => removeFromPlan(workout.id)}
                      className="rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-1.5 text-xs font-medium text-neutral-400 transition hover:border-red-800 hover:text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 2: Saved Workouts */}
      <section className="space-y-5 border-t border-neutral-800 pt-10">
        <div>
          <h2 className="font-display text-2xl font-bold text-white uppercase sm:text-3xl">
            SAVED WORKOUTS
          </h2>
          <p className="text-sm text-neutral-400">
            Bookmarked lifts for future training sessions.
          </p>
        </div>

        {savedWorkouts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-800 bg-neutral-900/40 p-8 text-center">
            <p className="text-sm font-medium text-neutral-300">
              No saved workouts yet.
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Open any workout details page and click &ldquo;Save for Later&rdquo; to keep it here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {savedWorkouts.map((workout) => {
              const inPlan = isInPlan(workout.id);
              return (
                <div
                  key={workout.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-neutral-800 bg-neutral-900/70 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <Link
                      href={`/workout/${workout.id}`}
                      className="font-display text-lg font-bold text-white uppercase transition hover:text-[#ccff00]"
                    >
                      {workout.name}
                    </Link>
                    <p className="mt-1 text-xs text-neutral-400">
                      {workout.sets} sets × {workout.reps} reps • {workout.durationMinutes} min •{" "}
                      {workout.calories} kcal
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => addToPlan(workout)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase transition ${
                        inPlan
                          ? "border border-[#ccff00]/40 bg-[#ccff00]/15 text-[#ccff00]"
                          : "bg-[#ccff00] text-black hover:brightness-95"
                      }`}
                    >
                      {inPlan ? "In Plan ✓" : "Add to Plan"}
                    </button>

                    <button
                      type="button"
                      onClick={() => removeFromSaved(workout.id)}
                      className="rounded-lg border border-neutral-700 px-3 py-1.5 text-xs font-medium text-neutral-300 transition hover:border-red-800 hover:text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}